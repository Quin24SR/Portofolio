/* =========================================
   PORTFOLIO — script.js
   Versi: Admin + localStorage
   =========================================

   ╔══════════════════════════════════════╗
   ║  GANTI PASSWORD DI BARIS INI ↓↓↓   ║
   ╚══════════════════════════════════════╝  */

const ADMIN_PASSWORD = "admin123"; // ← GANTI PASSWORD DI SINI

/* =========================================
   STATE ADMIN
   ========================================= */
let isAdmin = false;

/* =========================================
   DEFAULT DATA
   ========================================= */
const DEFAULT_DATA = {
  displayName: "NAMA ANDA",
  fullName:    "",
  title:       "Profesional | Kreator | Pemimpi",
  birthPlace:  "",
  birthDate:   "",
  location:    "",
  email:       "",
  phone:       "",
  quote:       '"Perjalanan seribu mil dimulai dengan satu langkah."',
  bio:         "Klik tombol Admin (ikon kunci di navbar) untuk mulai mengisi portofolio Anda.",
  years:       0,
  projects:    0,
  awards:      0,
};

const DEFAULT_SOCIALS = [
  { id: "instagram", name: "Instagram", icon: "📸", handle: "" },
  { id: "twitter",   name: "Twitter/X",  icon: "𝕏",  handle: "" },
  { id: "linkedin",  name: "LinkedIn",   icon: "💼", handle: "" },
  { id: "facebook",  name: "Facebook",   icon: "📘", handle: "" },
  { id: "tiktok",    name: "TikTok",     icon: "🎵", handle: "" },
  { id: "github",    name: "GitHub",     icon: "💻", handle: "" },
  { id: "youtube",   name: "YouTube",    icon: "▶️",  handle: "" },
  { id: "whatsapp",  name: "WhatsApp",   icon: "💬", handle: "" },
];

const DEFAULT_SKILLS = [
  { name: "Komunikasi",    level: 85 },
  { name: "Kepemimpinan",  level: 78 },
  { name: "Kreativitas",   level: 90 },
];

const DEFAULT_TIMELINE = [
  { year: "2020", event: "Memulai Perjalanan",    desc: "Langkah pertama menuju impian besar. Setiap perjalanan dimulai dari satu titik keberanian." },
  { year: "2022", event: "Pencapaian Pertama",    desc: "Meraih pencapaian penting yang menjadi tonggak perjalanan karir dan kehidupan." },
  { year: "2024", event: "Berkembang Lebih Jauh", desc: "Terus belajar, berkarya, dan memberikan dampak nyata bagi lingkungan sekitar." },
];

/* =========================================
   LOAD / SAVE localStorage
   ========================================= */
function loadStorage() {
  try {
    return {
      data:     JSON.parse(localStorage.getItem("pf_data"))     || { ...DEFAULT_DATA },
      socials:  JSON.parse(localStorage.getItem("pf_socials"))  || JSON.parse(JSON.stringify(DEFAULT_SOCIALS)),
      skills:   JSON.parse(localStorage.getItem("pf_skills"))   || JSON.parse(JSON.stringify(DEFAULT_SKILLS)),
      timeline: JSON.parse(localStorage.getItem("pf_timeline")) || JSON.parse(JSON.stringify(DEFAULT_TIMELINE)),
      photo:    localStorage.getItem("pf_photo")                || null,
    };
  } catch {
    return {
      data:     { ...DEFAULT_DATA },
      socials:  JSON.parse(JSON.stringify(DEFAULT_SOCIALS)),
      skills:   JSON.parse(JSON.stringify(DEFAULT_SKILLS)),
      timeline: JSON.parse(JSON.stringify(DEFAULT_TIMELINE)),
      photo:    null,
    };
  }
}

