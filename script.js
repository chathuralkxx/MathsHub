/* ============================================================
   MathsHub — Main JavaScript
   Vanilla JS: navigation, theme, counters, filters, timetable,
   lightbox, form validation, scroll effects.
   ============================================================ */
"use strict";

/* ============================================================
   1. DATA — edit these arrays to update classes, timetable & gallery
   ============================================================ */

/* --- Class cards --- */
const CLASSES = [
  {
    icon: "fa-6",
    title: "Grade 6 Mathematics",
    desc: "Build strong foundations in numbers, fractions, geometry and measurement with confidence.",
    labels: ["Sinhala Medium", "English Medium"],
    categories: ["physical", "group", "online", "individual"],
  },
  {
    icon: "fa-7",
    title: "Grade 7 Mathematics",
    desc: "Master algebra, ratios and geometry through step-by-step concept building and practice.",
    labels: ["Sinhala Medium", "English Medium"],
    categories: ["physical", "group", "online"],
  },
  {
    icon: "fa-8",
    title: "Grade 8 Mathematics",
    desc: "Develop problem-solving skills with in-depth lessons and weekly exercise discussions.",
    labels: ["Sinhala Medium", "English Medium"],
    categories: ["physical", "group", "online", "individual"],
  },
  {
    icon: "fa-9",
    title: "Grade 9 Mathematics",
    desc: "Prepare for O/L with solid coverage of advanced topics and exam-style questions.",
    labels: ["Sinhala Medium", "English Medium"],
    categories: ["physical", "group", "individual"],
  },
  {
    icon: "fa-1",
    title: "Grade 10 Mathematics",
    desc: "Complete O/L syllabus coverage with continuous assessments and past paper practice.",
    labels: ["Sinhala Medium", "English Medium"],
    categories: ["physical", "group", "online"],
  },
  {
    icon: "fa-1",
    title: "Grade 11 Mathematics",
    desc: "Intensive O/L preparation — revision, model papers and proven result-driven strategies.",
    labels: ["Sinhala Medium", "English Medium"],
    categories: ["physical", "group", "online", "individual"],
  },
  {
    icon: "fa-rotate",
    title: "O/L Mathematics Revision",
    desc: "Focused revision program covering the entire syllabus with rapid-fire paper discussions.",
    labels: ["Sinhala Medium", "English Medium"],
    categories: ["physical", "group", "online", "individual"],
  },
  {
    icon: "fa-infinity",
    title: "A/L Combined Mathematics",
    desc: "Guidance for Advanced Level Combined Mathematics — pure, applied and past paper mastery.",
    labels: ["Sinhala Medium", "English Medium"],
    categories: ["physical", "individual", "online", "group"],
  },
];

/* --- Timetable rows --- */
const TIMETABLE = [
  { grade: "Grade 6",  day: "Monday",    time: "3:00 PM – 5:00 PM",  location: "MathsHub Hall, Kandy", medium: "Sinhala", mode: "Physical" },
  { grade: "Grade 7",  day: "Monday",    time: "5:30 PM – 7:30 PM",  location: "MathsHub Hall, Kandy", medium: "English", mode: "Physical" },
  { grade: "Grade 8",  day: "Tuesday",   time: "3:00 PM – 5:00 PM",  location: "Zoom Online Class",    medium: "Sinhala", mode: "Online" },
  { grade: "Grade 9",  day: "Tuesday",   time: "5:30 PM – 7:30 PM",  location: "MathsHub Hall, Kandy", medium: "English", mode: "Physical" },
  { grade: "Grade 10", day: "Wednesday", time: "2:30 PM – 4:30 PM",  location: "MathsHub Hall, Kandy", medium: "Sinhala", mode: "Physical" },
  { grade: "Grade 10", day: "Thursday",  time: "6:00 PM – 8:00 PM",  location: "Zoom Online Class",    medium: "English", mode: "Online" },
  { grade: "Grade 11", day: "Wednesday", time: "5:00 PM – 7:00 PM",  location: "MathsHub Hall, Kandy", medium: "Sinhala", mode: "Physical" },
  { grade: "Grade 11", day: "Friday",    time: "6:00 PM – 8:00 PM",  location: "Zoom Online Class",    medium: "English", mode: "Online" },
  { grade: "O/L Revision", day: "Saturday", time: "8:00 AM – 11:00 AM", location: "MathsHub Hall, Kandy", medium: "Sinhala", mode: "Physical" },
  { grade: "O/L Revision", day: "Saturday", time: "12:00 PM – 3:00 PM", location: "Zoom Online Class", medium: "English", mode: "Online" },
  { grade: "A/L Combined Maths", day: "Sunday", time: "8:00 AM – 12:00 PM", location: "MathsHub Hall, Kandy", medium: "Sinhala", mode: "Physical" },
  { grade: "A/L Combined Maths", day: "Sunday", time: "1:00 PM – 4:00 PM",  location: "Zoom Online Class",    medium: "English", mode: "Online" },
];

