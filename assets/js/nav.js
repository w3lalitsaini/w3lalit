/**
 * W3 LALIT PORTFOLIO — NAVIGATION & GLOBAL INTERACTIVITY
 * Sticky Navbar, Active Page Tracking, Slide-out Mobile Drawer, Back-To-Top & Scroll Progress
 */

document.addEventListener('DOMContentLoaded', () => {
  // -------------------------------------------------------------
  // Scroll Progress Indicator
  // -------------------------------------------------------------
  const progressBar = document.getElementById('scrollProgressBar');
  function updateScrollProgress() {
    if (!progressBar) return;
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = `${progress}%`;
  }

  // -------------------------------------------------------------
  // Dynamic Navbar Scroll Behavior (Hide on scroll down, show on up)
  // -------------------------------------------------------------
  let lastScrollY = window.scrollY;
  const navbar = document.getElementById('mainNavbar');
  const backToTopBtn = document.getElementById('backToTopBtn');

  function handleWindowScroll() {
    const currentScrollY = window.scrollY;

    // Navbar hide/reveal
    if (navbar) {
      if (currentScrollY > 100) {
        if (currentScrollY > lastScrollY && currentScrollY - lastScrollY > 6) {
          navbar.classList.add('nav-hidden');
        } else if (lastScrollY - currentScrollY > 6) {
          navbar.classList.remove('nav-hidden');
        }
      } else {
        navbar.classList.remove('nav-hidden');
      }
    }

    // Back to top button visibility
    if (backToTopBtn) {
      if (currentScrollY > 400) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }

    updateScrollProgress();
    lastScrollY = currentScrollY;
  }

  window.addEventListener('scroll', handleWindowScroll, { passive: true });
  updateScrollProgress();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // -------------------------------------------------------------
  // Active Navigation Link Highlighting (Multi-page + Anchor aware)
  // -------------------------------------------------------------
  const currentPath = window.location.pathname.toLowerCase().replace(/\/$/, '') || '/';
  const navLinks = document.querySelectorAll('.nav-link, .drawer-link');

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (!href) return;

    // Clean href to match pathname
    const cleanHref = href.split('#')[0].toLowerCase().replace(/\/$/, '') || '/';
    const isExact = (cleanHref === currentPath) ||
      (currentPath === '' && (cleanHref === '/' || cleanHref === 'index.html')) ||
      (currentPath.endsWith('/index.html') && cleanHref === '/');

    const isSubPath = cleanHref !== '/' && cleanHref !== 'index.html' && currentPath.includes(cleanHref.replace('.html', ''));

    if (isExact || isSubPath) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // -------------------------------------------------------------
  // Mobile Navigation Drawer (Drawer Toggle, Close, Esc & Backdrop)
  // -------------------------------------------------------------
  const siteDrawer = document.getElementById('siteDrawer');
  const menuToggle = document.getElementById('menuToggle');
  const drawerCloseBtn = document.getElementById('drawerCloseBtn');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const drawerLinks = document.querySelectorAll('.drawer-link');

  function openDrawer() {
    if (!siteDrawer) return;
    siteDrawer.classList.add('open');
    siteDrawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    if (!siteDrawer || !siteDrawer.classList.contains('open')) return;
    siteDrawer.classList.remove('open');
    siteDrawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', (e) => {
      e.preventDefault();
      openDrawer();
    });
  }

  if (drawerCloseBtn) {
    drawerCloseBtn.addEventListener('click', (e) => {
      e.preventDefault();
      closeDrawer();
    });
  }

  if (drawerBackdrop) {
    drawerBackdrop.addEventListener('click', closeDrawer);
  }

  drawerLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeDrawer();
    });
  });

  // Global Keydown Handler (ESC closes drawer & modals)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (siteDrawer && siteDrawer.classList.contains('open')) {
        closeDrawer();
      }
      const activeModal = document.querySelector('.project-modal-backdrop.open, .lightbox-modal.open');
      if (activeModal) {
        activeModal.classList.remove('open');
        document.body.style.overflow = '';
      }
    }
  });

  // -------------------------------------------------------------
  // Dynamic Year in Footer
  // -------------------------------------------------------------
  document.querySelectorAll('.current-year').forEach(el => {
    el.textContent = new Date().getFullYear();
  });
});