function saveStorage() {
  try {
    localStorage.setItem("pf_data",     JSON.stringify(portfolioData));
    localStorage.setItem("pf_socials",  JSON.stringify(socialsData));
    localStorage.setItem("pf_skills",   JSON.stringify(skillsData));
    localStorage.setItem("pf_timeline", JSON.stringify(timelineData));
    if (currentPhotoDataURL) localStorage.setItem("pf_photo", currentPhotoDataURL);
  } catch(e) {
    console.warn("localStorage penuh atau tidak tersedia:", e);
  }
}

/* ---- Load initial state ---- */
const stored            = loadStorage();
let portfolioData       = stored.data;
let socialsData         = stored.socials;
let skillsData          = stored.skills;
let timelineData        = stored.timeline;
let currentPhotoDataURL = stored.photo;

/* =========================================
   BUILD SOCIAL URL
   ========================================= */
function buildSocialUrl(id, handle) {
  if (!handle) return "#";
  const h = handle.replace(/^@/, "").trim();
  const map = {
    instagram: `https://instagram.com/${h}`,
    twitter:   `https://twitter.com/${h}`,
    linkedin:  `https://linkedin.com/in/${h}`,
    facebook:  `https://facebook.com/${h}`,
    tiktok:    `https://tiktok.com/@${h}`,
    github:    `https://github.com/${h}`,
    youtube:   `https://youtube.com/@${h}`,
    whatsapp:  `https://wa.me/${h.replace(/\D/g,"")}`,
  };
  return map[id] || handle;
}

/* =========================================
   LOADER
   ========================================= */
window.addEventListener("load", () => {
  setTimeout(() => { document.getElementById("loader").classList.add("hidden"); }, 1600);
});

/* =========================================
   CUSTOM CURSOR
   ========================================= */
const cursor   = document.getElementById("cursor");
const follower = document.getElementById("cursorFollower");
let mx=0, my=0, fx=0, fy=0;

document.addEventListener("mousemove", (e) => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx + "px";
  cursor.style.top  = my + "px";
});
(function af() {
  fx += (mx - fx) * 0.12; fy += (my - fy) * 0.12;
  follower.style.left = fx + "px"; follower.style.top = fy + "px";
  requestAnimationFrame(af);
})();

function addCursorHover(el) {
  el.addEventListener("mouseenter", () => {
    cursor.style.width  = "20px"; cursor.style.height = "20px";
    cursor.style.background = "transparent";
    cursor.style.border = "2px solid var(--gold)";
    follower.style.width = "50px"; follower.style.height = "50px";
  });
  el.addEventListener("mouseleave", () => {
    cursor.style.width  = "10px"; cursor.style.height = "10px";
    cursor.style.background = "var(--gold)";
    cursor.style.border = "none";
    follower.style.width = "34px"; follower.style.height = "34px";
  });
}
document.querySelectorAll("a, button, label, input, textarea, .skill-card, .social-card, .timeline-content").forEach(addCursorHover);

/* =========================================
   NAVBAR
   ========================================= */
const navbar    = document.getElementById("navbar");
const navToggle = document.getElementById("navToggle");
const navLinks  = document.querySelector(".nav-links");

window.addEventListener("scroll", () => { navbar.classList.toggle("scrolled", window.scrollY > 60); });
navToggle.addEventListener("click", () => { navLinks.classList.toggle("open"); });
document.querySelectorAll(".nav-link").forEach(l => l.addEventListener("click", () => navLinks.classList.remove("open")));

const sections   = document.querySelectorAll("section[id]");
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
  s.style.left             = Math.random() * 100 + "%";
  s.style.width            = s.style.height = (Math.random() * 3 + 1) + "px";
  s.style.animationDuration = (Math.random() * 12 + 8) + "s";
  s.style.animationDelay   = (Math.random() * 10) + "s";
  pc.appendChild(s);
}

/* =========================================
   TYPED TEXT
   ========================================= */
let typedTitles = portfolioData.title
  ? portfolioData.title.split("|").map(s => s.trim()).filter(Boolean)
  : ["Profesional", "Kreator", "Pemimpi"];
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
   PROFILE PHOTO
   ========================================= */
