/**
 * W3 LALIT PORTFOLIO — INTERACTIVE SERVICES ESTIMATOR & LIVE SLA
 * Allows clients to configure their project scope, timeline, and add-ons, then pre-fill Contact Inquiry.
 */

document.addEventListener('DOMContentLoaded', async () => {
  // 1. Live Backend Health Indicator on Services Page
  const apiStatusText = document.getElementById('servicesApiStatus');
  if (apiStatusText && window.W3Api) {
    const health = await window.W3Api.checkHealth();
    if (health && health.status === 'online') {
      apiStatusText.textContent = 'Backend API: Online & Accepting Inquiries';
    } else {
      apiStatusText.textContent = 'Direct Email & WhatsApp Desk Active';
    }
  }

  // 2. Interactive Scope Estimator
  const estimator = document.getElementById('scopeEstimator');
  if (!estimator) return;

  const SERVICE_CONFIG = {
    saas: { label: 'SaaS MVP Engineering', baseWeeks: 3, stack: 'Next.js, Node.js, MongoDB, JWT' },
    'full-stack': { label: 'Full-Stack Web Application', baseWeeks: 3, stack: 'React, Express.js, MongoDB, REST' },
    ecommerce: { label: 'E-Commerce Storefront', baseWeeks: 2, stack: 'Next.js, Stripe/Razorpay, MongoDB' },
    redesign: { label: 'UI/UX Modernization & Speedup', baseWeeks: 1, stack: 'HTML5/CSS3, GSAP, Core Web Vitals' },
    api: { label: 'Custom REST API Architecture', baseWeeks: 2, stack: 'Node.js, Express, MongoDB/Redis' },
  };

  const SCALE_MULT = {
    starter: { label: 'Starter / MVP', weeksAdd: 0, deliverables: 'Core workflows, responsive UI, cloud deployment' },
    growth: { label: 'Growth / Multi-Role', weeksAdd: 1, deliverables: 'Full CRUD, admin dashboard, analytics & email alerts' },
    enterprise: { label: 'Scale / Custom System', weeksAdd: 2, deliverables: 'Custom integrations, caching, CI/CD & 30-day SLA' },
  };

  let selectedService = 'saas';
  let selectedScale = 'starter';
  const selectedAddons = new Set();

  const serviceBtns = estimator.querySelectorAll('[data-est-service]');
  const scaleBtns = estimator.querySelectorAll('[data-est-scale]');
  const addonBtns = estimator.querySelectorAll('[data-est-addon]');

  const outService = document.getElementById('estOutService');
  const outTimeline = document.getElementById('estOutTimeline');
  const outStack = document.getElementById('estOutStack');
  const outDeliverables = document.getElementById('estOutDeliverables');
  const proceedBtn = document.getElementById('estProceedBtn');

  function updateSummary() {
    const svc = SERVICE_CONFIG[selectedService] || SERVICE_CONFIG.saas;
    const scl = SCALE_MULT[selectedScale] || SCALE_MULT.starter;
    const addonWeeks = selectedAddons.size >= 3 ? 1 : 0;
    const minWeeks = svc.baseWeeks + scl.weeksAdd + addonWeeks;
    const maxWeeks = minWeeks + 1;
    const timelineStr = `${minWeeks}–${maxWeeks} Weeks`;

    if (outService) outService.textContent = `${svc.label} (${scl.label})`;
    if (outTimeline) outTimeline.textContent = timelineStr;
    if (outStack) outStack.textContent = svc.stack;

    const addonsList = Array.from(selectedAddons);
    if (outDeliverables) {
      outDeliverables.textContent = addonsList.length
        ? `${scl.deliverables} + ${addonsList.join(', ')}`
        : scl.deliverables;
    }

    if (proceedBtn) {
      const params = new URLSearchParams({
        scope: selectedService,
        scale: scl.label,
        timeline: timelineStr,
        addons: addonsList.join(', '),
      });
      proceedBtn.href = `/pages/contact.html?${params.toString()}`;
    }
  }

  serviceBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      serviceBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      selectedService = btn.getAttribute('data-est-service');
      updateSummary();
    });
  });

  scaleBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      scaleBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      selectedScale = btn.getAttribute('data-est-scale');
      updateSummary();
    });
  });

  addonBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-est-addon');
      if (selectedAddons.has(val)) {
        selectedAddons.delete(val);
        btn.classList.remove('active');
      } else {
        selectedAddons.add(val);
        btn.classList.add('active');
      }
      updateSummary();
    });
  });

  updateSummary();
});
