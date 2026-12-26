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

  /**
   * Màn hình khởi động 3D Điện ảnh Hollywood — Kết nối Người & Máy AI
   * - Tia sáng thể tích xanh dương (volumetric blue light beams) quét chậm qua không gian đêm
   * - Sàn lưới phối cảnh 3D với phản chiếu quang học & độ sâu trường ảnh (atmospheric perspective)
   * - Dòng dữ liệu sợi quang tinh tế chảy mượt từ trái sang phải + các nút mạng phát sáng nhẹ
   * - Xung năng lượng xanh dương tinh tế kích hoạt giữa hai đầu ngón tay & khối kính "AI" trung tâm
   * - Kết thúc bằng ánh lóe xanh nhẹ nhàng và chuyển mượt vào giao diện Hero
   */
  function initAiLoader() {
    const loader = document.getElementById('pageLoader');
    if (!loader) {
      triggerHeroBoot();
      return;
    }

    if (reducedMotion) {
      window.setTimeout(() => {
        loader.classList.add('hidden');
        triggerHeroBoot();
      }, 150);
      return;
    }

    const fxCanvas = document.getElementById('aiLoaderFx');
    const chipEl = document.getElementById('aiChipCore');
    const barEl = document.getElementById('aiLoaderBar');
    const skipBtn = document.getElementById('skipLoaderBtn');

    let finished = false;
    let rafId = null;
    const DURATION_MS = 2750;
    const startTime = performance.now();

    let ctx = null;
    let cw = 0;
    let ch = 0;
    let centerX = 0;
    let centerY = 0;
    let chipHalfW = 54;

    const dustMotes = [];
    const fiberPackets = [];
    const horizonBokeh = [];
    const plexusCols = window.innerWidth < 640 ? 15 : 25;
    const plexusRows = window.innerWidth < 640 ? 11 : 16;
    const plexusMesh = [];

    // Offscreen glow sprites (tối ưu 60fps cho hiệu ứng bokeh độ sâu trường ảnh & nút sao sáng)
    function createSprite(size, drawFn) {
      const c = document.createElement('canvas');
      c.width = size;
      c.height = size;
      const sctx = c.getContext('2d');
      if (sctx) drawFn(sctx, size);
      return c;
    }

    // 1. Bokeh mờ quang học (xa chân trời & cận cảnh tiền cảnh)
    const bokehSoftSprite = createSprite(64, (sctx, s) => {
      const r = s * 0.5;
      const g = sctx.createRadialGradient(r, r, 0, r, r, r);
      g.addColorStop(0, 'rgba(186, 236, 255, 0.92)');
      g.addColorStop(0.32, 'rgba(56, 189, 248, 0.56)');
      g.addColorStop(0.68, 'rgba(29, 111, 232, 0.16)');
      g.addColorStop(1, 'rgba(14, 72, 180, 0)');
      sctx.fillStyle = g;
      sctx.fillRect(0, 0, s, s);
    });

    // 2. Nút mạng tiêu cự sắc nét có ánh lóe sao 4 cánh tinh tế (giống ảnh mẫu)
    const starNodeSprite = createSprite(64, (sctx, s) => {
      const r = s * 0.5;
      const g = sctx.createRadialGradient(r, r, 0, r, r, r);
      g.addColorStop(0, 'rgba(255, 255, 255, 1)');
      g.addColorStop(0.16, 'rgba(224, 247, 255, 0.92)');
      g.addColorStop(0.38, 'rgba(56, 189, 248, 0.42)');
      g.addColorStop(0.72, 'rgba(29, 111, 232, 0.12)');
      g.addColorStop(1, 'rgba(0, 0, 0, 0)');
      sctx.fillStyle = g;
      sctx.fillRect(0, 0, s, s);

      // Tia lóe sao 4 cánh mảnh quang học
      sctx.save();
      sctx.translate(r, r);
      for (let a = 0; a < 2; a += 1) {
        sctx.rotate(a === 0 ? 0 : Math.PI * 0.5);
        const ray = sctx.createLinearGradient(-r * 0.85, 0, r * 0.85, 0);
        ray.addColorStop(0, 'rgba(125, 211, 252, 0)');
        ray.addColorStop(0.45, 'rgba(186, 236, 255, 0.55)');
        ray.addColorStop(0.5, 'rgba(255, 255, 255, 0.95)');
        ray.addColorStop(0.55, 'rgba(186, 236, 255, 0.55)');
        ray.addColorStop(1, 'rgba(125, 211, 252, 0)');
        sctx.fillStyle = ray;
        sctx.fillRect(-r * 0.85, -0.8, r * 1.7, 1.6);
      }
      sctx.restore();
    });

    // Khởi tạo ma trận đỉnh 3D cho địa hình mạng lưới neural gợn sóng (Neural Plexus Terrain)
    for (let rz = 0; rz < plexusRows; rz += 1) {
      const row = [];
      for (let cx = 0; cx < plexusCols; cx += 1) {
        const seed = Math.sin(cx * 127.1 + rz * 311.7) * 43758.5453;
        const rand1 = seed - Math.floor(seed);
        const seed2 = Math.sin(cx * 269.5 + rz * 183.3) * 43758.5453;
        const rand2 = seed2 - Math.floor(seed2);
        const seed3 = Math.sin(cx * 419.2 + rz * 97.1) * 43758.5453;
        const rand3 = seed3 - Math.floor(seed3);

        row.push({
          jx: (rand1 - 0.5) * 0.68,
          jz: (rand2 - 0.5) * 0.55,
          ampBias: 0.72 + rand3 * 0.58,
          bright: rand3 > 0.58,
          twinklePhase: rand1 * Math.PI * 2,
          sx: 0,
          sy: 0,
          wz: 0,
          wy: 0,
          visible: false
        });
      }
      plexusMesh.push(row);
    }

    // 5 luồng tia sáng thể tích xanh dương quét chậm trong không gian
    const VOLUMETRIC_BEAMS = [
      { baseX: 0.16, angle: -0.24, width: 0.11, alpha: 0.065, speed: 0.22, phase: 0.0 },
      { baseX: 0.36, angle: -0.14, width: 0.085, alpha: 0.055, speed: 0.18, phase: 1.5 },
      { baseX: 0.52, angle: 0.06, width: 0.13, alpha: 0.075, speed: 0.16, phase: 2.7 },
      { baseX: 0.72, angle: 0.21, width: 0.095, alpha: 0.06, speed: 0.2, phase: 4.1 },
      { baseX: 0.88, angle: 0.3, width: 0.105, alpha: 0.05, speed: 0.15, phase: 5.2 }
    ];

    // 6 tuyến sợi quang mảnh chảy ngang từ trái sang phải, hội tụ nhẹ qua tâm "AI"
    const FIBER_PATHS = [
      { amp: 0.072, offset: -0.085, freq: 1.4, phase: 0.2, width: 0.8, alpha: 0.22 },
      { amp: 0.052, offset: -0.042, freq: 1.8, phase: 1.6, width: 0.72, alpha: 0.2 },
      { amp: 0.03, offset: -0.012, freq: 2.1, phase: 2.8, width: 0.9, alpha: 0.28 },
      { amp: 0.028, offset: 0.014, freq: 1.9, phase: 3.9, width: 0.88, alpha: 0.28 },
      { amp: 0.054, offset: 0.048, freq: 1.6, phase: 4.9, width: 0.72, alpha: 0.2 },
      { amp: 0.078, offset: 0.088, freq: 1.3, phase: 0.9, width: 0.78, alpha: 0.18 }
    ];

    function updateCenter() {
      if (chipEl) {
        const rect = chipEl.getBoundingClientRect();
        if (rect.width && rect.height) {
          centerX = rect.left + rect.width * 0.5;
          centerY = rect.top + rect.height * 0.5;
          chipHalfW = rect.width * 0.5;
          return;
        }
      }
      centerX = cw * 0.5;
      centerY = ch * 0.45;
      chipHalfW = Math.min(cw * 0.05, 58);
    }

    function setupCanvas() {
      if (!fxCanvas) return;
      cw = window.innerWidth;
      ch = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      fxCanvas.width = Math.floor(cw * dpr);
      fxCanvas.height = Math.floor(ch * dpr);
      fxCanvas.style.width = `${cw}px`;
      fxCanvas.style.height = `${ch}px`;
      ctx = fxCanvas.getContext('2d');
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      updateCenter();
    }

    setupCanvas();
    if (ctx) {
      // Dải bokeh ánh sáng xanh lam mờ ảo ở đường chân trời xa (Depth-of-Field Bokeh Sea)
      const hBokehCount = cw < 640 ? 48 : 96;
      for (let i = 0; i < hBokehCount; i += 1) {
        horizonBokeh.push({
          xRatio: Math.random(),
          yBand: Math.random(), // 0..1 trong vùng chân trời phía trên lưới 3D
          r: 7 + Math.random() * 19,
          vx: (Math.random() - 0.5) * 0.006,
          alpha: 0.18 + Math.random() * 0.52,
          phase: Math.random() * Math.PI * 2,
          cyan: Math.random() < 0.65
        });
      }

      // Hạt bụi quang học trôi chậm trong luồng sáng thể tích
      const moteCount = cw < 640 ? 24 : 44;
      for (let i = 0; i < moteCount; i += 1) {
        dustMotes.push({
          x: Math.random() * cw,
          y: Math.random() * ch * 0.72,
          r: 0.7 + Math.random() * 1.8,
          vx: 4 + Math.random() * 14,
          vy: (Math.random() - 0.5) * 6,
          alpha: 0.14 + Math.random() * 0.34,
          phase: Math.random() * Math.PI * 2
        });
      }

      // Hạt dữ liệu mảnh di chuyển tự nhiên từ TRÁI sang PHẢI dọc theo tuyến sợi quang
      const packetCount = cw < 640 ? 34 : 68;
      for (let i = 0; i < packetCount; i += 1) {
        fiberPackets.push({
          pathIdx: i % FIBER_PATHS.length,
          u: Math.random(), // 0 (mép trái) -> 1 (mép phải)
          speed: 0.24 + Math.random() * 0.28,
          size: 0.9 + Math.random() * 1.35,
          tail: 0.025 + Math.random() * 0.035,
          jitter: (Math.random() - 0.5) * 5
        });
      }
    }

    function onResize() {
      if (!finished) setupCanvas();
    }
    window.addEventListener('resize', onResize, { passive: true });

    // Tính tọa độ Y trên tuyến sợi quang (u: 0 = trái -> 1 = phải; siết mượt khi đi qua tâm AI)
    function fiberY(path, u, t) {
      const distFromCenter = Math.abs(u - 0.5) * 2;
      const pinch = 0.22 + 0.78 * Math.pow(distFromCenter, 1.35);
      const wave = Math.sin(u * Math.PI * path.freq * 2 - t * 1.35 + path.phase);
      return centerY + (path.offset * ch + wave * path.amp * ch) * pinch;
    }

    function drawVolumetricBeams(t, progress) {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';

      for (let i = 0; i < VOLUMETRIC_BEAMS.length; i += 1) {
        const b = VOLUMETRIC_BEAMS[i];
        const sweep = Math.sin(t * b.speed + b.phase) * cw * 0.065;
        const topX = cw * b.baseX + sweep;
        const beamW = cw * b.width;
        const dx = Math.tan(b.angle) * ch * 0.85;
        const alpha = b.alpha * (0.75 + 0.35 * progress);

        const grad = ctx.createLinearGradient(topX, 0, topX + dx, ch * 0.88);
        grad.addColorStop(0, `rgba(125, 211, 252, ${(alpha * 1.25).toFixed(3)})`);
        grad.addColorStop(0.45, `rgba(28, 126, 214, ${(alpha * 0.68).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(4, 18, 42, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(topX - beamW * 0.28, -20);
        ctx.lineTo(topX + beamW * 0.28, -20);
        ctx.lineTo(topX + dx + beamW * 0.95, ch * 0.92);
        ctx.lineTo(topX + dx - beamW * 0.95, ch * 0.92);
        ctx.closePath();
        ctx.fill();
      }

      ctx.restore();
    }

    /**
     * Nền công nghệ 3D Neural Plexus Terrain + Depth-of-Field Bokeh
     * Mô phỏng chân thật hình ảnh lưới đa giác phát sáng xanh lam gợn sóng 3D:
     * - Biển bokeh xanh cyan mờ ảo ở chân trời xa
     * - Địa hình lưới tam giác 3D nhấp nhô mượt mà với các đỉnh sao lấp lánh tại vùng tiêu cự
     * - Các nút bokeh lớn mờ cận cảnh ở tiền cảnh phía dưới
     */
    function drawNeuralPlexusLandscape(t, dt, progress) {
      const horizonY = ch * 0.24;

      // 1. Vầng sáng khí quyển xanh cobalt dọc đường chân trời
      const skyGlow = ctx.createLinearGradient(0, horizonY - ch * 0.14, 0, ch);
      skyGlow.addColorStop(0, 'rgba(3, 14, 42, 0)');
      skyGlow.addColorStop(0.18, `rgba(16, 86, 196, ${(0.22 + progress * 0.08).toFixed(3)})`);
      skyGlow.addColorStop(0.45, 'rgba(8, 38, 102, 0.22)');
      skyGlow.addColorStop(1, 'rgba(2, 10, 30, 0.12)');
      ctx.fillStyle = skyGlow;
      ctx.fillRect(0, horizonY - ch * 0.14, cw, ch);

      // 2. Biển bokeh quang học mờ ảo ở chân trời xa (shallow DoF)
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      for (let i = 0; i < horizonBokeh.length; i += 1) {
        const bk = horizonBokeh[i];
        bk.xRatio += bk.vx * dt;
        if (bk.xRatio < -0.04) bk.xRatio = 1.04;
        if (bk.xRatio > 1.04) bk.xRatio = -0.04;

        const bx = bk.xRatio * cw;
        const by = horizonY - ch * 0.1 + bk.yBand * ch * 0.24;
        const pulse = 0.68 + 0.32 * Math.sin(t * 1.8 + bk.phase);
        const radius = bk.r * (0.75 + bk.yBand * 0.55) * (cw < 640 ? 0.72 : 1);

        ctx.globalAlpha = Math.min(0.82, bk.alpha * pulse * (0.78 + progress * 0.28));
        ctx.drawImage(bokehSoftSprite, bx - radius, by - radius, radius * 2, radius * 2);
      }
      ctx.restore();

      // 3. Chiếu tọa độ 3D các đỉnh địa hình lưới Neural Plexus gợn sóng
      const fov = Math.max(cw, ch) * 0.62;
      const camHeight = 2.75;
      const focalZ = 5.4;
      const zMin = 1.35;
      const zMax = 14.5;
      const halfSpanX = 11.5;

      for (let rz = 0; rz < plexusRows; rz += 1) {
        const depthT = rz / (plexusRows - 1); // 0 = xa nhất, 1 = gần camera nhất
        // Phân bố phi tuyến để vùng xa dày đặc & vùng gần rộng thoáng đúng phối cảnh thật
        const baseZ = zMax - Math.pow(depthT, 0.78) * (zMax - zMin);

        for (let cx = 0; cx < plexusCols; cx += 1) {
          const p = plexusMesh[rz][cx];
          const xNorm = (cx / (plexusCols - 1)) * 2 - 1; // -1 .. +1
          const worldX = xNorm * halfSpanX * (0.7 + baseZ * 0.12) + p.jx * 1.1;
          const worldZ = Math.max(0.9, baseZ + p.jz * 0.58);

          // Sóng địa hình 3D gợn nhẹ theo không gian và thời gian
          const waveY =
            Math.sin(worldX * 0.52 + t * 0.72) * 0.44 +
            Math.cos(worldZ * 0.62 - t * 0.92) * 0.42 +
            Math.sin((worldX - worldZ) * 0.34 + t * 0.48) * 0.34;
          const worldY = waveY * p.ampBias;

          const scale = fov / worldZ;
          p.sx = centerX + worldX * scale * 0.56;
          p.sy = horizonY + (camHeight - worldY) * (ch * 0.27) / (worldZ * 0.42);
          p.wz = worldZ;
          p.wy = worldY;
          p.visible = p.sx > -140 && p.sx < cw + 140 && p.sy > horizonY - 40 && p.sy < ch + 140;
        }
      }

      // 4. Vẽ các cạnh tam giác phát sáng của địa hình 3D (xa -> gần)
      ctx.save();
      ctx.globalCompositeOperation = 'screen';

      const drawEdge = (a, b) => {
        if (!a.visible && !b.visible) return;
        const avgZ = (a.wz + b.wz) * 0.5;
        const focusDist = Math.abs(avgZ - focalZ);
        // Đường mảnh sáng rõ ở vùng tiêu cự, mờ dần ra chân trời & cận cảnh
        const sharpness = Math.max(0.14, 1 - focusDist / 6.8);
        const crestBoost = Math.max(0, (a.wy + b.wy) * 0.25);
        const alpha = Math.min(0.68, (0.09 + sharpness * 0.42 + crestBoost * 0.18) * (0.85 + progress * 0.22));
        const width = avgZ < 3.0 ? 1.35 : 0.62 + sharpness * 0.52;

        ctx.strokeStyle = avgZ > 8.5
          ? `rgba(42, 132, 238, ${(alpha * 0.78).toFixed(3)})`
          : `rgba(92, 194, 255, ${alpha.toFixed(3)})`;
        ctx.lineWidth = width;
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.stroke();
      };

      for (let rz = 0; rz < plexusRows - 1; rz += 1) {
        for (let cx = 0; cx < plexusCols - 1; cx += 1) {
          const p00 = plexusMesh[rz][cx];
          const p10 = plexusMesh[rz][cx + 1];
          const p01 = plexusMesh[rz + 1][cx];
          const p11 = plexusMesh[rz + 1][cx + 1];

          // Phủ mặt tam giác xanh đậm rất nhẹ để tạo chiều sâu khối 3D
          if (p00.visible && p10.visible && p01.visible && p00.wz > 2.2 && p00.wz < 10.5) {
            const crest = Math.max(0, (p00.wy + p10.wy + p01.wy) / 3);
            if (crest > 0.08) {
              ctx.fillStyle = `rgba(24, 118, 224, ${(crest * 0.055).toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(p00.sx, p00.sy);
              ctx.lineTo(p10.sx, p10.sy);
              ctx.lineTo(p01.sx, p01.sy);
              ctx.closePath();
              ctx.fill();
            }
          }

          drawEdge(p00, p10);
          drawEdge(p00, p01);
          // Đan xen đường chéo trái/phải tạo lưới đa giác hữu cơ tự nhiên
          if ((cx + rz) % 2 === 0) {
            drawEdge(p00, p11);
          } else {
            drawEdge(p10, p01);
          }
        }
      }

      // 5. Vẽ các đỉnh phát sáng: sao 4 cánh sắc nét ở vùng tiêu cự, bokeh mờ ở vùng xa & tiền cảnh
      for (let rz = 0; rz < plexusRows; rz += 1) {
        for (let cx = 0; cx < plexusCols; cx += 1) {
          const p = plexusMesh[rz][cx];
          if (!p.visible) continue;

          const twinkle = 0.72 + 0.28 * Math.sin(t * 2.4 + p.twinklePhase);
          const focusDist = Math.abs(p.wz - focalZ);

          if (p.wz < 2.95) {
            // Nút bokeh lớn mờ cận cảnh ở tiền cảnh dưới (giống tiền cảnh ảnh mẫu)
            const nearFactor = Math.max(0.2, 1 - (p.wz - 1.1) / 2.0);
            const r = (10 + nearFactor * 22) * (cw < 640 ? 0.75 : 1);
            ctx.globalAlpha = Math.min(0.88, (0.42 + nearFactor * 0.45) * twinkle);
            ctx.drawImage(bokehSoftSprite, p.sx - r, p.sy - r, r * 2, r * 2);
          } else if (p.wz > 9.4) {
            // Nút bokeh xa hòa vào đường chân trời
            const r = 6 + (p.bright ? 6 : 3);
            ctx.globalAlpha = (p.bright ? 0.56 : 0.28) * twinkle;
            ctx.drawImage(bokehSoftSprite, p.sx - r, p.sy - r, r * 2, r * 2);
          } else {
            // Vùng tiêu cự chính giữa: nút sáng sắc nét, các đỉnh cao có ánh sao lấp lánh
            const sharpness = Math.max(0.2, 1 - focusDist / 4.4);
            const isStarPeak = p.bright || p.wy > 0.28;
            const r = isStarPeak
              ? (9 + sharpness * 13) * (cw < 640 ? 0.78 : 1)
              : (4.5 + sharpness * 5.5);

            ctx.globalAlpha = Math.min(0.96, (isStarPeak ? 0.84 : 0.46) * twinkle * (0.85 + progress * 0.2));
            ctx.drawImage(
              isStarPeak ? starNodeSprite : bokehSoftSprite,
              p.sx - r,
              p.sy - r,
              r * 2,
              r * 2
            );
          }
        }
      }

      ctx.restore();
    }

    function drawFiberOptics(t, dt, progress) {
      // Các đường sợi quang mịn chảy từ trái sang phải
      const steps = 48;
      for (let p = 0; p < FIBER_PATHS.length; p += 1) {
        const path = FIBER_PATHS[p];
        ctx.beginPath();
        for (let s = 0; s <= steps; s += 1) {
          const u = s / steps;
          const x = u * cw;
          const y = fiberY(path, u, t);
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        const grad = ctx.createLinearGradient(0, centerY, cw, centerY);
        const midAlpha = path.alpha * (0.65 + progress * 0.55);
        grad.addColorStop(0, 'rgba(14, 165, 233, 0.02)');
        grad.addColorStop(0.24, `rgba(56, 189, 248, ${(midAlpha * 0.72).toFixed(3)})`);
        grad.addColorStop(0.5, `rgba(186, 230, 253, ${midAlpha.toFixed(3)})`);
        grad.addColorStop(0.76, `rgba(56, 189, 248, ${(midAlpha * 0.72).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(14, 165, 233, 0.02)');

        ctx.strokeStyle = grad;
        ctx.lineWidth = path.width;
        ctx.stroke();
      }

      // Các hạt dữ liệu nhỏ chảy tự nhiên từ TRÁI sang PHẢI dọc theo sợi quang
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      for (let i = 0; i < fiberPackets.length; i += 1) {
        const pk = fiberPackets[i];
        pk.u += pk.speed * dt * (0.85 + progress * 0.45);
        if (pk.u > 1.04) {
          pk.u = -0.04;
          pk.jitter = (Math.random() - 0.5) * 5;
        }

        const path = FIBER_PATHS[pk.pathIdx];
        const headU = Math.max(0, Math.min(1, pk.u));
        const tailU = Math.max(0, Math.min(1, pk.u - pk.tail));
        const x1 = headU * cw;
        const y1 = fiberY(path, headU, t) + pk.jitter * (0.3 + Math.abs(headU - 0.5));
        const x0 = tailU * cw;
        const y0 = fiberY(path, tailU, t) + pk.jitter * (0.3 + Math.abs(tailU - 0.5));

        const env = Math.sin(headU * Math.PI);
        if (env <= 0.02) continue;

        const trailGrad = ctx.createLinearGradient(x0, y0, x1, y1);
        trailGrad.addColorStop(0, 'rgba(56, 189, 248, 0)');
        trailGrad.addColorStop(1, `rgba(224, 247, 255, ${(env * 0.78).toFixed(3)})`);
        ctx.strokeStyle = trailGrad;
        ctx.lineWidth = pk.size * 0.9;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();

        ctx.fillStyle = `rgba(235, 248, 255, ${(env * 0.9).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x1, y1, pk.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    function drawFingertipEnergyPulse(t, progress) {
      const pulseStrength = Math.max(0, Math.min(1, (progress - 0.24) / 0.56));
      if (pulseStrength <= 0.01) return;

      const span = chipHalfW + Math.min(cw * 0.04, 42);
      const leftTipX = centerX - span;
      const rightTipX = centerX + span;

      ctx.save();
      ctx.globalCompositeOperation = 'screen';

      const leftEdgeX = centerX - chipHalfW - 4;
      const rightEdgeX = centerX + chipHalfW + 4;
      const glowRadius = 26 + pulseStrength * 18;

      [leftEdgeX, rightEdgeX].forEach((gx) => {
        const g = ctx.createRadialGradient(gx, centerY, 1, gx, centerY, glowRadius);
        g.addColorStop(0, `rgba(235, 250, 255, ${(pulseStrength * 0.78).toFixed(3)})`);
        g.addColorStop(0.28, `rgba(56, 189, 248, ${(pulseStrength * 0.42).toFixed(3)})`);
        g.addColorStop(1, 'rgba(14, 165, 233, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(gx, centerY, glowRadius, 0, Math.PI * 2);
        ctx.fill();
      });

      const arcSegments = 16;
      const drawMicroArc = (xStart, xEnd, amp, opacity) => {
        ctx.beginPath();
        for (let i = 0; i <= arcSegments; i += 1) {
          const u = i / arcSegments;
          const x = xStart + (xEnd - xStart) * u;
          const env = Math.sin(u * Math.PI);
          const jitter =
            Math.sin(u * 14 + t * 24) * amp * 0.6 +
            Math.cos(u * 23 - t * 31) * amp * 0.4;
          const y = centerY + jitter * env;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(186, 236, 255, ${(opacity * pulseStrength).toFixed(3)})`;
        ctx.lineWidth = 1.15;
        ctx.stroke();
      };

      drawMicroArc(leftTipX, leftEdgeX + 6, 4.5, 0.72);
      drawMicroArc(rightEdgeX - 6, rightTipX, 4.5, 0.72);
      drawMicroArc(leftTipX, rightTipX, 2.8, 0.24);

      const ringPhase = (t * 0.62) % 1;
      const ringR = chipHalfW * (0.9 + ringPhase * 2.1);
      const ringAlpha = (1 - ringPhase) * 0.24 * pulseStrength;
      ctx.strokeStyle = `rgba(125, 211, 252, ${ringAlpha.toFixed(3)})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(centerX, centerY, ringR, 0, Math.PI * 2);
      ctx.stroke();

      ctx.restore();
    }

    function drawScene(now, dt, progress) {
      if (!ctx || !cw || !ch) return;
      ctx.clearRect(0, 0, cw, ch);
      updateCenter();

      const t = now * 0.001;

      // 1. Địa hình mạng lưới Neural Plexus 3D gợn sóng + Biển bokeh độ sâu trường ảnh (ảnh mẫu)
      drawNeuralPlexusLandscape(t, dt, progress);

      // 2. Luồng sáng thể tích xanh dương quét chậm trong không gian
      drawVolumetricBeams(t, progress);

      // 3. Lớp tương phản nhẹ phía sau vùng trung tâm để hai bàn tay & khối kính "AI" nổi bật rõ nét
      const stageFocus = ctx.createRadialGradient(
        centerX, centerY, chipHalfW * 0.8,
        centerX, centerY, Math.max(cw, ch) * 0.44
      );
      stageFocus.addColorStop(0, 'rgba(3, 12, 32, 0.28)');
      stageFocus.addColorStop(0.55, 'rgba(2, 10, 26, 0.14)');
      stageFocus.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = stageFocus;
      ctx.fillRect(0, 0, cw, ch);

      // 4. Các tuyến sợi quang mảnh chảy tự nhiên từ trái sang phải
      drawFiberOptics(t, dt, progress);

      // 5. Hạt bụi ánh sáng trôi nhẹ trong không gian
      for (let i = 0; i < dustMotes.length; i += 1) {
        const m = dustMotes[i];
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        if (m.x > cw + 12) m.x = -12;
        if (m.y < 0) m.y = ch * 0.7;
        if (m.y > ch * 0.72) m.y = 0;

        const twinkle = m.alpha * (0.6 + 0.4 * Math.sin(t * 2.1 + m.phase));
        ctx.fillStyle = `rgba(186, 230, 253, ${twinkle.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 6. Xung năng lượng xanh dương tinh tế giữa hai đầu ngón tay & khối kính "AI"
      drawFingertipEnergyPulse(t, progress);
    }

    function finishLoader(immediate = false) {
      if (finished) return;
      finished = true;
      window.removeEventListener('resize', onResize);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (barEl) barEl.style.width = '100%';

      if (immediate) {
        loader.classList.add('hidden');
        triggerHeroBoot();
        return;
      }

      // Ánh lóe xanh quang học nhẹ nhàng trước khi chuyển mượt sang Portfolio
      loader.classList.add('is-flashing');
      window.setTimeout(() => {
        loader.classList.add('hidden');
        triggerHeroBoot();
      }, 320);
    }

    if (skipBtn) {
      skipBtn.addEventListener('click', () => finishLoader(true), { once: true });
    }

    let lastNow = startTime;
    function frame(now) {
      if (finished) return;
      const dt = Math.min(0.05, (now - lastNow) / 1000);
      lastNow = now;

      const raw = Math.min(1, (now - startTime) / DURATION_MS);
      const eased = raw < 0.5
        ? 2 * raw * raw
        : 1 - Math.pow(-2 * raw + 2, 2) / 2;

      if (barEl) barEl.style.width = `${Math.min(100, eased * 100).toFixed(1)}%`;

      drawScene(now, dt, eased);

      if (raw < 1) {
        rafId = window.requestAnimationFrame(frame);
      } else {
        finishLoader(false);
      }
    }

    rafId = window.requestAnimationFrame(frame);
    // Fallback an toàn tuyệt đối đảm bảo không bao giờ kẹt loader
    window.setTimeout(() => finishLoader(false), DURATION_MS + 900);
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
    initAiLoader();
  }

  return { init, scrambleDecode, triggerLaserSweep };
})();
