/**
 * W3 LALIT PORTFOLIO — INTERACTIVE & RELIABLE CONTACT FORM CONTROLLER
 * Features: URL scope pre-fill, budget/timeline pills, draft auto-save, live validation, and receipt card.
 */

document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  const submitBtn = document.getElementById('contactSubmitBtn');
  const receiptCard = document.getElementById('submissionReceipt');
  const messageInput = document.getElementById('message');
  const charCounter = document.getElementById('messageCharCounter');
  const serverStatusEl = document.getElementById('contactServerStatus');
  const clearDraftBtn = document.getElementById('clearDraftBtn');
  const DRAFT_KEY = 'w3lalit_contact_draft_v1';

  // Wake up Render backend & display live server status
  if (serverStatusEl && window.W3Api) {
    window.W3Api.checkHealth().then((health) => {
      if (health && health.status === 'online') {
        serverStatusEl.textContent = 'Inquiry Server: Online & Ready';
      } else {
        serverStatusEl.textContent = 'Server Sleeping (Auto-Wake Active) • Direct WhatsApp Ready';
      }
    });
  }

  if (clearDraftBtn && contactForm) {
    clearDraftBtn.addEventListener('click', () => {
      localStorage.removeItem(DRAFT_KEY);
      contactForm.reset();
      clearDraftBtn.style.display = 'none';
      if (charCounter) charCounter.textContent = '0 / 2000 characters';
      if (window.showToast) window.showToast('Saved draft cleared.', 'info');
    });
  }

  let selectedBudget = 'Flexible / Discuss';
  let selectedUrgency = 'Standard (2-4 Weeks)';

  // 1. Pre-fill from URL Query Parameters (?scope=...&scale=...&timeline=...&addons=...)
  const urlParams = new URLSearchParams(window.location.search);
  const scopeParam = urlParams.get('scope');
  const scaleParam = urlParams.get('scale');
  const timelineParam = urlParams.get('timeline');
  const addonsParam = urlParams.get('addons');

  if (contactForm) {
    const projectTypeSelect = contactForm.querySelector('#projectType');
    const subjectInput = contactForm.querySelector('#subject');

    if (scopeParam && projectTypeSelect) {
      for (const opt of projectTypeSelect.options) {
        if (opt.value.toLowerCase() === scopeParam.toLowerCase()) {
          opt.selected = true;
          break;
        }
      }
    }

    if (scopeParam && subjectInput && !subjectInput.value) {
      const label = projectTypeSelect?.selectedOptions?.[0]?.text || scopeParam;
      subjectInput.value = scaleParam ? `${label} (${scaleParam})` : `Inquiry: ${label}`;
    }

    if ((timelineParam || addonsParam) && messageInput && !messageInput.value) {
      const parts = [];
      if (timelineParam) parts.push(`Target Timeline: ${timelineParam}`);
      if (addonsParam) parts.push(`Requested Add-ons: ${addonsParam}`);
      messageInput.value = `${parts.join('\n')}\n\nProject Details:\n`;
    }
  }

  // 2. Budget & Urgency Interactive Pills
  const budgetPills = document.querySelectorAll('[data-budget]');
  budgetPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      budgetPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      selectedBudget = pill.getAttribute('data-budget');
    });
  });

  const urgencyPills = document.querySelectorAll('[data-urgency]');
  urgencyPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      urgencyPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      selectedUrgency = pill.getAttribute('data-urgency');
    });
  });

  // 3. Live Character Counter
  function updateCharCounter() {
    if (!messageInput || !charCounter) return;
    const len = messageInput.value.length;
    charCounter.textContent = `${len} / 2000 characters`;
  }
  if (messageInput) {
    messageInput.addEventListener('input', updateCharCounter);
    updateCharCounter();
  }

  // 4. Draft Auto-Save (only if no URL pre-fill overrode it)
  if (contactForm && !scopeParam) {
    try {
      const saved = JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null');
      if (saved) {
        if (clearDraftBtn) clearDraftBtn.style.display = 'inline-flex';
        if (saved.name && contactForm.querySelector('#name')) contactForm.querySelector('#name').value = saved.name;
        if (saved.email && contactForm.querySelector('#email')) contactForm.querySelector('#email').value = saved.email;
        if (saved.phone && contactForm.querySelector('#phone')) contactForm.querySelector('#phone').value = saved.phone;
        if (saved.subject && contactForm.querySelector('#subject')) contactForm.querySelector('#subject').value = saved.subject;
        if (saved.message && messageInput) {
          messageInput.value = saved.message;
          updateCharCounter();
        }
      }
    } catch (_) {}
  }

  if (contactForm) {
    contactForm.addEventListener('input', () => {
      try {
        localStorage.setItem(
          DRAFT_KEY,
          JSON.stringify({
            name: contactForm.querySelector('#name')?.value || '',
            email: contactForm.querySelector('#email')?.value || '',
            phone: contactForm.querySelector('#phone')?.value || '',
            subject: contactForm.querySelector('#subject')?.value || '',
            message: messageInput?.value || '',
          })
        );
      } catch (_) {}
    });
  }

  if (!contactForm) return;

  function validateField(input) {
    const errorEl = document.getElementById(`${input.id}-error`);
    let isValid = true;
    let message = '';

    if (input.required && !input.value.trim()) {
      isValid = false;
      message = 'This field is required.';
    } else if (input.type === 'email' && input.value.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(input.value.trim())) {
        isValid = false;
        message = 'Please enter a valid email address.';
      }
    }

    if (errorEl) {
      errorEl.textContent = message;
      errorEl.style.display = isValid ? 'none' : 'block';
    }

    input.classList.toggle('field-invalid', !isValid);
    input.classList.toggle('field-valid', isValid && input.value.trim().length > 0);
    return isValid;
  }

  const inputsToValidate = contactForm.querySelectorAll('input[required], select[required], textarea[required]');
  inputsToValidate.forEach((input) => {
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => {
      if (input.classList.contains('field-invalid') || input.value.trim().length > 0) {
        validateField(input);
      }
    });
  });

  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const honeypot = contactForm.querySelector('input[name="_gotcha"]');
    if (honeypot && honeypot.value) return;

    let allValid = true;
    inputsToValidate.forEach((input) => {
      if (!validateField(input)) allValid = false;
    });

    if (!allValid) {
      if (formStatus) {
        formStatus.style.display = 'block';
        formStatus.textContent = 'Please complete all required fields highlighted below.';
        formStatus.className = 'form-status status-error';
      }
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.classList.add('loading');
      submitBtn.innerHTML = `<span class="spinner-sm"></span><span>TRANSMITTING TO SERVER...</span>`;
    }

    if (formStatus) {
      formStatus.style.display = 'block';
      formStatus.textContent = 'Connecting to backend & dispatching inquiry...';
      formStatus.className = 'form-status status-loading';
    }

    const rawMessage = contactForm.querySelector('#message')?.value?.trim() || '';
    const enrichedMessage = `${rawMessage}\n\n[Budget: ${selectedBudget} | Timeline: ${selectedUrgency}]`;

    const payload = {
      name: contactForm.querySelector('#name')?.value?.trim() || '',
      email: contactForm.querySelector('#email')?.value?.trim() || '',
      phone: contactForm.querySelector('#phone')?.value?.trim() || '',
      projectType: contactForm.querySelector('#projectType')?.value || 'saas',
      subject: contactForm.querySelector('#subject')?.value?.trim() || 'Portfolio Inquiry',
      message: enrichedMessage,
    };

    try {
      let result;
      const sendRequest = async () => {
        if (window.W3Api) {
          return await window.W3Api.submitContact(payload);
        }
        const response = await fetch('https://w3lalit-backend.onrender.com/contact/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        });
        const json = await response.json();
        if (!response.ok) throw new Error(json.message || 'Submission error');
        return json;
      };

      try {
        result = await sendRequest();
      } catch (firstErr) {
        // Automatic retry once if Render Free Tier is cold-starting
        if (formStatus) {
          formStatus.textContent = 'Waking up server & retrying automatically...';
        }
        await new Promise((r) => setTimeout(r, 2500));
        result = await sendRequest();
      }

      if (formStatus) {
        formStatus.textContent = 'INQUIRY RECEIVED — EMAIL & DATABASE LOGGED';
        formStatus.className = 'form-status status-success';
      }

      if (window.showToast) {
        window.showToast(result.message || 'Thank you! Your inquiry has been received.', 'success', 5000);
      }

      // Show Reliable Submission Receipt Card
      if (receiptCard) {
        const refId = `W3L-${Date.now().toString(36).toUpperCase().slice(-6)}`;
        receiptCard.style.display = 'block';
        receiptCard.innerHTML = `
          <div class="flex items-center gap-2 mb-2">
            <i class="material-symbols-outlined text-primary">verified</i>
            <strong class="font-headline-sm">Inquiry Confirmed — Ref #${refId}</strong>
          </div>
          <p class="font-body-sm text-muted mb-3">
            Thank you, <strong>${payload.name}</strong>! Your details have been saved. Expect a reply at <strong>${payload.email}</strong> within 24 hours.
          </p>
          <div class="flex flex-wrap gap-2">
            <a href="https://wa.me/919887374746?text=${encodeURIComponent(`Hi Lalit, I just submitted inquiry #${refId} (${payload.subject}).`)}" target="_blank" rel="noopener noreferrer" class="btn-outline btn-sm font-label-mono">
              <i class="material-symbols-outlined font-sm">chat</i> Fast-Track on WhatsApp
            </a>
          </div>
        `;
      }

      localStorage.removeItem(DRAFT_KEY);
      contactForm.reset();
      updateCharCounter();
      inputsToValidate.forEach((inp) => inp.classList.remove('field-valid', 'field-invalid'));
    } catch (err) {
      if (formStatus) {
        formStatus.style.display = 'block';
        formStatus.textContent = 'Server is waking up or unreachable. Please use Direct WhatsApp / Email on the right.';
        formStatus.className = 'form-status status-error';
      }
      if (window.showToast) {
        window.showToast('Unable to reach server right now. Use direct WhatsApp or Email.', 'error', 6000);
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.classList.remove('loading');
        submitBtn.innerHTML = `<i class="material-symbols-outlined">send</i><span class="btn-text">Submit Project Inquiry</span>`;
      }
    }
  });
});
