// ============================================================
// App Router – Tasca Premium
// Manages page states: Landing → Login → Dashboard
// ============================================================
(function () {
  'use strict';

  const App = {
    currentPage: 'landing',

    // ----------------------------------------------------------
    // Bootstrap
    // ----------------------------------------------------------
    init() {
      try {
        this.bindEvents();
        this.showPage('landing');
        // Apply default theme
        if (typeof window.applyTheme === 'function') window.applyTheme('tasca');
      } catch (err) {
        console.error('[App] Initialization error:', err);
      }
    },

    // ----------------------------------------------------------
    // Event binding
    // ----------------------------------------------------------
    bindEvents() {
      // Demo buttons → open login modal
      document.querySelectorAll('[data-action="show-login"]').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
          e.preventDefault();
          App.showLogin();
        });
      });

      // Login form submission
      var loginForm = document.getElementById('login-form');
      if (loginForm) {
        loginForm.addEventListener('submit', function (e) {
          e.preventDefault();
          App.handleLogin();
        });
      }

      // Close modal buttons
      document.querySelectorAll('[data-action="close-modal"]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          App.hideLogin();
        });
      });

      // Logout buttons
      document.querySelectorAll('[data-action="logout"]').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
          e.preventDefault();
          App.logout();
        });
      });

      // Theme selector buttons
      document.querySelectorAll('[data-theme]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var theme = btn.dataset.theme;
          if (!theme) return;

          // Toggle active class
          document.querySelectorAll('[data-theme]').forEach(function (b) {
            b.classList.remove('active');
          });
          btn.classList.add('active');

          // Apply theme colours & re-render dashboard
          if (typeof window.applyTheme === 'function') window.applyTheme(theme);
          if (window.Dashboard && typeof window.Dashboard.render === 'function') {
            window.Dashboard.render(theme);
          }
        });
      });

      // Sidebar navigation links
      document.querySelectorAll('.sidebar-link').forEach(function (link) {
        link.addEventListener('click', function (e) {
          e.preventDefault();
          var section = link.dataset.section;
          if (!section) return;

          document.querySelectorAll('.sidebar-link').forEach(function (l) {
            l.classList.remove('active');
          });
          link.classList.add('active');
          App.showDashboardSection(section);
        });
      });

      // ESC key closes login modal
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') App.hideLogin();
      });

      // Click outside modal closes it
      var overlay = document.getElementById('login-overlay');
      if (overlay) {
        overlay.addEventListener('click', function (e) {
          if (e.target === overlay) App.hideLogin();
        });
      }

      // Close table-detail modal
      var tableModal = document.getElementById('table-detail-modal');
      if (tableModal) {
        tableModal.addEventListener('click', function (e) {
          if (e.target === tableModal) {
            tableModal.classList.add('hidden');
            tableModal.classList.remove('visible');
          }
        });
      }
    },

    // ----------------------------------------------------------
    // Page transitions
    // ----------------------------------------------------------
    showPage(page) {
      var pageIds = ['landing-page', 'dashboard-page'];

      pageIds.forEach(function (id) {
        var el = document.getElementById(id);
        if (el) {
          el.classList.add('hidden');
          el.classList.remove('page-enter', 'page-enter-active');
        }
      });

      var target = document.getElementById(page + '-page');
      if (target) {
        target.classList.remove('hidden');
        // Trigger CSS enter animation
        target.classList.add('page-enter');
        requestAnimationFrame(function () {
          target.classList.add('page-enter-active');
          target.classList.remove('page-enter');
        });
      }

      this.currentPage = page;
    },

    // ----------------------------------------------------------
    // Login modal
    // ----------------------------------------------------------
    showLogin() {
      var overlay = document.getElementById('login-overlay');
      if (!overlay) return;

      overlay.classList.remove('hidden');
      overlay.classList.add('visible');

      // Focus the email input after the transition
      setTimeout(function () {
        var emailInput = document.getElementById('login-email');
        if (emailInput) emailInput.focus();
      }, 300);
    },

    hideLogin() {
      var overlay = document.getElementById('login-overlay');
      if (overlay) {
        overlay.classList.add('hidden');
        overlay.classList.remove('visible');
      }

      // Clear any previous error
      var error = document.getElementById('login-error');
      if (error) error.classList.add('hidden');

      // Reset form fields
      var loginForm = document.getElementById('login-form');
      if (loginForm) loginForm.reset();
    },

    handleLogin() {
      var emailEl = document.getElementById('login-email');
      var passEl = document.getElementById('login-password');
      var error = document.getElementById('login-error');
      var modal = document.getElementById('login-modal');

      if (!emailEl || !passEl) return;

      var email = emailEl.value.trim();
      var pass = passEl.value;

      // ---- Demo credentials check ----
      if (email === 'demo@tasca.pt' && pass === 'demo123') {
        this.hideLogin();
        this.showPage('dashboard');

        if (window.Dashboard && typeof window.Dashboard.init === 'function') {
          window.Dashboard.init();
        }
        if (typeof window.initDashboardAnimations === 'function') {
          window.initDashboardAnimations();
        }
      } else {
        // Show error message
        if (error) {
          error.classList.remove('hidden');
          error.textContent = 'Credenciais inválidas. Use demo@tasca.pt / demo123';
        }
        // Shake the modal
        if (modal) {
          modal.classList.add('modal-shake');
          setTimeout(function () {
            modal.classList.remove('modal-shake');
          }, 500);
        }
      }
    },

    // ----------------------------------------------------------
    // Logout
    // ----------------------------------------------------------
    logout() {
      this.showPage('landing');

      // Reset form & error so the modal is clean next time
      var loginForm = document.getElementById('login-form');
      if (loginForm) loginForm.reset();
      var error = document.getElementById('login-error');
      if (error) error.classList.add('hidden');

      // Re-trigger landing page animations
      if (typeof window.initLandingAnimations === 'function') {
        window.initLandingAnimations();
      }
    },

    // ----------------------------------------------------------
    // Dashboard section switching
    // ----------------------------------------------------------
    showDashboardSection(section) {
      document.querySelectorAll('.dashboard-section').forEach(function (el) {
        el.classList.add('hidden');
      });

      var target = document.getElementById('section-' + section);
      if (!target) return;

      target.classList.remove('hidden');

      // Animate the section in with GSAP when available
      if (typeof gsap !== 'undefined') {
        gsap.fromTo(
          target,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }
        );
      }
    }
  };

  // ----------------------------------------------------------
  // Initialise once the DOM is ready
  // ----------------------------------------------------------
  document.addEventListener('DOMContentLoaded', function () {
    App.init();
  });

  window.App = App;
})();
