/* =========================================================================
   1:1 Reproduction of Askane Global Mouse-Swipe Ripple Dot Matrix (AskDots)
   - Exact grid spacing: 22px x 22px (centered)
   - Exact dot size: 1px x 1px (fillRect at x - 0.5, y - 0.5)
   - Exact base color & rest alpha: #F3F1EE at 0.05
   - Exact concentric swipe diffusion ripple physics:
     speed 480px/s, life 1.5s, Gaussian width 40px, push 2px,
     peak +0.2 alpha, spawn every 64px or 260ms, max 6 concurrent ripples
   ========================================================================= */
(function initAskaneDots() {
  'use strict';

  const canvas = document.getElementById('bgDotField');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const OPT = {
    gap: 22,
    size: 1,
    color: '#F3F1EE',
    alpha: 0.05,
    peak: 0.2,
    speed: 480,
    life: 1.5,
    width: 40,
    push: 2,
    every: 64,
    max: 6
  };

  const LIFE_MS = OPT.life * 1000;
  const BAND = OPT.width * 2.4;
  const INV_W2 = 1 / (OPT.width * OPT.width);
  const EVERY_SQ = OPT.every * OPT.every;
  const HALF = OPT.size * 0.5;

  const canInteract =
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let width = 0;
  let height = 0;
  let cols = 0;
  let rows = 0;
  let ox = 0;
  let oy = 0;

  const ripples = [];
  let lastX = -9999;
  let lastY = -9999;
  let lastSpawn = 0;
  let rafId = 0;

  function resize() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    cols = Math.ceil(width / OPT.gap) + 1;
    rows = Math.ceil(height / OPT.gap) + 1;
    ox = (width - (cols - 1) * OPT.gap) * 0.5;
    oy = (height - (rows - 1) * OPT.gap) * 0.5;

    draw(performance.now());
  }

  function draw(now) {
    rafId = 0;

    // Prune expired ripples
    for (let i = ripples.length - 1; i >= 0; i--) {
      if (now - ripples[i].t0 >= LIFE_MS) {
        ripples.splice(i, 1);
      }
    }

    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = OPT.color;

    const rCount = ripples.length;
    if (rCount === 0) {
      ctx.globalAlpha = OPT.alpha;
      for (let r = 0; r < rows; r++) {
        const y = oy + r * OPT.gap;
        for (let c = 0; c < cols; c++) {
          const x = ox + c * OPT.gap;
          ctx.fillRect(x - HALF, y - HALF, OPT.size, OPT.size);
        }
      }
      ctx.globalAlpha = 1;
      return;
    }

    // Precompute per-ripple radius and quadratic decay amplitude
    const rData = new Array(rCount);
    for (let k = 0; k < rCount; k++) {
      const rp = ripples[k];
      const u = (now - rp.t0) / LIFE_MS;
      const invU = 1 - u;
      rData[k] = {
        x: rp.x,
        y: rp.y,
        rad: u * OPT.life * OPT.speed,
        amp: invU * invU
      };
    }

    for (let r = 0; r < rows; r++) {
      const yi = oy + r * OPT.gap;
      for (let c = 0; c < cols; c++) {
        const xi = ox + c * OPT.gap;
        let a = 0;
        let sx = 0;
        let sy = 0;

        for (let k = 0; k < rCount; k++) {
          const rd = rData[k];
          const dx = xi - rd.x;
          const dy = yi - rd.y;
          const l = Math.sqrt(dx * dx + dy * dy);
          const f = l - rd.rad;
          if (f > -BAND && f < BAND) {
            const w = Math.exp(-(f * f) * INV_W2) * rd.amp;
            a += w;
            if (l > 0.5) {
              sx += (dx / l) * w;
              sy += (dy / l) * w;
            }
          }
        }

        ctx.globalAlpha = a ? Math.min(1, OPT.alpha + a * OPT.peak) : OPT.alpha;
        ctx.fillRect(xi + sx * OPT.push - HALF, yi + sy * OPT.push - HALF, OPT.size, OPT.size);
      }
    }

    ctx.globalAlpha = 1;
    rafId = requestAnimationFrame(draw);
  }

  function scheduleDraw() {
    if (!rafId) {
      rafId = requestAnimationFrame(draw);
    }
  }

  if (canInteract) {
    window.addEventListener('pointermove', (e) => {
      const now = performance.now();
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      if (dx * dx + dy * dy < EVERY_SQ && now - lastSpawn < 260) return;

      lastX = e.clientX;
      lastY = e.clientY;
      lastSpawn = now;

      ripples.push({ x: e.clientX, y: e.clientY, t0: now });
      if (ripples.length > OPT.max) ripples.shift();
      scheduleDraw();
    }, { passive: true });
  }

  window.addEventListener('resize', resize, { passive: true });
  resize();
})();
