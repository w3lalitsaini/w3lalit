/**
 * W3 LALIT PORTFOLIO — PROJECT DETAIL CASE STUDY CONTROLLER
 * Reads URL slug parameter, populates technical breakdown, screenshots, and adjacent navigation
 */

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('projectDetailContainer');
  if (!container || typeof PROJECTS_DATA === 'undefined') return;

  // Extract slug from URL query (?slug=...) or pathname (/projects/:slug)
  const urlParams = new URLSearchParams(window.location.search);
  let slug = urlParams.get('slug');

  if (!slug) {
    const pathParts = window.location.pathname.split('/').filter(Boolean);
    const lastPart = pathParts[pathParts.length - 1];
    if (lastPart && lastPart !== 'project-detail.html' && lastPart !== 'projects.html') {
      slug = lastPart.replace('.html', '');
    }
  }

  // Fallback to first project if none specified
  if (!slug) {
    slug = PROJECTS_DATA[0].slug;
  }

  const project = getProjectBySlug(slug) || PROJECTS_DATA[0];
  const { prev, next } = getAdjacentProjects(project.slug);

  // Update Document Head
  document.title = `${project.title} — Technical Case Study | Lalit Saini`;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', project.summary);

  // Populate Breadcrumb & Hero
  container.innerHTML = `
    <!-- Case Study Header -->
    <header class="detail-header">
      <nav class="breadcrumb font-label-mono mb-3" aria-label="Breadcrumb">
        <a href="index.html">Home</a>
        <span class="breadcrumb-sep">/</span>
        <a href="projects.html">Projects</a>
        <span class="breadcrumb-sep">/</span>
        <span class="breadcrumb-current text-primary">${project.title}</span>
      </nav>

      <div class="detail-meta-pill mb-2">
        <span class="project-category-badge">${project.category.toUpperCase()}</span>
        <span class="font-label-mono text-muted">•</span>
        <span class="font-label-mono text-muted">COMPLETED ${project.date}</span>
      </div>

      <h1 class="font-display-xl mb-3">${project.title}</h1>
      <p class="font-headline-md text-primary mb-4">${project.subtitle}</p>

      <div class="detail-tags-bar">
        <div class="chip-group">
          ${project.tags.map(tag => `<span class="chip">${tag}</span>`).join('')}
        </div>
        <div class="detail-actions">
          <a class="btn-primary" href="${project.link}" target="_blank" rel="noopener noreferrer">
            <span>Visit Live Website</span>
            <i class="material-symbols-outlined">north_east</i>
          </a>
          ${project.github ? `
            <a class="btn-secondary" href="${project.github}" target="_blank" rel="noopener noreferrer">
              <span>View Source</span>
              <i class="material-symbols-outlined">code</i>
            </a>
          ` : ''}
          <button class="btn-secondary" type="button" data-copy="${window.location.href}" title="Copy Case Study URL">
            <i class="material-symbols-outlined">share</i>
            <span class="copy-label-text">Share</span>
          </button>
        </div>
      </div>
    </header>

    <!-- Main Project Media / Showcase -->
    <section class="detail-media-showcase">
      <div class="detail-media-wrap">
        <img class="detail-hero-img" src="${project.image}" alt="${project.title} Preview" data-lightbox="${project.image}" data-caption="${project.title} Showcase">
        <button class="lightbox-trigger-btn" type="button" data-lightbox="${project.image}" data-caption="${project.title} Full View" title="Expand Image">
          <i class="material-symbols-outlined">zoom_in</i>
        </button>
      </div>
      <p class="font-label-mono text-muted text-center mt-2">Click screenshot to inspect high-resolution preview</p>
    </section>

    <!-- Project Narrative Grid -->
    <div class="detail-grid">
      <!-- Left Column: Narrative & Technical Depth -->
      <div class="detail-content-col">
        <section class="detail-section">
          <h2 class="font-headline-md section-subheading">Project Overview & Architecture</h2>
          <p class="font-body-lg mb-3">${project.overview}</p>
          <p class="font-body-md">${project.summary}</p>
        </section>

        <section class="detail-section">
          <h2 class="font-headline-md section-subheading">Key Engineered Features</h2>
          <ul class="detail-feature-list">
            ${project.features.map(f => `
              <li>
                <i class="material-symbols-outlined text-primary">check_circle</i>
                <span>${f}</span>
              </li>
            `).join('')}
          </ul>
        </section>

        <section class="detail-section">
          <h2 class="font-headline-md section-subheading">Technical Challenges & Solutions</h2>
          <div class="challenges-grid">
            ${project.challenges.map((c, i) => `
              <div class="challenge-card">
                <div class="challenge-title font-label-mono text-primary">CHALLENGE 0${i + 1}</div>
                <p class="font-body-md mb-2"><strong>The Problem:</strong> ${c}</p>
                <p class="font-body-md text-muted"><strong>The Engineering Solution:</strong> ${project.solutions[i] || 'Designed lightweight decoupling and caching layers to guarantee sub-second execution.'}</p>
              </div>
            `).join('')}
          </div>
        </section>
      </div>

      <!-- Right Column: Quick Technical Specs -->
      <aside class="detail-sidebar-col">
        <div class="sidebar-card">
          <h3 class="sidebar-card-title font-label-mono text-primary mb-3">Project Metadata</h3>
          <div class="spec-row">
            <span class="spec-label font-label-caps">ROLE</span>
            <span class="spec-value">Lead Full-Stack Developer</span>
          </div>
          <div class="spec-row">
            <span class="spec-label font-label-caps">TIMELINE</span>
            <span class="spec-value">${project.date}</span>
          </div>
          <div class="spec-row">
            <span class="spec-label font-label-caps">CATEGORY</span>
            <span class="spec-value">${project.category.toUpperCase()}</span>
          </div>
          <div class="spec-row">
            <span class="spec-label font-label-caps">CLIENT / DOMAIN</span>
            <span class="spec-value">${project.title} Production</span>
          </div>
          <div class="spec-row">
            <span class="spec-label font-label-caps">STATUS</span>
            <span class="spec-value text-primary font-label-mono">LIVE IN PRODUCTION</span>
          </div>

          <div class="sidebar-cta-wrap mt-4">
            <a class="btn-primary w-full" href="${project.link}" target="_blank" rel="noopener noreferrer">
              <span>Launch Live Site</span>
              <i class="material-symbols-outlined">launch</i>
            </a>
            <a class="btn-secondary w-full mt-2" href="contact.html?scope=${encodeURIComponent(project.title)}">
              <span>Request Similar Project</span>
            </a>
          </div>
        </div>
      </aside>
    </div>

    <!-- Sequential Project Navigation -->
    <nav class="detail-adjacent-nav" aria-label="Adjacent project navigation">
      ${prev ? `
        <a class="adjacent-card prev" href="project-detail.html?slug=${prev.slug}">
          <div class="adjacent-label font-label-mono"><i class="material-symbols-outlined">arrow_back</i> PREVIOUS PROJECT</div>
          <h4 class="adjacent-title">${prev.title}</h4>
          <span class="adjacent-sub font-label-caps">${prev.subtitle}</span>
        </a>
      ` : '<div></div>'}

      ${next ? `
        <a class="adjacent-card next" href="project-detail.html?slug=${next.slug}">
          <div class="adjacent-label font-label-mono">NEXT PROJECT <i class="material-symbols-outlined">arrow_forward</i></div>
          <h4 class="adjacent-title">${next.title}</h4>
          <span class="adjacent-sub font-label-caps">${next.subtitle}</span>
        </a>
      ` : '<div></div>'}
    </nav>
  `;
});