/* --- Gallery images --- */
const GALLERY = [
  { src: "images/gallery/g1.png", caption: "Classroom Teaching — Grade 11 Group Class" },
  { src: "images/gallery/g2.png", caption: "O/L Mathematics Seminar 2025" },
  { src: "images/gallery/g3.png", caption: "Student Activity — Maths Quiz Competition" },
  { src: "images/gallery/g4.png", caption: "Mathematics Workshop — Geometry in Action" },
  { src: "images/gallery/g5.png", caption: "Special Revision Program — Grade 11" },
  { src: "images/gallery/g6.png", caption: "Online Class Session via Zoom" },
  { src: "images/gallery/g7.png", caption: "A/L Combined Mathematics Discussion" },
  { src: "images/gallery/g8.png", caption: "Award Ceremony — Best Performers" },
];

/* ============================================================
   2. HEADER, NAVIGATION & MOBILE MENU
   ============================================================ */
const header = document.getElementById("header");
const navMenu = document.getElementById("nav-menu");
const navToggle = document.getElementById("nav-toggle");
const navLinks = document.querySelectorAll(".nav__link");

/* Sticky header shadow on scroll */
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 40);
  backToTop.classList.toggle("show", window.scrollY > 500);
}, { passive: true });

/* Mobile hamburger menu */
navToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  document.body.classList.toggle("menu-open", isOpen);
  navToggle.innerHTML = isOpen
    ? '<i class="fa-solid fa-xmark"></i>'
    : '<i class="fa-solid fa-bars"></i>';
  navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

/* Close the mobile menu when a link is clicked */
navLinks.forEach((link) =>
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    document.body.classList.remove("menu-open");
    navToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
  })
);

/* Active link highlighting on scroll (scrollspy) */
const sections = document.querySelectorAll("section[id]");
window.addEventListener("scroll", () => {
  const pos = window.scrollY + 120;
  sections.forEach((sec) => {
    if (pos >= sec.offsetTop && pos < sec.offsetTop + sec.offsetHeight) {
      navLinks.forEach((l) => l.classList.remove("active-link"));
      const active = document.querySelector(`.nav__link[href="#${sec.id}"]`);
      if (active) active.classList.add("active-link");
    }
  });
}, { passive: true });

/* ============================================================
   3. DARK / LIGHT MODE TOGGLE (persisted in localStorage)
   ============================================================ */
const themeToggle = document.getElementById("theme-toggle");
const applyTheme = (dark) => {
  document.body.classList.toggle("dark", dark);
  themeToggle.innerHTML = dark
    ? '<i class="fa-solid fa-sun"></i>'
    : '<i class="fa-solid fa-moon"></i>';
};
applyTheme(localStorage.getItem("mathshub-theme") === "dark");
themeToggle.addEventListener("click", () => {
  const dark = !document.body.classList.contains("dark");
  applyTheme(dark);
  localStorage.setItem("mathshub-theme", dark ? "dark" : "light");
});

