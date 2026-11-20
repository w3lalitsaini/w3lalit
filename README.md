# Lalit Saini — Full-Stack Web Developer & Systems Engineer Portfolio

> Professional developer portfolio showcasing full-stack SaaS platforms, web applications, and digital engineering solutions built by Lalit Saini (W3 Lalit).

[![Live Portfolio](https://img.shields.io/badge/Live_Site-w3lalitsaini.com-blue?style=flat-square)](https://w3lalitsaini.com)
[![Deployment](https://img.shields.io/badge/Vercel-Deployed-black?style=flat-square&logo=vercel)](https://w3lalitsaini.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg?style=flat-square)](LICENSE)

---

## 🌟 Overview

This portfolio is an editorial-grade, performance-optimized, multi-page website engineered with semantic HTML5, CSS3 Custom Properties, and modular vanilla JavaScript. Designed for sub-second loads, clean typography, full responsiveness, and effortless maintenance without framework bloat.

- **Developer:** Lalit Saini (W3 Lalit / W3 Lalit Saini)
- **Role:** Full-Stack Web Developer & Systems Engineer
- **Academic Foundation:** Master of Computer Applications (MCA), Shekhawati University (2022–2024)
- **Location:** Sikar, Rajasthan, India
- **Core Stack:** React.js, Next.js, Node.js, Express.js, MongoDB, JavaScript (ES6+), Tailwind CSS

---

## 🧭 Multi-Page Architecture & Routes

| Route | Source File | Description |
| :--- | :--- | :--- |
| `/` | `index.html` | Editorial homepage with dynamic typing hero, impact metrics, featured projects, capability bento, and review carousel preview. |
| `/about` | `about.html` | In-depth professional biography, MCA education, 4-tenet engineering philosophy, tech passions, and downloadable resume. |
| `/projects` | `projects.html` | Complete portfolio explorer with real-time search, category filters (SaaS, E-Commerce, Web Apps), stack tag filtering, and Grid/List switcher. |
| `/projects/:slug` | `project-detail.html` | Dynamic case study template driven by URL slug (`?slug=...`), screenshot lightbox, architecture breakdown, challenges, and adjacent project pager. |
| `/skills` | `skills.html` | Categorized technical capabilities matrix with live project mappings (Frontend, Backend, Databases, DevOps & Tooling). |
| `/experience` | `experience.html` | Chronological career timeline covering independent full-stack consulting, verified milestones, academic degrees, and delivery results. |
| `/services` | `services.html` | 6 professional engineering services with deliverables, 5-phase methodology, and transparent engagement models. |
| `/testimonials` | `testimonials.html` | Touch/swipe and keyboard-accessible testimonial carousel + full verified reviews archive. |
| `/contact` | `contact.html` | Validated inquiry form with honeypot spam protection, pre-filled URL scopes (`?scope=...`), copy email helper, and WhatsApp direct link. |
| `*` | `404.html` | Branded 404 error page with quick recovery links. |

---

## 🚀 Key Features

- **Zero-Flash Theme Engine:** Seamless dark/light theme switching with `localStorage` persistence and OS `prefers-color-scheme` synchronization.
- **Editorial Typography System:** Powered by `Manrope` (headings), `Inter` (body copy), and `JetBrains Mono` (code & technical labels).
- **Client-Side Data Architecture:** Centralized projects database (`assets/js/projects-data.js`) populating both the project explorer and individual technical case studies.
- **Clean Vercel Routing:** Custom `vercel.json` rewrite rules supporting clean URLs and dynamic `/projects/:slug` deep links.
- **Comprehensive SEO:** Validated `sitemap.xml`, `robots.txt`, OpenGraph cards, and Person JSON-LD structured data schemas.

---

## 📁 Project Structure

```text
├── assets/
│   ├── images/
│   │   ├── avatars/              # Verified client and profile portraits
│   │   ├── projects/             # High-resolution project screenshots
│   │   ├── logo.ico              # Site favicon
│   │   └── og-ab.jpg             # OpenGraph social share image
│   ├── js/
│   │   ├── theme.js              # Theme switcher (dark/light)
│   │   ├── nav.js                # Navbar, mobile drawer, scroll progress
│   │   ├── main.js               # Lightbox, clipboard helpers, copyright
│   │   ├── projects-data.js      # Central projects data repository
│   │   ├── projects.js           # Explorer search, filter & view toggle
│   │   ├── project-detail.js     # Case study dynamic controller
│   │   ├── testimonials.js       # Touch & keyboard carousel controller
│   │   ├── contact.js            # Form validation & submission
│   │   └── toast.js              # Floating toast notification system
│   └── Lalit_Resume.pdf          # Downloadable curriculum vitae
├── Backend/                      # Node.js/Express API (protected backend)
├── index.html                    # Home page
├── about.html                    # About page
├── projects.html                 # Projects explorer page
├── project-detail.html           # Project case study page
├── skills.html                   # Technical skills matrix page
├── experience.html               # Experience & education timeline page
├── services.html                 # Engineering offerings & pricing page
├── testimonials.html             # Client reviews & carousel page
├── contact.html                  # Inquiries & contact page
├── 404.html                      # Error recovery page
├── style.css                     # Master stylesheet with CSS custom properties
├── vercel.json                   # Deployment rewrites & cleanUrls config
├── sitemap.xml                   # Search engine sitemap
├── robots.txt                    # Search crawler directives
└── package.json                  # Project metadata
```

---

## 🛠️ Local Development & Running

Because the frontend is built entirely on standard static web technologies, no compiler or bundler is required:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/w3lalitsaini/w3lalit.git
   cd w3lalit
   ```

2. **Serve locally:**
   ```bash
   # Using Python
   python -m http.server 3000

   # Or using Node / npx
   npx serve .
   ```

3. **Open browser:** Navigate to `http://localhost:3000`.

---

## 📬 Contact & Inquiries

- **Email:** [Sainilalit2751@gmail.com](mailto:Sainilalit2751@gmail.com)
- **WhatsApp / Phone:** [+91-9887374746](tel:+919887374746)
- **GitHub:** [@w3lalitsaini](https://github.com/w3lalitsaini)
- **LinkedIn:** [w3lalitsaini](https://linkedin.com/in/w3lalitsaini)
