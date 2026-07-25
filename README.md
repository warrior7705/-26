# शिल्प'26 — Website + Registration Backend

Department of Civil Engineering, Vishwakarma Government Engineering College (VGEC), Chandkheda, Ahmedabad.

## What's included

```
shilp26-website/
├── public/                 ← the website (open index.html directly, or serve via the backend)
│   ├── index.html          ← Home
│   ├── about.html          ← About
│   ├── timeline.html       ← Event day timeline
│   ├── events.html         ← Technical & fun events
│   ├── register.html       ← Registration form
│   ├── contact.html        ← Faculty & student coordinators
│   ├── css/style.css       ← All styling, shared across pages
│   └── js/
│       ├── config.js       ← ALL editable content lives here (dates, fees, events, contacts…)
│       └── main.js         ← Page behaviour (renders content from config.js, countdown, form, etc.)
├── server/
│   ├── server.js           ← Express server + API routes
│   └── db.js                ← MySQL connection
├── schema.sql               ← Database schema + starter data (events, timeline, coordinators)
├── package.json
├── .env.example              ← copy to .env and fill in your DB credentials
└── README.md
```

## 1. Editing content

Almost everything you'd want to change day-to-day — the date, registration fee, event rules, coordinator names/numbers, social links — lives in **`public/js/config.js`**. Edit that one file and every page updates automatically. Anything still marked `[Add ... here]` is a placeholder waiting for real information.

## 2. Storing registrations — three options

The form tries each of these in order, and uses whichever is set up:

1. **Google Sheets** (simplest — recommended) — see `GOOGLE_SHEETS_SETUP.md`. No hosting needed; every submission becomes a row in a Sheet you own.
2. **Node + MySQL backend** — see section 3 below. Good if you want a proper database and API.
3. **Email fallback** — if neither above is configured, submitting opens a pre-filled email instead. Always works, no setup required.

You can open `public/index.html` directly in a browser, or upload the `public` folder to any static host (GitHub Pages, Netlify, or your college's web server) — Google Sheets storage works fine on a static host, since it doesn't need a server of your own.

## 3. Running the full site + database backend

**Requirements:** Node.js 18+, and MySQL or MariaDB installed.

```bash
# 1. Install dependencies
npm install

# 2. Create the database and tables
mysql -u root -p < schema.sql

# 3. Configure your database credentials
cp .env.example .env
# then edit .env with your real DB_USER / DB_PASSWORD

# 4. Start the server
npm start
```

The site will be available at `http://localhost:3000`, served directly by the backend (no separate static host needed). Registration submissions will now be saved into the `registrations` table in MySQL instead of falling back to email.

## 4. API endpoints

| Method | Route                 | Purpose                                   |
|--------|------------------------|--------------------------------------------|
| POST   | `/api/register`        | Save a new registration                    |
| GET    | `/api/registrations`   | List all registrations (for organisers)    |
| GET    | `/api/events`           | Events list, from the database             |
| GET    | `/api/timeline`         | Event-day timeline, from the database      |
| GET    | `/api/coordinators`     | Faculty + student coordinators             |

## 5. Deploying for real

- Any host that runs Node.js + MySQL works (Railway, Render, a college server, etc.).
- Set the same environment variables from `.env.example` on your host.
- Run `schema.sql` against your production database once, before first launch.
- Update `registrationEmail`, `registrationFee`, `registrationDeadline`, and social links in `config.js` before going live.
