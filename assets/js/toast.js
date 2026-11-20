/**
 * W3 LALIT PORTFOLIO — TOAST NOTIFICATION SYSTEM
 * Lightweight, accessible floating toasts for user feedback
 */

(function () {
  let toastContainer = null;

  function createToastContainer() {
    let container = document.getElementById('toastContainer');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toastContainer';
      container.className = 'toast-container';
      container.setAttribute('aria-live', 'polite');
      container.setAttribute('aria-atomic', 'true');
      document.body.appendChild(container);
    }
    return container;
  }

  function showToast(message, type = 'info', duration = 3000) {
    if (!toastContainer) {
      toastContainer = createToastContainer();
    }

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.setAttribute('role', 'status');

    let iconName = 'info';
    if (type === 'success') iconName = 'check_circle';
    if (type === 'error') iconName = 'error';
    if (type === 'warning') iconName = 'warning';

    toast.innerHTML = `
      <i class="material-symbols-outlined toast-icon">${iconName}</i>
      <span class="toast-message">${message}</span>
      <button class="toast-close-btn" aria-label="Close notification" type="button">
        <i class="material-symbols-outlined">close</i>
      </button>
    `;

    toastContainer.appendChild(toast);

    // Trigger entrance animation
    requestAnimationFrame(() => {
      toast.classList.add('toast-visible');
    });

    let dismissTimer = setTimeout(() => {
      dismissToast(toast);
    }, duration);

    const closeBtn = toast.querySelector('.toast-close-btn');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        clearTimeout(dismissTimer);
        dismissToast(toast);
      });
    }
  }

  function dismissToast(toast) {
    toast.classList.remove('toast-visible');
    toast.classList.add('toast-hiding');
    setTimeout(() => {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 280);
  }

  window.showToast = showToast;
})();
