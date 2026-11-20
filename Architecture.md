# W3 Lalit Portfolio — System Architecture

**Version:** 2.0 (Multi-Page Professional Edition)  
**Author:** Lalit Saini (W3 Lalit)  
**Status:** Architecture Blueprint  

---

## 1. Project Overview & Identity
- **Brand:** W3 Lalit / W3 Lalit Saini
- **Positioning:** Full Stack Web Developer & Systems Engineer
- **Core Tech Stack:** React.js, Next.js, Node.js, Express.js, MongoDB, JavaScript, Tailwind CSS, GSAP
- **Primary Objective:** High-impact client acquisition, technical authority, and professional branding for engineering roles and freelance contracts.

---

## 2. Technical Stack & Deployment Architecture

```
+-----------------------------------------------------------------------------------+
|                                  CLIENT (BROWSER)                                  |
|   HTML5 Semantic Shell  *  Modern CSS3 (Design Tokens)  *  ES6+ Modular JavaScript |
|          GSAP 3 & ScrollTrigger Animations  *  Lenis Smooth Scrolling              |
+-----------------------------------------+-----------------------------------------+
                                          |
                      +-------------------+-------------------+
                      |                                       |
                      v                                       v
        +----------------------------+         +-------------------------------+
        |    STATIC MULTI-PAGE CDN   |         |      BACKEND API (OPTIONAL)   |
        |      Vercel Edge Network   |         |      Node.js / Express Server |
        |  cleanUrls: true           |         |      MongoDB Database         |
        |  Route rewrites for slugs  |         |      Formspree Fallback       |
        +----------------------------+         +-------------------------------+
```

### Why Multi-Page Architecture with Clean Routing?
1. **Direct URL Access & Refresh:** Every route (`/`, `/about`, `/projects`, `/projects/:slug`, `/skills`, `/experience`, `/services`, `/testimonials`, `/contact`) resolves directly without client-side blank screen flashes or 404 reload issues.
2. **Superior SEO & Crawlability:** Dedicated meta tags, OpenGraph data, Canonical URLs, and Schema.org JSON-LD structured data on each page.
3. **Instant Initial Load (No Heavy Bundle):** Zero megabyte JavaScript framework bundle download; initial paint happens in milliseconds.
4. **Vercel Clean URLs & Rewrites:** Configured in `vercel.json` to handle clean URLs (`cleanUrls: true`) and dynamic project slug routing (`/projects/:slug` -> `/project-detail.html?slug=:slug`).

---

## 3. Directory & File Structure

```
d:\5. SAAS\W3Lalit\
│
├── index.html                   # 1. Home Page (/)
├── about.html                   # 2. About Me Page (/about)
├── projects.html                # 3. Projects Showcase (/projects)
├── project-detail.html          # 4. Reusable Dynamic Project Detail (/projects/:slug)
├── skills.html                  # 5. Technical Capabilities (/skills)
├── experience.html              # 6. Experience & Education Timeline (/experience)
├── services.html                # 7. Services & Solutions (/services)
├── testimonials.html            # 8. Client Testimonials (/testimonials)
├── contact.html                 # 9. Contact & Inquiry (/contact)
├── 404.html                     # 10. Custom Branded 404 Error Page (*)
│
├── style.css                    # Unified CSS Design Tokens, Themes & Layouts
├── script.js                    # Legacy master script maintained for compatibility
│
├── assets/
│   ├── js/
│   │   ├── theme.js             # Dark / Light Theme Manager (localStorage persistent)
│   │   ├── nav.js               # Responsive Navbar, Active Links, Drawer & Back-to-Top
│   │   ├── projects-data.js     # Centralized Project Knowledge Base (10 genuine projects)
│   │   ├── projects.js          # Search, Category Filters, Tag Filters, View Toggle
│   │   ├── project-detail.js    # Slug parser, Gallery Lightbox, Next/Prev navigation
│   │   ├── testimonials.js      # Single-slide Carousel, Touch/Swipe, Autoplay
│   │   ├── contact.js           # Form validation, Backend / Formspree AJAX handler
│   │   ├── toast.js             # Toast notifications system
│   │   └── main.js              # Global initialization, copy-to-clipboard, scroll progress
│   │
│   ├── images/
│   │   ├── avatars/             # Client and personal avatars
│   │   ├── projects/            # Real project screenshots
│   │   ├── logos/               # Brand logos and technical vectors
│   │   ├── logo.ico             # Brand favicon
│   │   └── og-ab.jpg            # Open Graph social preview
│
├── Backend/                     # Express.js REST API
│   ├── controllers/             # Contact, auth, admin, newsletter controllers
│   ├── models/                  # Mongoose schemas
│   ├── routes/                  # Express router definitions
│   ├── middleware/              # Admin auth middleware
│   ├── app.js                   # Server entry point
│   ├── package.json             # Backend dependencies
│   └── .env                     # Protected environment variables
│
├── w3lalitsaini/                # Git-tracked repository mirror (origin/main)
├── .gitignore                   # Multi-layered secret and cache protection
├── robots.txt                   # Search crawler directives
├── sitemap.xml                  # Full multi-page XML sitemap
├── vercel.json                  # Deployment rewrites and routing rules
└── package.json                 # Project build script and metadata
```

---

## 4. Data Flow & State Management

1. **Theme State:** Stored in `localStorage.getItem('theme')` with fallback to `window.matchMedia('(prefers-color-scheme: dark)')`. Applied via `data-theme="dark|light"` attribute on `<html>` for instant, non-flashing CSS variable switching.
2. **Project Data:** Decoupled into `assets/js/projects-data.js`. Read by `projects.html` for filtering/searching and by `project-detail.html` for deep-dive case studies.
3. **Form Submissions:** Contact form submits to Formspree endpoint with optional switch to local/deployed Express Backend (`/contact`).
4. **Toast Notification System:** Dispatched via custom event `showToast({ type, message })` or `window.showToast()`.

---

## 5. Security & Privacy Safeguards
- No private API keys or database connection URIs embedded in client-side code.
- Forms protected against automated bot submissions with honeypot fields.
- Sanitized inner text output to prevent XSS.
- Strict `.gitignore` protecting `Backend/.env` and `node_modules/`.
