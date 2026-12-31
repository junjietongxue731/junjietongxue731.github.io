/* =========================================================================
   G123 Redesigned Product Walkthrough — hole.money Peek-and-Shrink 3D Stage
   - Uses the exact same Space-Black iPhone 17 Pro GLB model & obsidian
     materials as legacy-hole-3d.js.
   - Entrance (hole.money hero style): starts enlarged at the bottom edge
     showing only the top of the phone; as the user scrolls, the 3D phone
     smoothly shrinks and rises into dead-center, then reveals the left/right
     narrative columns.
   - Seam-free ScreenOLED projection: solid #0c0c0c backing on ScreenOLED +
     live per-frame bounding-box projection + exact iPhone 17 Pro OLED corner
     radius so the live interactive G123 Mobile iframe fits with zero gap.
   ========================================================================= */
(function initProductHole3D() {
  'use strict';

  const section = document.getElementById('product-walkthrough');
  const stage = document.getElementById('productPhoneStage');
  const spacer = document.getElementById('productPhoneSpacer');
  const canvas = document.getElementById('productHoleCanvas');
  const liveWrap = document.getElementById('productLiveOverlay');
  const liveFrame = document.getElementById('g123LiveFrame');
  const progressBar = document.getElementById('liveWalkProgressBar');
  const holeStageEl = section.querySelector('.hole-stage');
  const ticksWrap = section.querySelector('.hole-ticks');
  const vipMorphStage = document.getElementById('vipMorphStage');
  const vipMorphHead = document.getElementById('vipMorphHead');
  const vipMorphTitle = vipMorphHead ? vipMorphHead.querySelector('.gal-h2') : null;
  const vipMorphR10Item = document.getElementById('vipMorphR10Item');
  const vipMorphR10Card = document.getElementById('vipMorphR10Card');
  const vipMorphLabels = vipMorphStage ? Array.from(vipMorphStage.querySelectorAll('.vip-morph-label')) : [];
  const vipMorphSiblings = vipMorphStage
    ? [
        { el: vipMorphStage.querySelector('[data-vip-slot="1"] .vip-morph-card'), start: 0.44, offsetX: 48 },
        { el: vipMorphStage.querySelector('[data-vip-slot="3"] .vip-morph-card'), start: 0.48, offsetX: -48 },
        { el: vipMorphStage.querySelector('[data-vip-slot="0"] .vip-morph-card'), start: 0.54, offsetX: 86 }
      ]
    : [];
  const tickBtns = Array.from(document.querySelectorAll('[data-live-tick]'));
  const stepPanels = Array.from(document.querySelectorAll('[data-live-step]'));
  if (!section || !stage || !canvas || !liveWrap || !liveFrame) return;

  const WALK_END = 0.875;
  let cachedVipNorm = { nxCenter: 0.50, nyCenter: 0.255, nWidth: 0.918 };
  let vipTitleFlashed = false;
  const vipMorphAnim = {
    triggered: false,
    startTs: 0,
    progress: 0
  };

  function clamp01(v) {
    return Math.max(0, Math.min(1, v));
  }
  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }
  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function measurePhoneVipCardNorm() {
    try {
      const doc = liveFrame.contentDocument;
      if (!doc) return;
      const frameEl = doc.getElementById('phone-frame');
      const cardEl = doc.querySelector('.vip-card');
      if (!frameEl || !cardEl) return;
      const fr = frameEl.getBoundingClientRect();
      const cr = cardEl.getBoundingClientRect();
      if (fr.width < 40 || fr.height < 80 || cr.width < 40) return;
      const badgeEl = cardEl.querySelector('.vip-badge-3d');
      let minL = cr.left;
      let minT = cr.top;
      let maxR = cr.right;
      let maxB = cr.bottom;
      if (badgeEl) {
        const br = badgeEl.getBoundingClientRect();
        if (br.width > 10 && br.height > 10) {
          minL = Math.min(minL, br.left);
          minT = Math.min(minT, br.top);
          maxR = Math.max(maxR, br.right);
          maxB = Math.max(maxB, br.bottom);
        }
      }
      const unionW = maxR - minL;
      const unionCx = (minL + maxR) * 0.5;
      const unionCy = (minT + maxB) * 0.5;
      cachedVipNorm = {
        nxCenter: (unionCx - fr.left) / fr.width,
        nyCenter: (unionCy - fr.top) / fr.height,
        nWidth: unionW / fr.width
      };
    } catch (_) {}
  }

  function updateVipMorph(morphP) {
    if (!vipMorphStage || !vipMorphR10Card || !vipMorphR10Item) return;

    if (morphP <= 0.001) {
      vipMorphStage.style.opacity = '0';
      vipMorphStage.classList.remove('is-interactive');
      stage.style.opacity = '1';
      if (holeStageEl) holeStageEl.style.opacity = '1';
      if (ticksWrap) ticksWrap.style.opacity = '1';
      vipTitleFlashed = false;
      return;
    }

    // 1. Fade everything except the R10 card to pure #000000 black
    const fadeOut = easeOutCubic(clamp01(morphP / 0.32));
    const bgAlpha = String((1 - fadeOut).toFixed(4));
    stage.style.opacity = bgAlpha;
    if (holeStageEl) holeStageEl.style.opacity = bgAlpha;
    if (ticksWrap) ticksWrap.style.opacity = bgAlpha;

    // 2. Compute exact phone-card source center/width & 4-column R10 slot target
    const ov = liveWrap.getBoundingClientRect();
    const srcCx = ov.left + cachedVipNorm.nxCenter * ov.width;
    const srcCy = ov.top + cachedVipNorm.nyCenter * ov.height;
    const srcW = cachedVipNorm.nWidth * ov.width;

    const itemRect = vipMorphR10Item.getBoundingClientRect();
    const dstW = vipMorphR10Card.offsetWidth || itemRect.width || 240;
    const dstH = vipMorphR10Card.offsetHeight || dstW * (311 / 556);
    const dstCx = itemRect.left + itemRect.width * 0.5;
    const dstCy = itemRect.top + dstH * 0.5;

    vipMorphStage.style.opacity = '1';
    vipMorphStage.classList.toggle('is-interactive', morphP > 0.82);

    // 3. Seamless R10 card handoff + FLIP glide into slot #3
    const r10Alpha = clamp01(morphP / 0.10);
    const moveT = easeInOutCubic(clamp01((morphP - 0.24) / 0.54));
    const dx = (srcCx - dstCx) * (1 - moveT);
    const dy = (srcCy - dstCy) * (1 - moveT);
    const sc = (srcW / Math.max(1, dstW)) * (1 - moveT) + moveT;
    vipMorphR10Card.style.opacity = r10Alpha.toFixed(4);
    vipMorphR10Card.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) scale(${sc.toFixed(4)})`;

    // 4. Reveal title above the 4-tier showcase
    if (vipMorphHead) {
      const headT = easeOutCubic(clamp01((morphP - 0.38) / 0.34));
      vipMorphHead.style.opacity = headT.toFixed(4);
      vipMorphHead.style.transform = `translate3d(0, ${((1 - headT) * 24).toFixed(2)}px, 0)`;
      if (!vipTitleFlashed && morphP >= 0.42) {
        vipTitleFlashed = true;
        if (vipMorphTitle && typeof window.__G123_FLASH_TITLE__ === 'function') {
          window.__G123_FLASH_TITLE__(vipMorphTitle);
        }
      }
    }

    // 5. Emerge the other 3 VIP tier cards around R10
    vipMorphSiblings.forEach(({ el, start, offsetX }) => {
      if (!el) return;
      const ct = easeOutCubic(clamp01((morphP - start) / 0.34));
      el.style.opacity = ct.toFixed(4);
      el.style.transform = `translate3d(${((1 - ct) * offsetX).toFixed(2)}px, ${((1 - ct) * 14).toFixed(2)}px, 0) scale(${(0.86 + 0.14 * ct).toFixed(4)})`;
    });

    // 6. Reveal tier labels (R1-R4, R5-R9, R10-R14, R15+)
    const lblT = easeOutCubic(clamp01((morphP - 0.68) / 0.24));
    vipMorphLabels.forEach((lbl) => {
      lbl.style.opacity = lblT.toFixed(4);
      lbl.style.transform = `translate3d(0, ${((1 - lblT) * 10).toFixed(2)}px, 0)`;
    });
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const STEP_KEYS = [
    'home-hero',
    'home-feed',
    'ai-platform',
    'library-search',
    'library-ai-rec',
    'ai-ingame',
    'game-detail',
    'news-list',
    'profile-vip'
  ];

  let activeStep = 0;
  let frameLoaded = false;

  function postStep(idx) {
    if (!frameLoaded || !liveFrame.contentWindow) return;
    liveFrame.contentWindow.postMessage({
      type: 'G123_SHOWCASE_STEP',
      step: STEP_KEYS[idx],
      entered: section.classList.contains('is-entered')
    }, '*');
  }

  function postHeatZone(visible, delayMs = 2000) {
    if (!frameLoaded || !liveFrame.contentWindow) return;
    liveFrame.contentWindow.postMessage({
      type: 'G123_SHOWCASE_HEATZONE',
      visible: Boolean(visible),
      delayMs
    }, '*');
  }

  function flashActiveHeadline(idx) {
    if (typeof window.__G123_FLASH_TITLE__ !== 'function') return;
    const activeLeft = section.querySelector(`.hole-col--left [data-live-step="${idx}"] .hole-hl`);
    if (activeLeft) window.__G123_FLASH_TITLE__(activeLeft);
  }

  function setStepUI(idx, forcePost = false) {
    const changed = idx !== activeStep;
    if (!changed && !forcePost && stepPanels[idx] && stepPanels[idx].classList.contains('is-active')) return;
    activeStep = idx;
    stepPanels.forEach((el) => {
      const s = Number(el.dataset.liveStep);
      el.classList.toggle('is-active', s === idx);
      el.classList.toggle('is-past', s < idx);
    });
    tickBtns.forEach((btn) => {
      const s = Number(btn.dataset.liveTick);
      const isCur = s === idx;
      btn.classList.toggle('is-active', isCur);
      btn.setAttribute('aria-current', isCur ? 'step' : 'false');
    });
    postStep(idx);
    if (changed && section.classList.contains('is-entered')) {
      flashActiveHeadline(idx);
    }
  }

  liveFrame.addEventListener('load', () => {
    frameLoaded = true;
    postStep(activeStep);
  });

  tickBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.liveTick);
      const runway = Math.max(1, section.offsetHeight - window.innerHeight);
      const targetP = ((idx + 0.12) / STEP_KEYS.length) * WALK_END;
      const top = section.getBoundingClientRect().top + window.scrollY + runway * targetP;
      window.scrollTo({ top, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  });

  setStepUI(0, true);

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

  waitForThree(mountProductPhone);

  function mountProductPhone() {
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

    // Exact same deep obsidian lighting as legacy-hole-3d.js
    scene.add(new THREE.AmbientLight(0xffffff, 0.38));
    const softHemi = new THREE.HemisphereLight(0x2a2d36, 0x070709, 0.34);
    scene.add(softHemi);
    const rimDir = new THREE.DirectionalLight(0xcdd5e6, 0.42);
    rimDir.position.set(2.4, 3.2, 4.0);
    scene.add(rimDir);

    // Pure obsidian #050507 OLED backing matching BlackBezel 1:1 — zero gray crescent ever visible
    const screenMat = new THREE.MeshBasicMaterial({
      color: 0x050507,
      side: THREE.FrontSide,
      toneMapped: false
    });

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

    let screenMesh = null;
    let stageW = 380;
    let stageH = 680;
    let lastRectKey = '';
    let phoneHalfH = 1.65;
    let restX = 0;
    let restY = 0;
    let restScale = 1;

    function syncTargetSlot() {
      if (!spacer || !stageW || !stageH) return;
      const sr = stage.getBoundingClientRect();
      const tr = spacer.getBoundingClientRect();
      if (tr.width < 10 || tr.height < 10) return;

      const frustumHalfH = Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5)) * camera.position.z;
      const frustumHalfW = frustumHalfH * camera.aspect;

      // Convert spacer center in pixels -> 3D world resting coordinates
      const cx = (tr.left + tr.width * 0.5) - sr.left;
      const cy = (tr.top + tr.height * 0.5) - sr.top;
      const ndcX = (cx / stageW) * 2 - 1;
      const ndcY = 1 - (cy / stageH) * 2;
      restX = ndcX * frustumHalfW;
      restY = ndcY * frustumHalfH;

      // Fit resting phone height & width cleanly inside the responsive spacer slot
      const targetPhoneH = Math.min(Math.max(320, window.innerHeight * 0.82 - 48), 680);
      const maxHByWidth = tr.width / 0.50;
      const fitH = Math.min(tr.height, maxHByWidth);
      restScale = Math.max(0.45, Math.min(1.0, fitH / targetPhoneH));
    }

    // Projects the live 3D ScreenOLED mesh bounding box into exact pixel coordinates
    // every frame during the upright peek-and-shrink animation so the live iframe
    // stays 100% seam-free and pixel-locked to the 3D bezel at any scale.
    function syncLiveIframeRect() {
      if (!screenMesh || !state.mounted) return;
      phonePivot.updateMatrixWorld(true);
      camera.updateMatrixWorld(true);

      const box = new THREE.Box3().setFromObject(screenMesh);
      const minV = new THREE.Vector3(box.min.x, box.min.y, box.max.z).project(camera);
      const maxV = new THREE.Vector3(box.max.x, box.max.y, box.max.z).project(camera);

      const x1 = (minV.x * 0.5 + 0.5) * stageW;
      const x2 = (maxV.x * 0.5 + 0.5) * stageW;
      const y1 = (-maxV.y * 0.5 + 0.5) * stageH;
      const y2 = (-minV.y * 0.5 + 0.5) * stageH;

      // Exact ScreenOLED bounds + calibrated iPhone 17 Pro inner bezel corner curvature
      const left = Math.min(x1, x2);
      const top = Math.min(y1, y2);
      const width = Math.max(80, Math.abs(x2 - x1));
      const height = Math.max(160, Math.abs(y2 - y1));
      const radius = width * 0.160;

      const key = `${left.toFixed(1)}|${top.toFixed(1)}|${width.toFixed(1)}|${height.toFixed(1)}`;
      if (key === lastRectKey) return;
      lastRectKey = key;

      liveWrap.style.left = `${left.toFixed(1)}px`;
      liveWrap.style.top = `${top.toFixed(1)}px`;
      liveWrap.style.width = `${width.toFixed(1)}px`;
      liveWrap.style.height = `${height.toFixed(1)}px`;
      liveWrap.style.borderRadius = `${radius.toFixed(1)}px`;

      const scaleX = width / 375;
      const scaleY = height / 812;
      liveFrame.style.transform = `scale(${scaleX.toFixed(5)}, ${scaleY.toFixed(5)})`;
    }

    function mountModel(gltfScene) {
      const clone = gltfScene.clone(true);
      const palette = buildSpaceBlackMaterials();
      clone.traverse((node) => {
        if (!node.isMesh) return;
        const mName = node.material && node.material.name ? node.material.name : '';
        if (mName === 'ScreenOLED') {
          node.material = screenMat;
          node.renderOrder = 1;
          screenMesh = node;
        } else if (mName === 'DynamicIsland') {
          // G123 Mobile renders its own crisp Dynamic Island inside the live status bar
          node.visible = false;
        } else if (mName === 'FrontCoverGlass') {
          node.visible = false;
        } else if (palette[mName]) {
          node.material = palette[mName];
        } else {
          node.material = palette.SpaceBlackTitanium;
        }
      });
      phonePivot.add(clone);
      phonePivot.position.set(0, 0, 0);
      phonePivot.rotation.set(0, 0, 0);
      phonePivot.scale.set(1, 1, 1);
      phonePivot.updateMatrixWorld(true);
      const fullBox = new THREE.Box3().setFromObject(clone);
      phoneHalfH = Math.max(0.5, (fullBox.max.y - fullBox.min.y) * 0.5);
      phonePivot.visible = true;
      canvas.classList.add('is-ready');
      liveWrap.classList.add('is-live');
      state.mounted = true;
      syncTargetSlot();
      applyPhoneTransform(state.enterProgress);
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

    const state = {
      mounted: false,
      entered: prefersReducedMotion,
      enterStart: 0,
      enterProgress: prefersReducedMotion ? 1 : 0,
      textRevealed: prefersReducedMotion
    };

    if (prefersReducedMotion) {
      section.classList.add('is-entered');
    }

    function handleResize() {
      const r = stage.getBoundingClientRect();
      stageW = Math.max(1, Math.floor(r.width));
      stageH = Math.max(1, Math.floor(r.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      camera.aspect = stageW / stageH;
      // Match the exact resting pixel height of #pain-walkthrough's 3D phone (min(82vh - 48, 680))
      const targetPhoneH = Math.min(Math.max(320, window.innerHeight * 0.82 - 48), 680);
      const baseZ = 3.65 / (2 * Math.tan(THREE.MathUtils.degToRad(14)));
      const fitZ = Math.max(6.8, baseZ * (stageH / targetPhoneH));
      camera.position.z = fitZ;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(dpr);
      renderer.setSize(stageW, stageH, false);
      syncTargetSlot();
      lastRectKey = '';
      if (state.mounted) {
        applyPhoneTransform(state.enterProgress);
      } else {
        syncLiveIframeRect();
      }
    }
    handleResize();
    if (window.ResizeObserver) {
      const ro = new ResizeObserver(handleResize);
      ro.observe(stage);
      if (spacer) ro.observe(spacer);
    } else {
      window.addEventListener('resize', handleResize);
    }

    function applyPhoneTransform(introP) {
      // Smooth cubic ease-out: enlarged bottom top-peek -> exact responsive spacer slot (center on desktop, left on <=1080px, top on <=600px)
      const inv = 1 - introP;
      const frustumHalfH = Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5)) * camera.position.z;
      const PEEK_SCALE = 2.06 * restScale;
      const desiredTopY = -0.14 * frustumHalfH;
      const peekPosY = desiredTopY - phoneHalfH * PEEK_SCALE;

      const scale = restScale + (PEEK_SCALE - restScale) * inv;
      const posX = restX * introP;
      const posY = restY * introP + peekPosY * inv;
      phonePivot.scale.setScalar(scale);
      phonePivot.position.set(posX, posY, 0);
      phonePivot.rotation.set(0, 0, 0);
      syncLiveIframeRect();
    }

    function updateProgress() {
      const rect = section.getBoundingClientRect();
      // Automatically play the peek -> shrink-to-center entrance when entering the section,
      // never stalling halfway; reset cleanly only if scrolled completely back above.
      if (!prefersReducedMotion) {
        if (rect.top > window.innerHeight * 0.92 && state.entered) {
          state.entered = false;
          state.enterProgress = 0;
          state.textRevealed = false;
          section.classList.remove('is-entered');
          postHeatZone(false, 0);
        } else if (!state.entered && rect.top <= window.innerHeight * 0.34 && rect.bottom > window.innerHeight * 0.35) {
          state.entered = true;
          state.enterStart = performance.now();
        }
      }

      const runway = Math.max(1, section.offsetHeight - window.innerHeight);
      const p = Math.max(0, Math.min(1, -rect.top / runway));

      if (progressBar) {
        progressBar.style.transform = `scaleX(${p.toFixed(4)})`;
      }

      const walkP = Math.min(1, p / WALK_END);
      const idx = Math.min(STEP_KEYS.length - 1, Math.floor(walkP * STEP_KEYS.length));
      setStepUI(idx);

      if (idx === STEP_KEYS.length - 1) {
        measurePhoneVipCardNorm();
      }

      // One-step automatic VIP morph: crossing WALK_END plays the full blackout -> R10 glide -> 4-tier reveal once
      if (p > WALK_END) {
        if (!vipMorphAnim.triggered) {
          vipMorphAnim.triggered = true;
          vipMorphAnim.startTs = performance.now();
          if (prefersReducedMotion) {
            vipMorphAnim.progress = 1;
            updateVipMorph(1);
          }
        }
      } else if (p <= WALK_END - 0.012 && vipMorphAnim.triggered) {
        vipMorphAnim.triggered = false;
        vipMorphAnim.progress = 0;
        updateVipMorph(0);
      }
    }

    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    updateProgress();

    function animate() {
      requestAnimationFrame(animate);
      if (!state.mounted) return;
      const r = section.getBoundingClientRect();
      if (r.bottom < -160 || r.top > window.innerHeight + 160) return;

      if (state.entered && state.enterProgress < 1) {
        const elapsed = performance.now() - state.enterStart;
        const rawE = Math.max(0, Math.min(1, elapsed / 880));
        state.enterProgress = 1 - Math.pow(1 - rawE, 3.2);
        if (!state.textRevealed && rawE >= 0.42) {
          state.textRevealed = true;
          section.classList.add('is-entered');
          flashActiveHeadline(activeStep);
          if (activeStep === 0) {
            postHeatZone(true, 2000);
          }
        }
      }

      applyPhoneTransform(state.enterProgress);
      renderer.render(scene, camera);

      if (vipMorphAnim.triggered && vipMorphAnim.progress < 1) {
        const elapsedM = performance.now() - vipMorphAnim.startTs;
        vipMorphAnim.progress = clamp01(elapsedM / 960);
        updateVipMorph(vipMorphAnim.progress);
      }
    }

    animate();
  }
})();
