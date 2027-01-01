(() => {
  const cfg = window.__SITE_LOADER_CONFIG__ || {};
  const CACHE_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days
  const CACHE_KEY = 'jj_site_loader_warm:' + (cfg.cacheKey || location.pathname);
  const forceLoader = /[?&]loader=1\b/.test(location.search);

  function hasWarmCache() {
    if (forceLoader) return false;
    try {
      if (sessionStorage.getItem(CACHE_KEY) === '1') return true;
    } catch {}
    try {
      const ts = Number(localStorage.getItem(CACHE_KEY) || 0);
      if (ts > 0 && Date.now() - ts < CACHE_TTL_MS) return true;
    } catch {}
    return false;
  }

  function markWarmCache() {
    try { sessionStorage.setItem(CACHE_KEY, '1'); } catch {}
    try { localStorage.setItem(CACHE_KEY, String(Date.now())); } catch {}
  }

  // Already loaded & cached -> skip loading screen completely (even on refresh)
  if (hasWarmCache()) {
    return;
  }

  const MAX_WAIT_MS = cfg.maxWaitMs || 4800;
  const MIN_SHOW_MS = cfg.minShowMs || 240;
  const PATH_LEN = 1000;           // Normalized via SVG pathLength="1000" -> never splits into 2 segments
  const BASE_SPIN_DPS = 170;       // Continuous clockwise glide (deg/sec) -> NEVER stops dead between beats

  function power2InOut(t) {
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  }

  document.documentElement.classList.add('is-site-loading');

  function mountOverlay() {
    let el = document.getElementById('siteLoaderOverlay');
    if (el) return el;
    el = document.createElement('div');
    el.id = 'siteLoaderOverlay';
    el.className = 'site-loader';
    el.setAttribute('aria-label', 'Loading');
    el.innerHTML = `
      <div class="site-loader__bg" aria-hidden="true"></div>
      <div class="site-loader__center">
        <svg class="site-loader__ring" id="siteLoaderSvg" viewBox="0 0 220 220" fill="none" aria-hidden="true">
          <circle
            class="site-loader__ring-circle"
            id="siteLoaderCircle"
            cx="110"
            cy="110"
            r="108.5"
            pathLength="1000"
            stroke-dasharray="20 10000"
          ></circle>
        </svg>
        <div class="site-loader__label" id="siteLoaderLabel">LOADING 0%</div>
      </div>
    `;
    (document.body || document.documentElement).prepend(el);
    return el;
  }

  let overlay = null;
  let svgEl = null;
  let circleEl = null;
  let labelEl = null;

  function ensureEls() {
    if (!overlay) overlay = mountOverlay();
    if (!svgEl) svgEl = document.getElementById('siteLoaderSvg');
    if (!circleEl) circleEl = document.getElementById('siteLoaderCircle');
    if (!labelEl) labelEl = document.getElementById('siteLoaderLabel');
  }

  if (document.body) {
    ensureEls();
  } else {
    document.addEventListener('DOMContentLoaded', ensureEls, { once: true });
  }

  const globalStart = performance.now();
  let allReady = false;
  let realRatio = 0;
  let finished = false;

  function instantDismiss() {
    if (finished) return;
    finished = true;
    markWarmCache();
    document.documentElement.classList.remove('is-site-loading');
    if (overlay && overlay.parentNode) {
      overlay.remove();
    }
    window.dispatchEvent(new Event('resize'));
    window.dispatchEvent(new Event('scroll'));
    window.dispatchEvent(new CustomEvent('site-loader:done'));
  }

  function isUrlLike(str) {
    return /^(\.\/|\.\.\/|\/|https?:\/\/|data:)/.test(str);
  }

  function startTracking() {
    ensureEls();
    const tasks = [];

    // 1. Critical Hero Video(s) ONLY — ready as soon as first frames can render/play
    const videoSelectors = cfg.videos || [];
    videoSelectors.forEach((sel) => {
      const v = document.querySelector(sel);
      if (!v) return;
      tasks.push(new Promise((resolve) => {
        if (v.readyState >= 2) { resolve(); return; }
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

    // 2. Critical Ready-Class Targets ONLY (e.g. first 3D phone #legacyHoleCanvas)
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
        setTimeout(() => { obs.disconnect(); resolve(); }, MAX_WAIT_MS - 200);
      }));
    });

    // 3. Critical Hero / First-Phone Image(s) ONLY (never wait for all page images!)
    const imgEntries = cfg.images || [];
    imgEntries.forEach((entry) => {
      if (!entry) return;
      if (isUrlLike(entry)) {
        tasks.push(new Promise((resolve) => {
          const probe = new Image();
          probe.onload = resolve;
          probe.onerror = resolve;
          probe.src = entry;
          if (probe.complete && probe.naturalWidth > 0) resolve();
        }));
      } else {
        document.querySelectorAll(entry).forEach((img) => {
          if (!img || !img.src) return;
          tasks.push(new Promise((resolve) => {
            if (img.complete && img.naturalWidth > 0) { resolve(); return; }
            img.addEventListener('load', resolve, { once: true });
            img.addEventListener('error', resolve, { once: true });
          }));
        });
      }
    });

    // 4. Optional Critical Hero Iframe(s) ONLY
    const iframeSelectors = cfg.iframes || [];
    iframeSelectors.forEach((sel) => {
      const ifr = document.querySelector(sel);
      if (!ifr) return;
      tasks.push(new Promise((resolve) => {
        try {
          if (ifr.contentDocument && ifr.contentDocument.readyState === 'complete') {
            resolve();
            return;
          }
        } catch {}
        ifr.addEventListener('load', resolve, { once: true });
        ifr.addEventListener('error', resolve, { once: true });
      }));
    });

    if (tasks.length === 0) {
      realRatio = 1;
      allReady = true;
      if (!forceLoader) instantDismiss();
      return;
    }

    const total = tasks.length;
    let completed = 0;
    tasks.forEach((p) => {
      p.then(() => {
        completed += 1;
        realRatio = Math.min(1, completed / total);
      });
    });

    const timeoutGuard = new Promise((r) => setTimeout(r, MAX_WAIT_MS));
    Promise.race([Promise.all(tasks), timeoutGuard]).then(() => {
      realRatio = 1;
      allReady = true;
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startTracking, { once: true });
  } else {
    startTracking();
  }

  /* =========================================================================
     Continuous Non-Stop Rhythmic Spin + Immediate Snappy Close on Ready:
     - Base glide (`BASE_SPIN_DPS * elapsed`) keeps the ring always moving.
     - Single unbroken white arc stretches & chases rhythmically.
     - As soon as Hero + First Phone are ready, immediately interrupts current
       beat to sweep cleanly to 100% and enter without wasting extra loops.
     ========================================================================= */
  let lastNow = globalStart;
  let exitStart = 0;
  let exitDeg = 0;

  let beatStart = globalStart;
  let beatType = 'initial'; // 'initial' | 'chase' | 'grow' | 'close'
  let beatDur = 1550;
  let fromSurgeDeg = 0;
  let toSurgeDeg = 380;
  let fromArc = 0.04;
  let toArc = 0.76;
  let displayPct = 0;

  function switchToCloseBeat(now, curSurgeDeg, curArc) {
    beatStart = now;
    beatType = 'close';
    beatDur = curArc > 0.65 ? 420 : 540;
    fromSurgeDeg = curSurgeDeg;
    toSurgeDeg = curSurgeDeg + 190;
    fromArc = curArc;
    toArc = 1.0;
  }

  function advanceBeat(now, curSurgeDeg, curArc) {
    if (allReady) {
      switchToCloseBeat(now, curSurgeDeg, curArc);
      return;
    }

    beatStart = now;
    if (beatType === 'initial' || beatType === 'grow') {
      beatType = 'chase';
      beatDur = 1260;
      const shrink = curArc - 0.14;
      fromSurgeDeg = curSurgeDeg;
      toSurgeDeg = curSurgeDeg + shrink * 360 + 180;
      fromArc = curArc;
      toArc = 0.14;
    } else {
      beatType = 'grow';
      beatDur = 1440;
      fromSurgeDeg = curSurgeDeg;
      toSurgeDeg = curSurgeDeg + 350;
      fromArc = curArc;
      toArc = 0.78;
    }
  }

  function beginExit(now, curDeg) {
    if (finished) return;
    finished = true;
    markWarmCache();
    exitStart = now;
    exitDeg = curDeg;
    ensureEls();
    if (labelEl) labelEl.textContent = 'LOADING 100%';
    if (circleEl) circleEl.setAttribute('stroke-dasharray', `${PATH_LEN} 0`);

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

    document.documentElement.classList.remove('is-site-loading');
    window.dispatchEvent(new Event('resize'));
    window.dispatchEvent(new Event('scroll'));

    if (overlay) overlay.classList.add('is-leaving');
    window.dispatchEvent(new CustomEvent('site-loader:done'));

    function animateExit(ts) {
      const p = Math.min(1, Math.max(0, (ts - exitStart) / 520));
      const e = power2InOut(p);
      const sc = 1 - 0.24 * e;
      const deg = exitDeg + ((ts - exitStart) / 1000) * BASE_SPIN_DPS;
      if (svgEl) {
        svgEl.style.transform = `scale(${sc.toFixed(4)}) rotate(${deg.toFixed(2)}deg)`;
      }
      if (p < 1) {
        requestAnimationFrame(animateExit);
      } else if (overlay && overlay.parentNode) {
        overlay.remove();
      }
    }
    requestAnimationFrame(animateExit);
  }

  function tick(now) {
    if (finished) return;
    ensureEls();
    const dt = Math.min(0.05, Math.max(0.006, (now - lastNow) / 1000));
    lastNow = now;
    const elapsedMs = now - globalStart;
    const elapsedSec = elapsedMs / 1000;

    let u = Math.min(1, Math.max(0, (now - beatStart) / beatDur));
    let e = power2InOut(u);
    let curSurgeDeg = fromSurgeDeg + (toSurgeDeg - fromSurgeDeg) * e;
    let curArc = fromArc + (toArc - fromArc) * e;

    // Immediately interrupt & close as soon as Hero + First Phone finish loading!
    if (allReady && beatType !== 'close' && elapsedMs >= MIN_SHOW_MS) {
      switchToCloseBeat(now, curSurgeDeg, curArc);
      u = 0;
      e = 0;
    }

    const curDeg = -90 + elapsedSec * BASE_SPIN_DPS + curSurgeDeg;

    if (beatType === 'close') {
      displayPct = Math.max(displayPct, displayPct + (100 - displayPct) * Math.min(1, u * 1.25 + 0.12));
      if (u >= 0.98) displayPct = 100;
    } else {
      const asym = 96 * (1 - Math.exp(-elapsedSec / 2.2));
      const target = Math.max(realRatio * 95, asym * 0.88);
      if (target > displayPct) {
        displayPct = Math.min(97, displayPct + Math.min(34 * dt, (target - displayPct) * 0.15 + 5 * dt));
      }
    }

    if (circleEl) {
      const arcUnits = Math.min(PATH_LEN, Math.max(18, curArc * PATH_LEN));
      const gapUnits = arcUnits >= PATH_LEN - 0.5 ? 0 : 10000;
      circleEl.setAttribute('stroke-dasharray', `${arcUnits.toFixed(2)} ${gapUnits}`);
    }

    if (svgEl) {
      svgEl.style.transform = `rotate(${curDeg.toFixed(2)}deg)`;
    }

    if (labelEl) {
      const shown = Math.min(100, Math.max(0, Math.round(displayPct)));
      labelEl.textContent = `LOADING ${shown}%`;
    }

    if (u >= 1) {
      if (beatType === 'close') {
        beginExit(now, curDeg);
        return;
      }
      advanceBeat(now, curSurgeDeg, curArc);
    }

    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
})();
