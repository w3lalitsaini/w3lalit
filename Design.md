# W3 Lalit Portfolio — Design System Specification

**Visual Direction:** Premium Editorial + Modern Developer Portfolio  
**Target Atmosphere:** High-craft, architectural restraint, polished, responsive, and focused.  

---

## 1. Color Palette & Theming (CSS Variables)

The website supports a dual-theme architecture: **Light Theme** (clean editorial canvas) and **Dark Theme** (deep slate/graphite with vibrant blue & violet accents).

### Light Theme Tokens (`:root` / `[data-theme="light"]`)
```css
--color-primary: #2563eb;               /* Modern Royal Blue */
--color-primary-dark: #1d4ed8;
--color-primary-light: #eff6ff;
--color-primary-subtle: rgba(37, 99, 235, 0.08);

--color-secondary: #6366f1;             /* Modern Violet */
--color-secondary-light: #eef2ff;

--color-background: #fbfbfe;            /* Clean Warm White Canvas */
--color-surface: #ffffff;               /* Pure White Cards */
--color-surface-container: #f4f6fb;     /* Subtle Raised Surface */
--color-surface-container-high: #eaeef6;

--color-on-background: #0f172a;         /* High Contrast Slate (900) */
--color-on-surface: #0f172a;
--color-on-surface-variant: #475569;   /* Slate (600) for Body Copy */
--color-outline: #64748b;               /* Slate (500) for Muted Info */
--color-outline-variant: #e2e8f0;       /* Border dividers */
--color-border-hairline: rgba(15, 23, 42, 0.08);
--color-border-hover: rgba(37, 99, 235, 0.28);

--shadow-xs: 0 1px 2px rgba(15, 23, 42, 0.04);
--shadow-sm: 0 1px 3px rgba(15, 23, 42, 0.06), 0 1px 2px rgba(15, 23, 42, 0.03);
--shadow-md: 0 4px 14px -2px rgba(15, 23, 42, 0.06), 0 2px 6px -1px rgba(15, 23, 42, 0.03);
--shadow-lg: 0 10px 25px -4px rgba(15, 23, 42, 0.08), 0 4px 10px -2px rgba(15, 23, 42, 0.04);
```

### Dark Theme Tokens (`[data-theme="dark"]`)
```css
--color-primary: #3b82f6;               /* Luminous Blue Accent */
--color-primary-dark: #2563eb;
--color-primary-light: rgba(59, 130, 246, 0.15);
--color-primary-subtle: rgba(59, 130, 246, 0.1);

--color-secondary: #818cf8;             /* Bright Violet Accent */
--color-secondary-light: rgba(129, 140, 248, 0.15);

--color-background: #090d16;            /* Deep Graphite Canvas */
--color-surface: #111726;               /* Dark Slate Card Surface */
--color-surface-container: #172033;     /* Raised Element Surface */
--color-surface-container-high: #1e2942;

--color-on-background: #f8fafc;         /* Crisp Light Slate Text */
--color-on-surface: #f8fafc;
--color-on-surface-variant: #94a3b8;   /* Light Slate Muted Copy */
--color-outline: #64748b;
--color-outline-variant: #1e293b;
--color-border-hairline: rgba(255, 255, 255, 0.08);
--color-border-hover: rgba(59, 130, 246, 0.4);

--shadow-xs: 0 1px 2px rgba(0, 0, 0, 0.3);
--shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.4);
--shadow-md: 0 4px 14px -2px rgba(0, 0, 0, 0.5);
--shadow-lg: 0 10px 25px -4px rgba(0, 0, 0, 0.6);
```

---

## 2. Typography Hierarchy

| Role | Font Family | Weight | Size (Desktop) | Size (Mobile) | Line Height |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display (H1)** | `Manrope` | 800 (Extra Bold) | `clamp(2.35rem, 4.8vw, 3.5rem)` | `2.15rem` | 1.12 |
| **Section Headings (H2)**| `Manrope` | 700 (Bold) | `clamp(1.65rem, 2.8vw, 2.15rem)`| `1.45rem` | 1.24 |
| **Card Titles (H3)** | `Manrope` | 600 (Semi-Bold) | `1.15rem – 1.25rem` | `1.05rem` | 1.3 |
| **Subheadings (H4)** | `Manrope` | 600 | `0.9375rem – 1rem` | `0.9375rem` | 1.4 |
| **Body Large (Lead)** | `Inter` | 400 | `1rem` (16px) | `0.9375rem` | 1.6 |
| **Body Regular** | `Inter` | 400 | `0.9375rem` (15px) | `0.875rem` | 1.55 |
| **Body Small** | `Inter` | 400 / 500 | `0.8125rem` (13px) | `0.8125rem` | 1.5 |
| **Technical Labels** | `JetBrains Mono` | 600 | `0.75rem` (12px) | `0.6875rem` | 1.4 |
| **Badges / Micro Tags** | `JetBrains Mono` | 500 / 600 | `0.6875rem` (11px) | `0.625rem` | 1.3 |

---

## 3. Compact Spacing System

- **Desktop (>= 1025px):**
  - Section vertical gap: `68px` (compact, eliminates excessive empty space)
  - Container maximum width: `1220px` (architectural focus)
  - Card inner padding: `20px`
  - Grid gutters: `18px – 20px`
  - Paragraph spacing: `10px – 14px`
- **Tablet (769px – 1024px):**
  - Section vertical gap: `52px`
  - Container padding: `24px`
  - Card inner padding: `16px`
  - Grid gutters: `16px`
- **Mobile (<= 768px):**
  - Section vertical gap: `40px`
  - Container padding: `16px`
  - Card inner padding: `14px`
  - Grid gutters: `14px`

---

## 4. Key Component Specs

### 4.1 Sticky Navigation Bar
- Fixed height: `60px`
- Glassmorphism backdrop blur: `12px`
- Logo: `[W3LALIT.DEV]` with bracket accents
- Navigation links: Home, About, Projects, Skills, Experience, Services, Testimonials, Contact
- Active link underline / pill indicator
- Integrated Theme Switcher button (Sun / Moon icon with smooth rotation)
- Contact CTA button (`Let's Talk`)
- Mobile animated hamburger toggle with accessibility attributes

### 4.2 Project Cards (Grid & List View)
- Media container: `16:10` aspect ratio with subtle zoom on card hover
- Live status pill indicator with glowing pulse ring
- Compact technology badges (JetBrains Mono)
- Title hierarchy and concise description
- External live demo button + GitHub link + Detail case study trigger

### 4.3 Testimonial Carousel
- Single active card focus
- Large decorative quotation mark
- 5-star rating (`★★★★★`) in warm amber
- Client avatar in 44px circle with hairline border
- Dynamic slide counter (`01 / 04`)
- Pagination dot pills that expand on the active item
- Previous and Next navigation buttons with keyboard arrow support and touch-swipe detection

### 4.4 Form Controls
- Clean border-bottom input fields with active focus highlight
- Responsive 2-column layout collapsing to 1-column on mobile
- Live validation error messages
- Status indicator pill with loading spinner and success confirmations