/* ============================================================
   4. ANIMATED STATISTIC COUNTERS
   ============================================================ */
const counters = document.querySelectorAll(".counter");
let countersStarted = false;

function animateCounters() {
  counters.forEach((counter) => {
    const target = +counter.dataset.target;
    const duration = 1600;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      /* ease-out cubic for a natural feel */
      counter.textContent = Math.round(target * (1 - Math.pow(1 - progress, 3)));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}

/* ============================================================
   5. SCROLL REVEAL ANIMATIONS
   ============================================================ */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      /* start counters when the stats section becomes visible */
      if (entry.target.closest("#stats") && !countersStarted) {
        countersStarted = true;
        animateCounters();
      }
      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

/* ============================================================
   6. CLASS CARDS + CATEGORY FILTERING
   ============================================================ */
const classCardsEl = document.getElementById("class-cards");

function renderClassCards() {
  classCardsEl.innerHTML = CLASSES.map(
    (c) => `
    <article class="class-card reveal visible" data-categories="${c.categories.join(" ")}">
      <div class="class-card__icon"><i class="fa-solid ${c.icon}"></i></div>
      <h3>${c.title}</h3>
      <p>${c.desc}</p>
      <div class="class-card__labels">
        ${c.labels.map((l, i) => `<span class="${i === 0 ? "si" : ""}">${l}</span>`).join("")}
      </div>
      <a href="#timetable" class="btn btn--ghost">Learn More <i class="fa-solid fa-arrow-right"></i></a>
    </article>`
  ).join("");
}
renderClassCards();

document.getElementById("class-tabs").addEventListener("click", (e) => {
  const tab = e.target.closest(".filter-tab");
  if (!tab) return;
  document.querySelectorAll(".filter-tab").forEach((t) => t.classList.remove("active"));
  tab.classList.add("active");
  const filter = tab.dataset.filter;
  document.querySelectorAll(".class-card").forEach((card) => {
    const match = filter === "all" || card.dataset.categories.includes(filter);
    card.classList.toggle("hide", !match);
  });
});

/* ============================================================
   7. TIMETABLE — rendering + filters (edit TIMETABLE above)
   ============================================================ */
const timetableBody = document.getElementById("timetable-body");
const timetableEmpty = document.getElementById("timetable-empty");
const gradeFilter = document.getElementById("filter-grade");
const mediumFilter = document.getElementById("filter-medium");
const modeFilter = document.getElementById("filter-mode");

/* Populate the grade filter from data (sorted) */
[...new Set(TIMETABLE.map((r) => r.grade))]
  .sort()
  .forEach((g) => {
    const opt = document.createElement("option");
    opt.value = g;
    opt.textContent = g;
    gradeFilter.appendChild(opt);
  });

function mediumPill(m) {
  return `<span class="pill ${m === "Sinhala" ? "pill--sinhala" : "pill--english"}">${m} Medium</span>`;
}
function modePill(mode) {
  return `<span class="pill ${mode === "Physical" ? "pill--physical" : "pill--online"}">${mode}</span>`;
}

function renderTimetable() {
  const g = gradeFilter.value, m = mediumFilter.value, md = modeFilter.value;
  const rows = TIMETABLE.filter(
    (r) =>
      (g === "all" || r.grade === g) &&
      (m === "all" || r.medium === m) &&
      (md === "all" || r.mode === md)
  );
  timetableBody.innerHTML = rows
    .map(
      (r) => `
    <tr>
      <td><strong>${r.grade}</strong></td>
      <td>${r.day}</td>
      <td>${r.time}</td>
      <td>${r.location}</td>
      <td>${mediumPill(r.medium)}</td>
      <td>${modePill(r.mode)}</td>
    </tr>`
    )
    .join("");
  timetableEmpty.hidden = rows.length > 0;
}
[gradeFilter, mediumFilter, modeFilter].forEach((el) =>
  el.addEventListener("change", renderTimetable)
);
renderTimetable();

/* ============================================================
   8. GALLERY + LIGHTBOX
   ============================================================ */
const galleryGrid = document.getElementById("gallery-grid");
galleryGrid.innerHTML = GALLERY.map(
  (g, i) => `
  <figure class="gallery__item reveal visible" data-index="${i}">
    <img src="${g.src}" alt="${g.caption}" loading="lazy" />
    <figcaption>${g.caption}</figcaption>
  </figure>`
).join("");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
let currentImage = 0;

function openLightbox(index) {
  currentImage = index;
  updateLightbox();
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
}
function closeLightbox() {
  lightbox.hidden = true;
  document.body.style.overflow = "";
}
function updateLightbox() {
  const item = GALLERY[currentImage];
  lightboxImg.src = item.src;
  lightboxImg.alt = item.caption;
  lightboxCaption.textContent = `${currentImage + 1} / ${GALLERY.length} — ${item.caption}`;
}
function stepLightbox(dir) {
  currentImage = (currentImage + dir + GALLERY.length) % GALLERY.length;
  updateLightbox();
}

galleryGrid.addEventListener("click", (e) => {
  const item = e.target.closest(".gallery__item");
  if (item) openLightbox(+item.dataset.index);
});
document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
document.getElementById("lightbox-prev").addEventListener("click", () => stepLightbox(-1));
document.getElementById("lightbox-next").addEventListener("click", () => stepLightbox(1));
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", (e) => {
  if (lightbox.hidden) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") stepLightbox(-1);
  if (e.key === "ArrowRight") stepLightbox(1);
});

