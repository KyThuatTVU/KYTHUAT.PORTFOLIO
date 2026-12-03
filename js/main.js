/**
 * Main Application Entrypoint
 * Khởi chạy toàn bộ mô-đun giao diện và tương tác cho Portfolio.
 */
document.addEventListener('DOMContentLoaded', () => {
  // Cập nhật năm hiện tại trong footer (tối thiểu 2026 theo mốc tốt nghiệp)
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    const nowYear = new Date().getFullYear();
    yearEl.textContent = String(Math.max(2026, nowYear));
  }

  window.PortfolioUtils.attachImageFallbacks();
  window.PortfolioLanguage.init();
  window.PortfolioTheme.init();
  window.PortfolioProjects.init();
  window.PortfolioNavigation.init();
  window.PortfolioContact.init();
  window.PortfolioTechGrid.init();
  window.PortfolioAnimations.init();
});
