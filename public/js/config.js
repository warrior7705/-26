/* ============================================================
   CONFIG — edit everything here. Every page reads from this
   single file, so one change updates the whole site.
   ============================================================ */
const CONFIG = {
  // ---- Basics ----
  eventNameHindi: "शिल्प'26",
  department: "Department of Civil Engineering",
  college: "Vishwakarma Government Engineering College",
  address: "Chandkheda, Ahmedabad, Gujarat [PIN CODE]",
  eventDateISO: "2026-08-20T10:30:00+05:30", // used for countdown
  eventDateDisplay: "20 AUGUST 2026",
  heroTagline: "Where structure meets imagination. The annual technical & fun fest of the Civil Engineering department — join us for a day of ideas, competition, and celebration.",

  // ---- About page ----
  aboutHeading: "Legacy in every layer",
  aboutP1: "शिल्प'26 is the flagship annual fest of the Department of Civil Engineering, bringing together students, researchers, and innovators for a day built on ideas, structures, and healthy competition.",
  aboutP2: "From research paper presentations to hands-on bridge building, the fest is designed to test technical depth as much as team spirit — closing with a valedictory function and prize distribution.",

  // ---- Team ----
  teamSizeMax: 3,

  // ---- Registration (placeholders — fill these in) ----
  registrationFee: "[Add fee here]",
  registrationDeadline: "[Add deadline here]",
  registrationPayment: "[Add payment details here — UPI / Bank / On-spot]",
  registrationEmail: "[add-email@vgecg.ac.in]",
  // API endpoint the registration form posts to (see /server). Leave as-is if using the included Node server.
  registrationApiUrl: "/api/register",

  // Google Apps Script Web App URL — paste the URL you get after deploying
  // the script in GOOGLE_SHEETS_SETUP.md. Registrations will be saved as
  // rows in your Google Sheet. Leave the placeholder as-is to skip this
  // and use the Node/MySQL backend (or the email fallback) instead.
  sheetWebAppUrl: "https://script.google.com/macros/s/AKfycbxefPJ2PwLGD_gRpQqZoP_bKinQnm0_GGM2cUC9OjUMKD4HWA0nd5v6DUtkWBJGHKBADA/exec",

  // ---- Social links (placeholders) ----
  instagramUrl: "#",
  linkedinUrl: "#",

  // ---- Faculty Coordinators ----
  faculty: [
    { name: "Prof. Pooja Ma'am", role: "Faculty Coordinator", initials: "PM" },
    { name: "Prof. Ami Ma'am", role: "Faculty Coordinator", initials: "AM" }
  ],

  // ---- Student Coordinators ----
  coordinators: [
    { name: "Tirth", phone: "+919408410553" },
    { name: "Prince", phone: "+917739278345" },
    { name: "Nirav", phone: "+918160385956" }
  ],

  // ---- Event day timeline ----
  timeline: [
    { time: "10:30 AM – 11:30 AM", title: "Inauguration & Expert Talk", loc: "Auditorium", icon: "podium" },
    { time: "11:30 AM – 12:00 PM", title: "Lunch Break", loc: "", icon: "food" },
    { time: "12:00 PM – 4:00 PM", title: "Technical & Fun Events", loc: "", icon: "gear" },
    { time: "4:00 PM – 4:15 PM", title: "High-Tea Break", loc: "", icon: "cup" },
    { time: "4:15 PM – 5:15 PM", title: "Valedictory Function & Prize Distribution", loc: "", icon: "trophy" }
  ],

  // ---- Events ----
  events: [
    {
      name: "Research Paper / Literature Presentation",
      icon: "paper",
      tagline: "Present a research paper or literature review on a civil engineering theme before a panel of judges.",
      detail: "[Add topic scope, paper length/format, submission deadline, and presentation time limit here.]"
    },
    {
      name: "Recent Trend Explore",
      icon: "trend",
      tagline: "Explore and present emerging trends, materials, or technologies shaping the future of civil engineering.",
      detail: "[Add specific theme options, submission format, and evaluation criteria here.]"
    },
    {
      name: "Poster Presentation",
      icon: "poster",
      tagline: "Design a poster explaining a civil engineering concept, project, or innovation, and present it to judges.",
      detail: "[Add poster size, printing requirements, and time slots here.]"
    },
    {
      name: "Bridge Making Structure",
      icon: "bridge",
      tagline: "Design and build a model bridge structure, tested for strength, stability, and design efficiency.",
      detail: "[Add permitted materials, dimension limits, load-testing method, and time limit here.]"
    },
    {
      name: "Rapid Fire Round",
      icon: "bolt",
      tagline: "A fast-paced quiz round testing quick thinking and core civil engineering knowledge.",
      detail: "[Add number of rounds, question format, and scoring rules here.]"
    },
    {
      name: "Treasure Hunt",
      icon: "map",
      tagline: "Follow a trail of civil-engineering-themed clues across campus to reach the final destination first.",
      detail: "[Add number of clue stations, time limit, and starting point here.]"
    },
    {
      name: "Civil Tambola",
      icon: "bingo",
      tagline: "A civil-engineering twist on classic tambola/bingo — quick, fun, and open to everyone.",
      detail: "[Add ticket details, number of rounds, and prize structure here.]"
    }
  ],

  prizeNote: "[Add prize / cash award details here]"
};
