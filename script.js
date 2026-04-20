/* =========================================
   PORTFOLIO — script.js
   Semua logika interaktif portofolio
   ========================================= */

"use strict";

/* =========================================
   DATA STATE — semua data tersimpan di sini
   ========================================= */
let portfolioData = {
  displayName: "NAMA ANDA",
  fullName: "",
  title: "Profesional | Kreator | Pemimpi",
  birthPlace: "",
  birthDate: "",
  location: "",
  email: "",
  phone: "",
  quote: '"Perjalanan seribu mil dimulai dengan satu langkah."',
  bio: "Silakan isi data diri Anda melalui tombol edit di bawah untuk menampilkan biografi Anda di sini.",
  years: 0,
  projects: 0,
  awards: 0,
};

const defaultSocials = [
  { id: "instagram", name: "Instagram", icon: "📸", handle: "" },
  { id: "twitter",   name: "Twitter/X",  icon: "𝕏", handle: "" },
  { id: "linkedin",  name: "LinkedIn",   icon: "💼", handle: "" },
  { id: "facebook",  name: "Facebook",   icon: "📘", handle: "" },
  { id: "tiktok",    name: "TikTok",     icon: "🎵", handle: "" },
  { id: "github",    name: "GitHub",     icon: "💻", handle: "" },
  { id: "youtube",   name: "YouTube",    icon: "▶️",  handle: "" },
  { id: "whatsapp",  name: "WhatsApp",   icon: "💬", handle: "" },
];

let socialsData = JSON.parse(JSON.stringify(defaultSocials));

// Build social URL based on platform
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
    whatsapp:  `https://wa.me/${h.replace(/\D/g, "")}`,
  };
  return map[id] || handle;
}

/* =========================================
   LOADER
   ========================================= */
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loader").classList.add("hidden");
  }, 1600);
});

/* =========================================
   CUSTOM CURSOR
   ========================================= */
const cursor   = document.getElementById("cursor");
const follower = document.getElementById("cursorFollower");
let mx = 0, my = 0, fx = 0, fy = 0;

document.addEventListener("mousemove", (e) => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx + "px";
  cursor.style.top  = my + "px";
});

(function animateFollower() {
  fx += (mx - fx) * 0.12;
  fy += (my - fy) * 0.12;
  follower.style.left = fx + "px";
  follower.style.top  = fy + "px";
  requestAnimationFrame(animateFollower);
})();

document.querySelectorAll("a, button, label, input, textarea, .skill-card, .social-card, .timeline-content")
  .forEach(el => {
    el.addEventListener("mouseenter", () => {
      cursor.style.width = "20px"; cursor.style.height = "20px";
      cursor.style.background = "transparent";
      cursor.style.border = "2px solid var(--gold)";
      follower.style.width = "50px"; follower.style.height = "50px";
    });
    el.addEventListener("mouseleave", () => {
      cursor.style.width = "10px"; cursor.style.height = "10px";
      cursor.style.background = "var(--gold)";
      cursor.style.border = "none";
      follower.style.width = "34px"; follower.style.height = "34px";
    });
  });

/* =========================================
   NAVBAR — scroll effect & toggle
   ========================================= */
const navbar    = document.getElementById("navbar");
const navToggle = document.getElementById("navToggle");
const navLinks  = document.querySelector(".nav-links");

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 60);
});

navToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

/* =========================================
   HERO PARTICLES
   ========================================= */
const particlesContainer = document.getElementById("heroParticles");
const PARTICLE_COUNT = 30;

for (let i = 0; i < PARTICLE_COUNT; i++) {
  const span = document.createElement("span");
  span.style.left = Math.random() * 100 + "%";
  span.style.width  = (Math.random() * 3 + 1) + "px";
  span.style.height = span.style.width;
  span.style.animationDuration  = (Math.random() * 12 + 8) + "s";
  span.style.animationDelay     = (Math.random() * 10) + "s";
  particlesContainer.appendChild(span);
}

/* =========================================
   TYPED TEXT ANIMATION
   ========================================= */
let typedTitles = ["Profesional", "Kreator", "Pemimpi", "Inovator"];
let tIdx = 0, cIdx = 0, isDeleting = false;
const typedEl = document.getElementById("typedText");

function typeLoop() {
  const current = typedTitles[tIdx];
  if (isDeleting) {
    typedEl.textContent = current.substring(0, cIdx - 1);
    cIdx--;
  } else {
    typedEl.textContent = current.substring(0, cIdx + 1);
    cIdx++;
  }

  let delay = isDeleting ? 60 : 100;
  if (!isDeleting && cIdx === current.length) {
    delay = 1800; isDeleting = true;
  } else if (isDeleting && cIdx === 0) {
    isDeleting = false;
    tIdx = (tIdx + 1) % typedTitles.length;
    delay = 400;
  }
  setTimeout(typeLoop, delay);
}
setTimeout(typeLoop, 2000);

