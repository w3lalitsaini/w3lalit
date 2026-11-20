/**
 * W3 LALIT PORTFOLIO — CENTRALIZED PROJECT REPOSITORY
 * Genuine project data, live links, technologies, and technical case studies.
 */

const PROJECTS_DATA = [
  {
    id: "atoz-movies",
    slug: "atoz-movies",
    title: "Atoz Movies",
    subtitle: "SaaS Movie Review & Community Platform",
    category: "saas",
    featured: true,
    date: "2024",
    image: "assets/images/projects/Movie.jpg",
    link: "https://atozmovies.in/",
    github: "https://github.com/w3lalitsaini",
    tags: ["React", "Tailwind CSS", "Node.js", "Express", "REST APIs"],
    summary: "A dynamic movie review and community platform where users explore cinematic releases, read verified editorial reviews, and contribute audience ratings in real time.",
    overview: "Atoz Movies was engineered to bridge the gap between heavy, slow media aggregator sites and fast, mobile-friendly review engines. The application features an instant search index, responsive trailers modal, categorized movie taxonomies, and an optimized content caching strategy for ultra-fast browsing.",
    features: [
      "Instant debounced search across large movie catalog",
      "Dynamic review submission with verified audience ratings",
      "Genre-based categorization and trending sorting",
      "Fully responsive cinematic UI built with Tailwind CSS",
      "RESTful API integration with sub-second response times",
      "Lightweight SEO-optimized movie detail pages"
    ],
    challenges: [
      "Handling rich media thumbnails without impacting Core Web Vitals.",
      "Synchronizing real-time review updates without excessive server load."
    ],
    solutions: [
      "Implemented responsive image delivery with native lazy-loading and blur placeholders.",
      "Architected lightweight REST endpoints with client-side caching to reduce redundant network requests."
    ]
  },
  {
    id: "shayam-cafe",
    slug: "shayam-cafe",
    title: "Shayam Cafe",
    subtitle: "Modern Cafe Menu & Digital Ordering Platform",
    category: "ecommerce",
    featured: true,
    date: "2024",
    image: "assets/images/projects/shayam-cafe.jpg",
    link: "https://shayam-cafe.vercel.app/",
    github: "https://github.com/w3lalitsaini",
    tags: ["React", "Tailwind CSS", "EmailJS", "Cart System", "Local Storage"],
    summary: "A stylish and responsive cafe web application featuring dynamic menu browsing, interactive shopping cart, customer reviews, photo gallery, and instant order dispatch via EmailJS.",
    overview: "Designed for a local dining establishment seeking to replace traditional paper menus with an intuitive contactless ordering portal. The application provides instant item filtering (Beverages, Snacks, Meals), cart state persistence across reloads, and automatic order dispatch to kitchen staff via EmailJS.",
    features: [
      "Categorized interactive digital menu with pricing and dietary badges",
      "Persistent cart state powered by browser storage",
      "Real-time order calculation including taxes and service details",
      "Seamless EmailJS order notification system for kitchen dispatch",
      "Customer testimonials slider and high-resolution photo gallery",
      "One-tap call and WhatsApp reservation integration"
    ],
    challenges: [
      "Ensuring seamless cart persistence during mobile browser tab switching.",
      "Providing real-time order confirmation without a dedicated database server."
    ],
    solutions: [
      "Designed a decoupled React state store synchronized with LocalStorage.",
      "Integrated EmailJS automated email triggers formatted with full itemized receipts."
    ]
  },
  {
    id: "resume-builder",
    slug: "resume-builder",
    title: "Resume Builder SaaS",
    subtitle: "Modern Resume Builder & PDF Generator",
    category: "saas",
    featured: true,
    date: "2024",
    image: "assets/images/projects/resume-builder.jpg",
    link: "https://devfolio-saas.vercel.app/",
    github: "https://github.com/w3lalitsaini",
    tags: ["React", "Tailwind CSS", "Node.js", "html2pdf.js", "State Management"],
    summary: "A professional SaaS application that enables job seekers to create, customize, preview in real time, and download A4-formatted ATS-friendly resumes as high-resolution PDFs.",
    overview: "Resume Builder solves the common formatting frustration faced by applicants. It offers modular section editing (Experience, Education, Skills, Projects, Certifications), live two-column real-time preview, multiple layout themes, and pixel-perfect PDF rendering directly in the client browser.",
    features: [
      "Live dual-pane editor with instant synchronized preview",
      "Modular section reordering, addition, and deletion",
      "High-resolution vector-quality A4 PDF export using html2pdf.js",
      "ATS-compliant typography and layout templates",
      "Local draft auto-saving to prevent data loss",
      "Pre-filled sample templates for quick drafting"
    ],
    challenges: [
      "Preventing layout breaking and page-overflow artifacts during client-side PDF compilation.",
      "Maintaining smooth 60fps typing performance with heavy live DOM re-renders."
    ],
    solutions: [
      "Fine-tuned print CSS page-break rules (`break-inside: avoid`) for seamless multi-page generation.",
      "Employed debounced state updates to insulate typing responsiveness from preview rendering."
    ]
  },
  {
    id: "furniture-house",
    slug: "furniture-house",
    title: "Shekhawati Furniture House",
    subtitle: "Architectural Furniture E-Commerce Platform",
    category: "ecommerce",
    featured: true,
    date: "2023",
    image: "assets/images/projects/Furnture.jpg",
    link: "https://furniture-web-rho-ten.vercel.app/",
    github: "https://github.com/w3lalitsaini",
    tags: ["HTML5", "CSS3", "JavaScript", "E-Commerce", "Responsive UI"],
    summary: "An elegant e-commerce catalog engineered for premium handcrafted architectural furniture, featuring regional heritage designs, smooth catalog filters, and high visual impact.",
    overview: "Crafted to showcase artisanal heritage woodworking from the Shekhawati region of Rajasthan. The platform emphasizes product photography, detailed woodcraft specifications, dimension guides, and direct buyer inquiry flows tailored for custom bespoke orders.",
    features: [
      "Artisanal heritage aesthetic reflecting regional craftsmanship",
      "Product category filtering (Living, Dining, Bedroom, Decor)",
      "High-resolution product image gallery with zoom inspection",
      "Direct WhatsApp and phone quote request integration",
      "Fast, lightweight vanilla architecture with zero dependency overhead",
      "Comprehensive mobile optimization for handheld shoppers"
    ],
    challenges: [
      "Delivering high visual fidelity on mobile devices with constrained data connections.",
      "Facilitating bespoke furniture order negotiations without fixed checkout pricing."
    ],
    solutions: [
      "Optimized imagery with modern responsive picture element standards.",
      "Engineered an itemized inquiry builder that sends complete product specs to WhatsApp."
    ]
  },
  {
    id: "rajasthan-tourism",
    slug: "rajasthan-tourism",
    title: "Rajasthan Tourism",
    subtitle: "Tourism Agency & Package Booking Platform",
    category: "web",
    featured: false,
    date: "2024",
    image: "assets/images/projects/Toursim.jpg",
    link: "https://rajasthan-tourism.vercel.app/",
    github: "https://github.com/w3lalitsaini",
    tags: ["React", "Tailwind CSS", "REST APIs", "Interactive Maps"],
    summary: "A visually captivating tourism web application highlighting regional heritage destinations, curated tour itineraries, interactive location guides, and booking inquiry features.",
    overview: "Built to promote cultural tourism across Jaipur, Udaipur, Jodhpur, and Jaisalmer. The platform combines editorial travel guides, curated day-wise itineraries, customer reviews, and interactive destination cards into a fluid, responsive experience.",
    features: [
      "Destination spotlight cards with historical context and key sights",
      "Curated travel package itineraries with cost and duration estimates",
      "Interactive regional exploration and route planning guides",
      "Instant inquiry and booking request modal dialog",
      "Mobile-friendly navigation with fluid touch interactions",
      "Optimized for high visual immersion and fast load times"
    ],
    challenges: [
      "Structuring multi-day itinerary data into digestible visual timeline components.",
      "Handling heavy high-resolution landscape photography gracefully."
    ],
    solutions: [
      "Developed a custom timeline UI component with expandable day details.",
      "Implemented lazy loading and priority image preloading for critical hero scenes."
    ]
  },
  {
    id: "univ-result",
    slug: "univ-result",
    title: "Univ Result",
    subtitle: "High-Performance Academic & News Blog App",
    category: "web",
    featured: false,
    date: "2024",
    image: "assets/images/projects/3.jpg",
    link: "https://univresult.in/",
    github: "https://github.com/w3lalitsaini",
    tags: ["Next.js", "Tailwind CSS", "MongoDB", "Node.js", "SSR"],
    summary: "A high-performance blog and university result announcement platform built with Next.js and MongoDB, engineered for rapid content delivery and instant search indexing.",
    overview: "Univ Result was engineered to handle high-spike traffic during academic result announcement periods. Using Next.js Server-Side Rendering (SSR) and MongoDB indexing, the application delivers instant page loads, category filters, and live search across thousands of posts.",
    features: [
      "Server-side rendering (SSR) for instant first contentful paint and strong SEO",
      "High-speed database indexing for fast article querying",
      "Category taxonomies (Examinations, Notifications, Results, Guides)",
      "Instant client-side search with keyword highlighting",
      "Clean, ad-friendly, reader-first typography and readability",
      "Dynamic social share triggers and newsletter integration"
    ],
    challenges: [
      "Handling traffic surges during examination announcement dates without database timeouts.",
      "Achieving top-tier Google Core Web Vitals scores for competitive SEO rankings."
    ],
    solutions: [
      "Utilized Next.js incremental caching and lightweight MongoDB projections.",
      "Maintained strict minimal CSS and deferred non-essential scripts."
    ]
  },
  {
    id: "lali-studio",
    slug: "lali-studio",
    title: "Lali Studio",
    subtitle: "Digital Photography Portfolio & Booking System",
    category: "web",
    featured: false,
    date: "2023",
    image: "assets/images/projects/Studio.jpg",
    link: "https://photoghraphy-studio.vercel.app/",
    github: "https://github.com/w3lalitsaini",
    tags: ["HTML5", "CSS3", "JavaScript", "Masonry UI", "Booking Flow"],
    summary: "A sleek, dark-themed portfolio and client booking website for professional photography studios featuring fluid masonry photo galleries, service packages, and inquiry forms.",
    overview: "A portfolio designed for high visual impact, highlighting commercial, wedding, and portrait photography. The site incorporates an interactive masonry gallery with category filters (Weddings, Portraits, Events) and a client consultation booking form.",
    features: [
      "High-impact dark aesthetic emphasizing photographic contrast",
      "Responsive CSS Grid masonry layout with smooth filter transitions",
      "Full-screen image lightbox modal with keyboard navigation",
      "Transparent photography package tiers with feature lists",
      "Direct consultation booking form with date and event selection",
      "Fast, lightweight vanilla architecture with zero lag"
    ],
    challenges: [
      "Creating an authentic masonry gallery without layout jumps during image decoding.",
      "Keeping page load times low despite showcasing dozens of full-bleed photographs."
    ],
    solutions: [
      "Calculated image aspect ratios via CSS to reserve layout dimensions prior to loading.",
      "Employed modern WebP compressed variants and intersection-observer lazy loading."
    ]
  },
  {
    id: "portfolio-website",
    slug: "portfolio-website",
    title: "Personal Portfolio V1",
    subtitle: "Interactive Developer Portfolio & Motion Showcase",
    category: "web",
    featured: false,
    date: "2023",
    image: "assets/images/projects/portfolio2.jpg",
    link: "https://portfolio-v1-eta-ten.vercel.app/",
    github: "https://github.com/w3lalitsaini",
    tags: ["HTML5", "CSS3", "JavaScript", "GSAP", "Micro-Interactions"],
    summary: "An interactive personal developer portfolio showcasing skills, projects, and career milestones with smooth GSAP scroll triggers and modern component micro-interactions.",
    overview: "The initial generation of the W3 Lalit developer portfolio, focusing on creative motion design, smooth scrolling dynamics, and interactive project cards. It established the core visual identity that laid the foundation for the current enterprise platform.",
    features: [
      "GSAP ScrollTrigger animated timeline and section reveals",
      "Interactive project cards with modal previews",
      "Contact form integration and clipboard helpers",
      "Responsive multi-device layout architecture",
      "Interactive skills badges with hover elevation"
    ],
    challenges: [
      "Ensuring animations ran smoothly on low-power mobile devices.",
      "Balancing creative motion with professional legibility."
    ],
    solutions: [
      "Restricted GSAP transforms to GPU-accelerated `transform` and `opacity` properties.",
      "Added `@media (prefers-reduced-motion)` fallbacks for accessible motion compliance."
    ]
  },
  {
    id: "rangilo-rajasthan",
    slug: "rangilo-rajasthan",
    title: "Rangilo Rajasthan",
    subtitle: "Heritage & Tourism Landing Experience",
    category: "web",
    featured: false,
    date: "2023",
    image: "assets/images/projects/Rajastha.jpg",
    link: "https://rajasthan-view.vercel.app/",
    github: "https://github.com/w3lalitsaini",
    tags: ["HTML5", "CSS3", "JavaScript", "GSAP", "Motion Design"],
    summary: "A striking cultural landing page celebrating Rajasthan heritage and tourism with rich imagery, fluid scroll interactions, and conversion-focused travel CTAs.",
    overview: "Built to celebrate the culture, historic forts, folk festivals, and royal architecture of Rajasthan. Employs fluid GSAP transitions, royal color palettes, and engaging storytelling to inspire prospective travelers.",
    features: [
      "Editorial storytelling structure introducing royal heritage destinations",
      "Fluid GSAP entrance effects on scroll",
      "Interactive fort and palace showcase with cultural trivia",
      "High-contrast royal typography and responsive layout",
      "Engaging Call-to-Action sections for customized itinerary planning"
    ],
    challenges: [
      "Creating an immersive cultural aesthetic without visual clutter.",
      "Maintaining high responsiveness on small mobile viewports."
    ],
    solutions: [
      "Balanced rich regional gold and royal blue accents against clean white surfaces.",
      "Refactored grid breakpoints to ensure text cards wrap gracefully on 375px screens."
    ]
  },
  {
    id: "info-blog",
    slug: "info-blog",
    title: "Info Blog App",
    subtitle: "Modern Tech News & Editorial Platform",
    category: "web",
    featured: false,
    date: "2024",
    image: "assets/images/projects/1.jpg",
    link: "https://info.univresult.in/",
    github: "https://github.com/w3lalitsaini",
    tags: ["React", "Node.js", "REST APIs", "Modern UI"],
    summary: "A feature-rich tech and academic news blog built with React, Node.js, and REST APIs, optimized for reading clarity, fast navigation, and user engagement.",
    overview: "Info Blog provides daily technological updates, examination notifications, and developer tutorials. Built with a focus on editorial typography, fast article rendering, and zero-distraction reader views.",
    features: [
      "Minimalist reader-first typography scale with optimized line heights",
      "Category tabs (Tech, Coding, Exams, News)",
      "Instant search filter across post titles and tags",
      "Responsive reading layout optimized for handheld devices",
      "REST API integration for dynamic post rendering",
      "Social sharing triggers and author bio attribution"
    ],
    challenges: [
      "Delivering high reading comfort across varied screen sizes and lighting environments.",
      "Optimizing content rendering speed over mobile 4G connections."
    ],
    solutions: [
      "Selected Inter typography with strict proportional line-height rules.",
      "Minimized third-party asset loading and streamlined DOM structure."
    ]
  }
];

// Helper functions for data access
function getAllProjects() {
  return PROJECTS_DATA;
}

function getProjectBySlug(slug) {
  if (!slug) return null;
  const cleanSlug = slug.toLowerCase().trim();
  return PROJECTS_DATA.find(p => p.slug === cleanSlug || p.id === cleanSlug) || null;
}

function getFeaturedProjects() {
  return PROJECTS_DATA.filter(p => p.featured);
}

function getAdjacentProjects(currentSlug) {
  const index = PROJECTS_DATA.findIndex(p => p.slug === currentSlug || p.id === currentSlug);
  if (index === -1) return { prev: null, next: null };
  const prevIndex = (index - 1 + PROJECTS_DATA.length) % PROJECTS_DATA.length;
  const nextIndex = (index + 1) % PROJECTS_DATA.length;
  return {
    prev: PROJECTS_DATA[prevIndex],
    next: PROJECTS_DATA[nextIndex]
  };
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { PROJECTS_DATA, getAllProjects, getProjectBySlug, getFeaturedProjects, getAdjacentProjects };
}
