/**
 * W3 LALIT PORTFOLIO — DYNAMIC SKILLS MATRIX & COLORED TECH ICONS
 * Fetches skills from Backend API (/api/skills) and renders real colored brand icons.
 */

(function () {
  const DEVICON_BASE = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons';

  // Map skill names/keywords to real colored SVG icons (local assets + Devicon CDN)
  function resolveSkillIcon(skill) {
    const n = (skill.name || '').toLowerCase();

    if (n.includes('react')) return '/assets/images/logos/react-js-icon.svg';
    if (n.includes('next')) return '/assets/images/logos/nextjs-icon.svg';
    if (n.includes('typescript')) return `${DEVICON_BASE}/typescript/typescript-original.svg`;
    if (n.includes('javascript')) return '/assets/images/logos/javascript.svg';
    if (n.includes('tailwind')) return '/assets/images/logos/tailwind-css-icon.svg';
    if (n.includes('html')) return '/assets/images/logos/html-icon.svg';
    if (n.includes('css')) return '/assets/images/logos/css-icon.svg';
    if (n.includes('gsap') || n.includes('motion') || n.includes('animation')) return `${DEVICON_BASE}/framermotion/framermotion-original.svg`;
    if (n.includes('node')) return '/assets/images/logos/node-js-icon.svg';
    if (n.includes('express')) return '/assets/images/logos/express-js-icon.svg';
    if (n.includes('mongo')) return '/assets/images/logos/mongodb-icon.svg';
    if (n.includes('postgres')) return `${DEVICON_BASE}/postgresql/postgresql-original.svg`;
    if (n.includes('mysql') || n.includes('sql')) return `${DEVICON_BASE}/mysql/mysql-original.svg`;
    if (n.includes('redis')) return `${DEVICON_BASE}/redis/redis-original.svg`;
    if (n.includes('core web') || n.includes('seo') || n.includes('lighthouse')) return `${DEVICON_BASE}/chrome/chrome-original.svg`;
    if (n.includes('git')) return `${DEVICON_BASE}/git/git-original.svg`;
    if (n.includes('vercel') || n.includes('cloud') || n.includes('render')) return `${DEVICON_BASE}/vercel/vercel-original.svg`;
    if (n.includes('docker')) return `${DEVICON_BASE}/docker/docker-original.svg`;
    if (n.includes('python')) return `${DEVICON_BASE}/python/python-original.svg`;
    if (n.includes('api') || n.includes('rest')) return `${DEVICON_BASE}/postman/postman-original.svg`;
    if (n.includes('jwt') || n.includes('auth') || n.includes('security')) return `${DEVICON_BASE}/oauth/oauth-original.svg`;
    if (n.includes('prisma')) return `${DEVICON_BASE}/prisma/prisma-original.svg`;
    if (n.includes('graphql')) return `${DEVICON_BASE}/graphql/graphql-plain.svg`;
    return null;
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderSkillCard(skill) {
    const iconSrc = resolveSkillIcon(skill);
    const iconHtml = iconSrc
      ? `<div class="skill-tech-icon-wrap"><img src="${iconSrc}" alt="${escapeHtml(skill.name)} icon" class="skill-tech-img" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='inline-block';"><i class="material-symbols-outlined skill-card-icon" style="display:none;">${escapeHtml(skill.icon || 'code')}</i></div>`
      : `<div class="skill-tech-icon-wrap"><i class="material-symbols-outlined skill-card-icon">${escapeHtml(skill.icon || 'code')}</i></div>`;

    const usedInList = Array.isArray(skill.usedIn) ? skill.usedIn : [];
    const usedInHtml = usedInList.length
      ? `<div class="skill-card-project font-label-mono text-muted">Used in: ${usedInList
          .slice(0, 2)
          .map((proj) => `<a href="/pages/projects.html?search=${encodeURIComponent(proj)}" class="text-primary">${escapeHtml(proj)}</a>`)
          .join(', ')}</div>`
      : '';

    return `
      <article class="skill-card" data-category="${escapeHtml(skill.category || 'frontend')}">
        <div class="skill-card-top">
          ${iconHtml}
          <span class="skill-category-badge">${escapeHtml(skill.badge || skill.category || 'TECH')}</span>
        </div>
        <h3 class="font-headline-sm mb-1">${escapeHtml(skill.name)}</h3>
        <p class="font-body-sm text-muted mb-3">${escapeHtml(skill.description)}</p>
        ${usedInHtml}
      </article>
    `;
  }

  document.addEventListener('DOMContentLoaded', async () => {
    const dynamicContainer = document.getElementById('dynamicSkillsMatrix');
    if (!dynamicContainer) return;

    const filterBtns = document.querySelectorAll('.skills-filter-btn[data-category]');
    const searchInput = document.getElementById('skillsSearchInput');
    const countLabel = document.getElementById('skillsCountLabel');

    let allSkills = [];
    let activeCategory = 'all';
    let searchQuery = '';

    // Fetch live skills from backend API
    if (window.W3Api && typeof window.W3Api.getSkills === 'function') {
      const apiSkills = await window.W3Api.getSkills();
      if (Array.isArray(apiSkills) && apiSkills.length > 0) {
        allSkills = apiSkills;
      }
    }

    // Fallback if backend is unreachable
    if (allSkills.length === 0) {
      allSkills = [
        { name: 'React.js & Next.js', category: 'frontend', icon: 'code', badge: 'CORE', description: 'Component-driven architecture, App Router, SSR, SSG, custom hooks, and suspense data fetching.', usedIn: ['Atoz Movies', 'Resume Builder'] },
        { name: 'JavaScript (ES6+) & TypeScript', category: 'frontend', icon: 'javascript', badge: 'LANGUAGE', description: 'Modern ECMAScript, async/await, closures, functional paradigms, and strict type safety.', usedIn: ['Univ Result', 'Lali Studio'] },
        { name: 'Tailwind CSS & Modern CSS', category: 'frontend', icon: 'brush', badge: 'STYLING', description: 'Utility-first styling, CSS custom properties, responsive grid layouts, and dark mode systems.', usedIn: ['Shayam Cafe', 'Shekhawati Furniture'] },
        { name: 'Node.js & Express.js', category: 'backend', icon: 'dns', badge: 'RUNTIME', description: 'Event-driven asynchronous services, middleware chaining, rate limiting, and validation.', usedIn: ['Atoz Movies Backend', 'Info Blog CMS'] },
        { name: 'RESTful API Architecture', category: 'backend', icon: 'api', badge: 'INTEGRATION', description: 'Resource-oriented routing, consistent status codes, pagination, and response sanitization.', usedIn: ['Univ Result', 'Portfolio API'] },
        { name: 'Authentication & Security (JWT)', category: 'backend', icon: 'security', badge: 'SECURITY', description: 'Stateless JWT authorization, bcrypt hashing, spam traps, and role-based access control.', usedIn: ['Admin Portal'] },
        { name: 'MongoDB & Mongoose', category: 'database', icon: 'database', badge: 'NO-SQL', description: 'Document schemas, indexing, aggregation pipelines, and resilient fallback persistence.', usedIn: ['Univ Result', 'W3 Lalit Core'] },
        { name: 'PostgreSQL & Redis', category: 'database', icon: 'storage', badge: 'SQL / CACHE', description: 'Relational schema design, ACID transactions, and high-speed in-memory caching.', usedIn: ['SaaS Analytics'] },
        { name: 'Git, GitHub & CI/CD', category: 'tools', icon: 'fork_right', badge: 'WORKFLOW', description: 'Branching strategies, semantic commits, pull request workflows, and automated pipelines.', usedIn: ['All Projects'] },
        { name: 'Vercel, Render & Cloud', category: 'tools', icon: 'cloud_upload', badge: 'DEVOPS', description: 'Zero-downtime deployments, environment management, custom domain SSL, and DNS routing.', usedIn: ['W3Lalit Live'] },
      ];
    }

    const CATEGORY_META = {
      frontend: { num: '01 / FRONTEND', title: 'Frontend Engineering', desc: 'Crafting responsive, accessible, and high-performance interfaces with modern React ecosystems.' },
      backend: { num: '02 / BACKEND', title: 'Backend & API Architecture', desc: 'Scalable server-side systems, authentication flows, and resilient RESTful APIs.' },
      database: { num: '03 / DATABASE', title: 'Databases & Caching', desc: 'Structured data modeling, indexing optimization, and reliable persistence layers.' },
      tools: { num: '04 / DEVOPS & TOOLS', title: 'Tooling, Git & Cloud Deployment', desc: 'Production CI/CD workflows, version control, and global edge hosting.' },
    };

    function render() {
      const q = searchQuery.toLowerCase().trim();
      const filtered = allSkills.filter((s) => {
        const matchCat = activeCategory === 'all' || (s.category || 'frontend').toLowerCase() === activeCategory;
        const matchQ =
          !q ||
          (s.name && s.name.toLowerCase().includes(q)) ||
          (s.description && s.description.toLowerCase().includes(q)) ||
          (s.badge && s.badge.toLowerCase().includes(q));
        return matchCat && matchQ;
      });

      if (countLabel) {
        countLabel.textContent = `Showing ${filtered.length} of ${allSkills.length} verified capabilities`;
      }

      const elTotal = document.getElementById('statSkillsTotal');
      const elFront = document.getElementById('statSkillsFrontend');
      const elBack = document.getElementById('statSkillsBackend');
      const elInfra = document.getElementById('statSkillsInfra');
      if (elTotal) elTotal.textContent = allSkills.length;
      if (elFront) elFront.textContent = allSkills.filter((s) => s.category === 'frontend').length;
      if (elBack) elBack.textContent = allSkills.filter((s) => s.category === 'backend').length;
      if (elInfra) elInfra.textContent = allSkills.filter((s) => s.category === 'database' || s.category === 'tools').length;

      if (filtered.length === 0) {
        dynamicContainer.innerHTML = `
          <div class="card-editorial p-5 text-center">
            <i class="material-symbols-outlined text-muted mb-2" style="font-size: 2rem;">search_off</i>
            <p class="font-headline-sm mb-1">No matching skills found</p>
            <p class="font-body-sm text-muted">Try clearing your search or selecting "All Categories".</p>
          </div>
        `;
        return;
      }

      const categoriesToShow = activeCategory === 'all' ? ['frontend', 'backend', 'database', 'tools'] : [activeCategory];
      const sectionsHtml = categoriesToShow
        .map((cat) => {
          const items = filtered.filter((s) => (s.category || 'frontend').toLowerCase() === cat);
          if (items.length === 0) return '';
          const meta = CATEGORY_META[cat] || { num: cat.toUpperCase(), title: cat, desc: '' };
          return `
            <section class="section-compact">
              <div class="about-grid">
                <div class="section-label">
                  <span class="font-label-mono text-primary tech-bracket">${meta.num}</span>
                </div>
                <div class="about-content">
                  <h2 class="font-headline-lg mb-2">${meta.title}</h2>
                  <p class="font-body-md text-muted mb-4">${meta.desc}</p>
                  <div class="skills-category-grid">
                    ${items.map(renderSkillCard).join('')}
                  </div>
                </div>
              </div>
            </section>
          `;
        })
        .join('');

      dynamicContainer.innerHTML = sectionsHtml;
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        activeCategory = btn.getAttribute('data-category') || 'all';
        render();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        render();
      });
    }

    render();
  });
})();