/* =========================================
   PROFILE PHOTO UPLOAD
   ========================================= */
const photoInput     = document.getElementById("photoInput");
const profilePhoto   = document.getElementById("profilePhoto");
const photoPlaceholder = document.getElementById("photoPlaceholder");

photoInput.addEventListener("change", function() {
  const file = this.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    profilePhoto.src = e.target.result;
    profilePhoto.style.display = "block";
    photoPlaceholder.style.display = "none";
  };
  reader.readAsDataURL(file);
});

/* =========================================
   INTERSECTION OBSERVER — reveal on scroll
   ========================================= */
const revealEls = document.querySelectorAll(
  ".info-card, .bio-card, .stats-row, .skill-card, .timeline-item, .section-header, .social-card"
);
revealEls.forEach(el => el.classList.add("reveal"));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      // Animate skill bars
      const bar = entry.target.querySelector(".skill-bar");
      if (bar) {
        bar.style.width = bar.dataset.level + "%";
      }
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => observer.observe(el));

/* =========================================
   ANIMATED COUNTER (stats)
   ========================================= */
function animateCounter(el, target, duration = 1200) {
  let start = 0;
  const step = (ts) => {
    if (!start) start = ts;
    const progress = Math.min((ts - start) / duration, 1);
    el.textContent = Math.floor(progress * target);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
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
   RENDER FUNCTIONS
   ========================================= */

// Update hero & nav with data
function renderHero() {
  document.getElementById("heroNameDisplay").textContent    = portfolioData.displayName || "NAMA ANDA";
  document.getElementById("heroQuoteDisplay").textContent   = portfolioData.quote;
  document.getElementById("navName").textContent            = (portfolioData.displayName || "MY PORTFOLIO").toUpperCase();
  document.getElementById("footerName").textContent         = portfolioData.displayName || "Anda";
  document.title = `Portofolio — ${portfolioData.displayName || "My Story"}`;

  // Update typed titles from title field
  if (portfolioData.title) {
    typedTitles = portfolioData.title.split("|").map(s => s.trim()).filter(Boolean);
    if (!typedTitles.length) typedTitles = ["Profesional"];
    tIdx = 0; cIdx = 0; isDeleting = false;
  }
}

// Update about section
function renderAbout() {
  setText("fullNameDisplay",   portfolioData.fullName   || "—");
  setText("birthPlaceDisplay", portfolioData.birthPlace || "—");
  setText("birthDateDisplay",  formatDate(portfolioData.birthDate));
  setText("locationDisplay",   portfolioData.location   || "—");
  setText("emailDisplay",      portfolioData.email      || "—");
  setText("phoneDisplay",      portfolioData.phone      || "—");
  setText("bioDisplay",        portfolioData.bio        || "—");
  setText("statYears",         portfolioData.years);
  setText("statProjects",      portfolioData.projects);
  setText("statAwards",        portfolioData.awards);
}

function setText(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

function formatDate(dateStr) {
  if (!dateStr) return "—";
  try {
    const d = new Date(dateStr);
    return d.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
  } catch { return dateStr; }
}

// Render social cards
function renderSocials() {
  const grid = document.getElementById("socialGrid");
  grid.innerHTML = "";

  socialsData
    .filter(s => s.handle)
    .forEach(s => {
      const url  = buildSocialUrl(s.id, s.handle);
      const card = document.createElement("a");
      card.href   = url;
      card.target = "_blank";
      card.rel    = "noopener noreferrer";
      card.className = "social-card reveal";
      card.innerHTML = `
        <div class="social-icon">${s.icon}</div>
        <span class="social-name">${s.name}</span>
        <span class="social-handle">${s.handle}</span>
        <span class="social-arrow">→</span>
      `;
      grid.appendChild(card);
    });

  // Re-observe new cards
  document.querySelectorAll(".social-card.reveal").forEach(el => observer.observe(el));

  // If no socials yet
  if (!socialsData.filter(s => s.handle).length) {
    grid.innerHTML = `<p style="text-align:center;color:var(--white-dim);font-size:0.8rem;grid-column:1/-1;padding:40px 0;">Tambahkan akun sosial media Anda dengan klik tombol di bawah.</p>`;
  }
}

/* =========================================
   SKILLS — add dynamically
   ========================================= */
const openSkillModal  = document.getElementById("openSkillModal");
const closeSkillModal = document.getElementById("closeSkillModal");
const skillModal      = document.getElementById("skillModal");
const inputSkillName  = document.getElementById("inputSkillName");
const inputSkillLevel = document.getElementById("inputSkillLevel");
const skillLevelLabel = document.getElementById("skillLevelLabel");

openSkillModal.addEventListener("click",  () => toggleModal(skillModal, true));
closeSkillModal.addEventListener("click", () => toggleModal(skillModal, false));
skillModal.addEventListener("click", (e) => { if (e.target === skillModal) toggleModal(skillModal, false); });

inputSkillLevel.addEventListener("input", () => {
  skillLevelLabel.textContent = inputSkillLevel.value;
});

document.getElementById("saveSkill").addEventListener("click", () => {
  const name  = inputSkillName.value.trim();
  const level = parseInt(inputSkillLevel.value);
  if (!name) { shake(inputSkillName); return; }

  addSkillCard(name, level);
  inputSkillName.value = "";
  inputSkillLevel.value = 70;
  skillLevelLabel.textContent = 70;
  toggleModal(skillModal, false);
});

function addSkillCard(name, level) {
  const container = document.getElementById("skillsContainer");
  const card = document.createElement("div");
  card.className = "skill-card reveal";
  card.innerHTML = `
    <div class="skill-icon">✦</div>
    <h4 class="skill-name">${name}</h4>
    <div class="skill-bar-wrap"><div class="skill-bar" data-level="${level}" style="width:0"></div></div>
    <span class="skill-level">${level}%</span>
  `;
  container.appendChild(card);

  // Trigger animation after brief delay
  setTimeout(() => {
    observer.observe(card);
    card.classList.add("visible");
    const bar = card.querySelector(".skill-bar");
    if (bar) setTimeout(() => { bar.style.width = level + "%"; }, 50);
  }, 50);

  // Re-apply cursor effect
  card.addEventListener("mouseenter", () => {
    cursor.style.width = "20px"; cursor.style.height = "20px";
    cursor.style.background = "transparent"; cursor.style.border = "2px solid var(--gold)";
  });
  card.addEventListener("mouseleave", () => {
    cursor.style.width = "10px"; cursor.style.height = "10px";
    cursor.style.background = "var(--gold)"; cursor.style.border = "none";
  });
}

/* =========================================
   TIMELINE — add dynamically
   ========================================= */
const openTimelineModal  = document.getElementById("openTimelineModal");
const closeTimelineModal = document.getElementById("closeTimelineModal");
const timelineModal      = document.getElementById("timelineModal");
let timelineSideCounter  = 0;

openTimelineModal.addEventListener("click",  () => toggleModal(timelineModal, true));
closeTimelineModal.addEventListener("click", () => toggleModal(timelineModal, false));
timelineModal.addEventListener("click", (e) => { if (e.target === timelineModal) toggleModal(timelineModal, false); });

document.getElementById("saveTimeline").addEventListener("click", () => {
  const year  = document.getElementById("inputTimelineYear").value.trim();
  const event = document.getElementById("inputTimelineEvent").value.trim();
  const desc  = document.getElementById("inputTimelineDesc").value.trim();

  if (!year || !event) {
    if (!year)  shake(document.getElementById("inputTimelineYear"));
    if (!event) shake(document.getElementById("inputTimelineEvent"));
    return;
  }

  addTimelineItem(year, event, desc || "");
  document.getElementById("inputTimelineYear").value  = "";
  document.getElementById("inputTimelineEvent").value = "";
  document.getElementById("inputTimelineDesc").value  = "";
  toggleModal(timelineModal, false);
});

function addTimelineItem(year, event, desc) {
  const container = document.getElementById("timeline-container");
  const sides = ["left", "right"];
  const side  = sides[timelineSideCounter % 2];
  timelineSideCounter++;

  const item = document.createElement("div");
  item.className = "timeline-item reveal";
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

  setTimeout(() => {
    observer.observe(item);
    item.classList.add("visible");
  }, 50);
}

/* =========================================
   MODAL: EDIT DATA DIRI
   ========================================= */
const openEditModal  = document.getElementById("openEditModal");
const closeEditModal = document.getElementById("closeEditModal");
const editModal      = document.getElementById("editModal");

openEditModal.addEventListener("click",  () => {
  populateEditForm();
  toggleModal(editModal, true);
});
closeEditModal.addEventListener("click", () => toggleModal(editModal, false));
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
  document.getElementById("inputBio").value         = portfolioData.bio !== "Silakan isi data diri Anda melalui tombol edit di bawah untuk menampilkan biografi Anda di sini." ? portfolioData.bio : "";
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
  portfolioData.quote       = `"${document.getElementById("inputQuote").value.trim()}"` || '"Perjalanan seribu mil dimulai dengan satu langkah."';
  portfolioData.bio         = document.getElementById("inputBio").value.trim() || "Silakan isi data diri Anda melalui tombol edit di bawah untuk menampilkan biografi Anda di sini.";
  portfolioData.years       = parseInt(document.getElementById("inputYears").value)    || 0;
  portfolioData.projects    = parseInt(document.getElementById("inputProjects").value) || 0;
  portfolioData.awards      = parseInt(document.getElementById("inputAwards").value)   || 0;

  renderHero();
  renderAbout();
  toggleModal(editModal, false);
  flashSuccess("Data berhasil disimpan! ✦");
});

/* =========================================
   MODAL: SOCIAL MEDIA
   ========================================= */
const openSocialModal  = document.getElementById("openSocialModal");
const closeSocialModal = document.getElementById("closeSocialModal");
const socialModal      = document.getElementById("socialModal");

openSocialModal.addEventListener("click", () => {
  buildSocialForm();
  toggleModal(socialModal, true);
});
closeSocialModal.addEventListener("click", () => toggleModal(socialModal, false));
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
      <div class="social-form-label-row">
        <span>${s.icon}</span>
        <label for="social_${s.id}">${s.name}</label>
      </div>
      <input type="text" id="social_${s.id}" placeholder="Username / URL / Nomor HP"
             value="${s.handle}" style="background:var(--black-card);border:1px solid var(--border);border-radius:4px;padding:10px 14px;color:var(--white);font-family:var(--font-body);font-size:0.85rem;outline:none;transition:border-color 0.3s;" />
    `;
    grid.appendChild(item);
  });

  container.appendChild(grid);

  const btn = document.createElement("button");
  btn.className = "btn-save";
  btn.textContent = "Simpan Sosial Media";
  btn.addEventListener("click", saveSocials);
  container.appendChild(btn);

  // Focus style for new inputs
  container.querySelectorAll("input").forEach(inp => {
    inp.addEventListener("focus",  () => { inp.style.borderColor = "var(--gold)"; });
    inp.addEventListener("blur",   () => { inp.style.borderColor = "var(--border)"; });
  });
}

function saveSocials() {
  socialsData.forEach(s => {
    const inp = document.getElementById("social_" + s.id);
    if (inp) s.handle = inp.value.trim();
  });
  renderSocials();
  toggleModal(socialModal, false);
  flashSuccess("Sosial media berhasil disimpan! ✦");
}

/* =========================================
   MODAL UTILITY
   ========================================= */
function toggleModal(modal, open) {
  modal.classList.toggle("active", open);
  document.body.style.overflow = open ? "hidden" : "";
}

// Close modals on Escape
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    document.querySelectorAll(".modal-overlay.active").forEach(m => toggleModal(m, false));
  }
});

/* =========================================
   SHAKE ANIMATION (validation feedback)
   ========================================= */
function shake(el) {
  el.style.animation = "none";
  el.style.borderColor = "#e05555";
  el.animate([
    { transform: "translateX(0)" },
    { transform: "translateX(-6px)" },
    { transform: "translateX(6px)" },
    { transform: "translateX(-4px)" },
    { transform: "translateX(4px)" },
    { transform: "translateX(0)" },
  ], { duration: 320, easing: "ease" });
  setTimeout(() => { el.style.borderColor = ""; }, 1200);
}

/* =========================================
   FLASH SUCCESS TOAST
   ========================================= */
function flashSuccess(msg) {
  const existing = document.querySelector(".toast");
  if (existing) existing.remove();

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = msg;
  toast.style.cssText = `
    position:fixed; bottom:32px; left:50%; transform:translateX(-50%) translateY(20px);
    background:var(--black-soft); border:1px solid var(--gold); color:var(--gold);
    padding:14px 28px; border-radius:4px; font-family:var(--font-body);
    font-size:0.72rem; letter-spacing:0.18em; text-transform:uppercase;
    z-index:9999; opacity:0; transition:opacity 0.4s, transform 0.4s;
    box-shadow:0 8px 32px rgba(201,168,76,0.2);
  `;
  document.body.appendChild(toast);
  requestAnimationFrame(() => {
    toast.style.opacity = "1";
    toast.style.transform = "translateX(-50%) translateY(0)";
  });
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(-50%) translateY(20px)";
    setTimeout(() => toast.remove(), 400);
  }, 2800);
}

/* =========================================
   SMOOTH ACTIVE NAV HIGHLIGHT
   ========================================= */
const sections = document.querySelectorAll("section[id]");
const navLinkEls = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(sec => {
    const top = sec.offsetTop - 100;
    if (window.scrollY >= top) current = sec.getAttribute("id");
  });
  navLinkEls.forEach(link => {
    link.style.color = link.getAttribute("href") === `#${current}`
      ? "var(--gold)"
      : "var(--white-dim)";
  });
}, { passive: true });

/* =========================================
   FOOTER YEAR
   ========================================= */
document.getElementById("currentYear").textContent = new Date().getFullYear();

/* =========================================
   INITIAL RENDER
   ========================================= */
renderHero();
renderAbout();
renderSocials();
