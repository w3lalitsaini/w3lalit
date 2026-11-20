# W3 Lalit Portfolio — Strict Development & Quality Rules

All engineering activities on the W3 Lalit Portfolio must strictly adhere to these 12 immutable principles:

---

## 1. Preserve Genuine Identity & Content
- Never invent clients, testimonials, company names, ratings, or achievements.
- Preserve all existing project information, live URLs, GitHub repositories, and image assets.
- Flag any placeholder testimonials (e.g., John Doe, Sarah Lee) clearly for review rather than inventing new fictional clients.

## 2. Zero Dead Links or Fake Buttons
- Every visible button, navigation link, filter pill, and CTA must perform its intended action.
- No dummy `href="#"` buttons without event handlers.
- External links must specify `target="_blank"` and `rel="noopener noreferrer"`.

## 3. Standalone Direct Route Independence
- Every page (`/`, `/about`, `/projects`, `/projects/:slug`, `/skills`, `/experience`, `/services`, `/testimonials`, `/contact`, `/404`) must render cleanly upon direct URL entry and hard browser refresh (`Ctrl+F5`).
- Never rely exclusively on single-page hash routing (`#about`) for core navigation.

## 4. Architectural Restraint & Performance
- Zero unnecessary dependencies. Do not install heavy frameworks when modern standards (semantic HTML, CSS custom properties, vanilla ES6 modules) achieve superior speed.
- Avoid performance-heavy blur filters, heavy particle systems, or blocking scripts that degrade mobile FPS.
- Respect `@media (prefers-reduced-motion: reduce)` across all animated elements.

## 5. Security & Credential Protection
- Never expose private API keys, database credentials, or secret tokens in client-side code.
- Form inputs must be sanitized to guard against XSS injection.
- Protect `.env` files in `.gitignore`.

## 6. Design System Consistency
- Use the designated three-font typography stack:
  - **Headings:** `Manrope` (600–800)
  - **Body Copy:** `Inter` (400–500)
  - **Technical Labels & Chips:** `JetBrains Mono` (500–600)
- Maintain the compact spacing scale (Desktop: 60–72px section padding, 18–20px card gap; Mobile: 36–44px section padding).
- Maintain dual-theme support (Light & Dark) using unified CSS variables.

## 7. Responsive Excellence (No Overflow)
- Every layout must be thoroughly tested across all standard viewport widths:
  - Desktop: `1440px`, `1280px`
  - Tablet: `1024px`, `768px`
  - Mobile: `480px`, `375px`
- Zero horizontal overflow (`overflow-x: hidden` with proper max-width constraints).
- Navigation elements and interactive buttons must be easily tap-accessible on mobile screens (minimum 44×44px tap target area).

## 8. Version Control & Git Safety
- Always sync updates with `w3lalitsaini/` (the primary Git repository connected to GitHub).
- Never delete the `.git` folder or overwrite git history.
- Work conservatively.

## 9. Comprehensive Form Handling
- Contact forms must validate client-side before submission.
- Forms must provide explicit feedback states: **Idle**, **Submitting / Loading**, **Success**, and **Error**.
- Include spam honeypot detection.

## 10. Robust SEO & Structured Data
- Every page must contain distinct, accurate `<title>` and `<meta name="description">` tags.
- Open Graph and Twitter Card tags must reference valid absolute/relative asset URLs.
- Maintain `robots.txt` and a complete `sitemap.xml` referencing all routes.
- Include Schema.org JSON-LD structured data for `Person` and `WebSite`.
