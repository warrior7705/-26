// ============================================================
// SHILP'26 backend
// Serves the /public site and exposes a small JSON API backed
// by MySQL (see ../schema.sql for the table definitions).
//
// Run:
//   npm install
//   copy .env.example to .env and fill in your DB credentials
//   mysql -u root -p < ../schema.sql   (from inside /server, adjust path)
//   npm start
// ============================================================
const express = require('express');
const cors = require('cors');
const path = require('path');
const pool = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Serve the static multi-page site
app.use(express.static(path.join(__dirname, '..', 'public')));

// ---- POST /api/register — save a new registration ----
app.post('/api/register', async (req, res) => {
  const { name, phone, email, branch_year, team_members, events_selected } = req.body;

  if (!name || !phone || !email || !branch_year) {
    return res.status(400).json({ error: 'name, phone, email and branch_year are required.' });
  }

  try {
    const [result] = await pool.execute(
      `INSERT INTO registrations (name, phone, email, branch_year, team_members, events_selected)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [name, phone, email, branch_year, team_members || null, events_selected || null]
    );
    res.status(201).json({ id: result.insertId, message: 'Registration saved.' });
  } catch (err) {
    console.error('Error saving registration:', err);
    res.status(500).json({ error: 'Could not save registration. Please try again later.' });
  }
});

// ---- GET /api/registrations — list all registrations (for organisers) ----
app.get('/api/registrations', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM registrations ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) {
    console.error('Error fetching registrations:', err);
    res.status(500).json({ error: 'Could not fetch registrations.' });
  }
});

// ---- GET /api/events — events list from the database ----
app.get('/api/events', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM events ORDER BY sort_order');
    res.json(rows);
  } catch (err) {
    console.error('Error fetching events:', err);
    res.status(500).json({ error: 'Could not fetch events.' });
  }
});

// ---- GET /api/timeline — timeline from the database ----
app.get('/api/timeline', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM timeline ORDER BY sort_order');
    res.json(rows);
  } catch (err) {
    console.error('Error fetching timeline:', err);
    res.status(500).json({ error: 'Could not fetch timeline.' });
  }
});

// ---- GET /api/coordinators — faculty + student coordinators ----
app.get('/api/coordinators', async (req, res) => {
  try {
    const [faculty] = await pool.query('SELECT * FROM faculty_coordinators');
    const [students] = await pool.query('SELECT * FROM student_coordinators');
    res.json({ faculty, students });
  } catch (err) {
    console.error('Error fetching coordinators:', err);
    res.status(500).json({ error: 'Could not fetch coordinators.' });
  }
});

app.listen(PORT, () => {
  console.log(`Shilp'26 server running at http://localhost:${PORT}`);
});
