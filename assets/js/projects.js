/**
 * W3 LALIT PORTFOLIO — PROJECTS EXPLORER
 * Client-side search, category pills, technology tag filters, Grid/List view toggle
 */

document.addEventListener('DOMContentLoaded', () => {
  const projectsGrid = document.getElementById('projectsContainer');
  const searchInput = document.getElementById('projectSearchInput');
  const categoryFilters = document.querySelectorAll('.filter-btn[data-category]');
  const tagFilters = document.querySelectorAll('.tag-filter-btn[data-tag]');
  const viewToggleBtns = document.querySelectorAll('.view-toggle-btn[data-view]');
  const projectsCountEl = document.getElementById('projectsCount');
  const emptyStateEl = document.getElementById('projectsEmptyState');

  if (!projectsGrid) return;

  let activeProjects = typeof PROJECTS_DATA !== 'undefined' ? [...PROJECTS_DATA] : [];

  // Attempt live hydration from Backend API
  if (window.W3Api) {
    window.W3Api.getProjects().then(backendProjects => {
      if (backendProjects && backendProjects.length > 0) {
        activeProjects = backendProjects;
        renderProjects();
      }
    }).catch(err => {
      console.log('Using local PROJECTS_DATA repository');
    });
  }

  let currentCategory = 'all';
  let currentTag = 'all';
  const urlParams = new URLSearchParams(window.location.search);
  let currentSearchQuery = urlParams.get('search') || '';
  if (searchInput && currentSearchQuery) {
    searchInput.value = currentSearchQuery;
  }
  let currentView = 'grid'; // 'grid' | 'list'

  const normalizeImg = (p) => (!p ? '/assets/images/projects/portfolio.jpg' : p.startsWith('http') || p.startsWith('/') ? p : `/${p}`);

  function renderProjects() {
    const query = currentSearchQuery.toLowerCase().trim();

    const filtered = activeProjects.filter(project => {
      // Category match
      const matchCat = currentCategory === 'all' || project.category === currentCategory;

      // Tag match
      const matchTag = currentTag === 'all' || (project.tags && project.tags.some(t => t.toLowerCase() === currentTag.toLowerCase()));

      // Search query match
      const matchQuery = !query ||
        project.title.toLowerCase().includes(query) ||
        (project.subtitle && project.subtitle.toLowerCase().includes(query)) ||
        (project.summary && project.summary.toLowerCase().includes(query)) ||
        (project.tags && project.tags.some(t => t.toLowerCase().includes(query)));

      return matchCat && matchTag && matchQuery;
    });

    if (projectsCountEl) {
      projectsCountEl.textContent = `Showing ${filtered.length} of ${activeProjects.length} projects`;
    }

    if (filtered.length === 0) {
      projectsGrid.innerHTML = '';
      if (emptyStateEl) emptyStateEl.style.display = 'block';
      return;
    }

    if (emptyStateEl) emptyStateEl.style.display = 'none';

    projectsGrid.className = currentView === 'list' ? 'projects-list-view' : 'projects-grid';

    projectsGrid.innerHTML = filtered.map(p => {
      const imgPath = normalizeImg(p.image);
      const detailUrl = `/pages/project-detail.html?slug=${encodeURIComponent(p.slug)}`;
      const tags = Array.isArray(p.tags) ? p.tags : [];
      if (currentView === 'list') {
        return `
          <article class="project-list-card" data-category="${p.category}">
            <div class="project-list-media">
              <img src="${imgPath}" alt="${p.title}" loading="lazy" data-lightbox="${imgPath}" data-caption="${p.title} - ${p.subtitle}">
            </div>
            <div class="project-list-body">
              <div class="project-list-header">
                <div>
                  <span class="project-category-badge">${(p.category || 'web').toUpperCase()}</span>
                  <h3 class="project-title"><a href="${detailUrl}">${p.title}</a></h3>
                  <p class="project-subtitle">${p.subtitle || ''}</p>
                </div>
                <div class="project-list-year font-label-mono">${p.date || ''}</div>
              </div>
              <p class="project-desc">${p.summary || ''}</p>
              <div class="project-tags">
                ${tags.map(t => `<span class="project-tag">${t}</span>`).join('')}
              </div>
              <div class="project-action-row">
                <a class="btn-primary btn-sm" href="${detailUrl}">
                  <span>Case Study</span>
                  <i class="material-symbols-outlined">arrow_forward</i>
                </a>
                <a class="project-link" href="${p.link}" target="_blank" rel="noopener noreferrer" title="Visit Live Demo">
                  <span>Live Demo</span>
                  <i class="material-symbols-outlined">north_east</i>
                </a>
                <button class="project-icon-btn" type="button" data-copy="${window.location.origin}${detailUrl}" title="Copy project link" aria-label="Copy project link">
                  <i class="material-symbols-outlined">link</i>
                </button>
              </div>
            </div>
          </article>
        `;
      }

      // Default Compact Grid Card
      return `
        <article class="project-card" data-category="${p.category}">
          <div class="project-media">
            <div class="project-status">LIVE</div>
            <img src="${imgPath}" alt="${p.title}" loading="lazy" data-lightbox="${imgPath}" data-caption="${p.title} - ${p.subtitle}">
          </div>
          <div class="project-content">
            <div class="project-tags">
              ${tags.slice(0, 3).map(t => `<span class="project-tag">${t}</span>`).join('')}
              ${tags.length > 3 ? `<span class="project-tag">+${tags.length - 3}</span>` : ''}
            </div>
            <h3 class="project-title">
              <a href="${detailUrl}" class="project-title-link">${p.title}</a>
            </h3>
            <p class="project-desc">${p.summary || p.subtitle || ''}</p>
            <div class="project-action-row">
              <a class="btn-secondary btn-sm" href="${detailUrl}">
                <span>Case Study</span>
                <i class="material-symbols-outlined">arrow_forward</i>
              </a>
              <div class="project-action-icons">
                <a class="project-link" href="${p.link}" target="_blank" rel="noopener noreferrer" title="Visit Live Website">
                  <span>Visit</span>
                  <i class="material-symbols-outlined">open_in_new</i>
                </a>
                <button class="project-icon-btn" type="button" data-copy="${window.location.origin}${detailUrl}" title="Copy project link" aria-label="Copy project link">
                  <i class="material-symbols-outlined">share</i>
                </button>
              </div>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  // Category filter clicks
  categoryFilters.forEach(btn => {
    btn.addEventListener('click', () => {
      categoryFilters.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategory = btn.getAttribute('data-category');
      renderProjects();
    });
  });

  // Technology tag filter clicks
  tagFilters.forEach(btn => {
    btn.addEventListener('click', () => {
      tagFilters.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentTag = btn.getAttribute('data-tag');
      renderProjects();
    });
  });

  // Search input debounced
  let searchDebounceTimer = null;
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      clearTimeout(searchDebounceTimer);
      searchDebounceTimer = setTimeout(() => {
        currentSearchQuery = e.target.value;
        renderProjects();
      }, 200);
    });
  }

  // View toggle clicks
  viewToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      viewToggleBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentView = btn.getAttribute('data-view');
      renderProjects();
    });
  });

  // Initial Render
  renderProjects();
});