/* ============================================================
   9. CONTACT FORM VALIDATION
   ============================================================ */
const form = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

const validators = {
  name:    (v) => v.trim().length >= 2        || "Please enter your name (at least 2 characters).",
  phone:   (v) => /^(\+94|0)?7\d{8}$/.test(v.replace(/[\s-]/g, "")) || "Please enter a valid Sri Lankan phone number (e.g. 07X XXX XXXX).",
  grade:   (v) => v !== ""                    || "Please select your grade.",
  medium:  (v) => v !== ""                    || "Please select a medium.",
  message: (v) => v.trim().length >= 10      || "Please write a short message (at least 10 characters).",
};

function validateField(input) {
  const group = input.closest(".form__group");
  const errorEl = group.querySelector(".form__error");
  const result = validators[input.name](input.value);
  if (result === true) {
    group.classList.remove("invalid");
    errorEl.textContent = "";
    return true;
  }
  group.classList.add("invalid");
  errorEl.textContent = result;
  return false;
}

/* Validate on blur and on input after first error */
form.querySelectorAll("input, select, textarea").forEach((input) => {
  input.addEventListener("blur", () => validateField(input));
  input.addEventListener("input", () => {
    if (input.closest(".form__group").classList.contains("invalid")) validateField(input);
  });
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const inputs = [...form.querySelectorAll("input, select, textarea")];
  const allValid = inputs.map(validateField).every(Boolean);
  if (!allValid) {
    formStatus.textContent = "Please fix the highlighted fields and try again.";
    formStatus.className = "form__status error";
    return;
  }
  /* No backend — open WhatsApp with the form details prefilled */
  const data = Object.fromEntries(new FormData(form).entries());
  const text = encodeURIComponent(
    `Hello MathsHub! I'm ${data.name} (Grade: ${data.grade}, ${data.medium}). ${data.message} — Please contact me at ${data.phone}.`
  );
  window.open(`https://wa.me/94763207266?text=${text}`, "_blank", "noopener");
  formStatus.textContent = "Message prepared! We've opened WhatsApp so you can send it directly to the tutor.";
  formStatus.className = "form__status success";
  form.reset();
});

/* ============================================================
   10. BACK-TO-TOP BUTTON & FOOTER YEAR
   ============================================================ */
const backToTop = document.getElementById("back-to-top");
backToTop.addEventListener("click", () =>
  window.scrollTo({ top: 0, behavior: "smooth" })
);
document.getElementById("year").textContent = new Date().getFullYear();
