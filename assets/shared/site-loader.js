(() => {
  const cfg = window.__SITE_LOADER_CONFIG__ || {};
  const MAX_WAIT_MS = cfg.maxWaitMs || 6500;
  const MIN_SHOW_MS = cfg.minShowMs || 520;
  const CIRCUMFERENCE = 2 * Math.PI * 96; // r = 96 in 200x200 viewBox

  document.documentElement.classList.add('is-site-loading');

  // Inject loader overlay as early as possible
  function mountOverlay() {
    if (document.getElementById('siteLoaderOverlay')) return document.getElementById('siteLoaderOverlay');
    const el = document.createElement('div');
    el.id = 'siteLoaderOverlay';
    el.className = 'site-loader';
    el.setAttribute('aria-label', 'Loading');
    el.innerHTML = `
      <div class="site-loader__aura" aria-hidden="true"></div>
      <div class="site-loader__core">
        <div class="site-loader__orbit" aria-hidden="true"></div>
        <svg class="site-loader__ring" viewBox="0 0 200 200" aria-hidden="true">
          <defs>
            <linearGradient id="siteLoaderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#90d3ee" />
              <stop offset="55%" stop-color="#75cdd6" />
              <stop offset="100%" stop-color="#ffffff" />
            </linearGradient>
          </defs>
          <circle class="site-loader__ring-track" cx="100" cy="100" r="96"></circle>
          <circle class="site-loader__ring-progress" id="siteLoaderArc" cx="100" cy="100" r="96"
            stroke-dasharray="${CIRCUMFERENCE.toFixed(2)}"
            stroke-dashoffset="${CIRCUMFERENCE.toFixed(2)}"></circle>
        </svg>
        <div class="site-loader__percent">
          <span class="site-loader__num" id="siteLoaderNum">0</span>
          <span class="site-loader__unit">%</span>
        </div>
      </div>
    `;
    (document.body || document.documentElement).prepend(el);
    return el;
  }

  let overlay = null;
  let arcEl = null;
  let numEl = null;

  function ensureEls() {
    if (!overlay) overlay = mountOverlay();
    if (!arcEl) arcEl = document.getElementById('siteLoaderArc');
    if (!numEl) numEl = document.getElementById('siteLoaderNum');
  }

  if (document.body) {
    ensureEls();
  } else {
    document.addEventListener('DOMContentLoaded', ensureEls, { once: true });
  }

  const startTime = performance.now();
  let displayPct = 0;
  let targetPct = 12;
  let finished = false;
  let allReady = false;

  // Track real page assets: videos, hero images, 3D canvases, and optional iframes
  function startTracking() {
    ensureEls();
    const tasks = [];

    // 1. Videos (e.g. g123-game hero intro & scrub videos)
    const videoSelectors = cfg.videos || [];
    videoSelectors.forEach((sel) => {
      const v = document.querySelector(sel);
      if (!v) return;
      tasks.push(new Promise((resolve) => {
        if (v.readyState >= 3) { resolve(); return; }
        const done = () => {
          v.removeEventListener('canplaythrough', done);
          v.removeEventListener('canplay', done);
          v.removeEventListener('loadeddata', done);
          v.removeEventListener('error', done);
          resolve();
        };
        v.addEventListener('canplaythrough', done, { once: true });
        v.addEventListener('canplay', done, { once: true });
        v.addEventListener('loadeddata', done, { once: true });
        v.addEventListener('error', done, { once: true });
        try { v.load(); } catch {}
      }));
    });

    // 2. 3D Canvas ready class (e.g. product-hole-3d / legacy-hole-3d)
    const readySelectors = cfg.waitForReadyClass || [];
    readySelectors.forEach((sel) => {
      const node = document.querySelector(sel);
      if (!node) return;
      tasks.push(new Promise((resolve) => {
        if (node.classList.contains('is-ready')) { resolve(); return; }
        const obs = new MutationObserver(() => {
          if (node.classList.contains('is-ready')) {
            obs.disconnect();
            resolve();
          }
        });
        obs.observe(node, { attributes: true, attributeFilter: ['class'] });
        setTimeout(() => { obs.disconnect(); resolve(); }, MAX_WAIT_MS - 400);
      }));
    });

    // 3. Critical above-the-fold images
    const imgSelectors = cfg.images || [];
    if (imgSelectors.length) {
      imgSelectors.forEach((sel) => {
        document.querySelectorAll(sel).forEach((img) => {
          if (!img || !img.src) return;
          tasks.push(new Promise((resolve) => {
            if (img.complete && img.naturalWidth > 0) { resolve(); return; }
            img.addEventListener('load', resolve, { once: true });
            img.addEventListener('error', resolve, { once: true });
          }));
        });
      });
    } else {
      // Fallback: wait for first 6 eager images on the page
      const imgs = [...document.querySelectorAll('img')].filter((i) => i.loading !== 'lazy' && i.src).slice(0, 6);
      imgs.forEach((img) => {
        tasks.push(new Promise((resolve) => {
          if (img.complete && img.naturalWidth > 0) { resolve(); return; }
          img.addEventListener('load', resolve, { once: true });
          img.addEventListener('error', resolve, { once: true });
        }));
      });
    }

    // 4. Fonts ready (soft wait, capped at 1200ms)
    if (document.fonts && document.fonts.ready) {
      tasks.push(Promise.race([
        document.fonts.ready.catch(() => {}),
        new Promise((r) => setTimeout(r, 1200))
      ]));
    }

    // 5. Window load baseline
    tasks.push(new Promise((resolve) => {
      if (document.readyState === 'complete') { resolve(); return; }
      window.addEventListener('load', resolve, { once: true });
    }));

    const total = Math.max(1, tasks.length);
    let completed = 0;
    tasks.forEach((p) => {
      p.then(() => {
        completed += 1;
        targetPct = Math.max(targetPct, Math.min(96, Math.round(14 + (completed / total) * 82)));
      });
    });

    const timeoutGuard = new Promise((r) => setTimeout(r, MAX_WAIT_MS));
    Promise.race([Promise.all(tasks), timeoutGuard]).then(() => {
      allReady = true;
      targetPct = 100;
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startTracking, { once: true });
  } else {
    startTracking();
  }

  function finishLoader() {
    if (finished) return;
    finished = true;
    ensureEls();
    if (numEl) numEl.textContent = '100';
    if (arcEl) arcEl.style.strokeDashoffset = '0';

    // Replay intro video from frame 0 right as the curtain lifts (for g123-game.html)
    if (cfg.replayIntroVideo) {
      const iv = document.querySelector(cfg.replayIntroVideo);
      if (iv) {
        try {
          iv.currentTime = 0;
          const p = iv.play();
          if (p && p.catch) p.catch(() => {});
        } catch {}
      }
    }

    setTimeout(() => {
      document.documentElement.classList.remove('is-site-loading');
      if (overlay) overlay.classList.add('is-leaving');
      window.dispatchEvent(new CustomEvent('site-loader:done'));
      setTimeout(() => {
        if (overlay && overlay.parentNode) overlay.remove();
      }, 720);
    }, 140);
  }

  function tick(now) {
    if (finished) return;
    ensureEls();
    const elapsed = now - startTime;

    // Gentle organic crawl so progress never looks frozen while large video/GLB downloads
    if (!allReady) {
      const crawlCap = Math.min(92, 18 + (elapsed / MAX_WAIT_MS) * 74);
      if (targetPct < crawlCap) targetPct = crawlCap;
    }

    const speed = allReady ? 0.22 : 0.08;
    displayPct += (targetPct - displayPct) * speed;
    if (allReady && displayPct > 99.2 && elapsed >= MIN_SHOW_MS) {
      displayPct = 100;
    }

    const shown = Math.min(100, Math.round(displayPct));
    if (numEl) numEl.textContent = String(shown);
    if (arcEl) {
      const offset = CIRCUMFERENCE * (1 - shown / 100);
      arcEl.style.strokeDashoffset = offset.toFixed(2);
    }

    if (allReady && shown >= 100 && elapsed >= MIN_SHOW_MS) {
      finishLoader();
      return;
    }
    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
})();
