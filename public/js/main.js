/* ============================================================
   Shared behaviour for every page. Reads data from CONFIG
   (js/config.js, loaded before this file).
   ============================================================ */

const ICONS = {
  podium: '<path d="M4 21h16"/><path d="M9 21V9a3 3 0 0 1 6 0v12"/><circle cx="12" cy="4" r="2"/>',
  food: '<path d="M6 3v7a2 2 0 0 0 4 0V3"/><path d="M8 10v11"/><path d="M17 3c-2 0-3 2-3 5s1 3 3 3v10"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6V21a2 2 0 1 1-4 0v-.2a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.6-1H3a2 2 0 1 1 0-4h.2a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.6V3a2 2 0 1 1 4 0v.2a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.6 1H21a2 2 0 1 1 0 4h-.2a1.7 1.7 0 0 0-1.6 1z"/>',
  cup: '<path d="M3 8h14v6a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8z"/><path d="M17 9h1a3 3 0 0 1 0 6h-1"/><line x1="6" y1="2" x2="6" y2="5"/><line x1="10" y1="2" x2="10" y2="5"/>',
  trophy: '<path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M7 5H4a3 3 0 0 0 3 5"/><path d="M17 5h3a3 3 0 0 1-3 5"/>',
  paper: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><line x1="9" y1="14" x2="15" y2="14"/><line x1="9" y1="18" x2="13" y2="18"/>',
  trend: '<circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.5" y2="16.5"/><polyline points="8 12 10 9 12 11 14 8"/>',
  poster: '<rect x="3" y="4" width="18" height="14" rx="1"/><circle cx="8" cy="9" r="1.5"/><path d="M3 16l5-4 4 3 5-5 4 6"/>',
  bridge: '<path d="M2 18h20"/><path d="M2 18v-4l6-6 4 4 4-4 6 6v4"/>',
  bolt: '<polygon points="13 2 3 14 11 14 9 22 21 10 13 10 13 2"/>',
  map: '<polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/>',
  bingo: '<rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/>'
};
function iconSVG(name){ return `<svg viewBox="0 0 24 24">${ICONS[name] || ICONS.gear}</svg>`; }

/* ---------- Common header/footer text (runs on every page) ---------- */
document.querySelectorAll('.js-brand-hindi').forEach(el => el.textContent = CONFIG.eventNameHindi);
document.querySelectorAll('.js-foot-title').forEach(el => el.textContent = CONFIG.eventNameHindi);
document.querySelectorAll('.js-foot-sub').forEach(el => el.textContent = `${CONFIG.department} · ${CONFIG.college} · ${CONFIG.address}`);
const socialInsta = document.getElementById('socialInsta');
const socialLinkedin = document.getElementById('socialLinkedin');
if (socialInsta) socialInsta.href = CONFIG.instagramUrl;
if (socialLinkedin) socialLinkedin.href = CONFIG.linkedinUrl;

/* ---------- Nav active-link + mobile toggle ---------- */
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
if (navToggle && navLinks){
  navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));
}
(function highlightActiveNav(){
  const current = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === current) a.classList.add('active');
  });
})();

/* ---------- Home page hero ---------- */
const heroTitle = document.getElementById('heroTitle');
if (heroTitle){
  heroTitle.textContent = CONFIG.eventNameHindi;
  document.getElementById('heroDate').textContent = CONFIG.eventDateDisplay;
  document.getElementById('heroSub').textContent = CONFIG.heroTagline;
  document.getElementById('heroEyebrow').textContent = CONFIG.department;
}

/* ---------- Countdown (home page only) ---------- */
function updateCountdown(){
  const el = document.getElementById('cd-days');
  if (!el) return;
  const target = new Date(CONFIG.eventDateISO).getTime();
  let diff = target - Date.now();
  if (diff < 0) diff = 0;
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  document.getElementById('cd-days').textContent = String(d).padStart(2,'0');
  document.getElementById('cd-hours').textContent = String(h).padStart(2,'0');
  document.getElementById('cd-mins').textContent = String(m).padStart(2,'0');
  document.getElementById('cd-secs').textContent = String(s).padStart(2,'0');
}
if (document.getElementById('cd-days')){
  updateCountdown();
  setInterval(updateCountdown, 1000);
}

/* ---------- About page ---------- */
const aboutHeading = document.getElementById('aboutHeading');
if (aboutHeading){
  aboutHeading.textContent = CONFIG.aboutHeading;
  document.getElementById('aboutP1').textContent = CONFIG.aboutP1;
  document.getElementById('aboutP2').textContent = CONFIG.aboutP2;
}

/* ---------- Timeline page/section ---------- */
const timelineEl = document.getElementById('timelineList');
if (timelineEl){
  timelineEl.innerHTML = CONFIG.timeline.map(item => `
    <div class="t-item reveal">
      <div class="t-icon">${iconSVG(item.icon)}</div>
      <div class="t-body">
        <div class="t-time">${item.time}</div>
        <div class="t-title">${item.title}</div>
        ${item.loc ? `<div class="t-loc">${item.loc}</div>` : ''}
      </div>
    </div>
  `).join('');
}

