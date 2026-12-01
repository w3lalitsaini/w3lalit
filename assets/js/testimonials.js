/**
 * W3 LALIT PORTFOLIO — INTERACTIVE TESTIMONIALS CAROUSEL & BACKEND LOADER
 * Single active card focus, touch/swipe detection, keyboard arrow navigation, and backend hydration
 */

window.initTestimonialCarousel = function initTestimonialCarousel() {
  const slides = document.querySelectorAll('.testimonial-slide');
  const prevBtn = document.getElementById('testimonialPrevBtn');
  const nextBtn = document.getElementById('testimonialNextBtn');
  const currentCounter = document.getElementById('testimonialCurrent');
  const totalCounter = document.getElementById('testimonialTotal');
  const dotsContainer = document.getElementById('testimonialDots');
  const carouselContainer = document.querySelector('.testimonial-carousel-container');

  if (!slides || slides.length === 0) return;

  let currentIndex = 0;
  let isAnimating = false;
  let autoplayTimer = null;
  const totalSlides = slides.length;
  const AUTOPLAY_INTERVAL = 6000;

  if (totalCounter) {
    totalCounter.textContent = String(totalSlides).padStart(2, '0');
  }

  // Generate pagination dots
  if (dotsContainer) {
    dotsContainer.innerHTML = '';
    slides.forEach((_, idx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = `testimonial-dot${idx === 0 ? ' active' : ''}`;
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
      dot.setAttribute('aria-label', `Go to testimonial slide ${idx + 1}`);
      dot.addEventListener('click', () => {
        if (currentIndex !== idx) {
          goToSlide(idx);
          restartAutoplay();
        }
      });
      dotsContainer.appendChild(dot);
    });
  }

  function updateUI(newIndex) {
    slides.forEach((slide, idx) => {
      slide.classList.remove('active', 'prev-slide', 'next-slide');
      if (idx === newIndex) {
        slide.classList.add('active');
        slide.setAttribute('aria-hidden', 'false');
      } else {
        slide.setAttribute('aria-hidden', 'true');
        if (idx < newIndex) {
          slide.classList.add('prev-slide');
        } else {
          slide.classList.add('next-slide');
        }
      }
    });

    if (currentCounter) {
      currentCounter.textContent = String(newIndex + 1).padStart(2, '0');
    }

    if (dotsContainer) {
      const dots = dotsContainer.querySelectorAll('.testimonial-dot');
      dots.forEach((dot, idx) => {
        const isActive = idx === newIndex;
        dot.classList.toggle('active', isActive);
        dot.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });
    }
  }

  function goToSlide(newIndex) {
    if (isAnimating) return;
    isAnimating = true;
    currentIndex = (newIndex + totalSlides) % totalSlides;
    updateUI(currentIndex);
    setTimeout(() => {
      isAnimating = false;
    }, 400);
  }

  function showNext() {
    goToSlide(currentIndex + 1);
  }

  function showPrev() {
    goToSlide(currentIndex - 1);
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
      e.preventDefault();
      showNext();
      restartAutoplay();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', (e) => {
      e.preventDefault();
      showPrev();
      restartAutoplay();
    });
  }

  // Keyboard Navigation (ArrowLeft / ArrowRight)
  if (carouselContainer) {
    carouselContainer.setAttribute('tabindex', '0');
    carouselContainer.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        showNext();
        restartAutoplay();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        showPrev();
        restartAutoplay();
      }
    });
  }

  // Mobile Touch & Swipe Support
  let touchStartX = 0;
  let touchEndX = 0;
  let touchStartY = 0;
  let touchEndY = 0;

  if (carouselContainer) {
    carouselContainer.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
      touchStartY = e.changedTouches[0].screenY;
    }, { passive: true });

    carouselContainer.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      touchEndY = e.changedTouches[0].screenY;
      handleSwipe();
    }, { passive: true });
  }

  function handleSwipe() {
    const diffX = touchEndX - touchStartX;
    const diffY = touchEndY - touchStartY;
    if (Math.abs(diffX) > 40 && Math.abs(diffX) > Math.abs(diffY)) {
      if (diffX < 0) {
        showNext();
      } else {
        showPrev();
      }
      restartAutoplay();
    }
  }

  // Autoplay with hover & tab visibility management
  function startAutoplay() {
    stopAutoplay();
    autoplayTimer = setInterval(showNext, AUTOPLAY_INTERVAL);
  }

  function stopAutoplay() {
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
  }

  function restartAutoplay() {
    stopAutoplay();
    startAutoplay();
  }

  if (carouselContainer) {
    carouselContainer.addEventListener('mouseenter', stopAutoplay);
    carouselContainer.addEventListener('mouseleave', startAutoplay);
    carouselContainer.addEventListener('focusin', stopAutoplay);
    carouselContainer.addEventListener('focusout', startAutoplay);
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopAutoplay();
    } else {
      startAutoplay();
    }
  });

  // Initialize
  updateUI(0);
  startAutoplay();
};

document.addEventListener('DOMContentLoaded', async () => {
  window.initTestimonialCarousel();

  // Hydrate full reviews grid on testimonials.html if present
  const fullGrid = document.getElementById('testimonialsFullGrid');
  if (fullGrid && window.W3Api && typeof window.W3Api.getTestimonials === 'function') {
    const data = await window.W3Api.getTestimonials();
    if (Array.isArray(data) && data.length > 0) {
      const normalizeImg = (p) => (!p ? '/assets/images/avatars/john.jpg' : p.startsWith('http') || p.startsWith('/') ? p : `/${p}`);
      fullGrid.innerHTML = data
        .map((t) => `
          <article class="card-editorial p-4 flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between mb-3">
                <span class="testimonial-quote-mark" style="font-size: 2rem; line-height: 1;">“</span>
                <div class="testimonial-stars" style="color: #f59e0b;">${'★'.repeat(t.rating || 5)}</div>
              </div>
              <p class="font-body-md text-muted mb-4">"${t.quote}"</p>
            </div>
            <div class="testimonial-author" style="border-top: 1px solid var(--color-border-hairline); padding-top: 12px;">
              <img src="${normalizeImg(t.avatar)}" alt="${t.name}" class="testimonial-avatar" width="42" height="42" loading="lazy">
              <div>
                <h3 class="testimonial-name" style="font-size: 0.95rem;">${t.name}</h3>
                <p class="testimonial-role font-label-mono" style="font-size: 0.72rem;">${t.role}${t.company ? ` @ ${t.company}` : ''}</p>
              </div>
            </div>
          </article>
        `)
        .join('');
    }
  }
});