const photoInput       = document.getElementById("photoInput");
const profilePhoto     = document.getElementById("profilePhoto");
const photoPlaceholder = document.getElementById("photoPlaceholder");

function applyPhoto(dataURL) {
  if (!dataURL) return;
  profilePhoto.src = dataURL;
  profilePhoto.style.display  = "block";
  photoPlaceholder.style.display = "none";
  currentPhotoDataURL = dataURL;
}
if (currentPhotoDataURL) applyPhoto(currentPhotoDataURL);

photoInput.addEventListener("change", function() {
  if (!isAdmin) { flashError("Login admin terlebih dahulu! 🔐"); return; }
  const file = this.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    applyPhoto(e.target.result);
    saveStorage();
    flashSuccess("Foto profil diperbarui! ✦");
  };
  reader.readAsDataURL(file);
});

/* =========================================
   INTERSECTION OBSERVER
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
document.querySelectorAll(".info-card, .bio-card, .stats-row, .section-header").forEach(observeReveal);

/* =========================================
   ANIMATED COUNTER
   ========================================= */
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
      animateCounter(document.getElementById("statYears"),    portfolioData.years,    1000);
      animateCounter(document.getElementById("statProjects"), portfolioData.projects, 1200);
      animateCounter(document.getElementById("statAwards"),   portfolioData.awards,   900);
      statsObserver.disconnect();
    }
  });
}, { threshold: 0.5 });
const statsRow = document.querySelector(".stats-row");
if (statsRow) statsObserver.observe(statsRow);

/* =========================================
   RENDER — HERO
   ========================================= */
function renderHero() {
  document.getElementById("heroNameDisplay").textContent  = portfolioData.displayName || "NAMA ANDA";
  document.getElementById("heroQuoteDisplay").textContent = portfolioData.quote;
  document.getElementById("navName").textContent          = (portfolioData.displayName || "MY PORTFOLIO").toUpperCase();
  document.getElementById("footerName").textContent       = portfolioData.displayName || "Anda";
  document.title = `Portofolio — ${portfolioData.displayName || "My Story"}`;
  if (portfolioData.title) {
    typedTitles = portfolioData.title.split("|").map(s => s.trim()).filter(Boolean);
    if (!typedTitles.length) typedTitles = ["Profesional"];
    tIdx = 0; cIdx = 0; isDeleting = false;
  }
}

/* =========================================
   RENDER — ABOUT
   ========================================= */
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
  setText("fullNameDisplay",   portfolioData.fullName);
  setText("birthPlaceDisplay", portfolioData.birthPlace);
  setText("birthDateDisplay",  formatDate(portfolioData.birthDate));
  setText("locationDisplay",   portfolioData.location);
  setText("emailDisplay",      portfolioData.email);
  setText("phoneDisplay",      portfolioData.phone);
  setText("bioDisplay",        portfolioData.bio);
  setText("statYears",         portfolioData.years);
  setText("statProjects",      portfolioData.projects);
  setText("statAwards",        portfolioData.awards);
}

/* =========================================
   RENDER — SKILLS
   ========================================= */
function renderSkills() {
  const container = document.getElementById("skillsContainer");
  container.innerHTML = "";
  skillsData.forEach(s => buildSkillCard(s.name, s.level, container));
}
function buildSkillCard(name, level, container) {
  container = container || document.getElementById("skillsContainer");
  const card = document.createElement("div");
  card.className = "skill-card";
  card.innerHTML = `
    <div class="skill-icon">✦</div>
    <h4 class="skill-name">${name}</h4>
    <div class="skill-bar-wrap"><div class="skill-bar" data-level="${level}" style="width:0"></div></div>
    <span class="skill-level">${level}%</span>
  `;
  container.appendChild(card);
  observeReveal(card);
  addCursorHover(card);
  setTimeout(() => {
    const bar = card.querySelector(".skill-bar");
    if (bar) bar.style.width = level + "%";
  }, 100);
}

