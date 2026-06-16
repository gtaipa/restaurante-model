// =============================================================================
// THEMES.JS — Definições visuais para cada variante de restaurante
// Tasca Premium | Le Château | Pizzaria Rápida
// =============================================================================

// Carregar fontes Google adicionais (Poppins já carregado no HTML)
(function loadFonts() {
  var fonts = [
    'Playfair+Display:wght@400;500;600;700',
    'Nunito:wght@400;500;600;700'
  ];
  fonts.forEach(function(font) {
    var link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=' + font + '&display=swap';
    document.head.appendChild(link);
  });
})();

window.THEMES = {
  // ---------------------------------------------------------------------------
  // TASCA PREMIUM — Cozinha Portuguesa de Autor
  // ---------------------------------------------------------------------------
  tasca: {
    name: 'Tasca Premium',
    subtitle: 'Cozinha Portuguesa de Autor',
    logo: 'T',
    colors: {
      primary:   '#1f2937',
      secondary: '#f59e0b',
      success:   '#10b981',
      alert:     '#ef4444',
      accent:    '#d97706',
      bgDark:    '#111827',
      bgLight:   '#f9fafb',
      surface:   '#f3f4f6'
    },
    font: 'Poppins',
    location: 'Porto, Portugal',
    horario: '12h-15h / 19h-23h',
    telefone: '+351 222 001 234'
  },

  // ---------------------------------------------------------------------------
  // LE CHÂTEAU — Fine Dining Experience
  // ---------------------------------------------------------------------------
  chateau: {
    name: 'Le Château',
    subtitle: 'Fine Dining Experience',
    logo: 'C',
    colors: {
      primary:   '#1a1a2e',
      secondary: '#c9a227',
      success:   '#059669',
      alert:     '#dc2626',
      accent:    '#b8860b',
      bgDark:    '#0f0f23',
      bgLight:   '#faf9f6',
      surface:   '#f5f3ee'
    },
    font: 'Playfair Display',
    location: 'Foz do Douro, Porto',
    horario: '19h30-23h30',
    telefone: '+351 222 005 678'
  },

  // ---------------------------------------------------------------------------
  // PIZZARIA RÁPIDA — Pizza Artesanal & Takeaway
  // ---------------------------------------------------------------------------
  pizzaria: {
    name: 'Pizzaria Rápida',
    subtitle: 'Pizza Artesanal & Takeaway',
    logo: 'P',
    colors: {
      primary:   '#7f1d1d',
      secondary: '#f97316',
      success:   '#22c55e',
      alert:     '#ef4444',
      accent:    '#ea580c',
      bgDark:    '#450a0a',
      bgLight:   '#fff7ed',
      surface:   '#fef3c7'
    },
    font: 'Nunito',
    location: 'Cedofeita, Porto',
    horario: '11h-23h',
    telefone: '+351 222 009 876'
  }
};

// =============================================================================
// applyTheme — Aplica o tema selecionado a toda a interface
// =============================================================================
window.applyTheme = function(themeName) {
  var theme = window.THEMES[themeName];
  if (!theme) return;

  var root = document.documentElement;

  // Aplicar variáveis CSS de cor
  Object.entries(theme.colors).forEach(function(entry) {
    root.style.setProperty('--color-' + entry[0], entry[1]);
  });

  // Atualizar família de fontes no body
  document.body.style.fontFamily = "'" + theme.font + "', sans-serif";

  // Atualizar elementos com atributos data-theme-*
  document.querySelectorAll('[data-theme-name]').forEach(function(el) {
    el.textContent = theme.name;
  });
  document.querySelectorAll('[data-theme-subtitle]').forEach(function(el) {
    el.textContent = theme.subtitle;
  });
  document.querySelectorAll('[data-theme-logo]').forEach(function(el) {
    el.textContent = theme.logo;
  });
  document.querySelectorAll('[data-theme-location]').forEach(function(el) {
    el.textContent = theme.location;
  });
  document.querySelectorAll('[data-theme-horario]').forEach(function(el) {
    el.textContent = theme.horario;
  });
  document.querySelectorAll('[data-theme-telefone]').forEach(function(el) {
    el.textContent = theme.telefone;
  });

  // Guardar tema atual
  window.currentTheme = themeName;

  // Disparar evento para outros módulos
  window.dispatchEvent(new CustomEvent('themeChanged', { detail: { theme: themeName } }));
};
