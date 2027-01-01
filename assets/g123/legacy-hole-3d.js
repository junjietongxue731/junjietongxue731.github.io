/* =========================================================================
   G123 Legacy Walkthrough — hole.money-inspired Sticky 3D iPhone Stage
   - Renders a single upright Space Black iPhone 17 Pro GLB centered between
     left/right editorial columns across 3 sequential scroll screens:
       0: 寻找成本高  (top of legacy G123 home — no search entry)
       1: 板块重叠度高 (mid-scroll — dense overlapping recent/new game bands)
       2: 排行平台感弱 (lower scroll — ランキング Top 15 horizontal split)
   - Continuously scrolls the real legacy-home.png inside the 3D OLED screen
   ========================================================================= */
(function initLegacyHole3D() {
  'use strict';

  const section = document.getElementById('pain-walkthrough');
  const stage = document.getElementById('holePhoneStage');
  const canvas = document.getElementById('legacyHoleCanvas');
  const progressBar = document.getElementById('holeProgressBar');
  const tickBtns = Array.from(document.querySelectorAll('[data-hole-tick]'));
  const stepPanels = Array.from(document.querySelectorAll('[data-hole-step]'));
  if (!section || !stage || !canvas) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Scroll stops (in virtual 750px-wide image space, where legacy-home.png 494x1854 -> 750x2815)
  // Visible iPhone OLED window height = 1624px (max scroll = 2815 - 1624 = 1191px)
  const STEP_SCROLL_FRACS = [0.0, 0.44, 0.96];
  let activeStep = 0;

  function flashActiveHeadline(idx) {
    if (typeof window.__G123_FLASH_TITLE__ !== 'function') return;
    const activeLeft = section.querySelector(`.hole-col--left [data-hole-step="${idx}"] .hole-hl`);
    if (activeLeft) window.__G123_FLASH_TITLE__(activeLeft);
  }

  function setStepUI(idx) {
    if (idx === activeStep && stepPanels[idx] && stepPanels[idx].classList.contains('is-active')) return;
    activeStep = idx;
    stepPanels.forEach((el) => {
      const s = Number(el.dataset.holeStep);
      el.classList.toggle('is-active', s === idx);
      el.classList.toggle('is-past', s < idx);
    });
    tickBtns.forEach((btn) => {
      const s = Number(btn.dataset.holeTick);
      const isCur = s === idx;
      btn.classList.toggle('is-active', isCur);
      btn.setAttribute('aria-current', isCur ? 'step' : 'false');
    });
    if (section.classList.contains('is-entered')) {
      flashActiveHeadline(idx);
    }
  }

  tickBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.holeTick);
      const runway = Math.max(1, section.offsetHeight - window.innerHeight);
      const targetFrac = idx === 0 ? 0.04 : idx === 1 ? 0.5 : 0.94;
      const top = section.getBoundingClientRect().top + window.scrollY + runway * targetFrac;
      window.scrollTo({ top, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  });

  setStepUI(0);

  function waitForThree(cb, tries = 0) {
    if (window.THREE && typeof THREE.GLTFLoader === 'function') {
      cb();
      return;
    }
    if (tries > 120) return;
    setTimeout(() => waitForThree(cb, tries + 1), 60);
  }

  function loadFallbackDataScript() {
    return new Promise((resolve) => {
      if (window.__EMBEDDED_IPHONE_GLB_GZ_B64__) {
        resolve();
        return;
      }
      const s = document.createElement('script');
      s.src = './assets/g123/iphone-stage-data.js';
      s.onload = () => resolve();
      s.onerror = () => resolve();
      document.head.appendChild(s);
    });
  }

  waitForThree(mountHolePhone);

  function mountHolePhone() {
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
    } catch (_) {
      return;
    }

    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.NoToneMapping;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
    camera.position.set(0, 0, 7.2);

    // Deep obsidian neutral lighting — darker chassis, crisp edge separation, zero screen glare
    scene.add(new THREE.AmbientLight(0xffffff, 0.38));
    const softHemi = new THREE.HemisphereLight(0x2a2d36, 0x070709, 0.34);
    scene.add(softHemi);
    const rimDir = new THREE.DirectionalLight(0xcdd5e6, 0.42);
    rimDir.position.set(2.4, 3.2, 4.0);
    scene.add(rimDir);

    // Dynamic 750x1624 scrollable OLED CanvasTexture
    const SCREEN_W = 750;
    const SCREEN_H = 1624;
    const STATUS_H = 104;
    const screenCanvas = document.createElement('canvas');
    screenCanvas.width = SCREEN_W;
    screenCanvas.height = SCREEN_H;
    const sCtx = screenCanvas.getContext('2d');

    const screenTex = new THREE.CanvasTexture(screenCanvas);
    screenTex.encoding = THREE.sRGBEncoding;
    screenTex.flipY = false;
    screenTex.minFilter = THREE.LinearMipmapLinearFilter;
    screenTex.magFilter = THREE.LinearFilter;
    screenTex.anisotropy = renderer.capabilities.getMaxAnisotropy();

    // Unlit true-to-pixel screen material — zero specular glare or exposure washout
    const screenMat = new THREE.MeshBasicMaterial({
      map: screenTex,
      side: THREE.FrontSide,
      toneMapped: false
    });

    const legacyImg = new Image();
    if (location.protocol === 'http:' || location.protocol === 'https:') {
      legacyImg.crossOrigin = 'anonymous';
    }
    let legacyLoaded = false;
    let legacyFailed = false;
    let modelMounted = false;
    let lastDrawnOffset = -9999;

    function markReadyIfComplete() {
      if (modelMounted && (legacyLoaded || legacyFailed)) {
        canvas.classList.add('is-ready');
      }
    }

    function roundRect(ctx, x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    }

    function drawLightStatusBar(ctx) {
      const cy = 62;
      ctx.save();
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, SCREEN_W, STATUS_H);

      ctx.fillStyle = '#111113';
      ctx.font = '600 30px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
      ctx.textBaseline = 'middle';
      ctx.fillText('9:41', 56, cy + 2);

      // Signal bars
      const bx = SCREEN_W - 166;
      const by = cy + 10;
      for (let i = 0; i < 4; i++) {
        const h = 9 + i * 5;
        roundRect(ctx, bx + i * 10, by - h, 6, h, 2);
        ctx.fill();
      }
      // Battery
      const batX = SCREEN_W - 104;
      const batY = cy - 11;
      ctx.strokeStyle = 'rgba(17,17,19,0.85)';
      ctx.lineWidth = 3;
      roundRect(ctx, batX, batY, 46, 23, 6);
      ctx.stroke();
      roundRect(ctx, batX + 4, batY + 4, 34, 15, 3);
      ctx.fill();
      ctx.fillRect(batX + 49, batY + 7, 4, 9);
      ctx.restore();
    }

    function drawLegacyScreen(scrollFrac) {
      if (!legacyLoaded) return;
      const drawW = SCREEN_W;
      const drawH = (legacyImg.naturalHeight / legacyImg.naturalWidth) * drawW;
      const viewportH = SCREEN_H - STATUS_H;
      const maxOffset = Math.max(0, drawH - viewportH);
      const offsetY = Math.max(0, Math.min(maxOffset, scrollFrac * maxOffset));

      if (Math.abs(offsetY - lastDrawnOffset) < 0.8) return;
      lastDrawnOffset = offsetY;

      sCtx.imageSmoothingEnabled = true;
      sCtx.imageSmoothingQuality = 'high';
      sCtx.fillStyle = '#ffffff';
      sCtx.fillRect(0, 0, SCREEN_W, SCREEN_H);

      sCtx.save();
      sCtx.beginPath();
      sCtx.rect(0, STATUS_H, SCREEN_W, viewportH);
      sCtx.clip();
      sCtx.drawImage(legacyImg, 0, STATUS_H - offsetY, drawW, drawH);
      sCtx.restore();

      drawLightStatusBar(sCtx);
      screenTex.needsUpdate = true;
    }

    legacyImg.onload = () => {
      legacyLoaded = true;
      lastDrawnOffset = -9999;
      drawLegacyScreen(0);
      markReadyIfComplete();
    };
    legacyImg.onerror = () => {
      legacyFailed = true;
      markReadyIfComplete();
    };
    legacyImg.src = './assets/g123/case/legacy-home.webp';

    function buildSpaceBlackMaterials() {
      return {
        SpaceBlackTitanium: new THREE.MeshStandardMaterial({
          color: 0x131418, metalness: 0.26, roughness: 0.56, side: THREE.DoubleSide
        }),
        AntennaBand: new THREE.MeshStandardMaterial({
          color: 0x0b0c0f, metalness: 0.08, roughness: 0.82, side: THREE.DoubleSide
        }),
        PortInterior: new THREE.MeshStandardMaterial({
          color: 0x030305, metalness: 0.05, roughness: 0.9, side: THREE.DoubleSide
        }),
        CameraInterior: new THREE.MeshStandardMaterial({
          color: 0x030305, metalness: 0.08, roughness: 0.8, side: THREE.DoubleSide
        }),
        FlashLED: new THREE.MeshStandardMaterial({
          color: 0x46433d, metalness: 0.05, roughness: 0.72, side: THREE.DoubleSide
        }),
        FlashCover: new THREE.MeshStandardMaterial({
          color: 0x5d5a53, transparent: true, opacity: 0.3, roughness: 0.6, metalness: 0.0, depthWrite: false, side: THREE.DoubleSide
        }),
        BackGlassTint: new THREE.MeshStandardMaterial({
          color: 0x0d0e12, metalness: 0.14, roughness: 0.65, side: THREE.DoubleSide
        }),
        MatteBackGlass: new THREE.MeshStandardMaterial({
          color: 0x08090c, metalness: 0.1, roughness: 0.78, side: THREE.DoubleSide
        }),
        GunmetalScrew: new THREE.MeshStandardMaterial({
          color: 0x121318, metalness: 0.2, roughness: 0.68, side: THREE.DoubleSide
        }),
        BlackBezel: new THREE.MeshStandardMaterial({
          color: 0x050507, metalness: 0.04, roughness: 0.86, side: THREE.DoubleSide
        }),
        CameraSapphire: new THREE.MeshStandardMaterial({
          color: 0x07090f, metalness: 0.08, roughness: 0.55, transparent: true, opacity: 0.62, depthWrite: false, side: THREE.DoubleSide
        }),
        CameraOpticDark: new THREE.MeshStandardMaterial({
          color: 0x090d17, metalness: 0.12, roughness: 0.58, side: THREE.DoubleSide
        }),
        CameraLensGlass: new THREE.MeshStandardMaterial({
          color: 0x07090f, metalness: 0.06, roughness: 0.58, transparent: true, opacity: 0.52, depthWrite: false, side: THREE.DoubleSide
        }),
        SpeakerMesh: new THREE.MeshStandardMaterial({
          color: 0x090a0d, metalness: 0.1, roughness: 0.85, side: THREE.DoubleSide
        }),
        DynamicIsland: new THREE.MeshBasicMaterial({
          color: 0x040406, side: THREE.DoubleSide, toneMapped: false
        })
      };
    }

    const phonePivot = new THREE.Group();
    phonePivot.visible = false;
    scene.add(phonePivot);

    function mountModel(gltfScene) {
      const clone = gltfScene.clone(true);
      const palette = buildSpaceBlackMaterials();
      clone.traverse((node) => {
        if (!node.isMesh) return;
        const mName = node.material && node.material.name ? node.material.name : '';
        if (mName === 'ScreenOLED') {
          node.material = screenMat;
          node.renderOrder = 1;
        } else if (mName === 'DynamicIsland') {
          node.material = palette.DynamicIsland;
          node.renderOrder = 2;
        } else if (mName === 'FrontCoverGlass') {
          node.visible = false;
        } else if (palette[mName]) {
          node.material = palette[mName];
        } else {
          node.material = palette.SpaceBlackTitanium;
        }
      });
      phonePivot.add(clone);
      phonePivot.visible = true;
      modelMounted = true;
      state.mounted = true;
      markReadyIfComplete();
    }

    const gltfLoader = new THREE.GLTFLoader();
    async function decodeEmbeddedGLBBuffer() {
      const b64 = window.__EMBEDDED_IPHONE_GLB_GZ_B64__;
      if (!b64) throw new Error('No embedded GLB');
      const binStr = atob(b64);
      const bytes = new Uint8Array(binStr.length);
      for (let i = 0; i < binStr.length; i++) bytes[i] = binStr.charCodeAt(i);
      const ds = new DecompressionStream('gzip');
      const stream = new Blob([bytes]).stream().pipeThrough(ds);
      return await new Response(stream).arrayBuffer();
    }

    async function loadGLB() {
      const isHttp = location.protocol === 'http:' || location.protocol === 'https:';
      if (isHttp) {
        try {
          const resp = await fetch('./assets/models/iphone-17-pro-black.glb');
          if (resp.ok) {
            const buf = await resp.arrayBuffer();
            gltfLoader.parse(buf, '', (gltf) => mountModel(gltf.scene), () => loadFallbackGLB());
            return;
          }
        } catch (_) {}
      }
      await loadFallbackGLB();
    }

    async function loadFallbackGLB() {
      try {
        await loadFallbackDataScript();
        const buf = await decodeEmbeddedGLBBuffer();
        gltfLoader.parse(buf, '', (gltf) => mountModel(gltf.scene), () => {});
      } catch (_) {}
    }

    loadGLB();

    function handleResize() {
      const r = stage.getBoundingClientRect();
      const w = Math.max(1, Math.floor(r.width));
      const h = Math.max(1, Math.floor(r.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      camera.aspect = w / h;
      const fitZ = Math.max(6.8, 3.65 / (2 * Math.tan(THREE.MathUtils.degToRad(14))) * Math.max(1.0, 0.54 / Math.max(camera.aspect, 0.35)));
      camera.position.z = fitZ;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(dpr);
      renderer.setSize(w, h, false);
    }
    handleResize();
    if (window.ResizeObserver) {
      new ResizeObserver(handleResize).observe(stage);
    } else {
      window.addEventListener('resize', handleResize);
    }

    const state = {
      mounted: false,
      rawProgress: 0,
      smoothProgress: 0,
      pointerX: 0,
      pointerY: 0,
      smoothPX: 0,
      smoothPY: 0,
      entered: prefersReducedMotion,
      enterStart: 0,
      enterProgress: prefersReducedMotion ? 1 : 0,
      textRevealed: prefersReducedMotion
    };

    if (prefersReducedMotion) {
      section.classList.add('is-entered');
      canvas.style.opacity = '1';
    } else {
      canvas.style.opacity = '0';
    }

    function updateProgress() {
      const rect = section.getBoundingClientRect();
      // Trigger entrance only when the section actually enters the main viewport (top <= 28% vh),
      // and reset cleanly if scrolled completely back above so revisiting replays the entrance.
      if (!prefersReducedMotion) {
        if (rect.top > window.innerHeight * 0.92 && state.entered) {
          state.entered = false;
          state.enterProgress = 0;
          state.textRevealed = false;
          section.classList.remove('is-entered');
          canvas.style.opacity = '0';
        } else if (!state.entered && rect.top <= window.innerHeight * 0.28 && rect.bottom > window.innerHeight * 0.35) {
          state.entered = true;
          state.enterStart = performance.now();
        }
      }
      const runway = Math.max(1, section.offsetHeight - window.innerHeight);
      const p = Math.max(0, Math.min(1, -rect.top / runway));
      state.rawProgress = p;
      if (progressBar) {
        progressBar.style.transform = `scaleX(${p.toFixed(4)})`;
      }
      const stepIdx = p < 0.34 ? 0 : p < 0.68 ? 1 : 2;
      setStepUI(stepIdx);
    }

    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    updateProgress();
    state.smoothProgress = state.rawProgress;

    section.addEventListener('pointermove', (e) => {
      const r = section.getBoundingClientRect();
      state.pointerX = ((e.clientX - r.left) / Math.max(r.width, 1)) * 2 - 1;
      state.pointerY = ((e.clientY - r.top) / Math.max(r.height, 1)) * 2 - 1;
    }, { passive: true });

    section.addEventListener('pointerleave', () => {
      state.pointerX = 0;
      state.pointerY = 0;
    });

    // Piecewise smooth scroll mapping across the 3 editorial stops
    function mapScrollToScreenFrac(p) {
      if (p <= 0.5) {
        const t = p / 0.5;
        return STEP_SCROLL_FRACS[0] + (STEP_SCROLL_FRACS[1] - STEP_SCROLL_FRACS[0]) * t;
      }
      const t = (p - 0.5) / 0.5;
      return STEP_SCROLL_FRACS[1] + (STEP_SCROLL_FRACS[2] - STEP_SCROLL_FRACS[1]) * t;
    }

    const clock = new THREE.Clock();
    function animate() {
      requestAnimationFrame(animate);
      if (!state.mounted) return;
      const r = section.getBoundingClientRect();
      if (r.bottom < -120 || r.top > window.innerHeight + 120) return;

      const dt = Math.min(clock.getDelta(), 0.05);
      state.smoothProgress += (state.rawProgress - state.smoothProgress) * 0.12;
      state.smoothPX += (state.pointerX - state.smoothPX) * 0.06;
      state.smoothPY += (state.pointerY - state.smoothPY) * 0.06;

      // Scroll the real legacy G123 page smoothly inside the 3D OLED screen
      drawLegacyScreen(mapScrollToScreenFrac(state.smoothProgress));

      // Entrance animation: phone rotates forward from behind, then reveals left/right copy
      if (state.entered && state.enterProgress < 1) {
        const elapsed = performance.now() - state.enterStart;
        const rawE = Math.max(0, Math.min(1, elapsed / 920));
        state.enterProgress = 1 - Math.pow(1 - rawE, 3.2);
        if (!state.textRevealed && rawE >= 0.46) {
          state.textRevealed = true;
          section.classList.add('is-entered');
          flashActiveHeadline(activeStep);
        }
      }

      const invE = 1 - state.enterProgress;
      const phoneAlpha = state.enterProgress <= 0.005 ? 0 : Math.min(1, state.enterProgress * 1.85);
      canvas.style.opacity = phoneAlpha.toFixed(3);
      const stepYaw = (state.smoothProgress - 0.5) * 0.16;
      const enterScale = 0.72 + 0.28 * state.enterProgress;
      phonePivot.scale.setScalar(enterScale);
      phonePivot.position.set(0, -0.18 * invE, -3.6 * invE);
      phonePivot.rotation.set(
        -state.smoothPY * 0.045 + 0.22 * invE,
        stepYaw + state.smoothPX * 0.075 + Math.PI * 1.15 * invE,
        -0.08 * invE
      );

      renderer.render(scene, camera);
    }

    animate();
  }
})();
