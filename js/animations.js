// ============================================================
// Animations – Tasca Premium
// GSAP + ScrollTrigger animations for Landing & Dashboard
// ============================================================
(function () {
  'use strict';

  // ----------------------------------------------------------
  // Bootstrap – wait until GSAP is available
  // ----------------------------------------------------------
  function initAnimations() {
    if (typeof gsap === 'undefined') {
      setTimeout(initAnimations, 100);
      return;
    }

    // Register ScrollTrigger if available
    if (typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
    }

    initLandingAnimations();
  }

  // ----------------------------------------------------------
  // Helper: only animate if target elements exist
  // ----------------------------------------------------------
  function queryExists(selector) {
    return document.querySelectorAll(selector).length > 0;
  }

  // ----------------------------------------------------------
  // Landing page animations
  // ----------------------------------------------------------
  function initLandingAnimations() {
    if (typeof gsap === 'undefined') return;

    // ---- Hero text & image entrance ----
    var heroTl = gsap.timeline();

    if (queryExists('.hero-text')) {
      heroTl.fromTo(
        '.hero-text',
        { y: 60, opacity: 0, autoAlpha: 0 },
        { y: 0, opacity: 1, autoAlpha: 1, duration: 1, ease: 'power3.out', delay: 0.3 }
      );
    }

    if (queryExists('.hero-image')) {
      heroTl.fromTo(
        '.hero-image',
        { x: 60, opacity: 0, autoAlpha: 0 },
        { x: 0, opacity: 1, autoAlpha: 1, duration: 1, ease: 'power3.out' },
        '-=0.6'
      );
    }

    // ---- Feature cards stagger on scroll ----
    if (queryExists('.feature-card')) {
      var featureTrigger = queryExists('.features-section')
        ? { trigger: '.features-section', start: 'top 80%' }
        : undefined;

      gsap.fromTo(
        '.feature-card',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: featureTrigger
        }
      );
    }

    // ---- Landing stats counting animation ----
    if (queryExists('.landing-stat')) {
      gsap.utils.toArray('.landing-stat').forEach(function (el) {
        var target = parseInt(el.dataset.value, 10);
        if (isNaN(target)) return;

        var suffix = el.dataset.suffix || '';
        var prefix = el.dataset.prefix || '';

        gsap.fromTo(
          el,
          { innerText: 0 },
          {
            innerText: target,
            duration: 2,
            snap: { innerText: 1 },
            ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 85%' },
            onUpdate: function () {
              var current = Math.round(parseFloat(el.innerText || 0));
              el.textContent = prefix + current.toLocaleString('pt-PT') + suffix;
            }
          }
        );
      });
    }

    // ---- Demo preview section reveal ----
    if (queryExists('.demo-preview')) {
      gsap.fromTo(
        '.demo-preview',
        { y: 80, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.demo-preview',
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }

    // ---- Parallax on mouse move (desktop only) ----
    var heroImg = document.querySelector('.hero-image');
    var isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

    if (!isTouchDevice && heroImg) {
      window.addEventListener('mousemove', function (e) {
        var nx = e.clientX / window.innerWidth - 0.5;
        var ny = e.clientY / window.innerHeight - 0.5;

        gsap.to(heroImg, {
          x: nx * 20,
          y: ny * -14,
          rotationY: nx * 8,
          rotationX: ny * -8,
          duration: 1.2,
          ease: 'power2.out',
          overwrite: 'auto'
        });
      });
    }
  }

  // ----------------------------------------------------------
  // Dashboard animations
  // ----------------------------------------------------------
  function initDashboardAnimations() {
    if (typeof gsap === 'undefined') return;

    // ---- Stat cards stagger ----
    if (queryExists('.stat-card')) {
      gsap.fromTo(
        '.stat-card',
        { y: 30, opacity: 0, scale: 0.95 },
        { y: 0, opacity: 1, scale: 1, duration: 0.5, stagger: 0.1, ease: 'back.out(1.4)' }
      );
    }

    // ---- Mesa cards stagger ----
    if (queryExists('.mesa-card')) {
      gsap.fromTo(
        '.mesa-card',
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.4, stagger: 0.05, ease: 'back.out(1.7)', delay: 0.3 }
      );
    }

    // ---- Sidebar links slide-in ----
    if (queryExists('.sidebar-link')) {
      gsap.fromTo(
        '.sidebar-link',
        { x: -20, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.3, stagger: 0.05, ease: 'power2.out' }
      );
    }

    // ---- Arrivals list items ----
    if (queryExists('.arrival-item')) {
      gsap.fromTo(
        '.arrival-item',
        { x: -15, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.35, stagger: 0.08, ease: 'power2.out', delay: 0.2 }
      );
    }

    // ---- Chart container fade-in ----
    var chartWrapper = document.querySelector('.chart-wrapper');
    if (chartWrapper) {
      gsap.fromTo(
        chartWrapper,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', delay: 0.4 }
      );
    }
  }

  // ----------------------------------------------------------
  // Expose globally
  // ----------------------------------------------------------
  window.initLandingAnimations = initLandingAnimations;
  window.initDashboardAnimations = initDashboardAnimations;

  // Auto-init when DOM is ready
  document.addEventListener('DOMContentLoaded', initAnimations);
})();
