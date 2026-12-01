/**
 * W3 LALIT PORTFOLIO — HOME PAGE BACKEND HYDRATION
 * Dynamically hydrates Featured Projects, Skills Bento, and Testimonials from Backend API.
 */

document.addEventListener('DOMContentLoaded', async () => {
  if (!window.W3Api) return;

  const normalizeAssetPath = (p) => {
    if (!p) return '/assets/images/projects/portfolio.jpg';
    if (p.startsWith('http') || p.startsWith('/')) return p;
    return `/${p}`;
  };

  // 1. Hydrate Featured Projects (#homeProjectsGrid)
  const projectsGrid = document.getElementById('homeProjectsGrid');
  if (projectsGrid) {
    try {
      const projects = await window.W3Api.getProjects();
      const list = Array.isArray(projects) && projects.length > 0
        ? projects
        : typeof PROJECTS_DATA !== 'undefined'
        ? PROJECTS_DATA
        : [];

      if (list.length > 0) {
        const featured = list.filter((p) => p.featured).slice(0, 6);
        const displayList = featured.length >= 3 ? featured : list.slice(0, 6);

        projectsGrid.innerHTML = displayList
          .map((p) => {
            const img = normalizeAssetPath(p.image);
            const tags = Array.isArray(p.tags) ? p.tags.slice(0, 3) : [];
            return `
              <article class="project-card" data-category="${p.category || 'saas'}">
                <div class="project-media">
                  <div class="project-status">LIVE</div>
                  <img src="${img}" alt="${p.title}" loading="lazy" data-lightbox="${img}" data-caption="${p.title} — ${p.subtitle || ''}">
                </div>
                <div class="project-content">
                  <div class="project-tags">
                    ${tags.map((t) => `<span class="project-tag">${t}</span>`).join('')}
                  </div>
                  <h3 class="project-title">
                    <a href="/pages/project-detail.html?slug=${encodeURIComponent(p.slug)}" class="project-title-link">${p.title}</a>
                  </h3>
                  <p class="project-desc">${p.summary || p.subtitle || ''}</p>
                  <div class="project-action-row">
                    <a class="project-link" href="/pages/project-detail.html?slug=${encodeURIComponent(p.slug)}">
                      <span>Case Study</span>
                      <i class="material-symbols-outlined">arrow_forward</i>
                    </a>
                    ${p.link ? `
                      <a class="project-icon-btn" href="${p.link}" target="_blank" rel="noopener noreferrer" title="Visit Live Demo" aria-label="Visit Live Demo">
                        <i class="material-symbols-outlined">north_east</i>
                      </a>
                    ` : ''}
                  </div>
                </div>
              </article>
            `;
          })
          .join('');
      }
    } catch (err) {
      console.warn('Home projects hydration fallback:', err.message);
    }
  }

  // 2. Hydrate Skills Bento (#homeSkillsGrid)
  const skillsGrid = document.getElementById('homeSkillsGrid');
  if (skillsGrid) {
    try {
      const skills = await window.W3Api.getSkills();
      if (Array.isArray(skills) && skills.length > 0) {
        const categories = [
          { key: 'frontend', icon: 'devices', title: 'Frontend Engineering' },
          { key: 'backend', icon: 'dns', title: 'Backend Architecture' },
          { key: 'database', icon: 'database', title: 'Data Storage & Caching' },
          { key: 'tools', icon: 'rocket_launch', title: 'SEO, Cloud & Tooling' },
        ];

        skillsGrid.innerHTML = categories
          .map((cat) => {
            const catSkills = skills.filter((s) => (s.category || 'frontend').toLowerCase() === cat.key);
            if (catSkills.length === 0) return '';
            return `
              <div class="bento-card">
                <div class="bento-card-bg"></div>
                <div class="bento-card-header">
                  <i class="material-symbols-outlined">${cat.icon}</i>
                  <h3 class="bento-card-title">${cat.title}</h3>
                </div>
                <div class="chip-group">
                  ${catSkills.map((s) => `<span class="chip">${s.name}</span>`).join('')}
                </div>
              </div>
            `;
          })
          .join('');
      }
    } catch (err) {
      console.warn('Home skills hydration fallback:', err.message);
    }
  }

  // 3. Hydrate Testimonials Carousel (#testimonialTrack)
  const track = document.getElementById('testimonialTrack');
  if (track) {
    try {
      const testimonials = await window.W3Api.getTestimonials();
      if (Array.isArray(testimonials) && testimonials.length > 0) {
        track.innerHTML = testimonials
          .map((t, idx) => {
            const avatar = normalizeAssetPath(t.avatar || 'assets/images/avatars/john.jpg');
            const stars = '★'.repeat(t.rating || 5);
            return `
              <div class="testimonial-slide${idx === 0 ? ' active' : ''}" role="group" aria-roledescription="slide" aria-label="${idx + 1} of ${testimonials.length}" data-index="${idx}">
                <div class="testimonial-card">
                  <div class="testimonial-header">
                    <span class="testimonial-quote-mark" aria-hidden="true">“</span>
                    <div class="testimonial-stars" aria-label="${t.rating || 5} out of 5 stars">
                      ${stars.split('').map((s) => `<span>${s}</span>`).join('')}
                    </div>
                  </div>
                  <blockquote class="testimonial-quote">"${t.quote}"</blockquote>
                  <div class="testimonial-author">
                    <img src="${avatar}" alt="${t.name}" class="testimonial-avatar" width="44" height="44" loading="lazy">
                    <div class="testimonial-meta">
                      <h4 class="testimonial-name">${t.name}</h4>
                      <p class="testimonial-role">${t.role}${t.company ? ` @ ${t.company}` : ''}</p>
                    </div>
                  </div>
                </div>
              </div>
            `;
          })
          .join('');

        if (typeof window.initTestimonialCarousel === 'function') {
          window.initTestimonialCarousel();
        }
      }
    } catch (err) {
      console.warn('Home testimonials hydration fallback:', err.message);
    }
  }
});
