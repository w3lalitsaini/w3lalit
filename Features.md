# W3 Lalit Portfolio — Features & Functional Requirements

This document specifies the exact features, functional requirements, and user interactions implemented across all pages of the portfolio.

---

## 1. Page-by-Page Feature Matrix

### 1.1 Home Page (`/`)
- **Hero Section:**
  - Animated role text badge ("Full-Stack Web Developer & Systems Engineer").
  - Primary headline: "Building Digital Products That Matter." with subtle gradient text.
  - Live availability badge with pulsing indicator ("AVAILABLE FOR HIRE — WORLDWIDE & LOCAL").
  - Quick action buttons ("Explore Work" -> `/projects`, "Get In Touch" -> `/contact").
  - Interactive technology stack ticker pills.
- **Impact & Statistics Strip:**
  - Animated count-up metrics: `20+` Projects, `10+` Happy Clients, `4+` Years Experience, `100%` Satisfaction.
- **Curated Projects Showcase:**
  - 4 featured top-tier projects with live previews and detail links.
  - "View All Projects" CTA navigating to `/projects`.
- **Core Capabilities Preview:**
  - Bento-grid preview highlighting Frontend, Backend, Database, and Cloud engineering.
- **Testimonial Carousel Preview:**
  - Single-card interactive review with navigation controls.
- **High-Conversion Contact Banner:**
  - Direct inquiry CTA with copy-to-clipboard email.

### 1.2 About Page (`/about`)
- **Personal & Professional Bio:**
  - Comprehensive introduction highlighting Lalit Saini's education (Master of Computer Applications - MCA).
  - Career journey from frontend development to full-stack cloud and SaaS architectures.
- **Development Philosophy:**
  - Architectural restraint, performance-first engineering, and human-centric UI/UX.
- **Downloadable Resume / CV:**
  - Clean resume download interaction.
- **Personal Interests & Tech Culture:**
  - Open source contributions, system design, technical writing, and continuous learning.
- **Key Facts & Profile Matrix:**
  - Quick-reference technical profile table.

### 1.3 Projects Page (`/projects`)
- **Real-Time Project Search:**
  - Instant client-side search filtering projects by name, description, and technologies.
- **Multi-Category Filters:**
  - Filter pills: `All`, `SaaS`, `E-Commerce`, `Web Apps`.
- **Technology Tag Filters:**
  - Filter by specific tech: `React`, `Next.js`, `Node.js`, `Tailwind CSS`, `MongoDB`, `GSAP`.
- **View Toggle:**
  - Grid View (2-column visual showcase) vs List View (compact technical rundown).
- **Project Card Interactions:**
  - Hover zoom on screenshot.
  - Direct external link ("Visit Website").
  - "Case Study" button opening dedicated `/projects/:slug` or detail view.
  - "Copy Link" button to copy project URL directly to clipboard with toast confirmation.
  - Empty state message when search/filters return zero matches.

### 1.4 Project Details Dynamic Page (`/projects/:slug` & `project-detail.html`)
- **Centralized Data Integration:**
  - Dynamically populates based on the URL slug query (`?slug=atoz-movies` or `/projects/atoz-movies`).
- **Comprehensive Project Breakdown:**
  - Project Title, Tagline, Category badge, and Completion date.
  - Hero image with interactive click-to-zoom Lightbox.
  - Technology stack chip badges.
  - Overview and Problem Statement.
  - Key Engineered Features (bulleted breakdown).
  - Technical Challenges & Architectural Solutions.
  - Live Demo Link + GitHub Repository Link (when open-source).
- **Sequential Navigation:**
  - Previous Project and Next Project cards with thumbnail previews.
- **Fallback Handling:**
  - Gracefully redirects or displays friendly message if an invalid slug is requested.

### 1.5 Skills Page (`/skills`)
- **Categorized Technical Arsenal:**
  - **Frontend Engineering:** React.js, Next.js, JavaScript (ES6+), TypeScript, Tailwind CSS, GSAP, HTML5, CSS3, Responsive Design.
  - **Backend & APIs:** Node.js, Express.js, RESTful APIs, GraphQL, Authentication (JWT / OAuth), WebSockets.
  - **Database & Storage:** MongoDB, PostgreSQL, Mongoose ORM, Prisma, Redis, Cloudinary.
  - **DevOps, Cloud & Tooling:** Git / GitHub, Vercel, Postman, CI/CD, Core Web Vitals, SEO Optimization.
- **Interactive Tech Cards:**
  - Detailed description of how Lalit applies each technology in production.
  - Associated project links (e.g., clicking Next.js shows Univ Result; clicking React shows Atoz Movies, Shayam Cafe, Resume Builder).
- **Honest Expertise Framing:**
  - No fake percentage progress bars or arbitrary "95% expert" graphics.

### 1.6 Experience & Education Page (`/experience`)
- **Interactive Timeline:**
  - Master of Computer Applications (MCA) and Computer Science academic background.
  - Freelance Full-Stack Developer & Independent Product Builder experience.
  - SaaS development and client collaborations worldwide.
- **Role Breakdown:**
  - Clear bulleted list of responsibilities, system architectures, and conversion results.
- **Verified Credentials & Certifications:**
  - Supported academic and technical certifications.

### 1.7 Services Page (`/services`)
- **Professional Services Offered:**
  1. Full-Stack Web Application Development (SaaS, Custom Portals, Dashboards).
  2. Business & Portfolio Website Development.
  3. Modern E-Commerce Platforms (Catalog, Cart, Payment gateways).
  4. Website Redesign & Modernization (Performance, Accessibility, Mobile UI).
  5. Speed Optimization & SEO Auditing (Core Web Vitals, Schema markup).
  6. API Engineering & Backend Architecture (Secure REST/GraphQL services).
- **Service Process Workflow:**
  - Step-by-step methodology: Discover -> Architect -> Develop -> Test -> Deploy.
- **Transparent Pricing Reference:**
  - Clear Starter, Professional, and Custom enterprise tiers with feature checklist.
- **Dedicated Service CTA:**
  - "Request a Quote" / "Inquire About This Service" deep-linking to contact form with pre-filled scope.

### 1.8 Testimonials Page (`/testimonials`)
- **Featured Carousel:**
  - Single-card slider with quote mark, 5-star rating, client avatar, name, and designation.
  - Touch/swipe detection on mobile.
  - Keyboard arrow key navigation.
  - Autoplay (6s) with pause on hover/focus and tab visibility detection.
- **All Reviews Grid:**
  - Comprehensive collection of testimonials from startup founders, CTOs, and marketing leads.
- **Client Transparency:**
  - Unverified placeholder testimonials clearly flagged for review.

### 1.9 Contact Page (`/contact`)
- **Interactive Multi-Channel Form:**
  - Name, Email, Phone (optional), Project Scope select, and Message fields.
  - Client-side validation with instant visual feedback.
  - Submission handler with loading indicator, success alert, and error fallback.
  - Spam protection with hidden honeypot.
- **Direct Communication Channels:**
  - Click-to-copy email (`Sainilalit2751@gmail.com`) with icon feedback and toast.
  - Direct telephone / WhatsApp link (`+91 98873 74746`).
  - Office location (Sikar, Rajasthan, India).
  - Social profiles: GitHub, LinkedIn, Instagram, Facebook.

### 1.10 Custom 404 Page (`404.html`)
- Branded illustration and clear error notice ("404 - Page Not Found").
- Helpful quick links to Home, Projects, About, and Contact.
- Search shortcut button.

---

## 2. Global Cross-Cutting Features

1. **Persistent Theme Toggle (Dark/Light):**
   - Seamlessly switches CSS custom properties.
   - Saves choice in `localStorage`.
   - Respects user's operating system preferences (`prefers-color-scheme`).
2. **Scroll Progress Indicator:**
   - Subtle progress bar fixed to top of viewport showing reading progress.
3. **Back to Top Button:**
   - Smoothly floats in when scrolled past 400px; returns page to top on click.
4. **Toast Notification System:**
   - Lightweight, non-intrusive notification banner for copy actions and form submissions.
5. **Image Lightbox:**
   - Clicking screenshots opens high-resolution zoom overlay with ESC/backdrop close.
6. **Mobile Navigation Drawer:**
   - Animated slide-out drawer with backdrop blur, keyboard ESC close, and body scroll lock.
7. **Accessibility & Reduced Motion:**
   - Full keyboard focusability (`:focus-visible`).
   - Compliant with `@media (prefers-reduced-motion: reduce)`.
