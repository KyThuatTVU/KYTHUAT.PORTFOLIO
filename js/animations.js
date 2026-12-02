/**
 * Animations Module
 * Hiệu ứng xuất hiện tinh tế khi cuộn trang và ẩn màn hình tải mượt mà.
 */
window.PortfolioAnimations = (() => {
  function hideLoader() {
    const loader = document.getElementById('pageLoader');
    if (!loader) return;
    window.setTimeout(() => {
      loader.classList.add('hidden');
    }, 180);
  }

  function initScrollReveal() {
    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    elements.forEach((el) => {
      if (!el.classList.contains('is-visible')) {
        observer.observe(el);
      }
    });
  }

  function init() {
    initScrollReveal();
    if (document.readyState === 'complete') {
      hideLoader();
    } else {
      window.addEventListener('load', hideLoader, { once: true });
      // Fallback đảm bảo không bao giờ kẹt loader
      window.setTimeout(hideLoader, 900);
    }
  }

  return { init };
})();