/* =========================================
   RENDER — TIMELINE
   ========================================= */
function renderTimeline() {
  const container = document.getElementById("timeline-container");
  container.innerHTML = "";
  timelineData.forEach((item, i) => buildTimelineItem(item.year, item.event, item.desc, i, container));
}
function buildTimelineItem(year, event, desc, index, container) {
  container = container || document.getElementById("timeline-container");
  const side = ["left", "right"][index % 2];
  const item = document.createElement("div");
  item.className = "timeline-item";
  item.dataset.side = side;
  item.innerHTML = `
    <div class="timeline-dot"></div>
    <div class="timeline-content">
      <span class="timeline-year">${year}</span>
      <h4 class="timeline-event">${event}</h4>
      <p class="timeline-desc">${desc}</p>
    </div>
  `;
  container.appendChild(item);
  observeReveal(item);
}

/* =========================================
   RENDER — SOCIALS
   ========================================= */
function renderSocials() {
  const grid = document.getElementById("socialGrid");
  grid.innerHTML = "";
  const visible = socialsData.filter(s => s.handle);
  if (!visible.length) {
    grid.innerHTML = `<p style="text-align:center;color:var(--white-dim);font-size:0.8rem;grid-column:1/-1;padding:40px 0;">Tambahkan akun sosial media Anda melalui tombol di bawah (login admin dulu).</p>`;
    return;
  }
  visible.forEach(s => {
    const card = document.createElement("a");
    card.href   = buildSocialUrl(s.id, s.handle);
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
    addCursorHover(card);
  });
}

/* =========================================
   ADMIN LOGIN / LOGOUT
   ========================================= */
const btnAdminToggle     = document.getElementById("btnAdminToggle");
const adminLoginModal    = document.getElementById("adminLoginModal");
const closeAdminModal    = document.getElementById("closeAdminModal");
const adminPasswordInput = document.getElementById("adminPasswordInput");
const btnAdminLogin      = document.getElementById("btnAdminLogin");
const adminError         = document.getElementById("adminError");
const adminBadge         = document.getElementById("adminBadge");
const btnAdminLogout     = document.getElementById("btnAdminLogout");
const adminIcon          = document.getElementById("adminIcon");

// Eye (show/hide password) toggle
const btnToggleEye = document.getElementById("btnToggleEye");
const eyeIcon      = document.getElementById("eyeIcon");
btnToggleEye.addEventListener("click", () => {
  const inp = adminPasswordInput;
  if (inp.type === "password") {
    inp.type = "text";
    eyeIcon.innerHTML = `<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/>`;
  } else {
    inp.type = "password";
    eyeIcon.innerHTML = `<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>`;
  }
});

btnAdminToggle.addEventListener("click", () => {
  if (isAdmin) { doLogout(); return; }
  adminPasswordInput.value = ""; adminError.textContent = "";
  toggleModal(adminLoginModal, true);
  setTimeout(() => adminPasswordInput.focus(), 200);
});
closeAdminModal.addEventListener("click", () => toggleModal(adminLoginModal, false));
adminLoginModal.addEventListener("click", (e) => { if (e.target === adminLoginModal) toggleModal(adminLoginModal, false); });
adminPasswordInput.addEventListener("keydown", (e) => { if (e.key === "Enter") btnAdminLogin.click(); });

btnAdminLogin.addEventListener("click", () => {
  if (adminPasswordInput.value === ADMIN_PASSWORD) {
    doLogin();
  } else {
    adminError.textContent = "Password salah. Coba lagi.";
    shake(adminPasswordInput);
    adminPasswordInput.value = "";
    setTimeout(() => adminPasswordInput.focus(), 50);
  }
});

