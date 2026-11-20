/**
 * W3 LALIT PORTFOLIO — THEME CONTROLLER
 * Persistent Dark & Light Theme with system preference detection and smooth transitions
 */

(function () {
  const THEME_STORAGE_KEY = 'w3lalit_theme';
  const htmlElement = document.documentElement;

  // Resolve initial theme: saved preference -> system preference -> fallback to dark
  function getPreferredTheme() {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    if (savedTheme === 'light' || savedTheme === 'dark') {
      return savedTheme;
    }
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
      return 'light';
    }
    return 'dark'; // Default developer dark theme
  }

  function applyTheme(theme, animate = false) {
    if (animate) {
      htmlElement.classList.add('theme-transitioning');
      setTimeout(() => {
        htmlElement.classList.remove('theme-transitioning');
      }, 350);
    }
    htmlElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_STORAGE_KEY, theme);
    updateThemeToggleButtons(theme);
  }

  function updateThemeToggleButtons(theme) {
    const buttons = document.querySelectorAll('.theme-toggle-btn');
    buttons.forEach(btn => {
      const icon = btn.querySelector('.theme-icon') || btn.querySelector('i');
      if (icon) {
        icon.textContent = theme === 'dark' ? 'light_mode' : 'dark_mode';
      }
      btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      btn.setAttribute('title', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    });
  }

  // Immediate execution before DOM ready to prevent theme flash
  const initialTheme = getPreferredTheme();
  htmlElement.setAttribute('data-theme', initialTheme);

  document.addEventListener('DOMContentLoaded', () => {
    updateThemeToggleButtons(initialTheme);

    // Event delegation for theme toggle buttons
    document.addEventListener('click', (e) => {
      const toggleBtn = e.target.closest('.theme-toggle-btn');
      if (toggleBtn) {
        e.preventDefault();
        const currentTheme = htmlElement.getAttribute('data-theme') || 'dark';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        applyTheme(newTheme, true);
        if (window.showToast) {
          window.showToast(`Switched to ${newTheme} theme`, 'info', 2000);
        }
      }
    });

    // Listen to OS system color changes
    if (window.matchMedia) {
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem(THEME_STORAGE_KEY)) {
          applyTheme(e.matches ? 'dark' : 'light', true);
        }
      });
    }
  });

  window.setTheme = (theme) => applyTheme(theme, true);
  window.getTheme = () => htmlElement.getAttribute('data-theme') || 'dark';
})();
