/**
 * W3 LALIT PORTFOLIO — GLOBAL MAIN CONTROLLER
 * Copy-to-clipboard helpers, Lightbox engine, and common interactions
 */

document.addEventListener('DOMContentLoaded', () => {
  // -------------------------------------------------------------
  // Copy to Clipboard Buttons (Email, Phone, Links)
  // -------------------------------------------------------------
  document.addEventListener('click', (e) => {
    const copyBtn = e.target.closest('[data-copy]');
    if (!copyBtn) return;
    e.preventDefault();

    const textToCopy = copyBtn.getAttribute('data-copy');
    if (!textToCopy) return;

    navigator.clipboard.writeText(textToCopy).then(() => {
      const originalText = copyBtn.getAttribute('data-copy-label');
      const labelEl = copyBtn.querySelector('.copy-label-text');
      const iconEl = copyBtn.querySelector('i');

      if (iconEl) {
        iconEl.textContent = 'check';
      }
      if (labelEl) {
        labelEl.textContent = 'Copied!';
      }

      if (window.showToast) {
        window.showToast(`Copied "${textToCopy}" to clipboard!`, 'success');
      }

      setTimeout(() => {
        if (iconEl) {
          iconEl.textContent = copyBtn.getAttribute('data-original-icon') || 'content_copy';
        }
        if (labelEl && originalText) {
          labelEl.textContent = originalText;
        }
      }, 2500);
    }).catch(err => {
      console.error('Failed to copy to clipboard:', err);
      if (window.showToast) {
        window.showToast('Unable to copy to clipboard', 'error');
      }
    });
  });

  // Direct Email Copy helper (ID based)
  const emailCopyBtn = document.getElementById('emailCopyBtn');
  if (emailCopyBtn) {
    emailCopyBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const email = 'Sainilalit2751@gmail.com';
      navigator.clipboard.writeText(email).then(() => {
        const icon = document.getElementById('emailCopyIcon');
        if (icon) icon.textContent = 'check';
        if (window.showToast) window.showToast('Email address copied to clipboard!', 'success');
        setTimeout(() => {
          if (icon) icon.textContent = 'content_copy';
        }, 2500);
      }).catch(() => {
        window.location.href = `mailto:${email}`;
      });
    });
  }

  // -------------------------------------------------------------
  // Image Lightbox Viewer
  // -------------------------------------------------------------
  let lightbox = document.getElementById('imageLightbox');
  if (!lightbox) {
    lightbox = document.createElement('div');
    lightbox.id = 'imageLightbox';
    lightbox.className = 'lightbox-modal';
    lightbox.setAttribute('aria-hidden', 'true');
    lightbox.innerHTML = `
      <div class="lightbox-backdrop"></div>
      <div class="lightbox-content">
        <button class="lightbox-close-btn" aria-label="Close image preview">
          <i class="material-symbols-outlined">close</i>
        </button>
        <img class="lightbox-image" src="" alt="Full size preview">
        <p class="lightbox-caption font-label-mono"></p>
      </div>
    `;
    document.body.appendChild(lightbox);

    const closeBtn = lightbox.querySelector('.lightbox-close-btn');
    const backdrop = lightbox.querySelector('.lightbox-backdrop');

    function closeLightbox() {
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (backdrop) backdrop.addEventListener('click', closeLightbox);
  }

  window.openLightbox = (src, caption = '') => {
    if (!lightbox) return;
    const img = lightbox.querySelector('.lightbox-image');
    const cap = lightbox.querySelector('.lightbox-caption');
    if (img) img.src = src;
    if (cap) cap.textContent = caption;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  // Delegate clicks on any element with data-lightbox
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-lightbox]');
    if (trigger) {
      e.preventDefault();
      const src = trigger.getAttribute('data-lightbox') || trigger.getAttribute('src');
      const caption = trigger.getAttribute('data-caption') || trigger.getAttribute('alt') || '';
      window.openLightbox(src, caption);
    }
  });

  // -------------------------------------------------------------
  // Global Newsletter Form Submissions (Connected to Backend API)
  // -------------------------------------------------------------
  document.addEventListener('submit', async (e) => {
    const form = e.target.closest('.newsletter-form');
    if (!form) return;
    e.preventDefault();

    const input = form.querySelector('input[type="email"]');
    const submitBtn = form.querySelector('button[type="submit"]');
    if (!input) return;

    const email = input.value.trim();
    if (!email) return;

    const originalBtnText = submitBtn ? submitBtn.innerHTML : 'Join';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '...';
    }

    try {
      let result;
      if (window.W3Api) {
        result = await window.W3Api.subscribeNewsletter(email);
      } else {
        const res = await fetch('http://localhost:3000/newsletter/subscribe', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ email }),
        });
        result = await res.json();
      }

      if (window.showToast) {
        window.showToast(result.message || 'Subscribed successfully!', 'success');
      }
      form.reset();
    } catch (err) {
      if (window.showToast) {
        window.showToast(err.message || 'Subscription failed. Please try again.', 'error');
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
      }
    }
  });
});
