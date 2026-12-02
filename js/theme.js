/**
 * Theme Module
 * Mặc định chế độ Sáng (60% Trắng - 30% Xanh dương - 10% Xanh lá cho nút bấm),
 * hỗ trợ chuyển sang chế độ Tối khi người dùng cần.
 */
window.PortfolioTheme = (() => {
  const STORAGE_KEY = 'portfolio_theme_v2';
  let currentTheme = 'light';

  const SUN_SVG = '<circle cx="12" cy="12" r="5"></circle><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"></path>';
  const MOON_SVG = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>';

  function updateToggleUI() {
    const icon = document.getElementById('themeIcon');
    const label = document.getElementById('themeLabel');
    const langApi = window.PortfolioLanguage;

    if (icon) {
      icon.innerHTML = currentTheme === 'light' ? MOON_SVG : SUN_SVG;
    }
    if (label && langApi) {
      const key = currentTheme === 'light' ? 'controls.dark' : 'controls.light';
      label.setAttribute('data-i18n', key);
      label.textContent = langApi.t(key);
    }
  }

  function applyTheme(theme) {
    currentTheme = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    window.PortfolioUtils.safeSetStorage(STORAGE_KEY, currentTheme);
    updateToggleUI();
  }

  function init() {
    const defaultTheme = (window.SITE_CONFIG && window.SITE_CONFIG.defaults.theme) || 'light';
    const saved = window.PortfolioUtils.safeGetStorage(STORAGE_KEY, defaultTheme);
    applyTheme(saved);

    const toggleBtn = document.getElementById('themeToggle');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const next = currentTheme === 'light' ? 'dark' : 'light';
        applyTheme(next);
        const isEn = window.PortfolioLanguage.getLang() === 'en';
        window.PortfolioUtils.showToast(
          next === 'dark'
            ? (isEn ? 'Switched to Dark Mode' : 'Đã chuyển sang Chế độ Tối')
            : (isEn ? 'Switched to Light Mode (60% White - 30% Blue - 10% Green)' : 'Đã chuyển sang Chế độ Sáng (60% Trắng - 30% Xanh dương - 10% Xanh lá)')
        );
      });
    }

    window.addEventListener('portfolio:langchange', updateToggleUI);
  }

  return { init, applyTheme };
})();