function doLogin() {
  isAdmin = true;
  toggleModal(adminLoginModal, false);
  document.body.classList.add("admin-mode");

  adminBadge.style.display = "flex";
  document.querySelectorAll(".edit-center").forEach(el => el.classList.add("admin-visible"));

  // Ganti ikon kunci → terbuka
  adminIcon.innerHTML = `<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>`;
  btnAdminToggle.classList.add("is-admin");
  btnAdminToggle.title = "Klik untuk keluar dari Admin";

  flashSuccess("Selamat datang, Admin! ✦");
}

btnAdminLogout.addEventListener("click", () => doLogout());

function doLogout() {
  isAdmin = false;
  document.body.classList.remove("admin-mode");
  adminBadge.style.display = "none";
  document.querySelectorAll(".edit-center").forEach(el => el.classList.remove("admin-visible"));

  // Kembalikan ikon kunci → terkunci
  adminIcon.innerHTML = `<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>`;
  btnAdminToggle.classList.remove("is-admin");
  btnAdminToggle.title = "Admin Login";

  flashSuccess("Berhasil keluar dari mode admin.");
}

/* =========================================
   GUARD ADMIN
   ========================================= */
function guardAdmin() {
  if (isAdmin) return true;
  flashError("Login sebagai admin terlebih dahulu! 🔐");
  btnAdminToggle.style.borderColor = "var(--gold)";
  btnAdminToggle.style.boxShadow   = "0 0 16px rgba(201,168,76,0.4)";
  setTimeout(() => { btnAdminToggle.style.borderColor = ""; btnAdminToggle.style.boxShadow = ""; }, 1500);
  return false;
}

/* =========================================
   MODAL: EDIT DATA DIRI
   ========================================= */
const editModal = document.getElementById("editModal");
document.getElementById("openEditModal").addEventListener("click", () => {
  if (!guardAdmin()) return;
  populateEditForm();
  toggleModal(editModal, true);
});
document.getElementById("closeEditModal").addEventListener("click", () => toggleModal(editModal, false));
editModal.addEventListener("click", (e) => { if (e.target === editModal) toggleModal(editModal, false); });

function populateEditForm() {
  document.getElementById("inputFullName").value    = portfolioData.fullName;
  document.getElementById("inputDisplayName").value = portfolioData.displayName !== "NAMA ANDA" ? portfolioData.displayName : "";
  document.getElementById("inputTitle").value       = portfolioData.title;
  document.getElementById("inputBirthPlace").value  = portfolioData.birthPlace;
  document.getElementById("inputBirthDate").value   = portfolioData.birthDate;
  document.getElementById("inputLocation").value    = portfolioData.location;
  document.getElementById("inputEmail").value       = portfolioData.email;
  document.getElementById("inputPhone").value       = portfolioData.phone;
  document.getElementById("inputQuote").value       = portfolioData.quote.replace(/^"|"$/g, "");
  document.getElementById("inputBio").value         = portfolioData.bio !== DEFAULT_DATA.bio ? portfolioData.bio : "";
  document.getElementById("inputYears").value       = portfolioData.years    || "";
  document.getElementById("inputProjects").value    = portfolioData.projects || "";
  document.getElementById("inputAwards").value      = portfolioData.awards   || "";
}

document.getElementById("saveEditData").addEventListener("click", () => {
  portfolioData.fullName    = document.getElementById("inputFullName").value.trim();
  portfolioData.displayName = document.getElementById("inputDisplayName").value.trim() || "NAMA ANDA";
  portfolioData.title       = document.getElementById("inputTitle").value.trim() || "Profesional | Kreator | Pemimpi";
  portfolioData.birthPlace  = document.getElementById("inputBirthPlace").value.trim();
  portfolioData.birthDate   = document.getElementById("inputBirthDate").value;
  portfolioData.location    = document.getElementById("inputLocation").value.trim();
  portfolioData.email       = document.getElementById("inputEmail").value.trim();
  portfolioData.phone       = document.getElementById("inputPhone").value.trim();
  const q = document.getElementById("inputQuote").value.trim();
  portfolioData.quote       = q ? `"${q}"` : DEFAULT_DATA.quote;
  portfolioData.bio         = document.getElementById("inputBio").value.trim() || DEFAULT_DATA.bio;
  portfolioData.years       = parseInt(document.getElementById("inputYears").value)    || 0;
  portfolioData.projects    = parseInt(document.getElementById("inputProjects").value) || 0;
  portfolioData.awards      = parseInt(document.getElementById("inputAwards").value)   || 0;

  renderHero(); renderAbout(); saveStorage();
  toggleModal(editModal, false);
  flashSuccess("Data berhasil disimpan! ✦");
});

