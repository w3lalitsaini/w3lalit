/**
 * W3 LALIT PORTFOLIO — BACKEND API CONNECTOR
 * Centralized API client for Contact inquiries, Newsletter subscriptions, Projects, Testimonials, and Admin Portal
 */

(function (window) {
  // Auto-detect environment: Use localhost:3000 if developing locally, or production backend URL
  const isLocal =
    window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1' ||
    window.location.hostname === '';

  const API_BASE_URL = isLocal
    ? 'http://localhost:3000'
    : 'https://w3lalit-backend.onrender.com'; // fallback / production API URL

  const W3Api = {
    baseUrl: API_BASE_URL,

    /**
     * Check Backend API Health & DB status
     */
    async checkHealth() {
      try {
        const res = await fetch(`${this.baseUrl}/api/health`, {
          method: 'GET',
          headers: { Accept: 'application/json' },
        });
        if (!res.ok) throw new Error('Health check returned ' + res.status);
        return await res.json();
      } catch (err) {
        return { status: 'offline', error: err.message };
      }
    },

    /**
     * Submit Contact / Inquiry Form
     */
    async submitContact(data) {
      try {
        const res = await fetch(`${this.baseUrl}/contact/submit`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(data),
        });

        const result = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(result.message || 'Failed to submit contact form');
        }
        return { success: true, message: result.message || 'Message sent successfully!' };
      } catch (err) {
        console.error('API submitContact error:', err);
        throw err;
      }
    },

    /**
     * Subscribe to Newsletter
     */
    async subscribeNewsletter(email) {
      try {
        const res = await fetch(`${this.baseUrl}/newsletter/subscribe`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({ email }),
        });

        const result = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(result.message || 'Failed to subscribe');
        }
        return { success: true, message: result.message || 'Subscribed successfully!' };
      } catch (err) {
        console.error('API subscribeNewsletter error:', err);
        throw err;
      }
    },

    /**
     * Get Projects from Backend API
     */
    async getProjects(params = {}) {
      try {
        const query = new URLSearchParams(params).toString();
        const url = `${this.baseUrl}/api/projects${query ? '?' + query : ''}`;
        const res = await fetch(url, {
          method: 'GET',
          headers: { Accept: 'application/json' },
        });
        if (!res.ok) throw new Error('Failed to fetch projects');
        const data = await res.json();
        return data.data || [];
      } catch (err) {
        console.warn('API getProjects failed, falling back to local dataset:', err.message);
        return null; // Signals caller to use local PROJECTS_DATA
      }
    },

    /**
     * Get Single Project by Slug
     */
    async getProjectBySlug(slug) {
      try {
        const res = await fetch(`${this.baseUrl}/api/projects/${slug}`, {
          method: 'GET',
          headers: { Accept: 'application/json' },
        });
        if (!res.ok) throw new Error('Project not found');
        const data = await res.json();
        return data.data || null;
      } catch (err) {
        return null;
      }
    },

    /**
     * Get Testimonials from Backend API
     */
    async getTestimonials() {
      try {
        const res = await fetch(`${this.baseUrl}/api/testimonials`, {
          method: 'GET',
          headers: { Accept: 'application/json' },
        });
        if (!res.ok) throw new Error('Failed to fetch testimonials');
        const data = await res.json();
        return data.data || [];
      } catch (err) {
        console.warn('API getTestimonials failed, using static markup:', err.message);
        return null;
      }
    },

    /**
     * Admin Authentication
     */
    async adminLogin(email, password) {
      const res = await fetch(`${this.baseUrl}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Invalid credentials');
      return data;
    },

    /**
     * Admin Dashboard Telemetry & Stats
     */
    async getAdminStats(token) {
      const res = await fetch(`${this.baseUrl}/admin/stats`, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/json',
        },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to fetch admin stats');
      return data.data;
    },

    /**
     * Admin Contacts List
     */
    async getAdminContacts(token) {
      const res = await fetch(`${this.baseUrl}/admin/contacts`, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/json',
        },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to fetch contacts');
      return data.data || [];
    },

    /**
     * Update Contact Inquiries Status
     */
    async updateContactStatus(token, id, status) {
      const res = await fetch(`${this.baseUrl}/admin/contacts/${id}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
          Accept: 'application/json',
        },
        body: JSON.stringify({ status }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to update contact');
      return data.data;
    },

    /**
     * Delete Contact Inquiry
     */
    async deleteContact(token, id) {
      const res = await fetch(`${this.baseUrl}/admin/contacts/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/json',
        },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to delete contact');
      return data;
    },

    /**
     * Admin Subscribers List
     */
    async getAdminSubscribers(token) {
      const res = await fetch(`${this.baseUrl}/admin/subscribers`, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/json',
        },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to fetch subscribers');
      return data.data || [];
    },

    /**
     * Project Management (Create / Delete)
     */
    async createProject(token, projectData) {
      const res = await fetch(`${this.baseUrl}/projects`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
          Accept: 'application/json',
        },
        body: JSON.stringify(projectData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to create project');
      return data;
    },

    async deleteProject(token, id) {
      const res = await fetch(`${this.baseUrl}/projects/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/json',
        },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to delete project');
      return data;
    },

    /**
     * Skills Management (Fetch / Create / Delete)
     */
    async getSkills(category = 'all') {
      try {
        const url = `${this.baseUrl}/api/skills${category && category !== 'all' ? '?category=' + category : ''}`;
        const res = await fetch(url, { headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error('Failed to fetch skills');
        const data = await res.json();
        return data.data || [];
      } catch (err) {
        console.warn('API getSkills failed:', err.message);
        return [];
      }
    },

    async createSkill(token, skillData) {
      const res = await fetch(`${this.baseUrl}/skills`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
          Accept: 'application/json',
        },
        body: JSON.stringify(skillData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to create skill');
      return data;
    },

    async deleteSkill(token, id) {
      const res = await fetch(`${this.baseUrl}/skills/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/json',
        },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to delete skill');
      return data;
    },

    /**
     * Resume Management (Upload / Info)
     */
    async uploadResume(token, formData) {
      const res = await fetch(`${this.baseUrl}/admin/resume`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/json',
        },
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to upload resume');
      return data;
    },

    async getResumeInfo(token) {
      const res = await fetch(`${this.baseUrl}/admin/resume-info`, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/json',
        },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to fetch resume info');
      return data;
    },

    /**
     * Diagnostic Test Email Delivery
     */
    async sendTestEmail(token) {
      const res = await fetch(`${this.baseUrl}/admin/test-email`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/json',
        },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to dispatch test email');
      return data;
    },
  };

  window.W3Api = W3Api;
})(window);
