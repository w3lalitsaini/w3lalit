/**
 * W3 LALIT PORTFOLIO — ADMIN CONTROL CENTER CONTROLLER
 * Inquiries management, subscriber lists, real-time telemetry, status transitions
 */

document.addEventListener('DOMContentLoaded', () => {
  const loginSection = document.getElementById('adminLoginSection');
  const dashboardSection = document.getElementById('adminDashboardSection');
  const loginForm = document.getElementById('adminLoginForm');
  const emailInput = document.getElementById('adminEmail');
  const passwordInput = document.getElementById('adminPassword');
  const loginErrorAlert = document.getElementById('loginErrorAlert');
  const loginBtn = document.getElementById('adminLoginBtn');
  const logoutBtn = document.getElementById('adminLogoutBtn');
  const refreshBtn = document.getElementById('adminRefreshBtn');

  // Dashboard Metrics & Elements
  const userBadge = document.getElementById('adminUserBadge');
  const apiStatusBadge = document.getElementById('apiStatusBadge');
  const dbStatusDesc = document.getElementById('dbStatusDesc');
  const metricTotalContacts = document.getElementById('metricTotalContacts');
  const metricUnreadContacts = document.getElementById('metricUnreadContacts');
  const metricSubscribers = document.getElementById('metricSubscribers');
  const metricProjects = document.getElementById('metricProjects');

  // Tabs
  const tabInquiriesBtn = document.getElementById('tabInquiriesBtn');
  const tabSubscribersBtn = document.getElementById('tabSubscribersBtn');
  const inquiriesTabPane = document.getElementById('inquiriesTabPane');
  const subscribersTabPane = document.getElementById('subscribersTabPane');
  const inquiriesList = document.getElementById('inquiriesList');
  const inquiriesLoading = document.getElementById('inquiriesLoading');
  const inquiriesEmpty = document.getElementById('inquiriesEmpty');
  const subscribersList = document.getElementById('subscribersList');
  const subscribersCountLabel = document.getElementById('subscribersCountLabel');
  const copySubscribersBtn = document.getElementById('copySubscribersBtn');

  const TOKEN_KEY = 'w3_admin_token';
  let currentToken = localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY);
  let subscribersData = [];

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
    loadDashboardData();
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
        showLoginError(err.message || 'Authentication failed. Please verify credentials.');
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
      if (window.showToast) {
        window.showToast('You have been signed out.', 'info');
      }
      showLogin();
    });
  }

  if (refreshBtn) {
    refreshBtn.addEventListener('click', () => {
      loadDashboardData();
      if (window.showToast) window.showToast('Dashboard data refreshed.', 'info');
    });
  }

  // -------------------------------------------------------------
  // Tab Switching
  // -------------------------------------------------------------
  if (tabInquiriesBtn && tabSubscribersBtn) {
    tabInquiriesBtn.addEventListener('click', () => {
      tabInquiriesBtn.className = 'btn-primary';
      tabSubscribersBtn.className = 'btn-outline';
      inquiriesTabPane.style.display = 'block';
      subscribersTabPane.style.display = 'none';
    });

    tabSubscribersBtn.addEventListener('click', () => {
      tabSubscribersBtn.className = 'btn-primary';
      tabInquiriesBtn.className = 'btn-outline';
      inquiriesTabPane.style.display = 'none';
      subscribersTabPane.style.display = 'block';
    });
  }

  // -------------------------------------------------------------
  // Load Dashboard Data (Stats, Contacts, Subscribers)
  // -------------------------------------------------------------
  async function loadDashboardData() {
    if (!currentToken) {
      showLogin();
      return;
    }

    try {
      // 1. Fetch Stats & System Telemetry
      const [stats, contacts, subscribers] = await Promise.all([
        window.W3Api.getAdminStats(currentToken),
        window.W3Api.getAdminContacts(currentToken),
        window.W3Api.getAdminSubscribers(currentToken),
      ]);

      // Update Metric Badges
      if (metricTotalContacts) metricTotalContacts.textContent = stats.totalContacts ?? contacts.length;
      if (metricUnreadContacts) metricUnreadContacts.textContent = stats.unreadContacts ?? 0;
      if (metricSubscribers) metricSubscribers.textContent = stats.totalSubscribers ?? subscribers.length;
      if (metricProjects) metricProjects.textContent = stats.totalProjects ?? 10;

      // Update Status Banner
      if (apiStatusBadge) {
        apiStatusBadge.textContent = 'API: ONLINE (LIVE)';
        apiStatusBadge.style.color = 'var(--color-primary)';
      }
      if (dbStatusDesc) {
        dbStatusDesc.textContent = stats.dbStatus === 'connected'
          ? 'Database: Connected (MongoDB Atlas Active)'
          : 'Database: Active (Resilient Storage Mode)';
      }

      // Render Lists
      renderContacts(contacts);
      renderSubscribers(subscribers);
    } catch (err) {
      console.error('Failed to load dashboard data:', err);
      if (err.message && (err.message.includes('401') || err.message.includes('token') || err.message.includes('denied'))) {
        localStorage.removeItem(TOKEN_KEY);
        currentToken = null;
        showLogin();
        showLoginError('Session expired. Please sign in again.');
      } else {
        if (window.showToast) {
          window.showToast('Error connecting to backend API: ' + err.message, 'error');
        }
      }
    }
  }

  // -------------------------------------------------------------
  // Render Contacts / Inquiries
  // -------------------------------------------------------------
  function renderContacts(contacts) {
    if (inquiriesLoading) inquiriesLoading.style.display = 'none';

    if (!contacts || contacts.length === 0) {
      if (inquiriesEmpty) inquiriesEmpty.style.display = 'block';
      if (inquiriesList) inquiriesList.innerHTML = '';
      return;
    }

    if (inquiriesEmpty) inquiriesEmpty.style.display = 'none';

    inquiriesList.innerHTML = contacts.map(c => {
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
            ${c.phone ? `<span>• <strong>Phone:</strong> ${escapeHtml(c.phone)}</span>` : ''}
            <span>• <strong>Scope:</strong> ${escapeHtml(c.niche || c.projectType || 'General')}</span>
            <span>• <strong>Subject:</strong> ${escapeHtml(c.subject || 'Inquiry')}</span>
          </div>

          <div class="font-body-md p-3 mb-3" style="background: var(--color-surface-variant, rgba(0,0,0,0.02)); border-radius: 4px; border-left: 3px solid var(--color-primary); white-space: pre-wrap;">${escapeHtml(c.message)}</div>

          <div class="flex items-center gap-2">
            ${isUnread ? `
              <button class="btn-outline btn-sm action-mark-read" data-action="read" style="padding: 4px 10px; font-size: 0.75rem;">
                <i class="material-symbols-outlined" style="font-size: 0.9rem;">done</i>
                <span>Mark as Read</span>
              </button>
            ` : ''}
            <a href="mailto:${encodeURIComponent(c.email)}?subject=${encodeURIComponent('Re: ' + (c.subject || 'Your project inquiry with W3 Lalit'))}" class="btn-primary btn-sm" style="padding: 4px 10px; font-size: 0.75rem;">
              <i class="material-symbols-outlined" style="font-size: 0.9rem;">reply</i>
              <span>Reply via Email</span>
            </a>
            <button class="btn-outline btn-sm action-delete-contact" data-action="delete" style="padding: 4px 10px; font-size: 0.75rem; margin-left: auto; border-color: var(--color-error); color: var(--color-error);">
              <i class="material-symbols-outlined" style="font-size: 0.9rem;">delete</i>
              <span>Delete</span>
            </button>
          </div>
        </article>
      `;
    }).join('');

    // Attach actions
    inquiriesList.querySelectorAll('.action-mark-read').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        const card = e.target.closest('article');
        const id = card.getAttribute('data-id');
        try {
          await window.W3Api.updateContactStatus(currentToken, id, 'read');
          if (window.showToast) window.showToast('Marked inquiry as read.', 'success');
          loadDashboardData();
        } catch (err) {
          if (window.showToast) window.showToast('Failed to update status: ' + err.message, 'error');
        }
      });
    });

    inquiriesList.querySelectorAll('.action-delete-contact').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        if (!confirm('Are you sure you want to delete this contact submission?')) return;
        const card = e.target.closest('article');
        const id = card.getAttribute('data-id');
        try {
          await window.W3Api.deleteContact(currentToken, id);
          if (window.showToast) window.showToast('Inquiry deleted.', 'info');
          loadDashboardData();
        } catch (err) {
          if (window.showToast) window.showToast('Failed to delete: ' + err.message, 'error');
        }
      });
    });
  }

  // -------------------------------------------------------------
  // Render Subscribers List
  // -------------------------------------------------------------
  function renderSubscribers(subscribers) {
    subscribersData = subscribers || [];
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
      const emails = subscribersData.map(s => s.email).join(', ');
      navigator.clipboard.writeText(emails).then(() => {
        if (window.showToast) window.showToast(`Copied ${subscribersData.length} emails to clipboard!`, 'success');
      });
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
