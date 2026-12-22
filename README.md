# MathsHub — Premium Mathematics Education Website

A modern, responsive, single-page educational website for **MathsHub** — Mathematics tuition by
**Chathura Lakshan Gamage**, B.Sc. (Mathematics), University of Peradeniya, Sri Lanka.

> *"A හීනයට පණ දෙන්න..."*

## Features

- **Hero section** with animated mathematics formulas, tutor intro and CTAs
- **Animated statistics counters** (teaching experience, grades, mediums)
- **About the Tutor** profile with qualifications and motivational message
- **Classes & Courses** — 8 class cards with category filtering
  (Physical / Online / Individual / Group)
- **Interactive timetable** with filters for grade, medium and class mode
- **Online Learning** section with features and a live-class mockup
- **Results & Achievements** — student result cards and testimonials
- **Gallery** with keyboard-navigable lightbox (arrows / Esc)
- **Contact** — click-to-call, WhatsApp button, validated contact form
  (submits via WhatsApp), Google Maps embed and social links
- **Extras** — sticky navigation, mobile hamburger menu, dark/light mode
  (persisted), scroll-reveal animations, floating WhatsApp & back-to-top
  buttons, SEO meta tags, fully responsive

## How to Run

Simply open `index.html` in any modern browser — no build step, no server required.
An internet connection is recommended (Google Fonts, Font Awesome and the map load from CDNs).

## Project Structure

    MathsHub/
    ├── index.html          # Single-page site (all sections)
    ├── css/
    │   └── style.css       # Full design system + responsive rules
    ├── js/
    │   └── script.js       # All interactivity + editable data arrays
    ├── images/
    │   ├── logo.png        # Brand logo (replace freely)
    │   ├── tutor.jpg       # Tutor photo placeholder — REPLACE with a real photo
    │   ├── students/         # Avatar placeholders for testimonials
    │   └── gallery/        # Gallery placeholders — REPLACE with real photos
    └── README.md

## Customizing

All dynamic content lives at the **top of `js/script.js`**:

| Array        | What it controls                                   |
|--------------|----------------------------------------------------|
| `CLASSES`    | Class cards (title, description, labels, categories) |
| `TIMETABLE`  | Timetable rows (grade, day, time, location, medium, mode) |
| `GALLERY`    | Gallery images and captions                        |

**Contact info / phone number:** search for `94763207266` across `index.html` and
`js/script.js` to update it everywhere (call links, WhatsApp links, form submit).

**Colors & theme:** edit the CSS custom properties in `:root` at the top of
`css/style.css`.

**Placeholder images:** files in `images/` are labelled placeholders — drop in real
photos using the same filenames to update the site instantly.

## Tech

- HTML5, CSS3 (custom properties, grid, animations), Vanilla JavaScript (ES6)
- Google Fonts: Poppins + Noto Sans Sinhala
- Font Awesome 6 (CDN)
- No frameworks, no build tools.

---

&copy; MathsHub — Chathura Lakshan Gamage. All rights reserved.