/* ---------- Events page/section ---------- */
const eventsEl = document.getElementById('eventsGrid');
if (eventsEl){
  eventsEl.innerHTML = CONFIG.events.map((ev, i) => `
    <div class="event-card reveal" data-idx="${i}">
      <div class="event-icon">${iconSVG(ev.icon)}</div>
      <div class="event-main">
        <span class="event-chevron">+</span>
        <h4>${ev.name}</h4>
        <div class="tag">${ev.tagline}</div>
        <div class="event-detail">${ev.detail}<br><span class="edit-flag">Edit in js/config.js</span></div>
      </div>
    </div>
  `).join('');
  eventsEl.querySelectorAll('.event-card').forEach(card => {
    card.addEventListener('click', () => card.classList.toggle('open'));
  });
}
const teamSizeText = document.getElementById('teamSizeText');
if (teamSizeText) teamSizeText.textContent = `Maximum ${CONFIG.teamSizeMax} members per team`;

/* ---------- Registration page ---------- */
const regForm = document.getElementById('regForm');
if (regForm){
  document.getElementById('regFee').textContent = CONFIG.registrationFee;
  document.getElementById('regDeadline').textContent = CONFIG.registrationDeadline;
  document.getElementById('regPayment').textContent = CONFIG.registrationPayment;
  document.getElementById('regEmail').textContent = CONFIG.registrationEmail;
  document.getElementById('regTeamSize').textContent = `Up to ${CONFIG.teamSizeMax} members`;

  const checksEl = document.getElementById('eventChecks');
  checksEl.innerHTML = CONFIG.events.map(ev => `
    <label><input type="checkbox" value="${ev.name}"> ${ev.name}</label>
  `).join('');

  regForm.addEventListener('submit', async function(e){
    e.preventDefault();
    const msgEl = document.getElementById('formMsg');
    const payload = {
      name: document.getElementById('rName').value,
      phone: document.getElementById('rPhone').value,
      email: document.getElementById('rEmail').value,
      branch_year: document.getElementById('rYear').value,
      team_members: document.getElementById('rTeam').value,
      events_selected: Array.from(checksEl.querySelectorAll('input:checked')).map(c => c.value).join(', ')
    };

    const sheetConfigured = CONFIG.sheetWebAppUrl && !CONFIG.sheetWebAppUrl.startsWith('[PASTE');

    // 1st choice: Google Sheets, via the Apps Script Web App (see GOOGLE_SHEETS_SETUP.md).
    if (sheetConfigured){
      try {
        // mode: 'no-cors' is required for Apps Script web apps — the browser
        // won't let us read the response, so we treat "no network error" as success.
        await fetch(CONFIG.sheetWebAppUrl, {
          method: 'POST',
          mode: 'no-cors',
          body: JSON.stringify(payload)
        });
        msgEl.textContent = 'Registration submitted successfully! We will contact you soon.';
        regForm.reset();
        return;
      } catch (err) {
        console.warn('Google Sheet submission failed, trying next option…', err);
      }
    }

    // 2nd choice: the Node/MySQL backend (see /server + schema.sql), if running.
    try {
      const res = await fetch(CONFIG.registrationApiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error('API not available');
      msgEl.textContent = 'Registration submitted successfully! We will contact you soon.';
      regForm.reset();
      return;
    } catch (err) {
      // Last resort: open a pre-filled email if nothing else is connected.
      const subject = encodeURIComponent(`Shilp'26 Registration — ${payload.name}`);
      const body = encodeURIComponent(
`Name: ${payload.name}
Phone: ${payload.phone}
Email: ${payload.email}
Branch/Year: ${payload.branch_year}
Team members: ${payload.team_members || 'N/A'}
Events: ${payload.events_selected || 'None selected'}`
      );
      window.location.href = `mailto:${CONFIG.registrationEmail}?subject=${subject}&body=${body}`;
      msgEl.textContent = 'No backend connected — opening your email app instead so the registration still reaches us.';
    }
  });
}

/* ---------- Contact page ---------- */
const facultyGrid = document.getElementById('facultyGrid');
if (facultyGrid){
  facultyGrid.innerHTML = CONFIG.faculty.map(f => `
    <div class="person-card reveal">
      <div class="avatar">${f.initials}</div>
      <div class="pname">${f.name}</div>
      <div class="prole">${f.role}</div>
    </div>
  `).join('');
  document.getElementById('coordGrid').innerHTML = CONFIG.coordinators.map(c => `
    <div class="person-card reveal">
      <div class="avatar">${c.name.slice(0,2).toUpperCase()}</div>
      <div class="pname">${c.name}</div>
      <div class="prole">Student Coordinator</div>
      <a class="pphone" href="tel:${c.phone}">${c.phone}</a>
    </div>
  `).join('');
  const emailLink = document.getElementById('contactEmailLink');
  if (emailLink){
    emailLink.textContent = CONFIG.registrationEmail;
    emailLink.href = `mailto:${CONFIG.registrationEmail}`;
  }
}

/* ---------- Scroll reveal (every page) ---------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting){
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