/* =========================================
   MODAL: TAMBAH KEAHLIAN
   ========================================= */
const skillModal      = document.getElementById("skillModal");
const inputSkillName  = document.getElementById("inputSkillName");
const inputSkillLevel = document.getElementById("inputSkillLevel");
const skillLevelLabel = document.getElementById("skillLevelLabel");

document.getElementById("openSkillModal").addEventListener("click", () => { if (!guardAdmin()) return; toggleModal(skillModal, true); });
document.getElementById("closeSkillModal").addEventListener("click", () => toggleModal(skillModal, false));
skillModal.addEventListener("click", (e) => { if (e.target === skillModal) toggleModal(skillModal, false); });
inputSkillLevel.addEventListener("input", () => { skillLevelLabel.textContent = inputSkillLevel.value; });

document.getElementById("saveSkill").addEventListener("click", () => {
  const name  = inputSkillName.value.trim();
  const level = parseInt(inputSkillLevel.value);
  if (!name) { shake(inputSkillName); return; }
  skillsData.push({ name, level });
  buildSkillCard(name, level);
  saveStorage();
  inputSkillName.value = ""; inputSkillLevel.value = 70; skillLevelLabel.textContent = 70;
  toggleModal(skillModal, false);
  flashSuccess("Keahlian ditambahkan! ✦");
});

/* =========================================
   MODAL: TAMBAH TIMELINE
   ========================================= */
const timelineModal = document.getElementById("timelineModal");

document.getElementById("openTimelineModal").addEventListener("click", () => { if (!guardAdmin()) return; toggleModal(timelineModal, true); });
document.getElementById("closeTimelineModal").addEventListener("click", () => toggleModal(timelineModal, false));
timelineModal.addEventListener("click", (e) => { if (e.target === timelineModal) toggleModal(timelineModal, false); });

document.getElementById("saveTimeline").addEventListener("click", () => {
  const year  = document.getElementById("inputTimelineYear").value.trim();
  const event = document.getElementById("inputTimelineEvent").value.trim();
  const desc  = document.getElementById("inputTimelineDesc").value.trim();
  if (!year)  { shake(document.getElementById("inputTimelineYear")); return; }
  if (!event) { shake(document.getElementById("inputTimelineEvent")); return; }

  timelineData.push({ year, event, desc: desc || "" });
  buildTimelineItem(year, event, desc, timelineData.length - 1);
  saveStorage();
  document.getElementById("inputTimelineYear").value  = "";
  document.getElementById("inputTimelineEvent").value = "";
  document.getElementById("inputTimelineDesc").value  = "";
  toggleModal(timelineModal, false);
  flashSuccess("Perjalanan ditambahkan! ✦");
});

/* =========================================
   MODAL: SOSIAL MEDIA
   ========================================= */
const socialModal = document.getElementById("socialModal");

document.getElementById("openSocialModal").addEventListener("click", () => { if (!guardAdmin()) return; buildSocialForm(); toggleModal(socialModal, true); });
document.getElementById("closeSocialModal").addEventListener("click", () => toggleModal(socialModal, false));
socialModal.addEventListener("click", (e) => { if (e.target === socialModal) toggleModal(socialModal, false); });

