-- ============================================================
-- SHILP'26 — Database schema (MySQL / MariaDB syntax)
-- Run this once to create the database and tables:
--   mysql -u root -p < schema.sql
-- ============================================================

CREATE DATABASE IF NOT EXISTS shilp26
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE shilp26;

-- ----------------------------------------------------------------
-- Registrations submitted through register.html
-- ----------------------------------------------------------------
CREATE TABLE IF NOT EXISTS registrations (
  id              INT AUTO_INCREMENT PRIMARY KEY,
  name            VARCHAR(120)  NOT NULL,
  phone           VARCHAR(20)   NOT NULL,
  email           VARCHAR(150)  NOT NULL,
  branch_year     VARCHAR(80)   NOT NULL,
  team_members    VARCHAR(255)  NULL,
  events_selected TEXT          NULL,
  created_at      TIMESTAMP     DEFAULT CURRENT_TIMESTAMP
);

-- ----------------------------------------------------------------
-- Events list (mirrors public/js/config.js -> CONFIG.events)
-- Edit rows here if you want the events list to come from the
-- database instead of the static config file.
-- ----------------------------------------------------------------
CREATE TABLE IF NOT EXISTS events (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(150) NOT NULL,
  icon        VARCHAR(40)  NOT NULL,
  tagline     VARCHAR(255) NOT NULL,
  detail      TEXT         NULL,
  sort_order  INT          DEFAULT 0
);

INSERT INTO events (name, icon, tagline, detail, sort_order) VALUES
('Research Paper / Literature Presentation', 'paper', 'Present a research paper or literature review on a civil engineering theme before a panel of judges.', '[Add topic scope, paper length/format, submission deadline, and presentation time limit here.]', 1),
('Recent Trend Explore', 'trend', 'Explore and present emerging trends, materials, or technologies shaping the future of civil engineering.', '[Add specific theme options, submission format, and evaluation criteria here.]', 2),
('Poster Presentation', 'poster', 'Design a poster explaining a civil engineering concept, project, or innovation, and present it to judges.', '[Add poster size, printing requirements, and time slots here.]', 3),
('Bridge Making Structure', 'bridge', 'Design and build a model bridge structure, tested for strength, stability, and design efficiency.', '[Add permitted materials, dimension limits, load-testing method, and time limit here.]', 4),
('Rapid Fire Round', 'bolt', 'A fast-paced quiz round testing quick thinking and core civil engineering knowledge.', '[Add number of rounds, question format, and scoring rules here.]', 5),
('Treasure Hunt', 'map', 'Follow a trail of civil-engineering-themed clues across campus to reach the final destination first.', '[Add number of clue stations, time limit, and starting point here.]', 6),
('Civil Tambola', 'bingo', 'A civil-engineering twist on classic tambola/bingo — quick, fun, and open to everyone.', '[Add ticket details, number of rounds, and prize structure here.]', 7);

-- ----------------------------------------------------------------
-- Event-day timeline (mirrors CONFIG.timeline)
-- ----------------------------------------------------------------
CREATE TABLE IF NOT EXISTS timeline (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  time_range  VARCHAR(60)  NOT NULL,
  title       VARCHAR(150) NOT NULL,
  location    VARCHAR(100) NULL,
  icon        VARCHAR(40)  NOT NULL,
  sort_order  INT          DEFAULT 0
);

INSERT INTO timeline (time_range, title, location, icon, sort_order) VALUES
('10:30 AM – 11:30 AM', 'Inauguration & Expert Talk', 'Auditorium', 'podium', 1),
('11:30 AM – 12:00 PM', 'Lunch Break', NULL, 'food', 2),
('12:00 PM – 4:00 PM', 'Technical & Fun Events', NULL, 'gear', 3),
('4:00 PM – 4:15 PM', 'High-Tea Break', NULL, 'cup', 4),
('4:15 PM – 5:15 PM', 'Valedictory Function & Prize Distribution', NULL, 'trophy', 5);

-- ----------------------------------------------------------------
-- Faculty coordinators
-- ----------------------------------------------------------------
CREATE TABLE IF NOT EXISTS faculty_coordinators (
  id      INT AUTO_INCREMENT PRIMARY KEY,
  name    VARCHAR(100) NOT NULL,
  role    VARCHAR(100) NOT NULL DEFAULT 'Faculty Coordinator'
);

INSERT INTO faculty_coordinators (name, role) VALUES
('Prof. Pooja Ma''am', 'Faculty Coordinator'),
('Prof. Ami Ma''am', 'Faculty Coordinator');

-- ----------------------------------------------------------------
-- Student coordinators
-- ----------------------------------------------------------------
CREATE TABLE IF NOT EXISTS student_coordinators (
  id      INT AUTO_INCREMENT PRIMARY KEY,
  name    VARCHAR(100) NOT NULL,
  phone   VARCHAR(20)  NOT NULL
);

INSERT INTO student_coordinators (name, phone) VALUES
('Tirth', '+919408410553'),
('Prince', '+917739278345'),
('Nirav', '+918160385956');
