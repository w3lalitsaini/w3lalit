/**
 * W3 LALIT PORTFOLIO — INTERACTIVE ADMIN CONTROL CENTER CONTROLLER
 * Inquiries management, project publishing, skill management, resume updates, and email diagnostics
 */

document.addEventListener('DOMContentLoaded', () => {
  // Authentication & Top-level Elements
  const loginSection = document.getElementById('adminLoginSection');
  const dashboardSection = document.getElementById('adminDashboardSection');
  const loginForm = document.getElementById('adminLoginForm');
  const emailInput = document.getElementById('adminEmail');
  const passwordInput = document.getElementById('adminPassword');
  const loginErrorAlert = document.getElementById('loginErrorAlert');
  const loginBtn = document.getElementById('adminLoginBtn');
  const logoutBtn = document.getElementById('adminLogoutBtn');
  const refreshBtn = document.getElementById('adminRefreshBtn');

  // Metrics Badges
  const userBadge = document.getElementById('adminUserBadge');
  const apiStatusBadge = document.getElementById('apiStatusBadge');
  const dbStatusDesc = document.getElementById('dbStatusDesc');
  const metricTotalContacts = document.getElementById('metricTotalContacts');
  const metricUnreadContacts = document.getElementById('metricUnreadContacts');
  const metricProjects = document.getElementById('metricProjects');
  const metricSkills = document.getElementById('metricSkills');
  const metricSubscribers = document.getElementById('metricSubscribers');

  // Tab Triggers & Panes
  const tabTriggers = document.querySelectorAll('.tab-trigger[data-tab]');
  const tabPanes = document.querySelectorAll('.tab-pane');

  // 1. Inquiries Elements
  const inquiriesList = document.getElementById('inquiriesList');
  const inquiriesLoading = document.getElementById('inquiriesLoading');
  const inquiriesEmpty = document.getElementById('inquiriesEmpty');
  const inquirySearchInput = document.getElementById('inquirySearchInput');
  const inquiryFilterBtns = document.querySelectorAll('.filter-inquiries[data-filter]');

  // 2. Projects Elements
  const toggleAddProjectBtn = document.getElementById('toggleAddProjectBtn');
  const toggleAddProjectIcon = document.getElementById('toggleAddProjectIcon');
  const addProjectForm = document.getElementById('addProjectForm');
  const cancelProjectBtn = document.getElementById('cancelProjectBtn');
  const adminProjectsList = document.getElementById('adminProjectsList');
  const projectCountBadge = document.getElementById('projectCountBadge');

  // 3. Skills Elements
  const toggleAddSkillBtn = document.getElementById('toggleAddSkillBtn');
  const toggleAddSkillIcon = document.getElementById('toggleAddSkillIcon');
  const addSkillForm = document.getElementById('addSkillForm');
  const cancelSkillBtn = document.getElementById('cancelSkillBtn');
  const adminSkillsList = document.getElementById('adminSkillsList');
  const skillsCountBadge = document.getElementById('skillsCountBadge');

  // 4. Resume Elements
  const resumeFileName = document.getElementById('resumeFileName');
  const resumeMetaText = document.getElementById('resumeMetaText');
  const resumeStatusBadge = document.getElementById('resumeStatusBadge');
  const resumeUploadForm = document.getElementById('resumeUploadForm');
  const resumeFileInput = document.getElementById('resumeFileInput');
  const resumeUploadAlert = document.getElementById('resumeUploadAlert');
  const uploadResumeBtn = document.getElementById('uploadResumeBtn');
  const previewResumeBtn = document.getElementById('previewResumeBtn');
  const downloadResumeBtn = document.getElementById('downloadResumeBtn');

  // 5. Subscribers & Email Diagnostics
  const subscribersList = document.getElementById('subscribersList');
  const subscribersCountLabel = document.getElementById('subscribersCountLabel');
  const copySubscribersBtn = document.getElementById('copySubscribersBtn');
  const sendTestEmailBtn = document.getElementById('sendTestEmailBtn');
  const testEmailStatus = document.getElementById('testEmailStatus');

  const TOKEN_KEY = 'w3_admin_token';
  let currentToken = localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY);

  // In-Memory Data Stores
  let contactsData = [];
  let projectsData = [];
  let skillsData = [];
  let subscribersData = [];
  let currentInquiryFilter = 'all';

  // -------------------------------------------------------------
  // View State Management
  // -------------------------------------------------------------
  function showLogin() {
    if (loginSection) loginSection.style.display = 'block';
    if (dashboardSection) dashboardSection.style.display = 'none';
  }

  function showDashboard() {
    if (loginSection) loginSection.style.display = 'none';
    if (dashboardSection) dashboardSection.style.display = 'block';
    loadAllDashboardData();
  }

  // -------------------------------------------------------------
  // Authentication Handlers
  // -------------------------------------------------------------
  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      loginErrorAlert.style.display = 'none';

      const email = emailInput.value.trim();
      const password = passwordInput.value;

      if (!email || !password) {
        showLoginError('Please enter both email and password.');
        return;
      }

      loginBtn.disabled = true;
      loginBtn.innerHTML = `<span>VERIFYING...</span>`;

      try {
        const res = await window.W3Api.adminLogin(email, password);
        currentToken = res.token;
        localStorage.setItem(TOKEN_KEY, currentToken);
        if (userBadge && res.user) {
          userBadge.textContent = `${res.user.name} (${res.user.role})`;
        }
        if (window.showToast) {
          window.showToast('Authentication successful. Welcome to Admin Portal!', 'success');
        }
        showDashboard();
      } catch (err) {
        showLoginError(err.message || 'Authentication failed. Please check credentials.');
      } finally {
        loginBtn.disabled = false;
        loginBtn.innerHTML = `<span>AUTHENTICATE & ENTER</span><i class="material-symbols-outlined">login</i>`;
      }
    });
  }

  function showLoginError(msg) {
    if (loginErrorAlert) {
      loginErrorAlert.textContent = msg;
      loginErrorAlert.style.display = 'block';
    }
  }

  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      localStorage.removeItem(TOKEN_KEY);
      sessionStorage.removeItem(TOKEN_KEY);
      currentToken = null;
      if (window.showToast) window.showToast('You have signed out.', 'info');
      showLogin();
    });
  }

  if (refreshBtn) {
    refreshBtn.addEventListener('click', () => {
      loadAllDashboardData();
      if (window.showToast) window.showToast('Telemetry and records refreshed.', 'info');
    });
  }

  // -------------------------------------------------------------
  // Tab Switching
  // -------------------------------------------------------------
  tabTriggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const tabName = btn.getAttribute('data-tab');

      tabTriggers.forEach((t) => {
        t.classList.remove('active', 'btn-primary');
        t.classList.add('btn-outline');
      });
      btn.classList.add('active', 'btn-primary');
      btn.classList.remove('btn-outline');

      tabPanes.forEach((pane) => {
        pane.style.display = pane.id === `${tabName}TabPane` ? 'block' : 'none';
      });
    });
  });

  // -------------------------------------------------------------
  // Data Loader: Load All Sections
  // -------------------------------------------------------------
  async function loadAllDashboardData() {
    if (!currentToken) {
      showLogin();
      return;
    }

    try {
      const [stats, contacts, projects, skills, subscribers] = await Promise.all([
        window.W3Api.getAdminStats(currentToken).catch(() => ({})),
        window.W3Api.getAdminContacts(currentToken).catch(() => []),
        window.W3Api.getProjects().catch(() => []),
        window.W3Api.getSkills().catch(() => []),
        window.W3Api.getAdminSubscribers(currentToken).catch(() => []),
      ]);

      contactsData = contacts || [];
      projectsData = projects || [];
      skillsData = skills || [];
      subscribersData = subscribers || [];

      // Update Metric Badges
      if (metricTotalContacts) metricTotalContacts.textContent = contactsData.length;
      if (metricUnreadContacts) {
        const unread = contactsData.filter((c) => c.status === 'unread').length;
        metricUnreadContacts.textContent = unread;
      }
      if (metricProjects) metricProjects.textContent = projectsData.length;
      if (metricSkills) metricSkills.textContent = skillsData.length;
      if (metricSubscribers) metricSubscribers.textContent = subscribersData.length;

      // Update Telemetry Banner
      if (apiStatusBadge) {
        apiStatusBadge.textContent = 'API: ONLINE (LIVE)';
        apiStatusBadge.style.color = 'var(--color-primary)';
      }
      if (dbStatusDesc) {
        dbStatusDesc.textContent = stats.dbStatus === 'connected'
          ? 'Database: Connected (MongoDB Atlas Active)'
          : 'Database: Active (Resilient Storage Mode)';
      }

      // Render Individual Tab Contents
      renderInquiries();
      renderProjects();
      renderSkills();
      renderSubscribers();
      loadResumeInfo();
    } catch (err) {
      console.error('Failed to load dashboard data:', err);
      if (err.message && (err.message.includes('401') || err.message.includes('token') || err.message.includes('denied'))) {
        localStorage.removeItem(TOKEN_KEY);
        currentToken = null;
        showLogin();
        showLoginError('Session expired. Please sign in again.');
      }
    }
  }

  // =============================================================
  // 1. INQUIRIES MANAGEMENT
  // =============================================================
  function renderInquiries() {
    if (inquiriesLoading) inquiriesLoading.style.display = 'none';

    const searchQ = (inquirySearchInput ? inquirySearchInput.value : '').toLowerCase().trim();

    const filtered = contactsData.filter((c) => {
      const matchesFilter =
        currentInquiryFilter === 'all' ||
        (currentInquiryFilter === 'unread' && c.status === 'unread') ||
        (currentInquiryFilter === 'read' && c.status !== 'unread');

      const matchesSearch =
        !searchQ ||
        c.name.toLowerCase().includes(searchQ) ||
        c.email.toLowerCase().includes(searchQ) ||
        (c.subject && c.subject.toLowerCase().includes(searchQ)) ||
        (c.message && c.message.toLowerCase().includes(searchQ));

      return matchesFilter && matchesSearch;
    });

    if (filtered.length === 0) {
      if (inquiriesEmpty) inquiriesEmpty.style.display = 'block';
      if (inquiriesList) inquiriesList.innerHTML = '';
      return;
    }

    if (inquiriesEmpty) inquiriesEmpty.style.display = 'none';

    inquiriesList.innerHTML = filtered.map((c) => {
      const dateStr = c.createdAt ? new Date(c.createdAt).toLocaleDateString('en-US', {
        month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit'
      }) : 'Recently';

      const isUnread = c.status === 'unread';
      const statusClass = isUnread ? 'text-primary' : 'text-muted';

      return `
        <article class="card-editorial p-4" data-id="${c._id || c.id}">
          <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-2" style="gap: 8px;">
            <div class="flex items-center gap-2">
              <span class="status-indicator" style="${isUnread ? '' : 'background-color: var(--color-outline);'}"></span>
              <h3 class="font-headline-sm" style="font-size: 1.05rem; margin: 0;">${escapeHtml(c.name)}</h3>
              <span class="font-label-mono ${statusClass}" style="font-size: 0.75rem; text-transform: uppercase;">[${c.status || 'unread'}]</span>
            </div>
            <div class="font-label-mono text-muted" style="font-size: 0.75rem;">${dateStr}</div>
          </div>

          <div class="flex flex-wrap gap-2 mb-2 font-label-mono text-muted" style="font-size: 0.8rem;">
            <span><strong style="color: var(--color-on-surface);">Email:</strong> <a href="mailto:${encodeURIComponent(c.email)}" class="text-primary">${escapeHtml(c.email)}</a></span>
            ${c.phone ? `<span>• <strong>Phone:</strong> <a href="tel:${encodeURIComponent(c.phone)}" class="text-primary">${escapeHtml(c.phone)}</a></span>` : ''}
            <span>• <strong>Scope:</strong> ${escapeHtml(c.niche || c.projectType || 'General')}</span>
            <span>• <strong>Subject:</strong> ${escapeHtml(c.subject || 'Inquiry')}</span>
          </div>

          <div class="font-body-md p-3 mb-3" style="background: var(--color-surface-variant, rgba(0,0,0,0.02)); border-radius: 4px; border-left: 3px solid var(--color-primary); white-space: pre-wrap;">${escapeHtml(c.message)}</div>

          <div class="flex items-center gap-2 flex-wrap">
            ${isUnread ? `
              <button class="btn-outline btn-sm action-mark-read" style="padding: 4px 10px; font-size: 0.75rem;">
                <i class="material-symbols-outlined" style="font-size: 0.9rem;">done</i>
                <span>Mark as Read</span>
              </button>
            ` : `
              <button class="btn-outline btn-sm action-mark-unread" style="padding: 4px 10px; font-size: 0.75rem;">
                <i class="material-symbols-outlined" style="font-size: 0.9rem;">mark_email_unread</i>
                <span>Mark as Unread</span>
              </button>
            `}
            <a href="mailto:${encodeURIComponent(c.email)}?subject=${encodeURIComponent('Re: ' + (c.subject || 'Your project inquiry with W3 Lalit'))}" class="btn-primary btn-sm" style="padding: 4px 10px; font-size: 0.75rem;">
              <i class="material-symbols-outlined" style="font-size: 0.9rem;">reply</i>
              <span>Reply via Email</span>
            </a>
            ${c.phone ? `
              <a href="tel:${encodeURIComponent(c.phone)}" class="btn-outline btn-sm" style="padding: 4px 10px; font-size: 0.75rem;">
                <i class="material-symbols-outlined" style="font-size: 0.9rem;">call</i>
                <span>Call</span>
              </a>
              <a href="https://wa.me/${encodeURIComponent(c.phone.replace(/[^\d]/g, ''))}?text=${encodeURIComponent('Hi ' + c.name + ', thank you for reaching out via my portfolio regarding ' + (c.subject || 'your project') + '!')}" target="_blank" rel="noopener noreferrer" class="btn-outline btn-sm" style="padding: 4px 10px; font-size: 0.75rem; border-color: #25D366; color: #25D366;">
                <i class="material-symbols-outlined" style="font-size: 0.9rem;">chat</i>
                <span>WhatsApp</span>
              </a>
            ` : ''}
            <button class="btn-outline btn-sm action-delete-contact" style="padding: 4px 10px; font-size: 0.75rem; margin-left: auto; border-color: var(--color-error); color: var(--color-error);">
              <i class="material-symbols-outlined" style="font-size: 0.9rem;">delete</i>
              <span>Delete</span>
            </button>
          </div>
        </article>
      `;
    }).join('');

    // Attach actions
    inquiriesList.querySelectorAll('.action-mark-read').forEach((btn) => {
      btn.addEventListener('click', async (e) => {
        const id = e.target.closest('article').getAttribute('data-id');
        try {
          await window.W3Api.updateContactStatus(currentToken, id, 'read');
          if (window.showToast) window.showToast('Marked inquiry as read.', 'success');
          loadAllDashboardData();
        } catch (err) {
          if (window.showToast) window.showToast('Error: ' + err.message, 'error');
        }
      });
    });

    inquiriesList.querySelectorAll('.action-mark-unread').forEach((btn) => {
      btn.addEventListener('click', async (e) => {
        const id = e.target.closest('article').getAttribute('data-id');
        try {
          await window.W3Api.updateContactStatus(currentToken, id, 'unread');
          if (window.showToast) window.showToast('Marked inquiry as unread.', 'info');
          loadAllDashboardData();
        } catch (err) {
          if (window.showToast) window.showToast('Error: ' + err.message, 'error');
        }
      });
    });

    inquiriesList.querySelectorAll('.action-delete-contact').forEach((btn) => {
      btn.addEventListener('click', async (e) => {
        if (!confirm('Are you sure you want to permanently delete this contact inquiry?')) return;
        const id = e.target.closest('article').getAttribute('data-id');
        try {
          await window.W3Api.deleteContact(currentToken, id);
          if (window.showToast) window.showToast('Inquiry removed.', 'info');
          loadAllDashboardData();
        } catch (err) {
          if (window.showToast) window.showToast('Error deleting: ' + err.message, 'error');
        }
      });
    });
  }

  // Filter Buttons
  inquiryFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      inquiryFilterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentInquiryFilter = btn.getAttribute('data-filter');
      renderInquiries();
    });
  });

  // Search input
  if (inquirySearchInput) {
    inquirySearchInput.addEventListener('input', () => {
      renderInquiries();
    });
  }

  // =============================================================
  // 2. PROJECTS MANAGEMENT
  // =============================================================
  if (toggleAddProjectBtn) {
    toggleAddProjectBtn.addEventListener('click', () => {
      const isHidden = addProjectForm.style.display === 'none';
      addProjectForm.style.display = isHidden ? 'block' : 'none';
      if (toggleAddProjectIcon) {
        toggleAddProjectIcon.innerHTML = isHidden
          ? `<span>Close Form</span><i class="material-symbols-outlined">expand_less</i>`
          : `<span>Open Form</span><i class="material-symbols-outlined">expand_more</i>`;
      }
    });
  }

  if (cancelProjectBtn) {
    cancelProjectBtn.addEventListener('click', () => {
      addProjectForm.style.display = 'none';
      addProjectForm.reset();
      if (toggleAddProjectIcon) {
        toggleAddProjectIcon.innerHTML = `<span>Open Form</span><i class="material-symbols-outlined">expand_more</i>`;
      }
    });
  }

  if (addProjectForm) {
    addProjectForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const title = document.getElementById('projectTitle').value.trim();
      const subtitle = document.getElementById('projectSubtitle').value.trim();
      const category = document.getElementById('projectCategory').value;
      const year = document.getElementById('projectYear').value.trim();
      const featured = document.getElementById('projectFeatured').checked;
      const liveLink = document.getElementById('projectLiveLink').value.trim();
      const githubLink = document.getElementById('projectGithubLink').value.trim();
      const image = document.getElementById('projectImage').value.trim();
      const tags = document.getElementById('projectTags').value.trim();
      const summary = document.getElementById('projectSummary').value.trim();
      const overview = document.getElementById('projectOverview').value.trim();
      const features = document.getElementById('projectFeatures').value.trim();
      const challenges = document.getElementById('projectChallenges').value.trim();

      if (!title || !summary || !tags) {
        if (window.showToast) window.showToast('Please fill in Title, Tags, and Summary.', 'error');
        return;
      }

      const saveBtn = document.getElementById('saveProjectBtn');
      saveBtn.disabled = true;
      saveBtn.innerHTML = `<span>Publishing...</span>`;

      try {
        await window.W3Api.createProject(currentToken, {
          title,
          subtitle,
          category,
          date: year,
          featured,
          link: liveLink,
          github: githubLink,
          image,
          tags,
          summary,
          overview,
          features,
          challenges,
        });

        if (window.showToast) window.showToast('Project published successfully!', 'success');
        addProjectForm.reset();
        addProjectForm.style.display = 'none';
        loadAllDashboardData();
      } catch (err) {
        if (window.showToast) window.showToast('Failed to publish project: ' + err.message, 'error');
      } finally {
        saveBtn.disabled = false;
        saveBtn.innerHTML = `<i class="material-symbols-outlined">publish</i><span>Publish Project</span>`;
      }
    });
  }

  function renderProjects() {
    if (projectCountBadge) projectCountBadge.textContent = projectsData.length;

    if (!projectsData || projectsData.length === 0) {
      adminProjectsList.innerHTML = `<p class="font-body-md text-muted p-4">No projects found.</p>`;
      return;
    }

    adminProjectsList.innerHTML = projectsData.map((p) => {
      return `
        <article class="card-editorial p-4" data-id="${p.slug || p.id}">
          <div class="flex justify-between items-start mb-2">
            <div>
              <span class="project-category-badge mb-1">${(p.category || 'saas').toUpperCase()}</span>
              <h3 class="font-headline-sm" style="margin: 4px 0 2px 0;">${escapeHtml(p.title)}</h3>
              <p class="font-label-mono text-muted" style="font-size: 0.75rem;">${p.date || '2026'} ${p.featured ? '• FEATURED' : ''}</p>
            </div>
            <button class="btn-outline btn-sm action-delete-project" style="padding: 4px 8px; font-size: 0.75rem; border-color: var(--color-error); color: var(--color-error);">
              <i class="material-symbols-outlined" style="font-size: 0.9rem;">delete</i>
            </button>
          </div>

          <p class="font-body-sm text-muted mb-3" style="display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">${escapeHtml(p.summary || '')}</p>

          <div class="flex flex-wrap gap-1 mb-3">
            ${(p.tags || []).slice(0, 4).map((t) => `<span class="project-tag" style="font-size: 0.6875rem;">${t}</span>`).join('')}
          </div>

          <div class="flex items-center gap-2 pt-2" style="border-top: 1px solid var(--color-border-hairline);">
            <a href="project-detail.html?slug=${p.slug || p.id}" target="_blank" class="btn-outline btn-sm" style="padding: 3px 10px; font-size: 0.75rem;">
              <i class="material-symbols-outlined" style="font-size: 0.85rem;">visibility</i>
              <span>Case Study</span>
            </a>
            ${p.link ? `
              <a href="${p.link}" target="_blank" rel="noopener noreferrer" class="btn-primary btn-sm" style="padding: 3px 10px; font-size: 0.75rem;">
                <i class="material-symbols-outlined" style="font-size: 0.85rem;">open_in_new</i>
                <span>Live Demo</span>
              </a>
            ` : ''}
          </div>
        </article>
      `;
    }).join('');

    adminProjectsList.querySelectorAll('.action-delete-project').forEach((btn) => {
      btn.addEventListener('click', async (e) => {
        const id = e.target.closest('article').getAttribute('data-id');
        if (!confirm(`Are you sure you want to delete project "${id}"?`)) return;
        try {
          await window.W3Api.deleteProject(currentToken, id);
          if (window.showToast) window.showToast('Project deleted successfully.', 'info');
          loadAllDashboardData();
        } catch (err) {
          if (window.showToast) window.showToast('Error: ' + err.message, 'error');
        }
      });
    });
  }

  // =============================================================
  // 3. SKILLS MANAGEMENT
  // =============================================================
  if (toggleAddSkillBtn) {
    toggleAddSkillBtn.addEventListener('click', () => {
      const isHidden = addSkillForm.style.display === 'none';
      addSkillForm.style.display = isHidden ? 'block' : 'none';
      if (toggleAddSkillIcon) {
        toggleAddSkillIcon.innerHTML = isHidden
          ? `<span>Close Form</span><i class="material-symbols-outlined">expand_less</i>`
          : `<span>Open Form</span><i class="material-symbols-outlined">expand_more</i>`;
      }
    });
  }

  if (cancelSkillBtn) {
    cancelSkillBtn.addEventListener('click', () => {
      addSkillForm.style.display = 'none';
      addSkillForm.reset();
      if (toggleAddSkillIcon) {
        toggleAddSkillIcon.innerHTML = `<span>Open Form</span><i class="material-symbols-outlined">expand_more</i>`;
      }
    });
  }

  if (addSkillForm) {
    addSkillForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const name = document.getElementById('skillName').value.trim();
      const category = document.getElementById('skillCategory').value;
      const badge = document.getElementById('skillBadge').value.trim();
      const icon = document.getElementById('skillIcon').value.trim();
      const usedIn = document.getElementById('skillUsedIn').value.trim();
      const description = document.getElementById('skillDescription').value.trim();

      if (!name || !description) {
        if (window.showToast) window.showToast('Skill Name and Description are required.', 'error');
        return;
      }

      const saveBtn = document.getElementById('saveSkillBtn');
      saveBtn.disabled = true;
      saveBtn.innerHTML = `<span>Adding...</span>`;

      try {
        await window.W3Api.createSkill(currentToken, {
          name,
          category,
          badge,
          icon,
          usedIn,
          description,
        });

        if (window.showToast) window.showToast('Skill added successfully!', 'success');
        addSkillForm.reset();
        addSkillForm.style.display = 'none';
        loadAllDashboardData();
      } catch (err) {
        if (window.showToast) window.showToast('Failed to add skill: ' + err.message, 'error');
      } finally {
        saveBtn.disabled = false;
        saveBtn.innerHTML = `<i class="material-symbols-outlined">add_task</i><span>Add Skill</span>`;
      }
    });
  }

  function renderSkills() {
    if (skillsCountBadge) skillsCountBadge.textContent = skillsData.length;

    if (!skillsData || skillsData.length === 0) {
      adminSkillsList.innerHTML = `<p class="font-body-md text-muted p-4">No skills loaded.</p>`;
      return;
    }

    adminSkillsList.innerHTML = skillsData.map((s) => {
      const id = s._id || s.id || s.name;
      return `
        <article class="card-editorial p-4" data-id="${id}">
          <div class="flex justify-between items-start mb-2">
            <div class="flex items-center gap-2">
              <i class="material-symbols-outlined text-primary" style="font-size: 1.5rem;">${s.icon || 'code'}</i>
              <div>
                <h4 class="font-headline-sm" style="margin: 0; font-size: 1rem;">${escapeHtml(s.name)}</h4>
                <span class="font-label-mono text-primary" style="font-size: 0.7rem;">${(s.category || 'tech').toUpperCase()} • ${s.badge || 'CORE'}</span>
              </div>
            </div>
            <button class="btn-outline btn-sm action-delete-skill" style="padding: 3px 8px; font-size: 0.75rem; border-color: var(--color-error); color: var(--color-error);">
              <i class="material-symbols-outlined" style="font-size: 0.85rem;">delete</i>
            </button>
          </div>

          <p class="font-body-sm text-muted mb-2" style="font-size: 0.8125rem;">${escapeHtml(s.description)}</p>

          ${s.usedIn && s.usedIn.length > 0 ? `
            <div class="font-label-mono text-muted" style="font-size: 0.75rem;">
              Used in: <span style="color: var(--color-on-surface);">${escapeHtml(s.usedIn.join(', '))}</span>
            </div>
          ` : ''}
        </article>
      `;
    }).join('');

    adminSkillsList.querySelectorAll('.action-delete-skill').forEach((btn) => {
      btn.addEventListener('click', async (e) => {
        const id = e.target.closest('article').getAttribute('data-id');
        if (!confirm('Are you sure you want to remove this skill?')) return;
        try {
          await window.W3Api.deleteSkill(currentToken, id);
          if (window.showToast) window.showToast('Skill removed.', 'info');
          loadAllDashboardData();
        } catch (err) {
          if (window.showToast) window.showToast('Error deleting skill: ' + err.message, 'error');
        }
      });
    });
  }

  // =============================================================
  // 4. RESUME MANAGER
  // =============================================================
  async function loadResumeInfo() {
    try {
      const info = await window.W3Api.getResumeInfo(currentToken);
      if (info && info.exists) {
        if (resumeFileName) resumeFileName.textContent = info.filename || 'Lalit_Resume.pdf';
        if (resumeMetaText) {
          const date = info.updatedAt ? new Date(info.updatedAt).toLocaleString() : 'Recently';
          resumeMetaText.textContent = `File Size: ${info.size || 'N/A'} • Last Updated: ${date}`;
        }
        if (resumeStatusBadge) {
          resumeStatusBadge.textContent = 'Active on Portfolio';
          resumeStatusBadge.style.color = 'var(--color-primary)';
        }
      }
    } catch (err) {
      console.warn('Could not load resume info:', err.message);
    }
  }

  if (resumeUploadForm) {
    resumeUploadForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      if (!resumeFileInput.files || resumeFileInput.files.length === 0) {
        if (window.showToast) window.showToast('Please choose a PDF file to upload.', 'error');
        return;
      }

      const file = resumeFileInput.files[0];
      if (!file.name.toLowerCase().endsWith('.pdf')) {
        if (window.showToast) window.showToast('Only PDF files are supported.', 'error');
        return;
      }

      const formData = new FormData();
      formData.append('resume', file);

      uploadResumeBtn.disabled = true;
      uploadResumeBtn.innerHTML = `<span>Uploading PDF...</span>`;

      try {
        const res = await window.W3Api.uploadResume(currentToken, formData);
        if (window.showToast) {
          window.showToast('Resume uploaded successfully! New version is now active.', 'success', 5000);
        }
        if (resumeUploadAlert) {
          resumeUploadAlert.textContent = `✅ Successfully uploaded: ${res.filename} (${res.size})`;
          resumeUploadAlert.style.color = 'var(--color-primary)';
          resumeUploadAlert.style.display = 'block';
        }
        resumeUploadForm.reset();
        loadResumeInfo();
      } catch (err) {
        if (window.showToast) window.showToast('Upload failed: ' + err.message, 'error');
        if (resumeUploadAlert) {
          resumeUploadAlert.textContent = '❌ Upload error: ' + err.message;
          resumeUploadAlert.style.color = 'var(--color-error)';
          resumeUploadAlert.style.display = 'block';
        }
      } finally {
        uploadResumeBtn.disabled = false;
        uploadResumeBtn.innerHTML = `<i class="material-symbols-outlined">cloud_upload</i><span>Upload & Deploy Resume</span>`;
      }
    });
  }

  // =============================================================
  // 5. SUBSCRIBERS & EMAIL DIAGNOSTICS
  // =============================================================
  function renderSubscribers() {
    if (subscribersCountLabel) {
      subscribersCountLabel.textContent = `Active Subscribers (${subscribersData.length})`;
    }

    if (!subscribersData || subscribersData.length === 0) {
      subscribersList.innerHTML = `<p class="font-body-md text-muted text-center py-4">No subscribers found yet.</p>`;
      return;
    }

    subscribersList.innerHTML = `
      <div class="flex flex-col gap-2">
        ${subscribersData.map((s, idx) => {
          const dateStr = s.createdAt ? new Date(s.createdAt).toLocaleDateString() : 'Active';
          return `
            <div class="flex justify-between items-center py-2" style="border-bottom: 1px solid var(--color-border-hairline);">
              <div class="flex items-center gap-2">
                <span class="font-label-mono text-muted" style="width: 28px;">#${idx + 1}</span>
                <span class="font-body-md">${escapeHtml(s.email)}</span>
              </div>
              <span class="font-label-mono text-muted" style="font-size: 0.75rem;">${dateStr}</span>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  if (copySubscribersBtn) {
    copySubscribersBtn.addEventListener('click', () => {
      if (!subscribersData || subscribersData.length === 0) {
        if (window.showToast) window.showToast('No subscriber emails to copy.', 'info');
        return;
      }
      const emails = subscribersData.map((s) => s.email).join(', ');
      navigator.clipboard.writeText(emails).then(() => {
        if (window.showToast) window.showToast(`Copied ${subscribersData.length} emails to clipboard!`, 'success');
      });
    });
  }

  // Test Email Button
  if (sendTestEmailBtn) {
    sendTestEmailBtn.addEventListener('click', async () => {
      sendTestEmailBtn.disabled = true;
      sendTestEmailBtn.innerHTML = `<span>Sending test email...</span>`;
      testEmailStatus.style.display = 'block';
      testEmailStatus.textContent = 'Contacting SMTP server (smtp.gmail.com:465)...';
      testEmailStatus.style.color = 'var(--color-outline)';

      try {
        const res = await window.W3Api.sendTestEmail(currentToken);
        testEmailStatus.textContent = `✅ ${res.message || 'Delivered to sainilalit2751@gmail.com'}`;
        testEmailStatus.style.color = 'var(--color-primary)';
        if (window.showToast) {
          window.showToast('Test email sent to sainilalit2751@gmail.com!', 'success', 5000);
        }
      } catch (err) {
        testEmailStatus.textContent = `⚠️ Dispatch status: ${err.message}`;
        testEmailStatus.style.color = 'var(--color-error)';
        if (window.showToast) {
          window.showToast('Email test: ' + err.message, 'error', 6000);
        }
      } finally {
        sendTestEmailBtn.disabled = false;
        sendTestEmailBtn.innerHTML = `<i class="material-symbols-outlined" style="font-size: 1rem;">send</i><span>Send Test Email to Lalit</span>`;
      }
    });
  }

  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  // Auto-init on page load
  if (currentToken) {
    showDashboard();
  } else {
    showLogin();
  }
});
