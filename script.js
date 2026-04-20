/* =========================================
   PORTFOLIO — script.js
   Versi: Static Data (No Admin / No LocalStorage)
   ========================================= */

/* =========================================
   GANTI DATA DIRI ANDA DI SINI
   ========================================= */
const portfolioData = {
  displayName: "SYAHRU",
  fullName: "Syahru Romadhon",
  title: "Informatics Engineering Student | Software Developer",
  birthPlace: "Indonesia",
  birthDate: "2006-07-24", // Format: YYYY-MM-DD
  location: "Sukoharjo, Indonesia",
  email: "syahrunevilim@gmail.com",
  phone: "+62 851 5943 2299",
  quote: '"The Only Easy Day Was Yesterday."',
  bio: "Saya adalah mahasiswa Teknik Informatika di Universitas Muhammadiyah Surakarta (UMS). Saya memiliki ketertarikan yang mendalam terhadap Software Development, khususnya Object-Oriented Programming (OOP) menggunakan Java dan Python, serta pengembangan aplikasi mobile dengan React Native dan Flutter. Selain pemrograman, saya juga antusias mempelajari Linux System Administration dan Computer Networking. Saat ini saya aktif di Forum Open Source Teknik Informatika (FOSTI) dan sedang mengembangkan aplikasi kebudayaan bernama Wayang GO.",
  years: 2,
  projects: 3,
  awards: 0,
};

const socialsData = [
  { id: "instagram", name: "Instagram", icon: "📸", handle: "username_ig_anda" },
  { id: "linkedin", name: "LinkedIn", icon: "💼", handle: "username_linkedin" },
  { id: "github", name: "GitHub", icon: "💻", handle: "syahr" },
  { id: "whatsapp", name: "WhatsApp", icon: "💬", handle: "085159432299" },
];

const skillsData = [
  { name: "Java & Python (OOP)", level: 85 },
  { name: "React Native & Flutter", level: 80 },
  { name: "Linux SysAdmin", level: 75 },
  { name: "Computer Networking", level: 78 },
  { name: "UI/UX Design (Figma)", level: 70 },
];

const timelineData = [
  { year: "2026", event: "Pengembangan Akademik", desc: "Mempelajari secara mendalam Operating Systems dan Jaringan Komputer, termasuk algoritma disk scheduling dan subnetting." },
  { year: "2025", event: "Pengurus FOSTI UMS", desc: "Berperan dalam dokumentasi organisasi dan strategi rekrutmen Open Recruitment FOSTI 2025." },
  { year: "2025", event: "Project Wayang GO", desc: "Mengembangkan aplikasi mobile Wayang GO untuk melestarikan kebudayaan menggunakan React JSX, Flutter, dan Figma." },
  { year: "2024", event: "Software Development", desc: "Mengembangkan berbagai program seperti kalkulator interaktif Python dan sistem manajemen nilai mahasiswa." },
];

/* =========================================
   BUILD SOCIAL URL
   ========================================= */
function buildSocialUrl(id, handle) {
  if (!handle) return "#";
  const h = handle.replace(/^@/, "").trim();
  const map = {
    instagram: `https://www.instagram.com/syahru.bot/`,
    linkedin: `https://www.linkedin.com/in/syahru-romadhon-49a032265`,
    github: `https://github.com/Quin24SR`,
    whatsapp: `https://wa.me/6285159432299`,
  };
  return map[id] || handle;
}

/* =========================================
   LOADER & NAVBAR
   ========================================= */
window.addEventListener("load", () => {
  setTimeout(() => { document.getElementById("loader").classList.add("hidden"); }, 1000);
});

const navbar = document.getElementById("navbar");
const navToggle = document.getElementById("navToggle");
const navLinks = document.querySelector(".nav-links");

window.addEventListener("scroll", () => { navbar.classList.toggle("scrolled", window.scrollY > 60); });
navToggle.addEventListener("click", () => { navLinks.classList.toggle("open"); });
document.querySelectorAll(".nav-link").forEach(l => l.addEventListener("click", () => navLinks.classList.remove("open")));

const sections = document.querySelectorAll("section[id]");
const navLinkEls = document.querySelectorAll(".nav-link");
window.addEventListener("scroll", () => {
  let cur = "";
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 100) cur = s.getAttribute("id"); });
  navLinkEls.forEach(l => {
    l.style.color = l.getAttribute("href") === `#${cur}` ? "var(--gold)" : "var(--white-dim)";
  });
}, { passive: true });

/* =========================================
   PARTICLES
   ========================================= */
const pc = document.getElementById("heroParticles");
for (let i = 0; i < 30; i++) {
  const s = document.createElement("span");
  s.style.left = Math.random() * 100 + "%";
  s.style.width = s.style.height = (Math.random() * 3 + 1) + "px";
  s.style.animationDuration = (Math.random() * 12 + 8) + "s";
  s.style.animationDelay = (Math.random() * 10) + "s";
  pc.appendChild(s);
}

/* =========================================
   TYPED TEXT
   ========================================= */
let typedTitles = portfolioData.title.split("|").map(s => s.trim()).filter(Boolean);
let tIdx = 0, cIdx = 0, isDeleting = false;
const typedEl = document.getElementById("typedText");

