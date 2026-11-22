/**
 * W3 LALIT PORTFOLIO — CONTACT & INQUIRY FORM CONTROLLER
 * Client-side validation, loading/success/error feedback, Formspree / Backend API submission, spam honeypot
 */

document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  const submitBtn = document.getElementById('contactSubmitBtn');

  // Pre-fill project scope if specified in URL (?scope=...)
  const urlParams = new URLSearchParams(window.location.search);
  const scopeParam = urlParams.get('scope');
  const scopeSelect = document.getElementById('projectType');
  if (scopeParam && scopeSelect) {
    for (let i = 0; i < scopeSelect.options.length; i++) {
      if (scopeSelect.options[i].text.toLowerCase().includes(scopeParam.toLowerCase()) ||
          scopeSelect.options[i].value.toLowerCase().includes(scopeParam.toLowerCase())) {
        scopeSelect.selectedIndex = i;
        break;
      }
    }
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
    return isValid;
  }

  const inputsToValidate = contactForm.querySelectorAll('input[required], select[required], textarea[required]');
  inputsToValidate.forEach(input => {
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => {
      if (input.classList.contains('field-invalid')) {
        validateField(input);
      }
    });
  });

  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Check honeypot for bot prevention
    const honeypot = contactForm.querySelector('input[name="_gotcha"]');
    if (honeypot && honeypot.value) {
      console.warn('Bot submission prevented.');
      return;
    }

    // Validate all fields
    let allValid = true;
    inputsToValidate.forEach(input => {
      if (!validateField(input)) {
        allValid = false;
      }
    });

    if (!allValid) {
      if (formStatus) {
        formStatus.textContent = 'STATUS: PLEASE FIX FORM ERRORS';
        formStatus.className = 'form-status status-error';
      }
      return;
    }

    // Set Loading State
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.classList.add('loading');
      submitBtn.innerHTML = `
        <span class="spinner-sm"></span>
        <span>SENDING...</span>
      `;
    }

    if (formStatus) {
      formStatus.textContent = 'STATUS: SENDING_REQUEST...';
      formStatus.className = 'form-status status-loading';
    }

    // Prepare JSON payload
    const payload = {
      name: contactForm.querySelector('#name')?.value?.trim() || '',
      email: contactForm.querySelector('#email')?.value?.trim() || '',
      phone: contactForm.querySelector('#phone')?.value?.trim() || '',
      projectType: contactForm.querySelector('#projectType')?.value || 'saas',
      subject: contactForm.querySelector('#subject')?.value?.trim() || 'Portfolio Inquiry',
      message: contactForm.querySelector('#message')?.value?.trim() || ''
    };

    try {
      let result;
      if (window.W3Api) {
        result = await window.W3Api.submitContact(payload);
      } else {
        const response = await fetch('http://localhost:3000/contact/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify(payload)
        });
        result = await response.json();
        if (!response.ok) throw new Error(result.message || 'Submission error');
      }

      if (formStatus) {
        formStatus.textContent = 'STATUS: MESSAGE_DELIVERED_SUCCESSFULLY';
        formStatus.className = 'form-status status-success';
      }
      if (window.showToast) {
        window.showToast(result.message || 'Thank you! Your message has been received. I will reply within 24 hours.', 'success', 5000);
      }
      contactForm.reset();

      setTimeout(() => {
        if (formStatus) {
          formStatus.textContent = 'STATUS: AWAITING_INPUT';
          formStatus.className = 'form-status';
        }
      }, 8000);
    } catch (error) {
      console.error('Submission error:', error);
      if (formStatus) {
        formStatus.textContent = 'STATUS: SUBMISSION_ERROR (PLEASE EMAIL DIRECTLY)';
        formStatus.className = 'form-status status-error';
      }
      if (window.showToast) {
        window.showToast(error.message || 'Submission error. Please email directly to Sainilalit2751@gmail.com', 'error', 6000);
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.classList.remove('loading');
        submitBtn.innerHTML = `
          <span>SEND MESSAGE</span>
          <i class="material-symbols-outlined">arrow_forward</i>
        `;
      }
    }
  });
});
