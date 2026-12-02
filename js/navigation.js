/**
 * Navigation Module
 * Điều hướng 1 trang tối ưu di động: thanh pill cuộn ngang 1 chạm, scrollspy,
 * sticky header, mobile drawer, chuẩn hóa URL sạch và nút Back to Top.
 */
window.PortfolioNavigation = (() => {
  const SECTION_IDS = [
    'home',
    'skills',
    'education',
    'experience',
    'tech',
    'projects',
    'research',
    'achievements',
    'academy'
  ];

  let lastActiveId = 'home';

  function normalizeCleanUrl() {
    if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
      if (window.location.pathname.endsWith('/index.html')) {
        const cleanPath = window.location.pathname.replace(/index\.html$/, '');
        window.history.replaceState(null, '', cleanPath + window.location.search + window.location.hash);
      }
    }
  }

  function updateActiveLinks(activeId) {
    if (activeId === lastActiveId) return;
    lastActiveId = activeId;

    document.querySelectorAll('.primary-nav .nav-link').forEach((link) => {
      const target = link.getAttribute('data-section');
      const isMatch =
        target === activeId ||
        (activeId === 'experience' && target === 'education');
      link.classList.toggle('active', isMatch);
    });

    document.querySelectorAll('.mobile-nav-drawer .nav-link').forEach((link) => {
      link.classList.toggle('active', link.getAttribute('data-section') === activeId);
    });

    const quickTrack = document.getElementById('mobileQuickTrack');
    if (quickTrack) {
      let activePill = null;
      quickTrack.querySelectorAll('.mobile-pill').forEach((pill) => {
        const isMatch = pill.getAttribute('data-section') === activeId;
        pill.classList.toggle('active', isMatch);
        if (isMatch) activePill = pill;
      });
      if (activePill && quickTrack.offsetParent !== null) {
        const targetLeft = Math.max(
          0,
          activePill.offsetLeft - (quickTrack.clientWidth - activePill.offsetWidth) / 2
        );
        quickTrack.scrollTo({ left: targetLeft, behavior: 'smooth' });
      }
    }
  }

  function handleScroll() {
    const scrollY = window.scrollY || window.pageYOffset;
    const header = document.getElementById('siteHeader');
    const backToTop = document.getElementById('backToTop');
    const progress = document.getElementById('scrollProgress');

    if (header) {
      header.classList.toggle('scrolled', scrollY > 14);
    }

    if (backToTop) {
      backToTop.classList.toggle('visible', scrollY > 360);
    }

    if (progress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;
      progress.style.width = `${pct}%`;
    }

    let currentSection = 'home';
    const offset = 150;
    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= offset) {
        currentSection = id;
      }
    }
    updateActiveLinks(currentSection);
  }

  function init() {
    normalizeCleanUrl();

    const mobileToggle = document.getElementById('mobileMenuToggle');
    const mobileDrawer = document.getElementById('mobileNavDrawer');
    const backToTop = document.getElementById('backToTop');

    function closeMobileMenu() {
      if (!mobileDrawer || !mobileToggle) return;
      mobileDrawer.classList.remove('open');
      mobileToggle.setAttribute('aria-expanded', 'false');
    }

    if (mobileToggle && mobileDrawer) {
      mobileToggle.addEventListener('click', () => {
        const isOpen = mobileDrawer.classList.toggle('open');
        mobileToggle.setAttribute('aria-expanded', String(isOpen));
      });

      mobileDrawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeMobileMenu);
      });

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') closeMobileMenu();
      });
    }

    if (backToTop) {
      backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    let ticking = false;
    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          window.requestAnimationFrame(() => {
            handleScroll();
            ticking = false;
          });
          ticking = true;
        }
      },
      { passive: true }
    );

    handleScroll();
  }

  return { init };
})();