function typeLoop() {
  const cur = typedTitles[tIdx];
  typedEl.textContent = isDeleting ? cur.substring(0, --cIdx) : cur.substring(0, ++cIdx);
  let delay = isDeleting ? 60 : 100;
  if (!isDeleting && cIdx === cur.length) { delay = 1800; isDeleting = true; }
  else if (isDeleting && cIdx === 0) { isDeleting = false; tIdx = (tIdx + 1) % typedTitles.length; delay = 400; }
  setTimeout(typeLoop, delay);
}
setTimeout(typeLoop, 2000);

/* =========================================
   INTERSECTION OBSERVER & COUNTER
   ========================================= */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      const bar = entry.target.querySelector(".skill-bar");
      if (bar) bar.style.width = bar.dataset.level + "%";
    }
  });
}, { threshold: 0.15 });

function observeReveal(el) {
  el.classList.add("reveal");
  observer.observe(el);
}

function animateCounter(el, target, dur = 1200) {
  let start = 0;
  const step = (ts) => {
    if (!start) start = ts;
    const p = Math.min((ts - start) / dur, 1);
    el.textContent = Math.floor(p * target);
    if (p < 1) requestAnimationFrame(step); else el.textContent = target;
  };
  requestAnimationFrame(step);
}
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(document.getElementById("statYears"), portfolioData.years, 1000);
      animateCounter(document.getElementById("statProjects"), portfolioData.projects, 1200);
      animateCounter(document.getElementById("statAwards"), portfolioData.awards, 900);
      statsObserver.disconnect();
    }
  });
}, { threshold: 0.5 });

/* =========================================
   RENDER FUNCTIONS
   ========================================= */
function renderHero() {
  document.getElementById("heroNameDisplay").textContent = portfolioData.displayName;
  document.getElementById("heroQuoteDisplay").textContent = portfolioData.quote;
  document.getElementById("navName").textContent = portfolioData.displayName.toUpperCase();
  document.getElementById("footerName").textContent = portfolioData.displayName;
  document.title = `Portofolio — ${portfolioData.displayName}`;
}

function setText(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val || "—";
}
function formatDate(d) {
  if (!d) return "—";
  try { return new Date(d).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }); }
  catch { return d; }
}

function renderAbout() {
  setText("fullNameDisplay", portfolioData.fullName);
  setText("birthPlaceDisplay", portfolioData.birthPlace);
  setText("birthDateDisplay", formatDate(portfolioData.birthDate));
  setText("locationDisplay", portfolioData.location);
  setText("emailDisplay", portfolioData.email);
  setText("phoneDisplay", portfolioData.phone);
  setText("bioDisplay", portfolioData.bio);
  setText("statYears", portfolioData.years);
  setText("statProjects", portfolioData.projects);
  setText("statAwards", portfolioData.awards);

  document.querySelectorAll(".info-card, .bio-card, .stats-row, .section-header").forEach(observeReveal);
  const statsRow = document.querySelector(".stats-row");
  if (statsRow) statsObserver.observe(statsRow);
}

function renderSkills() {
  const container = document.getElementById("skillsContainer");
  container.innerHTML = "";
  skillsData.forEach(s => {
    const card = document.createElement("div");
    card.className = "skill-card";
    card.innerHTML = `
      <div class="skill-icon">✦</div>
      <h4 class="skill-name">${s.name}</h4>
      <div class="skill-bar-wrap"><div class="skill-bar" data-level="${s.level}" style="width:0"></div></div>
      <span class="skill-level">${s.level}%</span>
    `;
    container.appendChild(card);
    observeReveal(card);
    setTimeout(() => {
      const bar = card.querySelector(".skill-bar");
      if (bar) bar.style.width = s.level + "%";
    }, 100);
  });
}

function renderTimeline() {
  const container = document.getElementById("timeline-container");
  container.innerHTML = "";
  timelineData.forEach((item, index) => {
    const side = ["left", "right"][index % 2];
    const el = document.createElement("div");
    el.className = "timeline-item";
    el.dataset.side = side;
    el.innerHTML = `
      <div class="timeline-dot"></div>
      <div class="timeline-content">
        <span class="timeline-year">${item.year}</span>
        <h4 class="timeline-event">${item.event}</h4>
        <p class="timeline-desc">${item.desc}</p>
      </div>
    `;
    container.appendChild(el);
    observeReveal(el);
  });
}

function renderSocials() {
  const grid = document.getElementById("socialGrid");
  grid.innerHTML = "";
  const visible = socialsData.filter(s => s.handle);
  visible.forEach(s => {
    const card = document.createElement("a");
    card.href = buildSocialUrl(s.id, s.handle);
    card.target = "_blank"; card.rel = "noopener noreferrer";
    card.className = "social-card";
    card.innerHTML = `
      <div class="social-icon">${s.icon}</div>
      <span class="social-name">${s.name}</span>
      <span class="social-handle">${s.handle}</span>
      <span class="social-arrow">→</span>
    `;
    grid.appendChild(card);
    observeReveal(card);
  });
}

document.getElementById("currentYear").textContent = new Date().getFullYear();

/* =========================================
   INITIALIZATION
   ========================================= */
renderHero();
renderAbout();
renderSkills();
renderTimeline();
renderSocials();