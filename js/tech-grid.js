/**
 * Tech Grid Background Module
 * Hiệu ứng tấm lưới hình vuông công nghệ chạy qua lại (chuyên IT):
 * - Lưới ô vuông chuẩn kỹ thuật kèm dấu cộng (+) tại các giao điểm
 * - Làn sóng quét (scanner wave) chạy qua lại trái <-> phải trên tấm lưới
 * - Các tia tín hiệu (data pulses) chạy qua lại theo đường ngang và dọc của lưới
 * - Các ô vuông sáng nhẹ khi làn sóng / tia tín hiệu quét qua + phản hồi mượt theo con trỏ chuột
 * - Tự động đồng bộ Chế độ Sáng / Tối, tối ưu 60fps và tôn trọng prefers-reduced-motion
 */
window.PortfolioTechGrid = (() => {
  const PALETTES = {
    light: {
      gridLine: 'rgba(40, 82, 122, 0.125)',
      crosshair: 'rgba(21, 115, 89, 0.32)',
      scanBandInner: 'rgba(21, 115, 89, 0.14)',
      scanBandMid: 'rgba(40, 82, 122, 0.06)',
      scanLine: 'rgba(21, 115, 89, 0.42)',
      cellPrimary: [21, 115, 89],     // Botanical Emerald
      cellSecondary: [40, 82, 122],   // Slate Blue
      beamPrimary: [21, 115, 89],
      beamSecondary: [40, 82, 122],
      beamHead: 'rgba(17, 94, 73, 0.96)',
      cursorCellFill: 'rgba(21, 115, 89, 0.10)',
      cursorCellStroke: 'rgba(21, 115, 89, 0.42)',
      cursorNeighborFill: 'rgba(40, 82, 122, 0.05)'
    },
    dark: {
      gridLine: 'rgba(143, 184, 222, 0.13)',
      crosshair: 'rgba(94, 218, 180, 0.36)',
      scanBandInner: 'rgba(74, 208, 167, 0.16)',
      scanBandMid: 'rgba(143, 184, 222, 0.065)',
      scanLine: 'rgba(94, 218, 180, 0.50)',
      cellPrimary: [74, 208, 167],    // Mint Emerald
      cellSecondary: [124, 183, 235], // Ice Slate Blue
      beamPrimary: [74, 208, 167],
      beamSecondary: [124, 183, 235],
      beamHead: 'rgba(144, 243, 213, 0.98)',
      cursorCellFill: 'rgba(74, 208, 167, 0.15)',
      cursorCellStroke: 'rgba(94, 218, 180, 0.52)',
      cursorNeighborFill: 'rgba(124, 183, 235, 0.065)'
    }
  };

  let canvas = null;
  let ctx = null;
  let width = 0;
  let height = 0;
  let dpr = 1;
  let cellSize = 46;
  let rafId = null;
  let isRunning = false;
  let reducedMotion = false;
  let lastTime = 0;

  // Trạng thái sóng quét chạy qua lại (trái -> phải -> trái)
  const scanner = {
    x: 0,
    dir: 1,
    speed: 115, // px/s
    bandWidth: 220,
    lastCol: -1
  };

  // Tia tín hiệu chạy dọc-ngang theo đường lưới
  let beams = [];
  // Các ô vuông đang sáng nhẹ (Map key: "col,row")
  const activeCells = new Map();

  // Vị trí con trỏ chuột (chỉ kích hoạt trên thiết bị dùng chuột)
  const pointer = {
    x: -9999,
    y: -9999,
    active: false,
    alpha: 0
  };

  function getPalette() {
    const theme = document.documentElement.getAttribute('data-theme');
    return theme === 'dark' ? PALETTES.dark : PALETTES.light;
  }

  function getScrollOffset() {
    return (window.scrollY || window.pageYOffset || 0) * 0.25;
  }

  function snap(val) {
    return Math.floor(val) + 0.5;
  }

  function activateCell(col, row, maxAlpha, useSecondary) {
    const key = `${col},${row}`;
    const existing = activeCells.get(key);
    if (existing) {
      existing.target = Math.max(existing.target, maxAlpha);
      existing.life = 0;
      return;
    }
    if (activeCells.size > 42) return;
    activeCells.set(key, {
      col,
      row,
      alpha: 0.01,
      target: maxAlpha,
      life: 0,
      duration: 1.4 + Math.random() * 1.4,
      secondary: Boolean(useSecondary)
    });
  }

  function createBeam(orientation) {
    const cols = Math.max(4, Math.ceil(width / cellSize));
    const rows = Math.max(4, Math.ceil(height / cellSize));
    const horizontal = orientation ? orientation === 'h' : Math.random() < 0.72;
    const dir = Math.random() < 0.5 ? 1 : -1;

    if (horizontal) {
      const rowIndex = Math.floor(Math.random() * (rows + 1));
      const length = cellSize * (2.6 + Math.random() * 3.2);
      return {
        axis: 'h',
        lineIndex: rowIndex,
        pos: dir === 1 ? -length * Math.random() : width + length * Math.random(),
        dir,
        speed: 95 + Math.random() * 115,
        length,
        secondary: Math.random() < 0.42,
        bouncesLeft: 1 + Math.floor(Math.random() * 3)
      };
    }

    const colIndex = Math.floor(Math.random() * (cols + 1));
    const length = cellSize * (2.2 + Math.random() * 2.8);
    return {
      axis: 'v',
      lineIndex: colIndex,
      pos: dir === 1 ? -length * Math.random() : height + length * Math.random(),
      dir,
      speed: 85 + Math.random() * 95,
      length,
      secondary: Math.random() < 0.45,
      bouncesLeft: 1 + Math.floor(Math.random() * 2)
    };
  }

  function initBeams() {
    const isMobile = width < 640;
    const hCount = isMobile ? 5 : 9;
    const vCount = isMobile ? 2 : 4;
    beams = [];
    for (let i = 0; i < hCount; i += 1) {
      const b = createBeam('h');
      b.pos = Math.random() * width;
      beams.push(b);
    }
    for (let i = 0; i < vCount; i += 1) {
      const b = createBeam('v');
      b.pos = Math.random() * height;
      beams.push(b);
    }
  }

  function resize() {
    if (!canvas || !ctx) return;
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    cellSize = width < 640 ? 38 : 48;

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    scanner.bandWidth = Math.min(260, Math.max(150, width * 0.2));
    if (scanner.x > width || scanner.x < 0) {
      scanner.x = width * 0.25;
    }

    initBeams();

    if (reducedMotion) {
      renderFrame(0);
    }
  }

  function update(dt) {
    const rows = Math.ceil(height / cellSize) + 2;
    const cols = Math.ceil(width / cellSize) + 2;
    const scrollOffset = getScrollOffset();
    const rowShift = Math.floor(scrollOffset / cellSize);

    // 1. Cập nhật làn sóng quét chạy qua lại (ping-pong trái <-> phải)
    scanner.x += scanner.dir * scanner.speed * dt;
    const margin = scanner.bandWidth * 0.35;
    if (scanner.x > width + margin) {
      scanner.x = width + margin;
      scanner.dir = -1;
    } else if (scanner.x < -margin) {
      scanner.x = -margin;
      scanner.dir = 1;
    }

    // Khi sóng quét đi qua một cột ô vuông mới, thắp sáng nhẹ vài ô vuông trong cột đó
    const currentCol = Math.floor(scanner.x / cellSize);
    if (currentCol !== scanner.lastCol && currentCol >= 0 && currentCol < cols) {
      scanner.lastCol = currentCol;
      const sparks = width < 640 ? 1 : 2;
      for (let s = 0; s < sparks; s += 1) {
        if (Math.random() < 0.72) {
          const r = rowShift + Math.floor(Math.random() * rows);
          activateCell(currentCol, r, 0.11 + Math.random() * 0.06, Math.random() < 0.45);
        }
      }
    }

    // 2. Cập nhật các tia tín hiệu chạy qua lại trên đường lưới
    for (let i = 0; i < beams.length; i += 1) {
      const b = beams[i];
      b.pos += b.dir * b.speed * dt;

      if (b.axis === 'h') {
        const outRight = b.dir === 1 && b.pos - b.length > width + cellSize;
        const outLeft = b.dir === -1 && b.pos + b.length < -cellSize;
        if (outRight || outLeft) {
          if (b.bouncesLeft > 0) {
            // Đảo chiều chạy ngược lại ở một hàng lân cận tạo cảm giác chạy qua lại liên tục
            b.dir *= -1;
            b.bouncesLeft -= 1;
            const deltaRow = (Math.random() < 0.5 ? -1 : 1) * (1 + Math.floor(Math.random() * 3));
            b.lineIndex = Math.max(1, Math.min(rows - 1, b.lineIndex + deltaRow));
            b.pos = b.dir === 1 ? -10 : width + 10;
          } else {
            beams[i] = createBeam('h');
            beams[i].pos = beams[i].dir === 1 ? -12 : width + 12;
          }
        }
      } else {
        const outBottom = b.dir === 1 && b.pos - b.length > height + cellSize;
        const outTop = b.dir === -1 && b.pos + b.length < -cellSize;
        if (outBottom || outTop) {
          if (b.bouncesLeft > 0) {
            b.dir *= -1;
            b.bouncesLeft -= 1;
            const deltaCol = (Math.random() < 0.5 ? -1 : 1) * (1 + Math.floor(Math.random() * 3));
            b.lineIndex = Math.max(1, Math.min(cols - 1, b.lineIndex + deltaCol));
            b.pos = b.dir === 1 ? -10 : height + 10;
          } else {
            beams[i] = createBeam('v');
            beams[i].pos = beams[i].dir === 1 ? -12 : height + 12;
          }
        }
      }
    }

    // 3. Cập nhật vòng đời các ô vuông đang sáng
    activeCells.forEach((cell, key) => {
      cell.life += dt;
      const progress = cell.life / cell.duration;
      if (progress >= 1) {
        activeCells.delete(key);
      } else {
        // Fade-in nhanh, giữ nhẹ, rồi fade-out mượt
        const envelope = progress < 0.25
          ? progress / 0.25
          : 1 - (progress - 0.25) / 0.75;
        cell.alpha = cell.target * Math.max(0, envelope);
      }
    });

    // 4. Mượt hóa độ mờ phản hồi con trỏ
    const targetPointerAlpha = pointer.active ? 1 : 0;
    pointer.alpha += (targetPointerAlpha - pointer.alpha) * Math.min(1, dt * 8);
  }

  function renderFrame(dt) {
    if (!ctx) return;
    const palette = getPalette();
    const scrollOffset = getScrollOffset();
    const offsetY = -(scrollOffset % cellSize);
    const rowShift = Math.floor(scrollOffset / cellSize);

    ctx.clearRect(0, 0, width, height);

    // ------------------------------------------------------------------
    // 1. Làn sóng quét nền chạy qua lại (Sweeping Scanner Wave)
    // ------------------------------------------------------------------
    if (!reducedMotion) {
      const grad = ctx.createLinearGradient(
        scanner.x - scanner.bandWidth,
        0,
        scanner.x + scanner.bandWidth,
        0
      );
      grad.addColorStop(0, 'rgba(0, 0, 0, 0)');
      grad.addColorStop(0.35, palette.scanBandMid);
      grad.addColorStop(0.5, palette.scanBandInner);
      grad.addColorStop(0.65, palette.scanBandMid);
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.fillStyle = grad;
      ctx.fillRect(scanner.x - scanner.bandWidth, 0, scanner.bandWidth * 2, height);
    }

    // ------------------------------------------------------------------
    // 2. Các ô vuông sáng nhẹ (Active Matrix Cells)
    // ------------------------------------------------------------------
    activeCells.forEach((cell) => {
      const x = cell.col * cellSize;
      const y = (cell.row - rowShift) * cellSize + offsetY;
      if (y + cellSize < 0 || y > height || x + cellSize < 0 || x > width) return;

      const rgb = cell.secondary ? palette.cellSecondary : palette.cellPrimary;
      ctx.fillStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${cell.alpha.toFixed(4)})`;
      ctx.fillRect(x + 1, y + 1, cellSize - 2, cellSize - 2);

      ctx.strokeStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${(cell.alpha * 2.1).toFixed(4)})`;
      ctx.lineWidth = 1;
      ctx.strokeRect(snap(x), snap(y), cellSize, cellSize);
    });

    // ------------------------------------------------------------------
    // 3. Tương tác ô vuông theo con trỏ chuột (Desktop)
    // ------------------------------------------------------------------
    if (pointer.alpha > 0.02) {
      const hoverCol = Math.floor(pointer.x / cellSize);
      const hoverRow = Math.floor((pointer.y - offsetY) / cellSize);
      const hx = hoverCol * cellSize;
      const hy = hoverRow * cellSize + offsetY;

      ctx.save();
      ctx.globalAlpha = pointer.alpha;

      // 4 ô lân cận sáng rất nhẹ
      const neighbors = [
        [hoverCol - 1, hoverRow],
        [hoverCol + 1, hoverRow],
        [hoverCol, hoverRow - 1],
        [hoverCol, hoverRow + 1]
      ];
      ctx.fillStyle = palette.cursorNeighborFill;
      for (let i = 0; i < neighbors.length; i += 1) {
        const nx = neighbors[i][0] * cellSize;
        const ny = neighbors[i][1] * cellSize + offsetY;
        ctx.fillRect(nx + 1, ny + 1, cellSize - 2, cellSize - 2);
      }

      // Ô trung tâm dưới con trỏ
      ctx.fillStyle = palette.cursorCellFill;
      ctx.fillRect(hx + 1, hy + 1, cellSize - 2, cellSize - 2);
      ctx.strokeStyle = palette.cursorCellStroke;
      ctx.lineWidth = 1;
      ctx.strokeRect(snap(hx), snap(hy), cellSize, cellSize);

      ctx.restore();
    }

    // ------------------------------------------------------------------
    // 4. Lưới ô vuông kỹ thuật (Crisp Square Grid Lines)
    // ------------------------------------------------------------------
    ctx.beginPath();
    ctx.strokeStyle = palette.gridLine;
    ctx.lineWidth = 1;

    for (let x = 0; x <= width; x += cellSize) {
      const sx = snap(x);
      ctx.moveTo(sx, 0);
      ctx.lineTo(sx, height);
    }

    for (let y = offsetY; y <= height; y += cellSize) {
      const sy = snap(y);
      ctx.moveTo(0, sy);
      ctx.lineTo(width, sy);
    }
    ctx.stroke();

    // Đường sáng mảnh ngay đỉnh sóng quét (Scan Frontier Line)
    if (!reducedMotion) {
      const scanGridX = Math.round(scanner.x / cellSize) * cellSize;
      const distToGrid = Math.abs(scanner.x - scanGridX);
      if (distToGrid < cellSize * 0.45) {
        const strength = 1 - distToGrid / (cellSize * 0.45);
        ctx.save();
        ctx.globalAlpha = 0.25 + strength * 0.55;
        ctx.strokeStyle = palette.scanLine;
        ctx.lineWidth = 1;
        ctx.beginPath();
        const sx = snap(scanGridX);
        ctx.moveTo(sx, 0);
        ctx.lineTo(sx, height);
        ctx.stroke();
        ctx.restore();
      }
    }

    // ------------------------------------------------------------------
    // 5. Dấu cộng (+) kỹ thuật tại các giao điểm định kỳ
    // ------------------------------------------------------------------
    const step = 3;
    const arm = 3;
    ctx.beginPath();
    ctx.strokeStyle = palette.crosshair;
    ctx.lineWidth = 1;

    for (let col = 1; col * cellSize < width; col += step) {
      const cx = snap(col * cellSize);
      for (let row = 0; row * cellSize + offsetY < height; row += 1) {
        if ((row + rowShift) % step !== 0) continue;
        const cy = snap(row * cellSize + offsetY);
        if (cy < 0) continue;
        ctx.moveTo(cx - arm, cy);
        ctx.lineTo(cx + arm, cy);
        ctx.moveTo(cx, cy - arm);
        ctx.lineTo(cx, cy + arm);
      }
    }
    ctx.stroke();

    // ------------------------------------------------------------------
    // 6. Các tia tín hiệu IT chạy qua lại dọc theo cạnh lưới
    // ------------------------------------------------------------------
    if (!reducedMotion) {
      for (let i = 0; i < beams.length; i += 1) {
        const b = beams[i];
        const rgb = b.secondary ? palette.beamSecondary : palette.beamPrimary;

        if (b.axis === 'h') {
          const y = snap(b.lineIndex * cellSize + offsetY);
          if (y < -4 || y > height + 4) continue;

          const headX = b.pos;
          const tailX = b.pos - b.dir * b.length;
          const grad = ctx.createLinearGradient(tailX, y, headX, y);
          grad.addColorStop(0, `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0)`);
          grad.addColorStop(0.65, `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0.34)`);
          grad.addColorStop(1, `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0.82)`);

          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(tailX, y);
          ctx.lineTo(headX, y);
          ctx.stroke();

          // Điểm sáng dẫn đầu tia tín hiệu
          ctx.fillStyle = palette.beamHead;
          ctx.fillRect(headX - 1.5, y - 1.5, 3, 3);
        } else {
          const x = snap(b.lineIndex * cellSize);
          if (x < -4 || x > width + 4) continue;

          const headY = b.pos;
          const tailY = b.pos - b.dir * b.length;
          const grad = ctx.createLinearGradient(x, tailY, x, headY);
          grad.addColorStop(0, `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0)`);
          grad.addColorStop(0.65, `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0.30)`);
          grad.addColorStop(1, `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0.75)`);

          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(x, tailY);
          ctx.lineTo(x, headY);
          ctx.stroke();

          ctx.fillStyle = palette.beamHead;
          ctx.fillRect(x - 1.5, headY - 1.5, 3, 3);
        }
      }
    }

    if (dt > 0 && !reducedMotion) {
      update(dt);
    }
  }

  function loop(timestamp) {
    if (!isRunning) return;
    if (!lastTime) lastTime = timestamp;
    const dt = Math.min(0.05, (timestamp - lastTime) / 1000);
    lastTime = timestamp;

    renderFrame(dt);
    rafId = window.requestAnimationFrame(loop);
  }

  function start() {
    if (reducedMotion || isRunning) return;
    isRunning = true;
    lastTime = 0;
    rafId = window.requestAnimationFrame(loop);
  }

  function stop() {
    isRunning = false;
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function bindEvents() {
    let resizeTimer = null;
    window.addEventListener('resize', () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 120);
    }, { passive: true });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        stop();
      } else if (!reducedMotion) {
        start();
      }
    });

    // Tương tác chuột mượt trên thiết bị desktop
    if (window.matchMedia('(pointer: fine)').matches) {
      window.addEventListener('pointermove', (e) => {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.active = true;
      }, { passive: true });

      document.addEventListener('pointerleave', () => {
        pointer.active = false;
      });
    }

    // Tự động cập nhật màu khi người dùng bật/tắt Chế độ Tối
    const observer = new MutationObserver(() => {
      if (reducedMotion) {
        renderFrame(0);
      }
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme']
    });

    // Theo dõi thay đổi prefers-reduced-motion
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotionChange = (e) => {
      reducedMotion = e.matches;
      if (reducedMotion) {
        stop();
        renderFrame(0);
      } else {
        start();
      }
    };
    if (motionQuery.addEventListener) {
      motionQuery.addEventListener('change', onMotionChange);
    }
  }

  function init() {
    canvas = document.getElementById('techGridCanvas');
    if (!canvas) return;
    ctx = canvas.getContext('2d');
    if (!ctx) return;

    reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    resize();
    bindEvents();

    if (reducedMotion) {
      renderFrame(0);
    } else {
      start();
    }
  }

  return { init };
})();