function buildSocialForm() {
  const container = document.getElementById("socialFormFields");
  container.innerHTML = "";
  const grid = document.createElement("div");
  grid.className = "social-form-grid";

  socialsData.forEach(s => {
    const item = document.createElement("div");
    item.className = "social-form-item";
    item.innerHTML = `
      <div class="social-form-label-row"><span>${s.icon}</span><label for="social_${s.id}">${s.name}</label></div>
      <input type="text" id="social_${s.id}" placeholder="Username / Nomor HP" value="${s.handle}"
             style="background:var(--black-card);border:1px solid var(--border);border-radius:4px;padding:10px 14px;color:var(--white);font-family:var(--font-body);font-size:0.85rem;outline:none;transition:border-color 0.3s;width:100%;" />
    `;
    grid.appendChild(item);
  });
  container.appendChild(grid);

  const btn = document.createElement("button");
  btn.className   = "btn-save";
  btn.textContent = "Simpan Sosial Media";
  btn.addEventListener("click", () => {
    socialsData.forEach(s => { const inp = document.getElementById("social_" + s.id); if (inp) s.handle = inp.value.trim(); });
    renderSocials(); saveStorage();
    toggleModal(socialModal, false);
    flashSuccess("Sosial media disimpan! ✦");
  });
  container.appendChild(btn);

  container.querySelectorAll("input").forEach(inp => {
    inp.addEventListener("focus", () => { inp.style.borderColor = "var(--gold)"; });
    inp.addEventListener("blur",  () => { inp.style.borderColor = "var(--border)"; });
  });
}

/* =========================================
   MODAL UTILITY
   ========================================= */
function toggleModal(modal, open) {
  modal.classList.toggle("active", open);
  document.body.style.overflow = open ? "hidden" : "";
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") document.querySelectorAll(".modal-overlay.active").forEach(m => toggleModal(m, false));
});

/* =========================================
   SHAKE ANIMATION
   ========================================= */
function shake(el) {
  el.style.borderColor = "#e05555";
  el.animate([
    { transform: "translateX(0)" }, { transform: "translateX(-6px)" },
    { transform: "translateX(6px)" }, { transform: "translateX(-4px)" },
    { transform: "translateX(4px)" }, { transform: "translateX(0)" },
  ], { duration: 320, easing: "ease" });
  setTimeout(() => { el.style.borderColor = ""; }, 1200);
}

/* =========================================
   TOAST NOTIFICATIONS
   ========================================= */
function showToast(msg, isError = false) {
  const existing = document.querySelector(".toast");
  if (existing) existing.remove();
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = msg;
  toast.style.cssText = `
    position:fixed; bottom:32px; left:50%; transform:translateX(-50%) translateY(20px);
    background:var(--black-soft); border:1px solid ${isError ? "#e05555" : "var(--gold)"};
    color:${isError ? "#e05555" : "var(--gold)"}; padding:14px 28px; border-radius:4px;
    font-family:var(--font-body); font-size:0.72rem; letter-spacing:0.18em;
    text-transform:uppercase; z-index:9999; opacity:0;
    transition:opacity 0.4s, transform 0.4s;
    box-shadow:0 8px 32px rgba(${isError ? "224,85,85" : "201,168,76"}, 0.2);
  `;
  document.body.appendChild(toast);
  requestAnimationFrame(() => {
    toast.style.opacity   = "1";
    toast.style.transform = "translateX(-50%) translateY(0)";
  });
  setTimeout(() => {
    toast.style.opacity   = "0";
    toast.style.transform = "translateX(-50%) translateY(20px)";
    setTimeout(() => toast.remove(), 400);
  }, 2800);
}
function flashSuccess(msg) { showToast(msg, false); }
function flashError(msg)   { showToast(msg, true);  }

/* =========================================
   FOOTER YEAR
   ========================================= */
document.getElementById("currentYear").textContent = new Date().getFullYear();

/* =========================================
   INITIAL RENDER
   ========================================= */
renderHero();
renderAbout();
renderSkills();
renderTimeline();
renderSocials();
