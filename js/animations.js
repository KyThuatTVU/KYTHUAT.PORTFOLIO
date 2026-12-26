/**
 * Animations Module — Tech Entrance & Motion System
 * Hiệu ứng xuất hiện & tương tác công nghệ chuyên IT:
 * - Hero System Boot Sequence (quét laser + mở khung + khóa ảnh chân dung)
 * - Holographic Scan-Wipe Reveal (mở khung clip-path + tia laser quét dọc + nháy 4 góc HUD)
 * - Staggered Module Boot cho các ô năng lực, kỹ năng mềm, trụ cột Academy & thẻ Dự án
 * - Text Cipher Decode (giải mã ký tự IT cho tiêu đề chuyên mục, Tech Stack, R&D & Dự án)
 * - Interactive Spotlight bám theo con trỏ chuột & Telemetry Counter cho điểm 9.8/10
 */
window.PortfolioAnimations = (() => {
  const CIPHER_CHARS = '01/_#<>[]+=';
  const SPOTLIGHT_SELECTOR = '.card, .about-tile, .hero-card, .academy-wrapper, .academy-pillar, .soft-skill-item';
  const BEAM_HOST_SELECTOR = '.card, .about-tile, .hero-card, .academy-wrapper, .academy-pillar, .soft-skills-box, .soft-skill-item';
  const activeDecodes = new WeakMap();
  let reducedMotion = false;
  let heroBooted = false;
  let projectObserver = null;

  /**
   * Bắn 1 tia laser quét dọc qua bề mặt thẻ + nháy khóa 4 góc HUD khi thẻ vừa xuất hiện
   */
  function triggerLaserSweep(el, delayMs = 0) {
    if (!el || reducedMotion || !el.matches(BEAM_HOST_SELECTOR)) return;

    const launch = () => {
      // Tránh gắn trùng lặp nhiều tia trên cùng một phần tử
      const existing = el.querySelector(':scope > .tech-reveal-beam');
      if (existing) existing.remove();

      const beam = document.createElement('span');
      beam.className = 'tech-reveal-beam';
      beam.setAttribute('aria-hidden', 'true');

      el.classList.remove('tech-entering');
      // Force reflow nhẹ để kích hoạt lại animation viền/HUD
      void el.offsetWidth;
      el.classList.add('tech-entering');
      el.appendChild(beam);

      const cleanup = () => {
        beam.remove();
        el.classList.remove('tech-entering');
      };

      beam.addEventListener('animationend', cleanup, { once: true });
      window.setTimeout(cleanup, 950);
    };

    if (delayMs > 0) {
      window.setTimeout(launch, delayMs);
    } else {
      launch();
    }
  }

  /**
   * Hiệu ứng giải mã ký tự công nghệ (Matrix / Cipher Decode)
   * Giữ nguyên khoảng trắng, dấu câu và đảm bảo khôi phục chính xác tiếng Việt/Anh.
   */
  function scrambleDecode(el, duration = 440) {
    if (!el || reducedMotion) return;

    const prev = activeDecodes.get(el);
    if (prev) {
      window.cancelAnimationFrame(prev.rafId);
      el.classList.remove('tech-decoding');
    }

    const finalText = el.textContent || '';
    if (!finalText.trim()) return;

    const chars = Array.from(finalText);
    const total = chars.length;
    const startTime = performance.now();
    const state = { rafId: 0, finalText };
    activeDecodes.set(el, state);
    el.classList.add('tech-decoding');

    function tick(now) {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const revealedCount = Math.floor(progress * total);

      let output = '';
      for (let i = 0; i < total; i += 1) {
        const ch = chars[i];
        if (i < revealedCount || /\s|[•·–—:,./()&]/.test(ch)) {
          output += ch;
        } else if (i < revealedCount + 4) {
          output += CIPHER_CHARS[Math.floor(Math.random() * CIPHER_CHARS.length)];
        } else {
          output += ch;
        }
      }

      el.textContent = output;

      if (progress < 1) {
        state.rafId = window.requestAnimationFrame(tick);
      } else {
        el.textContent = finalText;
        el.classList.remove('tech-decoding');
        activeDecodes.delete(el);
      }
    }

    state.rafId = window.requestAnimationFrame(tick);
  }

  /**
   * Đếm số kiểu đồng hồ kỹ thuật (Telemetry Counter) cho điểm 9.8/10
   */
  function animateScoreCounter(scoreEl) {
    if (!scoreEl || reducedMotion || scoreEl.dataset.counted === '1') return;
    scoreEl.dataset.counted = '1';

    const firstNode = scoreEl.firstChild;
    if (!firstNode || firstNode.nodeType !== Node.TEXT_NODE) return;

    const rawText = (firstNode.textContent || '').trim();
    const targetValue = parseFloat(rawText);
    if (Number.isNaN(targetValue)) return;
    const decimalPart = rawText.split('.')[1];
    const decimals = decimalPart ? decimalPart.length : 1;

    const duration = 850;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = targetValue * eased;
      firstNode.textContent = current.toFixed(decimals);

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        firstNode.textContent = targetValue.toFixed(decimals);
      }
    }

    window.requestAnimationFrame(step);
  }

  /**
   * Khởi động tuần tự từng mô-đun con kèm tia quét laser (About tiles, Academy pillars, Soft skills)
   */
  function bootChildModules(container, selector, stepMs = 70) {
    const items = container.querySelectorAll(selector);
    if (!items.length) return;

    items.forEach((item, index) => {
      const delay = index * stepMs;
      item.style.animationDelay = `${delay}ms`;
      item.classList.add('tech-module-boot');
      triggerLaserSweep(item, delay + 60);

      // Gỡ lớp animation sau khi hoàn tất để giữ nguyên hiệu ứng :hover tự nhiên
      window.setTimeout(() => {
        item.classList.remove('tech-module-boot');
        item.style.animationDelay = '';
      }, delay + 600);
    });
  }

  /**
   * Chuỗi khởi động công nghệ cho khối Hero ngay sau khi ẩn màn hình tải
   */
  function triggerHeroBoot() {
    if (heroBooted || reducedMotion) return;
    heroBooted = true;

    const heroCard = document.querySelector('.hero-card');
    if (heroCard) {
      heroCard.classList.add('tech-hero-boot');
      triggerLaserSweep(heroCard, 70);
      window.setTimeout(() => {
        heroCard.classList.remove('tech-hero-boot');
      }, 1150);
    }

    const heroEyebrow = document.querySelector('.hero-eyebrow-text');
    if (heroEyebrow) {
      window.setTimeout(() => scrambleDecode(heroEyebrow, 520), 180);
    }
  }

  function hideLoader() {
    const loader = document.getElementById('pageLoader');
    if (!loader) {
      triggerHeroBoot();
      return;
    }
    window.setTimeout(() => {
      loader.classList.add('hidden');
      triggerHeroBoot();
    }, 180);
  }

  /**
   * Kích hoạt hiệu ứng xuất hiện công nghệ cho một phần tử .reveal
   */
  function revealElement(target) {
    if (!target || target.classList.contains('is-visible')) return;
    target.classList.add('is-visible', 'tech-scan-in');

    // Tính độ trễ khớp với lớp reveal-delay-* nếu có
    let baseDelay = 0;
    if (target.classList.contains('reveal-delay-1')) baseDelay = 80;
    else if (target.classList.contains('reveal-delay-2')) baseDelay = 160;
    else if (target.classList.contains('reveal-delay-3')) baseDelay = 240;

    // Gỡ lớp animation sau khi quét xong để trả lại hiệu ứng :hover tự nhiên
    window.setTimeout(() => {
      target.classList.remove('tech-scan-in');
    }, baseDelay + 680);

    // Tia laser quét dọc + khóa góc HUD trên thẻ
    if (target.matches(BEAM_HOST_SELECTOR)) {
      triggerLaserSweep(target, baseDelay + 40);
    }

    // Boot tuần tự các mô-đun con bên trong container
    if (target.classList.contains('about-tiles')) {
      bootChildModules(target, '.about-tile', 70);
    } else if (target.classList.contains('academy-wrapper')) {
      bootChildModules(target, '.academy-pillar', 80);
    } else if (target.classList.contains('soft-skills-box')) {
      bootChildModules(target, '.soft-skill-item', 75);
    }

    // Giải mã tiêu đề section, R&D index, Tech Card title
    const title = target.querySelector('.section-title');
    if (title) {
      scrambleDecode(title, 480);
    }

    const rdIndex = target.querySelector('.rd-index');
    if (rdIndex) {
      window.setTimeout(() => scrambleDecode(rdIndex, 340), baseDelay);
    }

    const techTitle = target.querySelector('.tech-card-title');
    if (techTitle) {
      window.setTimeout(() => scrambleDecode(techTitle, 380), baseDelay + 60);
    }

    // Đếm số kỹ thuật (GPA 3.01/4.0 & Đồ án 9.8/10) cho thẻ Học vấn
    const scoreEls = target.querySelectorAll('.edu-score-num');
    if (scoreEls.length) {
      scoreEls.forEach((scoreEl, idx) => {
        window.setTimeout(() => animateScoreCounter(scoreEl), 120 + idx * 90);
      });
    }
  }

  /**
   * Scroll Reveal công nghệ: IntersectionObserver + bộ quét dự phòng theo tọa độ cuộn
   */
  function initScrollReveal() {
    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    if (reducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          obs.unobserve(entry.target);
          revealElement(entry.target);
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px 60px 0px' }
    );

    elements.forEach((el) => {
      if (!el.classList.contains('is-visible')) {
        observer.observe(el);
      }
    });

    // Bộ quét dự phòng theo cuộn trang đảm bảo 100% không bỏ sót phần tử nào
    let sweepQueued = false;
    function sweepViewport() {
      sweepQueued = false;
      const vh = window.innerHeight || document.documentElement.clientHeight;
      document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= vh + 60 && rect.bottom >= -40) {
          observer.unobserve(el);
          revealElement(el);
        }
      });

      let pendingBatch = 0;
      document.querySelectorAll('.project-card.tech-boot-pending').forEach((card) => {
        const rect = card.getBoundingClientRect();
        if (rect.top <= vh + 60 && rect.bottom >= -40) {
          if (projectObserver) projectObserver.unobserve(card);
          bootProjectCard(card, pendingBatch * 80);
          pendingBatch += 1;
        }
      });
    }

    function scheduleSweep() {
      if (sweepQueued) return;
      sweepQueued = true;
      window.requestAnimationFrame(sweepViewport);
    }

    window.addEventListener('scroll', scheduleSweep, { passive: true });
    window.addEventListener('resize', scheduleSweep, { passive: true });
    window.setTimeout(scheduleSweep, 260);
  }

  /**
   * Hiệu ứng đèn quét chuột (Interactive Spotlight) bám theo tọa độ trên từng thẻ
   */
  function initTechSpotlights() {
    if (reducedMotion || !window.matchMedia('(pointer: fine)').matches) return;

    document.addEventListener(
      'pointermove',
      (event) => {
        const target = event.target instanceof Element
          ? event.target.closest(SPOTLIGHT_SELECTOR)
          : null;
        if (!target) return;

        const rect = target.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        target.style.setProperty('--mx', `${x.toFixed(1)}px`);
        target.style.setProperty('--my', `${y.toFixed(1)}px`);
      },
      { passive: true }
    );
  }

  /**
   * Kích hoạt hiệu ứng xuất hiện công nghệ cho các thẻ Dự án:
   * - Lần đầu cuộn tới #projects: từng thẻ quét laser + mở khung khi vào màn hình
   * - Khi bấm chuyển bộ lọc dự án: boot nối tiếp ngay lập tức kèm giải mã số thứ tự
   */
  function bootProjectCard(card, delayMs = 0) {
    card.classList.remove('tech-boot-pending', 'tech-boot');
    card.style.animationDelay = `${delayMs}ms`;
    void card.offsetWidth;
    card.classList.add('tech-boot');
    triggerLaserSweep(card, delayMs + 40);

    const numEl = card.querySelector('.project-num');
    if (numEl) {
      window.setTimeout(() => scrambleDecode(numEl, 300), delayMs + 40);
    }

    window.setTimeout(() => {
      card.classList.remove('tech-boot');
      card.style.animationDelay = '';
    }, delayMs + 640);
  }

  function setupProjectCards(grid, immediate) {
    if (!grid || reducedMotion) return;
    const cards = grid.querySelectorAll('.project-card');
    if (!cards.length) return;

    if (projectObserver) {
      projectObserver.disconnect();
      projectObserver = null;
    }

    if (immediate || !('IntersectionObserver' in window)) {
      cards.forEach((card, index) => {
        bootProjectCard(card, Math.min(index * 75, 340));
      });
      return;
    }

    projectObserver = new IntersectionObserver(
      (entries, obs) => {
        let batchIndex = 0;
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const card = entry.target;
          obs.unobserve(card);
          bootProjectCard(card, batchIndex * 85);
          batchIndex += 1;
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px 60px 0px' }
    );

    cards.forEach((card) => {
      card.classList.add('tech-boot-pending');
      projectObserver.observe(card);
    });
  }

  function initProjectBootObserver() {
    const grid = document.getElementById('projectsGrid');
    if (!grid || reducedMotion) return;

    // Gắn scroll-reveal công nghệ cho danh sách dự án đã render sẵn lúc mở trang
    setupProjectCards(grid, false);

    // Khi người dùng bấm lọc hoặc đổi ngôn ngữ khiến grid render lại -> boot ngay theo nhịp
    const observer = new MutationObserver(() => {
      setupProjectCards(grid, true);
    });
    observer.observe(grid, { childList: true });
  }

  /**
   * Đồng bộ giải mã lại tiêu đề đang hiển thị khi chuyển ngôn ngữ VI / EN
   */
  function initLanguageEffects() {
    window.addEventListener('portfolio:langchange', () => {
      document.querySelectorAll('.tech-decoding').forEach((el) => {
        const prev = activeDecodes.get(el);
        if (prev) {
          window.cancelAnimationFrame(prev.rafId);
          activeDecodes.delete(el);
        }
        el.classList.remove('tech-decoding');
      });

      if (reducedMotion) return;

      const candidates = document.querySelectorAll('.hero-eyebrow-text, .section-title');
      candidates.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          scrambleDecode(el, 380);
        }
      });
    });
  }

  function init() {
    reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    initScrollReveal();
    initTechSpotlights();
    initProjectBootObserver();
    initLanguageEffects();

    if (document.readyState === 'complete') {
      hideLoader();
    } else {
      window.addEventListener('load', hideLoader, { once: true });
      // Fallback đảm bảo không bao giờ kẹt loader
      window.setTimeout(hideLoader, 900);
    }
  }

  return { init, scrambleDecode, triggerLaserSweep };
})();
