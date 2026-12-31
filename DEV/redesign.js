/* ==========================================================================
   G123 Developer Portal — Visual-First Cinema Case Study Scripts (V2.2)
   3D Monitor Homography · Scroll-Portal Transitions · Scrollable 0~1 Prototype
   ========================================================================== */

(() => {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     0. Global AI Matrix Cipher Decode Engine (Hero, All H2 & Sublines)
     ------------------------------------------------------------------------ */
  const CIPHER_POOLS = {
    digit: "0123456789#%+=/_",
    upper: "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789+-*/#&<>",
    lower: "abcdefghjkmnpqrstuvwxyz0123456789·+_~=/",
    sym: "&+#%*/<>~^",
    cjk: "░▒·+×/_01#=-*:[]"
  };

  const isCjkChar = (ch) => /[\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]/.test(ch);

  const cipherPoolFor = (ch) => {
    if (isCjkChar(ch)) return CIPHER_POOLS.cjk;
    if (/[0-9]/.test(ch)) return CIPHER_POOLS.digit;
    if (/[A-Z]/.test(ch)) return CIPHER_POOLS.upper;
    if (/[a-z]/.test(ch)) return CIPHER_POOLS.lower;
    return CIPHER_POOLS.sym;
  };

  const pickCipherGlyph = (pool, prev) => {
    let next = pool[Math.floor(Math.random() * pool.length)];
    if (next === prev && pool.length > 1) {
      next = pool[(pool.indexOf(next) + 1 + Math.floor(Math.random() * (pool.length - 1))) % pool.length];
    }
    return next;
  };

  /* Lightweight Cancelable Text-Only Matrix Decoder (Zero DOM Churn, Ideal for Prompts/Cards/Pillars) */
  const textCipherRafMap = new WeakMap();
  const decodePlainText = (
    el,
    finalText,
    { duration = 420, lead = 8, startEmpty = false, delay = 0 } = {}
  ) => {
    if (!el) return;
    const prevRaf = textCipherRafMap.get(el);
    if (prevRaf) cancelAnimationFrame(prevRaf);
    const text = String(finalText ?? "");
    if (prefersReduced || !text) {
      el.textContent = text;
      return;
    }

    const chars = [...text];
    const len = chars.length;
    const pools = chars.map((ch) => (/\s/.test(ch) ? null : cipherPoolFor(ch)));
    const startAt = performance.now() + delay;
    let lastScrambleAt = 0;
    const cachedGlyphs = chars.map((ch, idx) => (pools[idx] ? pickCipherGlyph(pools[idx], ch) : ch));

    const step = (now) => {
      if (now < startAt) {
        textCipherRafMap.set(el, requestAnimationFrame(step));
        return;
      }
      const p = Math.min(1, (now - startAt) / Math.max(120, duration));
      const eased = 1 - Math.pow(1 - p, 2.1);
      const locked = Math.floor(eased * len);

      if (locked >= len) {
        el.textContent = text;
        textCipherRafMap.delete(el);
        return;
      }

      const shouldRefresh = now - lastScrambleAt > 36;
      if (shouldRefresh) lastScrambleAt = now;

      let out = text.slice(0, locked);
      const tailEnd = startEmpty ? Math.min(len, locked + lead) : len;
      for (let i = locked; i < tailEnd; i++) {
        const ch = chars[i];
        if (!pools[i]) {
          out += ch;
        } else {
          if (shouldRefresh && (i < locked + lead + 6 || Math.random() < 0.35)) {
            cachedGlyphs[i] = pickCipherGlyph(pools[i], cachedGlyphs[i]);
          }
          out += cachedGlyphs[i];
        }
      }
      el.textContent = out;
      textCipherRafMap.set(el, requestAnimationFrame(step));
    };

    textCipherRafMap.set(el, requestAnimationFrame(step));
  };

  const animateCipherNodes = (nodes, { baseDelay = 40, stepMs = 18, maxWaveMs = 560, flashMs = 95 } = {}) => {
    if (!nodes.length) return;
    const effStep = nodes.length > 1 ? Math.min(stepMs, maxWaveMs / nodes.length) : stepMs;
    nodes.forEach((n, idx) => {
      const jitter = (Math.random() - 0.5) * Math.min(30, effStep * 1.3);
      n.lockAt = baseDelay + idx * effStep + jitter;
      n.settleAt = n.lockAt + flashMs;
      n.nextFlipAt = Math.random() * 34;
      n.state = 0;
    });

    const t0 = performance.now();
    const frame = (now) => {
      const elapsed = now - t0;
      let allDone = true;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (elapsed >= n.settleAt) {
          if (n.state < 2) {
            n.state = 2;
            n.el.textContent = n.target;
            n.el.className = `${n.baseCls} is-locked`;
          }
        } else if (elapsed >= n.lockAt) {
          allDone = false;
          if (n.state < 1) {
            n.state = 1;
            n.el.textContent = n.target;
            n.el.className = `${n.baseCls} is-locking`;
          }
        } else {
          allDone = false;
          if (elapsed >= n.nextFlipAt) {
            n.curr = pickCipherGlyph(n.pool, n.curr);
            n.el.textContent = n.curr;
            n.nextFlipAt = elapsed + 22 + Math.random() * 44;
          }
        }
      }

      if (!allDone) {
        requestAnimationFrame(frame);
      } else {
        nodes.forEach((n) => {
          n.el.textContent = n.target;
          n.el.className = `${n.baseCls} is-locked`;
        });
      }
    };
    requestAnimationFrame(frame);
  };

  const prepareElementCipher = (el) => {
    if (!el || el.dataset.cipherPrepared === "1") return [];
    el.dataset.cipherPrepared = "1";
    const nodes = [];

    const walk = (node) => {
      if (node.nodeType === 3) {
        const text = node.nodeValue || "";
        if (!text.trim()) return;
        const frag = document.createDocumentFragment();
        [...text].forEach((ch) => {
          if (/\s/.test(ch)) {
            frag.appendChild(document.createTextNode(ch));
            return;
          }
          const s = document.createElement("span");
          const cjk = isCjkChar(ch);
          const baseCls = cjk ? "cipher-ch cipher-ch--cjk" : "cipher-ch";
          const pool = cipherPoolFor(ch);
          const initGlyph = pickCipherGlyph(pool, ch);
          s.className = `${baseCls} is-scrambling`;
          s.textContent = initGlyph;
          frag.appendChild(s);
          nodes.push({ el: s, target: ch, pool, curr: initGlyph, baseCls });
        });
        node.parentNode.replaceChild(frag, node);
      } else if (node.nodeType === 1 && node.tagName !== "BR") {
        Array.from(node.childNodes).forEach(walk);
      }
    };

    Array.from(el.childNodes).forEach(walk);
    return nodes;
  };

  (() => {
    if (prefersReduced) return;

    const titleEl = document.getElementById("heroCipherTitle");
    const heroSubEl = document.querySelector(".hero__sub");

    const runHeroDecode = () => {
      if (titleEl) {
        const phrases = (titleEl.dataset.phrases || "G123 Developer|AI Design & Coding").split("|");
        titleEl.innerHTML = "";
        const heroNodes = [];
        phrases.forEach((phrase) => {
          const w = document.createElement("span");
          w.className = "hero-cipher__word";
          [...phrase].forEach((ch) => {
            const s = document.createElement("span");
            if (ch === " ") {
              s.className = "hero-cipher__char";
              s.textContent = "\u00a0";
            } else {
              const pool = cipherPoolFor(ch);
              const initGlyph = pickCipherGlyph(pool, ch);
              s.className = "hero-cipher__char is-scrambling";
              s.textContent = initGlyph;
              heroNodes.push({ el: s, target: ch, pool, curr: initGlyph, baseCls: "hero-cipher__char" });
            }
            w.appendChild(s);
          });
          titleEl.appendChild(w);
        });
        animateCipherNodes(heroNodes, { baseDelay: 50, stepMs: 18, maxWaveMs: 540, flashMs: 95 });
      }

      if (heroSubEl) {
        const subNodes = prepareElementCipher(heroSubEl);
        animateCipherNodes(subNodes, { baseDelay: 190, stepMs: 15, maxWaveMs: 420, flashMs: 85 });
      }
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(runHeroDecode);
    } else {
      runHeroDecode();
    }

    // Scroll-triggered AI Matrix Cipher Decode for all Section H2 & Sublines
    const headingTargets = Array.from(document.querySelectorAll(".h2, .subline"));
    const preparedMap = new WeakMap();
    headingTargets.forEach((el) => {
      preparedMap.set(el, prepareElementCipher(el));
    });

    if (headingTargets.length && "IntersectionObserver" in window) {
      const headingIo = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            headingIo.unobserve(el);
            const nodes = preparedMap.get(el) || [];
            const isSub = el.classList.contains("subline");
            animateCipherNodes(nodes, {
              baseDelay: isSub ? 110 : 20,
              stepMs: isSub ? 12 : 16,
              maxWaveMs: isSub ? 460 : 520,
              flashMs: 90
            });
          });
        },
        { threshold: 0.2, rootMargin: "0px 0px -40px 0px" }
      );
      headingTargets.forEach((el) => headingIo.observe(el));
    }

    // Scroll-triggered AI Matrix Cipher Decode for Key Graphic Callouts, Pillars & Token Labels
    const graphicSelectors = [
      "#overview .out-card strong",
      "#overview .out-card span",
      "#pillars .pillar-col__num",
      "#pillars .pillar-col__title",
      "#pillars .pillar-col__kw",
      "#pillars .p-compact-stat",
      "#pillars .p-compact-label",
      "#prd-loop .morph-pin strong",
      "#design-system .tb-meta strong",
      "#token-sync .sync-tk strong",
      "#engineering .mcp-step strong",
      "#engineering .motion-body h3"
    ];
    const graphicTargets = Array.from(document.querySelectorAll(graphicSelectors.join(", ")));
    graphicTargets.forEach((el) => {
      if (!el.dataset.cipherText) el.dataset.cipherText = el.textContent || "";
    });

    if (graphicTargets.length && "IntersectionObserver" in window) {
      const graphicIo = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            graphicIo.unobserve(el);
            const txt = el.dataset.cipherText || el.textContent || "";
            decodePlainText(el, txt, { duration: 420, lead: 6, startEmpty: false, delay: 40 });
          });
        },
        { threshold: 0.2, rootMargin: "0px 0px -30px 0px" }
      );
      graphicTargets.forEach((el) => graphicIo.observe(el));
    }
  })();

  /* ------------------------------------------------------------------------
     1. Interactive Monochrome Horizon Globe Hero (China -> Global H5)
     ------------------------------------------------------------------------ */
  (() => {
    const hzRoot = document.getElementById("hzRoot");
    const chipsEl = document.getElementById("countryChips");
    const stageEl = document.getElementById("globeStage");
    const canvasEl = document.getElementById("globeCanvas");
    const pinEl = document.getElementById("globePin");
    const statsEl = document.getElementById("statsGrid");
    if (!hzRoot || !chipsEl || !stageEl || !canvasEl || !pinEl || !statsEl) return;

    const WORLD_LAT_MAX = 84;
    const WORLD_LAT_STEP = 1.5;
    const WORLD_RLE = [[25],[31,8,2,6,11,3,0],[38,10,2,6,12,6,0],[44,10,1,6,12,1,6,14,6,0,23,1,31,33,1,37],[50,9,1,6,11,1,6,13,1,6,15,7,0,27,1,31],[56,9,1,6,12,4,6,17,8,0,38,1,37,44,1,37],[62,12,1,6,14,3,6,21,6,0,46,4,37,55,2,37],[68,11,1,6,15,4,6,23,7,0,44,1,37,49,7,37,57,1,37,60,1,37],[74,11,1,6,13,2,6,16,1,6,18,4,6,26,6,0,51,12,37,66,2,37],[80,4,2,1,15,2,6,19,6,6,28,6,0,45,2,31,55,1,37,57,18,37],[86,4,5,1,9,6,6,16,1,6,18,3,6,23,1,6,25,2,6,31,6,0,47,2,31,49,1,17,50,2,37,58,2,37,61,22,37,84,2,37],[92,0,1,37,4,6,1,10,15,6,26,4,6,32,6,0,50,2,0,52,2,17,54,2,37,57,35,37],[98,0,3,37,4,7,1,11,15,6,29,1,6,31,1,6,34,5,0,42,1,0,44,1,0,52,1,31,53,2,0,56,1,17,57,1,37,60,38,37],[103,5,6,1,11,15,6,27,1,6,29,4,6,37,3,0,45,2,0,55,3,0,58,2,17,60,1,37,62,40,37],[109,5,7,1,12,15,6,33,2,6,39,3,0,57,1,31,58,2,0,61,3,17,64,45,37],[115,4,8,1,12,16,6,33,2,6,42,2,0,59,2,31,61,2,0,64,3,17,67,42,37,110,3,37],[120,4,7,1,13,1,1,14,14,6,34,3,6,38,1,6,62,2,31,64,2,0,70,42,37,114,2,37],[125,8,1,1,15,1,1,16,14,6,35,6,6,65,1,31,66,2,0,71,1,0,72,40,37,118,1,37],[131,8,2,1,17,16,6,38,5,6,63,2,2,70,1,0,73,3,0,76,40,37,122,3,37],[136,18,1,1,19,17,6,39,6,6,66,1,2,71,2,15,76,4,0,80,40,37,127,2,37],[141,18,1,6,20,18,6,40,8,6,67,1,22,69,1,2,74,2,4,76,4,35,80,3,0,83,12,37,95,4,0,99,1,37,100,1,0,101,23,37,132,1,37],[146,19,1,6,21,19,6,41,9,6,69,1,22,71,3,2,75,1,28,76,3,4,79,3,35,82,4,0,86,12,37,98,7,0,105,17,37,122,2,12,124,7,37,136,1,37],[151,22,29,6,74,2,2,76,1,7,77,1,10,78,3,4,81,1,14,82,4,35,86,4,46,90,6,37,96,2,0,98,1,37,99,1,0,100,1,37,101,10,0,111,6,37,117,1,0,118,8,37,126,3,12,129,5,37,135,1,37],[156,23,26,6,50,1,6,53,1,6,78,2,7,80,1,0,81,2,4,83,3,14,86,2,35,88,7,46,95,3,37,98,18,0,116,1,37,117,8,0,125,2,37,127,1,0,128,6,12,134,5,37,140,1,37],[161,26,15,1,41,8,6,50,1,6,54,3,6,78,6,7,84,2,4,86,5,0,91,1,46,92,1,0,93,5,46,98,4,37,102,17,0,119,1,12,120,12,0,132,7,12,139,1,37,140,1,12,141,2,37],[165,26,18,1,44,6,6,50,1,1,51,2,6,82,3,7,85,2,42,87,2,24,89,7,0,96,3,46,100,5,37,107,13,0,120,4,12,124,12,0,136,8,12,144,2,37],[170,26,20,1,46,4,6,50,3,1,54,2,6,84,4,7,88,3,24,92,7,0,101,6,37,109,14,0,123,6,12,129,10,0,139,8,12,147,3,37],[174,27,20,1,47,2,6,49,4,1,83,2,41,86,4,7,92,2,24,95,6,0,106,4,37,112,14,0,126,7,12,133,8,0,141,9,12,150,2,37,155,2,5],[178,28,20,1,48,1,6,49,5,1,85,5,41,93,1,7,95,1,24,98,4,0,102,1,45,110,2,0,112,1,37,116,12,0,128,12,12,140,1,0,141,11,12,152,1,0,158,1,5],[182,28,25,1,87,1,36,88,3,41,95,1,24,98,2,24,101,1,0,102,1,18,104,1,45,106,7,45,113,3,0,118,12,0,130,22,12,153,1,12,154,2,0,162,1,5],[187,29,25,1,89,1,36,90,3,41,104,1,18,107,9,45,116,1,21,117,1,0,118,1,21,121,11,0,132,23,12,156,1,12,159,1,0,166,1,5],[190,30,25,1,90,1,36,91,3,41,102,1,24,106,1,18,109,10,45,119,2,21,123,1,0,124,2,21,126,9,0,135,24,12,162,1,40,168,1,5],[194,31,25,1,97,6,0,116,1,45,117,4,0,121,9,21,130,5,0,135,3,32,138,24,12,165,2,40,170,3,5],[198,33,23,1,95,10,0,119,5,0,124,8,21,132,6,0,138,2,32,140,2,19,142,23,12,171,3,5],[201,35,21,1,96,11,0,120,1,23,121,5,0,126,8,21,134,5,0,139,3,32,142,3,19,145,23,12,173,2,5],[205,36,1,27,38,1,27,39,2,1,41,1,27,42,14,1,97,14,0,114,3,0,117,1,16,122,2,0,124,2,38,126,4,0,130,7,21,137,4,0,141,4,32,145,2,19,147,25,12],[208,37,1,27,39,5,27,44,8,1,56,1,1,98,20,0,118,6,16,124,2,0,126,3,38,129,3,0,133,6,21,139,3,0,142,4,32,146,5,19,151,1,0,152,22,12],[211,40,7,27,47,2,1,57,1,1,99,21,0,120,6,16,126,8,38,135,7,21,142,6,32,148,5,19,153,2,0,155,5,12,160,2,19,162,15,12],[214,39,1,27,41,7,27,48,1,1,58,1,1,99,23,0,122,5,16,128,9,38,139,1,21,141,4,21,145,3,32,148,9,19,157,2,0,159,1,19,160,2,0,162,2,19,164,2,0,166,13,12],[217,41,1,27,43,7,27,100,24,0,124,5,16,131,8,38,139,1,0,144,2,21,146,5,32,151,11,19,162,1,0,163,3,19,166,2,0,168,12,12],[219,42,1,27,44,6,27,100,25,0,125,6,16,133,8,38,141,2,47,143,1,0,151,12,19,163,2,0,165,2,19,167,3,0,170,11,12],[222,46,5,27,59,3,0,101,25,0,126,7,16,135,10,38,145,3,0,154,12,19,166,6,0,172,2,12,174,3,49,177,5,12,185,1,43],[224,46,5,27,56,2,27,63,2,0,101,34,0,136,10,38,146,3,0,156,10,19,169,7,0,176,3,49,180,1,12],[226,15,1,1,47,6,27,56,2,27,67,2,0,103,33,0,139,8,38,147,2,0,159,7,19,172,3,0,175,1,44,176,2,0,178,1,49,181,2,12],[228,49,9,27,65,1,0,71,1,0,104,34,0,140,4,38,144,6,0,160,7,19,174,2,0,176,2,44,178,1,0,179,1,44,180,1,0,190,1,34],[230,52,5,27,57,2,0,104,36,0,142,7,0,162,5,19,175,3,0,178,4,44,182,1,0,183,1,49,192,1,34],[232,56,1,27,57,5,0,105,37,0,144,5,0,164,4,19,179,5,44,184,1,0,185,1,49,193,1,34],[233,58,4,0,106,13,0,119,2,30,121,26,0,165,3,19,180,1,0,181,2,44,183,3,0,186,1,49,196,1,34],[235,61,2,0,70,1,13,107,13,0,120,7,30,127,19,0,167,3,19,182,1,44,185,2,0,187,2,49],[236,62,1,0,69,1,13,70,5,48,76,1,48,108,12,0,120,7,30,127,24,0,168,2,19,186,2,49],[237,63,1,0,65,2,0,68,3,13,71,8,48,110,10,0,120,7,30,127,25,0,169,1,19,171,1,0,183,1,44,201,1,34],[238,65,1,0,67,1,0,68,3,13,71,8,48,79,1,0,111,10,0,121,6,30,127,25,0,172,1,0,200,3,34],[239,68,7,13,75,4,48,79,3,0,112,8,0,123,2,30,125,27,0,186,2,26,197,1,26,202,1,34],[239,68,6,13,74,5,48,79,1,3,80,3,0,83,2,7,114,1,0,123,2,30,125,17,0,142,1,25,143,8,0,183,2,20,186,2,26,195,1,0,196,2,26],[240,68,7,13,75,2,48,77,3,3,80,4,0,84,1,7,85,1,3,127,16,0,143,4,25,147,4,0,185,2,20,188,1,26,195,2,26,197,1,20],[240,67,6,13,73,2,3,75,2,48,77,3,3,80,1,0,81,6,3,126,17,0,143,4,25,147,3,0,186,2,20,193,3,26,196,3,20,205,1,20],[240,67,3,0,70,3,13,73,13,3,126,17,0,143,4,25,147,2,0,186,3,20,193,5,20],[240,66,4,0,70,1,33,71,3,13,74,16,3,126,17,0,143,5,25,187,3,20,193,5,20,200,2,20,208,1,20],[240,67,1,0,68,5,33,73,1,13,74,19,3,127,18,0,145,2,25,188,3,20,194,4,20,199,1,20,201,1,20,205,2,20,208,6,20,214,1,0],[239,66,6,33,72,23,3,127,18,0,145,1,25,188,2,20,200,1,20,209,4,20,213,3,0,220,1,0],[239,66,5,33,71,25,3,128,17,0,190,1,20,211,2,20,213,4,0,218,2,0,222,1,0],[238,66,4,33,70,26,3,128,17,0,190,4,20,210,2,20,212,4,0],[237,67,3,33,70,25,3,127,17,0,195,1,20,201,1,0,211,2,0,215,1,0,224,1,0],[236,67,5,33,72,2,3,74,1,0,75,19,3,127,17,0,216,1,0],[235,67,5,33,72,3,0,75,18,3,126,18,0,204,1,9,206,1,9,210,1,9],[233,67,5,33,72,5,0,77,14,3,125,18,0,148,1,0,201,4,9,208,1,9],[232,67,4,33,71,6,0,77,14,3,124,18,0,146,2,0,197,6,9,207,3,9,223,1,0],[230,68,3,33,71,7,0,78,12,3,122,18,0,143,4,0,194,9,9,205,3,9,229,1,0],[228,69,1,33,70,8,0,78,11,3,121,16,0,142,3,0,191,16,9,226,1,0],[226,69,1,11,70,7,0,77,11,3,121,14,0,141,3,0,189,17,9],[224,68,1,11,69,7,0,76,11,3,120,14,0,139,3,0,184,21,9,214,1,0],[222,68,1,11,69,1,0,70,3,8,73,4,0,77,8,3,120,9,0,129,1,39,130,3,0,138,3,0,181,23,9],[219,67,2,11,69,4,8,73,3,0,76,5,3,118,8,0,126,3,39,129,2,0,136,2,0,179,23,9],[217,66,1,11,67,7,8,74,2,0,76,3,3,117,3,0,120,1,39,121,1,0,122,1,39,123,1,0,124,4,39,177,24,9],[214,65,1,11,66,6,8,72,2,0,74,1,8,75,3,3,116,3,0,119,6,39,125,1,0,175,23,9],[211,64,1,11,65,8,8,73,4,3,115,1,39,116,1,0,117,7,39,173,22,9],[208,63,1,11,64,7,8,71,4,3,114,6,39,120,1,0,121,1,39,170,23,9],[205,62,7,8,69,2,0,71,2,3,113,6,39,168,22,9],[201,61,7,8,68,3,0,111,5,39,165,5,9,175,10,9],[198,59,2,11,61,6,8,68,1,0,163,1,9,173,1,9,175,7,9],[194,58,1,11,59,7,8,172,6,9],[190,56,1,11,57,8,8,169,5,9,187,1,29],[187,55,1,11,56,5,8,169,1,9,184,2,29],[182,54,1,11,55,5,8],[178,52,2,11,54,3,8,161,1,9,174,1,29],[174,52,3,8,169,2,29],[170,50,1,11,51,3,8,164,2,29],[165,48,2,11,50,2,8],[161,47,1,11,48,3,8],[156,45,1,11,46,3,8,108,1,0],[151,44,1,11,45,2,8],[146,43,2,11],[141,42,2,11],[136],[131]];

    const FLAG_URIS = {
      CN: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1MTIiIGhlaWdodD0iNTEyIiB2aWV3Qm94PSIwIDAgNTEyIDUxMiI+PG1hc2sgaWQ9ImEiPjxjaXJjbGUgY3g9IjI1NiIgY3k9IjI1NiIgcj0iMjU2IiBmaWxsPSIjZmZmIi8+PC9tYXNrPjxnIG1hc2s9InVybCgjYSkiPjxwYXRoIGZpbGw9IiNkODAwMjciIGQ9Ik0wIDBoNTEydjUxMkgweiIvPjxwYXRoIGZpbGw9IiNmZmRhNDQiIGQ9Im0xNDAuMSAxNTUuOCAyMi4xIDY4aDcxLjVsLTU3LjggNDIuMSAyMi4xIDY4LTU3LjktNDItNTcuOSA0MiAyMi4yLTY4LTU3LjktNDIuMUgxMTh6bTE2My40IDI0MC43LTE2LjktMjAuOC0yNSA5LjcgMTQuNS0yMi41LTE2LjktMjAuOSAyNS45IDYuOSAxNC42LTIyLjUgMS40IDI2LjggMjYgNi45LTI1LjEgOS42em0zMy42LTYxIDgtMjUuNi0yMS45LTE1LjUgMjYuOC0uNCA3LjktMjUuNiA4LjcgMjUuNCAyNi44LS4zLTIxLjUgMTYgOC42IDI1LjQtMjEuOS0xNS41em00NS4zLTE0Ny42TDM3MC42IDIxMmwxOS4yIDE4LjctMjYuNS0zLjgtMTEuOCAyNC00LjYtMjYuNC0yNi42LTMuOCAyMy44LTEyLjUtNC42LTI2LjUgMTkuMiAxOC43em0tNzguMi03My0yIDI2LjcgMjQuOSAxMC4xLTI2LjEgNi40LTEuOSAyNi44LTE0LjEtMjIuOC0yNi4xIDYuNCAxNy4zLTIwLjUtMTQuMi0yMi43IDI0LjkgMTAuMXoiLz48L2c+PC9zdmc+",
      JP: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEwIDIwQzE1LjUyMjggMjAgMjAgMTUuNTIyOCAyMCAxMEMyMCA0LjQ3NzE1IDE1LjUyMjggMCAxMCAwQzQuNDc3MTUgMCAwIDQuNDc3MTUgMCAxMEMwIDE1LjUyMjggNC40NzcxNSAyMCAxMCAyMFoiIGZpbGw9IiNGMEYwRjAiLz4KPHBhdGggZD0iTTEwLjAwMDIgMTQuMzQ3OEMxMi40MDE0IDE0LjM0NzggMTQuMzQ4IDEyLjQwMTIgMTQuMzQ4IDEwQzE0LjM0OCA3LjU5ODc3IDEyLjQwMTQgNS42NTIxOSAxMC4wMDAyIDUuNjUyMTlDNy41OTg5MyA1LjY1MjE5IDUuNjUyMzQgNy41OTg3NyA1LjY1MjM0IDEwQzUuNjUyMzQgMTIuNDAxMiA3LjU5ODkzIDE0LjM0NzggMTAuMDAwMiAxNC4zNDc4WiIgZmlsbD0iI0Q4MDAyNyIvPgo8L3N2Zz4K",
      KR: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1MTIiIGhlaWdodD0iNTEyIiB2aWV3Qm94PSIwIDAgNTEyIDUxMiI+PG1hc2sgaWQ9ImEiPjxjaXJjbGUgY3g9IjI1NiIgY3k9IjI1NiIgcj0iMjU2IiBmaWxsPSIjZmZmIi8+PC9tYXNrPjxnIG1hc2s9InVybCgjYSkiPjxwYXRoIGZpbGw9IiNlZWUiIGQ9Ik0wIDBoNTEydjUxMkgwWiIvPjxwYXRoIGZpbGw9IiMzMzMiIGQ9Im0zNTAgMzM1IDI0LTI0IDE2IDE2LTI0IDIzem0tMzkgMzkgMjQtMjQgMTUgMTYtMjMgMjR6bTg3IDggMjMtMjQgMTYgMTYtMjQgMjR6bS00MCAzOSAyNC0yMyAxNiAxNS0yNCAyNFptMTYtNjMgMjQtMjMgMTUgMTUtMjMgMjR6bS0zOSA0MCAyMy0yNCAxNiAxNi0yNCAyM3ptNjMtMjIxLTYzLTYzIDE1LTE1IDY0IDYzem0tNjMtMTUtMjQtMjQgMTYtMTYgMjMgMjR6bTM5IDM5LTI0LTI0IDE2LTE1IDI0IDIzem04LTg3LTI0LTIzIDE2LTE2IDI0IDI0Wm0zOSA0MC0yMy0yNCAxNS0xNiAyNCAyNFpNOTEgMzU4bDYzIDYzLTE2IDE2LTYzLTYzem02MyAxNiAyMyAyNC0xNSAxNS0yNC0yM3ptLTQwLTM5IDI0IDIzLTE2IDE2LTIzLTI0em0yNC0yNCA2MyA2My0xNiAxNi02My02M3ptMTYtMjIwLTYzIDYzLTE2LTE2IDYzLTYzem0yMyAyMy02MyA2My0xNS0xNiA2My02M3ptMjQgMjQtNjMgNjMtMTYtMTYgNjMtNjN6Ii8+PHBhdGggZmlsbD0iI2Q4MDAyNyIgZD0iTTMxOSAzMTkgMTkzIDE5M2E4OSA4OSAwIDEgMSAxMjYgMTI2eiIvPjxwYXRoIGZpbGw9IiMwMDUyYjQiIGQ9Ik0zMTkgMzE5YTg5IDg5IDAgMSAxLTEyNi0xMjZ6Ii8+PGNpcmNsZSBjeD0iMjI0LjUiIGN5PSIyMjQuNSIgcj0iNDQuNSIgZmlsbD0iI2Q4MDAyNyIvPjxjaXJjbGUgY3g9IjI4Ny41IiBjeT0iMjg3LjUiIHI9IjQ0LjUiIGZpbGw9IiMwMDUyYjQiLz48L2c+PC9zdmc+",
      SG: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cdefs%3E%3CclipPath id='c'%3E%3Ccircle cx='12' cy='12' r='12'/%3E%3C/clipPath%3E%3C/defs%3E%3Cg clip-path='url(%23c)'%3E%3Crect width='24' height='12' fill='%23ef3340'/%3E%3Crect y='12' width='24' height='12' fill='%23ffffff'/%3E%3Ccircle cx='8.4' cy='6.3' r='3.6' fill='%23ffffff'/%3E%3Ccircle cx='9.8' cy='6.3' r='3.2' fill='%23ef3340'/%3E%3Ccircle cx='11.6' cy='4.5' r='0.65' fill='%23ffffff'/%3E%3Ccircle cx='13.2' cy='5.7' r='0.65' fill='%23ffffff'/%3E%3Ccircle cx='12.6' cy='7.6' r='0.65' fill='%23ffffff'/%3E%3Ccircle cx='10.6' cy='7.6' r='0.65' fill='%23ffffff'/%3E%3Ccircle cx='10' cy='5.7' r='0.65' fill='%23ffffff'/%3E%3C/g%3E%3C/svg%3E",
      MY: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cdefs%3E%3CclipPath id='c'%3E%3Ccircle cx='12' cy='12' r='12'/%3E%3C/clipPath%3E%3C/defs%3E%3Cg clip-path='url(%23c)'%3E%3Crect width='24' height='24' fill='%23ffffff'/%3E%3Cpath fill='%23cc0001' d='M0 0h24v2H0zm0 4h24v2H0zm0 4h24v2H0zm0 4h24v2H0zm0 4h24v2H0zm0 4h24v2H0z'/%3E%3Crect width='13' height='12' fill='%23010066'/%3E%3Ccircle cx='6.2' cy='6' r='3.3' fill='%23ffcc00'/%3E%3Ccircle cx='7.4' cy='6' r='2.8' fill='%23010066'/%3E%3Ccircle cx='9.6' cy='6' r='1.5' fill='%23ffcc00'/%3E%3C/g%3E%3C/svg%3E",
      US: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cdefs%3E%3CclipPath id='c'%3E%3Ccircle cx='12' cy='12' r='12'/%3E%3C/clipPath%3E%3C/defs%3E%3Cg clip-path='url(%23c)'%3E%3Crect width='24' height='24' fill='%23ffffff'/%3E%3Cpath fill='%23b22234' d='M0 0h24v2H0zm0 4h24v2H0zm0 4h24v2H0zm0 4h24v2H0zm0 4h24v2H0zm0 4h24v2H0z'/%3E%3Crect width='12' height='12' fill='%233c3b6e'/%3E%3Cg fill='%23ffffff'%3E%3Ccircle cx='3' cy='3' r='0.7'/%3E%3Ccircle cx='6' cy='3' r='0.7'/%3E%3Ccircle cx='9' cy='3' r='0.7'/%3E%3Ccircle cx='4.5' cy='5.5' r='0.7'/%3E%3Ccircle cx='7.5' cy='5.5' r='0.7'/%3E%3Ccircle cx='3' cy='8' r='0.7'/%3E%3Ccircle cx='6' cy='8' r='0.7'/%3E%3Ccircle cx='9' cy='8' r='0.7'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E"
    };

    const COUNTRIES = [
      { code: "CN", name: "中国",     lat: 35.0,  lon: 104.2,  tags: [12], isOrigin: true,  metric: "研发出海源头", region: "中国开发者 → 全球分发" },
      { code: "JP", name: "日本",     lat: 36.5,  lon: 138.5,  tags: [5],  isOrigin: false, metric: "G123.JP 核心", region: "动漫 IP 即点即玩" },
      { code: "KR", name: "韩国",     lat: 36.5,  lon: 127.8,  tags: [40], isOrigin: false, metric: "亚太高付费",   region: "韩语自动本地化" },
      { code: "SG", name: "新加坡",   lat: 1.35,  lon: 103.82, tags: [26], isOrigin: false, metric: "东南亚枢纽",   region: "多语全托管发行" },
      { code: "MY", name: "马来西亚", lat: 4.21,  lon: 101.98, tags: [26], isOrigin: false, metric: "高增长市场",   region: "多币种无缝支付" },
      { code: "US", name: "美国",     lat: 39.5,  lon: -98.5,  tags: [1],  isOrigin: false, metric: "北美核心市场", region: "中日双线直达欧美" }
    ];

    const GLOBAL_RELAYS = [
      { lat:  51.2, lon:  10.4 },
      { lat: -25.3, lon: 133.8 },
      { lat: -12.0, lon: -51.0 }
    ];

    const STATS = [
      { value: "200+", label: "国家与地区覆盖", live: true },
      { value: "22",   label: "种语言自动本地化", live: false },
      { value: "38",   label: "种全球支付货币", live: false },
      { value: "数亿",  label: "累计全球玩家", live: false }
    ];

    const DEG = Math.PI / 180;
    const TAU = 2 * Math.PI;
    const GLOBE_OPTS = { scale: 1.36, cy: 1.55, tilt: (lat) => (lat - 55) * DEG };

    const latLonToVec3 = (lat, lon) => {
      const phi = lat * DEG;
      const lam = lon * DEG;
      return [Math.cos(phi) * Math.sin(lam), Math.sin(phi), Math.cos(phi) * Math.cos(lam)];
    };

    const WORLD_ROWS = WORLD_RLE.map((row) => {
      const arr = new Uint8Array(row[0]).fill(255);
      for (let i = 1; i < row.length; i += 3) arr.fill(row[i + 2], row[i], row[i] + row[i + 1]);
      return arr;
    });

    const sampleTag = (lat, lon) => {
      const rowIdx = Math.round((WORLD_LAT_MAX - lat) / WORLD_LAT_STEP);
      if (rowIdx < 0 || rowIdx >= WORLD_ROWS.length) return 255;
      const row = WORLD_ROWS[rowIdx];
      const col = ((Math.floor(((lon + 180) / 360) * row.length) % row.length) + row.length) % row.length;
      return row[col];
    };

    const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

    const buildArcPts = (va, vb) => {
      const omega = Math.acos(Math.min(1, Math.max(-1, va[0] * vb[0] + va[1] * vb[1] + va[2] * vb[2])));
      const sinOmega = Math.sin(omega) || 1e-6;
      const lift = 0.055 + (omega / Math.PI) * 0.25;
      const pts = [];
      for (let s = 0; s <= 56; s++) {
        const u = s / 56;
        const wa = Math.sin((1 - u) * omega) / sinOmega;
        const wb = Math.sin(u * omega) / sinOmega;
        const r = 1 + lift * Math.sin(Math.PI * u);
        pts.push([(wa * va[0] + wb * vb[0]) * r, (wa * va[1] + wb * vb[1]) * r, (wa * va[2] + wb * vb[2]) * r]);
      }
      return pts;
    };

    function createGlobe(canvas, pinNode, opts) {
      const { bounds, onPick, initial = 0, points, relays, scale = 1.36, cy = 1.55, tilt, onDraw } = opts;
      const ctx = canvas.getContext("2d");
      const ink = "24, 24, 27";
      const brand = "82, 82, 91";

      const markedSet = new Set();
      points.forEach((p) => p.tags.forEach((t) => markedSet.add(t)));

      const dots = (() => {
        const xs = [], ys = [], zs = [], tags = [];
        const latMin = WORLD_LAT_MAX - (WORLD_ROWS.length - 1) * WORLD_LAT_STEP;
        for (let row = 0, lat = WORLD_LAT_MAX; lat >= latMin; row++, lat -= 0.9) {
          const count = Math.max(3, Math.round((360 * Math.cos(lat * DEG)) / 0.9));
          for (let col = 0; col < count; col++) {
            const lon = -180 + ((col + 0.5) * 360) / count;
            const tag = sampleTag(lat, lon);
            if (tag === 255 && (row % 2 || col % 2)) continue;
            const [x, y, z] = latLonToVec3(lat, lon);
            xs.push(x); ys.push(y); zs.push(z); tags.push(tag);
          }
        }
        return { xs: Float32Array.from(xs), ys: Float32Array.from(ys), zs: Float32Array.from(zs), tags: Uint8Array.from(tags) };
      })();

      const pointVecs = points.map((p) => latLonToVec3(p.lat, p.lon));
      const relayVecs = relays.map((r) => latLonToVec3(r.lat, r.lon));
      const originVec = pointVecs[0];
      const jpVec = pointVecs[1];
      const usIdx = points.length - 1;
      const arcLinks = [
        ...points.slice(1).map((_p, i) => ({ a: 0, b: i + 1, primary: true, pts: buildArcPts(originVec, pointVecs[i + 1]) })),
        // Trans-Pacific branch from Japan -> US (so both China & Japan branch to US)
        { a: 1, b: usIdx, primary: true, pts: buildArcPts(jpVec, pointVecs[usIdx]) },
        ...relayVecs.map((rv) => ({ a: 0, b: -1, primary: false, pts: buildArcPts(originVec, rv) }))
      ];

      const tiltFn = tilt ?? ((lat) => (12 + 0.42 * lat) * DEG);
      let width = 0, height = 0, radius = 0, dpr = 1;
      let yaw = -points[initial].lon * DEG;
      let pitch = tiltFn(points[initial].lat);
      let activeIdx = initial, prevIdx = -1, highlightT0 = -Infinity;
      let tween = null, velocity = 0, drag = null, lastInteractAt = -Infinity, hoverIdx = -1;
      let pinSide = "r", minPinX = 0, maxPinX = 0;
      let running = false, rafId = 0, lastFrameAt = 0, avgFrameMs = 0;
      let cosY = 1, sinY = 0, cosP = 1, sinP = 0;

      const rotate = (x, y, z) => {
        const rx = x * cosY + z * sinY;
        const rz = z * cosY - x * sinY;
        return [rx, y * cosP - rz * sinP, y * sinP + rz * cosP];
      };
      const project = (x, y) => [width / 2 + x * radius, height * cy - y * radius];

      function draw(now) {
        if (!width) return;
        cosY = Math.cos(yaw); sinY = Math.sin(yaw); cosP = Math.cos(pitch); sinP = Math.sin(pitch);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, width, height);

        const orbCx = width / 2, orbCy = height * cy;
        const orbGrad = ctx.createRadialGradient(orbCx, orbCy - radius * 0.42, radius * 0.08, orbCx, orbCy, radius);
        orbGrad.addColorStop(0, "rgba(255, 255, 255, 0.88)");
        orbGrad.addColorStop(0.72, "rgba(242, 242, 246, 0.58)");
        orbGrad.addColorStop(1, "rgba(218, 218, 224, 0.45)");
        ctx.fillStyle = orbGrad;
        ctx.beginPath();
        ctx.arc(orbCx, orbCy, radius, 0, TAU);
        ctx.fill();

        const activeTags = new Set(points[activeIdx].tags);
        const prevTags = prevIdx >= 0 ? new Set(points[prevIdx].tags) : null;
        const hi = easeInOutCubic(Math.min(1, (now - highlightT0) / 600));
        const buckets = Array.from({ length: 30 }, () => new Path2D());
        const { xs, ys, zs, tags } = dots;

        for (let i = 0; i < xs.length; i++) {
          const [rx, ry, rz] = rotate(xs[i], ys[i], zs[i]);
          if (rz <= 0.02) continue;
          const bin = Math.min(5, Math.floor(6 * rz));
          const depth = (bin + 0.5) / 6;
          const tag = tags[i];
          const cat = tag === 255 ? 0 : activeTags.has(tag) ? 3 : prevTags && prevTags.has(tag) && hi < 1 ? 4 : markedSet.has(tag) ? 2 : 1;
          const dotR = cat === 0 ? 0.45 + 0.4 * depth : 0.62 + depth + (cat === 3 ? 0.28 * hi : cat === 4 ? 0.28 * (1 - hi) : 0);
          const [sx, sy] = project(rx, ry);
          const path = buckets[6 * cat + bin];
          path.moveTo(sx + dotR, sy);
          path.arc(sx, sy, dotR, 0, TAU);
        }

        const fillBucket = (path, color, alpha) => {
          if (alpha <= 0.002) return;
          ctx.fillStyle = `rgba(${color}, ${alpha.toFixed(3)})`;
          ctx.fill(path);
        };

        for (let bin = 0; bin < 6; bin++) {
          const depth = (bin + 0.5) / 6;
          const markedAlpha = 0.46 + 0.44 * depth;
          const activeAlpha = 0.84 + 0.16 * depth;
          fillBucket(buckets[bin], "166, 166, 174", 0.15 + 0.19 * depth);
          fillBucket(buckets[6 + bin], "110, 110, 118", 0.28 + 0.42 * depth);
          fillBucket(buckets[12 + bin], "68, 68, 76", markedAlpha);
          fillBucket(buckets[18 + bin], "68, 68, 76", markedAlpha * (1 - hi));
          fillBucket(buckets[18 + bin], ink, activeAlpha * hi);
          fillBucket(buckets[24 + bin], "68, 68, 76", markedAlpha * hi);
          fillBucket(buckets[24 + bin], ink, activeAlpha * (1 - hi));
        }

        ctx.lineCap = "round";
        arcLinks.forEach((link, idx) => {
          const isConnected = activeIdx === 0 || link.b === activeIdx || (activeIdx === 1 && link.a === 1);
          const projected = link.pts.map(([x, y, z]) => {
            const [rx, ry, rz] = rotate(x, y, z);
            return { s: project(rx, ry), on: rz > 0 || rx * rx + ry * ry > 1 };
          });
          const visible = projected.filter((pt) => pt.on);
          if (visible.length < 2) return;

          const start = visible[0].s, end = visible[visible.length - 1].s;
          const grad = ctx.createLinearGradient(start[0], start[1], end[0], end[1]);
          const baseBoost = link.primary ? 1 : 0.72;
          grad.addColorStop(0, `rgba(${ink}, ${(isConnected ? 0.5 : 0.2) * baseBoost})`);
          grad.addColorStop(0.55, `rgba(${brand}, ${(isConnected ? 0.6 : 0.24) * baseBoost})`);
          grad.addColorStop(1, `rgba(${brand}, ${(isConnected ? 0.34 : 0.12) * baseBoost})`);
          ctx.strokeStyle = grad;
          ctx.lineWidth = isConnected ? (link.primary ? 1.15 : 0.9) : 0.7;
          ctx.beginPath();
          let drawing = false;
          for (const pt of projected) {
            if (!pt.on) { drawing = false; continue; }
            if (drawing) ctx.lineTo(pt.s[0], pt.s[1]);
            else ctx.moveTo(pt.s[0], pt.s[1]);
            drawing = true;
          }
          ctx.stroke();

          if (prefersReduced) return;
          const head = (((now / (3000 + 280 * idx)) + 0.29 * idx) % 1) * 74;
          const interp = (t) => {
            const i0 = Math.max(0, Math.min(55, Math.floor(t)));
            const frac = Math.max(0, Math.min(1, t - i0));
            const p0 = projected[i0].s, p1 = projected[i0 + 1].s;
            return [p0[0] + (p1[0] - p0[0]) * frac, p0[1] + (p1[1] - p0[1]) * frac];
          };
          const tailStart = Math.max(0, head - 18), tailEnd = Math.min(56, head);
          for (let seg = Math.floor(tailStart); seg < tailEnd; seg++) {
            if (!projected[seg].on || !projected[seg + 1].on) continue;
            const s0 = Math.max(seg, tailStart), s1 = Math.min(seg + 1, tailEnd);
            const intensity = 1 - (head - s1) / 18;
            const [x0, y0] = interp(s0), [x1, y1] = interp(s1);
            ctx.strokeStyle = `rgba(${ink}, ${(intensity * (isConnected ? 0.85 : 0.42) * baseBoost).toFixed(3)})`;
            ctx.lineWidth = 0.75 + intensity * (isConnected ? 1.05 : 0.55);
            ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
          }
          if (head <= 56) {
            const segIdx = Math.min(55, Math.floor(head));
            if (projected[segIdx].on && projected[segIdx + 1].on) {
              const [hx, hy] = interp(head);
              ctx.fillStyle = `rgb(${ink})`;
              ctx.beginPath(); ctx.arc(hx, hy, isConnected ? 2.1 : 1.35, 0, TAU); ctx.fill();
            }
          }
        });

        relayVecs.forEach(([x, y, z]) => {
          const [rx, ry, rz] = rotate(x, y, z);
          if (rz <= 0.08) return;
          const [sx, sy] = project(rx, ry);
          ctx.globalAlpha = Math.min(0.65, rz / 0.35);
          ctx.fillStyle = "#ffffff";
          ctx.beginPath(); ctx.arc(sx, sy, 3.2, 0, TAU); ctx.fill();
          ctx.fillStyle = "rgba(82, 82, 91, 0.75)";
          ctx.beginPath(); ctx.arc(sx, sy, 1.9, 0, TAU); ctx.fill();
          ctx.globalAlpha = 1;
        });

        let pinVisible = false;
        pointVecs.forEach(([x, y, z], idx) => {
          const [rx, ry, rz] = rotate(x, y, z);
          if (rz <= 0.05) return;
          const [sx, sy] = project(rx, ry);
          const isActive = idx === activeIdx;
          const isOrigin = idx === 0;
          ctx.globalAlpha = Math.min(1, rz / 0.3);

          if ((isActive || isOrigin) && !prefersReduced) {
            const phase = ((now + (isOrigin ? 0 : 900)) % 2200) / 2200;
            ctx.strokeStyle = isActive
              ? `rgba(155, 182, 0, ${(0.58 * (1 - phase)).toFixed(3)})`
              : `rgba(${ink}, ${(0.24 * (1 - phase)).toFixed(3)})`;
            ctx.lineWidth = isActive ? 1.4 : 1;
            ctx.beginPath(); ctx.arc(sx, sy, 5 + 17 * phase, 0, TAU); ctx.stroke();
          }

          const isEnlarged = isActive || idx === hoverIdx || isOrigin;
          ctx.fillStyle = "#ffffff";
          ctx.beginPath(); ctx.arc(sx, sy, isActive || idx === hoverIdx ? 6.4 : isOrigin ? 5.6 : 4.8, 0, TAU); ctx.fill();
          ctx.strokeStyle = `rgba(${ink}, ${isEnlarged ? 0.55 : 0.28})`;
          ctx.lineWidth = 1;
          ctx.stroke();

          ctx.fillStyle = `rgb(${isEnlarged ? ink : "104, 104, 112"})`;
          ctx.beginPath(); ctx.arc(sx, sy, isActive || idx === hoverIdx ? 3.8 : isOrigin ? 3.3 : 2.8, 0, TAU); ctx.fill();

          if (isActive && rz > 0.18) {
            const cardW = pinNode.firstElementChild?.offsetWidth ?? 176;
            const fitsRight = sx + 36 + cardW < maxPinX;
            const fitsLeft = sx - 36 - cardW > minPinX;
            if ((pinSide === "r" ? !fitsRight && fitsLeft : !fitsLeft && fitsRight)) pinSide = pinSide === "r" ? "l" : "r";
            const onLeft = pinSide === "l";
            const elbowX = sx + (onLeft ? -36 : 36);
            const cardX = Math.max(minPinX, Math.min(maxPinX - cardW, onLeft ? elbowX - cardW : elbowX));
            const cardY = sy - 36;
            ctx.strokeStyle = `rgba(${ink}, 0.42)`;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(sx + (onLeft ? -5 : 5), sy - 5); ctx.lineTo(elbowX, cardY); ctx.stroke();
            pinNode.style.transform = `translate(${cardX.toFixed(1)}px, ${cardY.toFixed(1)}px)`;
            pinVisible = true;
          }
          ctx.globalAlpha = 1;
        });

        if (pinVisible) pinNode.dataset.shown = "";
        else delete pinNode.dataset.shown;
        if (onDraw) onDraw(ctx, now, width, height, radius);
      }

      const step = (dt) => {
        if (drag) return;
        if (tween) {
          const progress = Math.max(0, Math.min(1, (performance.now() - tween.t0) / tween.dur));
          const eased = easeInOutCubic(progress);
          yaw = tween.y0 + tween.dy * eased;
          pitch = tween.p0 + tween.dp * eased;
          if (progress === 1) tween = null;
          return;
        }
        yaw += velocity * dt;
        velocity *= Math.exp(-3.2 * dt);
        if (!prefersReduced) yaw -= 0.024 * dt;
      };

      const tick = (now) => {
        if (tween || drag || Math.abs(velocity) > 0.02 || avgFrameMs < 6 || now - lastFrameAt >= 32) {
          const dt = Math.min(0.05, (now - lastFrameAt) / 1000);
          lastFrameAt = now;
          step(dt);
          const t0 = performance.now();
          draw(now);
          avgFrameMs = 0.9 * avgFrameMs + (performance.now() - t0) * 0.1;
        }
        rafId = running ? requestAnimationFrame(tick) : 0;
      };

      const hitTestPin = (clientX, clientY) => {
        const rect = canvas.getBoundingClientRect();
        const px = clientX - rect.left, py = clientY - rect.top;
        let bestIdx = -1, bestDist2 = 324;
        pointVecs.forEach(([x, y, z], idx) => {
          const [rx, ry, rz] = rotate(x, y, z);
          if (rz <= 0.1) return;
          const [sx, sy] = project(rx, ry);
          const d2 = (sx - px) ** 2 + (sy - py) ** 2;
          if (d2 < bestDist2) { bestDist2 = d2; bestIdx = idx; }
        });
        return bestIdx;
      };

      canvas.addEventListener("pointerdown", (e) => {
        if (e.button !== 0) return;
        drag = { x: e.clientX, t: e.timeStamp, moved: 0 };
        tween = null; velocity = 0;
        canvas.setPointerCapture(e.pointerId);
        canvas.dataset.dragging = "";
      });
      canvas.addEventListener("pointermove", (e) => {
        if (!drag) {
          const hit = hitTestPin(e.clientX, e.clientY);
          if (hit !== hoverIdx) {
            hoverIdx = hit;
            if (hit >= 0) canvas.dataset.pin = "";
            else delete canvas.dataset.pin;
            if (!running) draw(performance.now());
          }
          return;
        }
        const dx = e.clientX - drag.x;
        const dt = Math.max(16, e.timeStamp - drag.t) / 1000;
        const dYaw = dx / (radius || 1);
        yaw += dYaw;
        velocity = Math.max(-5, Math.min(5, 0.6 * velocity + (dYaw / dt) * 0.4));
        drag.moved += Math.abs(dx); drag.x = e.clientX; drag.t = e.timeStamp;
        lastInteractAt = performance.now();
        if (!running) draw(performance.now());
      });
      const endDrag = (e) => {
        if (!drag) return;
        const wasClick = drag.moved < 4;
        if (e.timeStamp - drag.t > 80) velocity = 0;
        drag = null; delete canvas.dataset.dragging;
        lastInteractAt = performance.now();
        if (wasClick) {
          velocity = 0;
          const hit = hitTestPin(e.clientX, e.clientY);
          if (hit >= 0 && onPick) onPick(hit);
        }
      };
      canvas.addEventListener("pointerup", endDrag);
      canvas.addEventListener("pointercancel", endDrag);
      canvas.addEventListener("pointerleave", () => {
        if (hoverIdx < 0) return;
        hoverIdx = -1; delete canvas.dataset.pin;
      });

      const ro = new ResizeObserver(() => {
        const rect = canvas.getBoundingClientRect();
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = rect.width; height = rect.height;
        radius = Math.min(width, height) * scale;
        const bRect = bounds.getBoundingClientRect();
        minPinX = bRect.left - rect.left + 12;
        maxPinX = bRect.right - rect.left - 12;
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        draw(performance.now());
      });
      ro.observe(canvas);
      ro.observe(bounds);

      return {
        focus(idx, focusOpts) {
          if (idx !== activeIdx) { prevIdx = activeIdx; highlightT0 = performance.now(); }
          activeIdx = idx; pinSide = "r";
          const pt = points[idx];
          const targetYaw = -pt.lon * DEG, targetPitch = tiltFn(pt.lat);
          if (focusOpts && focusOpts.from !== undefined) yaw = targetYaw + focusOpts.from;
          if (prefersReduced) { yaw = targetYaw; pitch = targetPitch; tween = null; draw(performance.now()); return; }
          const dy = (((targetYaw - yaw + Math.PI) % TAU) + TAU) % TAU - Math.PI;
          velocity = 0;
          tween = { y0: yaw, dy, p0: pitch, dp: targetPitch - pitch, t0: performance.now(), dur: 900 + (Math.abs(dy) / Math.PI) * 700 };
          if (!running) draw(performance.now());
        },
        setRunning(next) {
          if (next === running) return;
          running = next;
          if (next) { lastFrameAt = performance.now(); rafId = requestAnimationFrame(tick); }
          else if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
        },
        busy() { return Boolean(drag) || performance.now() - lastInteractAt < 5000; }
      };
    }

    let activeCountry = 0, chipHovering = false, hasEntered = false, isVisible = false, cycleTimer = 0;
    const rimRGB = "56, 56, 64";

    const chipButtons = [];
    COUNTRIES.forEach((country, idx) => {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip-btn";
      if (idx === 0) btn.setAttribute("aria-current", "true");
      const originBadge = country.isOrigin ? `<span class="chip-origin-tag">源头</span>` : "";
      btn.innerHTML = `<img src="${FLAG_URIS[country.code]}" alt="" width="20" height="20" class="chip-flag" /><span>${country.name}</span>${originBadge}`;
      const onSelect = () => { chipHovering = true; setActiveCountry(idx); };
      const onRelease = () => { chipHovering = false; };
      btn.addEventListener("pointerenter", onSelect);
      btn.addEventListener("pointerleave", onRelease);
      btn.addEventListener("focus", onSelect);
      btn.addEventListener("blur", onRelease);
      btn.addEventListener("click", () => setActiveCountry(idx));
      chipButtons.push(btn);
      li.appendChild(btn);
      chipsEl.appendChild(li);
    });

    const renderPinCard = (idx) => {
      const c = COUNTRIES[idx];
      pinEl.innerHTML = `<span class="pin-card"><span class="pin-city"><img src="${FLAG_URIS[c.code]}" alt="" width="14" height="14" class="chip-flag" />${c.name}</span><span class="pin-meta"><b>${c.metric}</b> · ${c.region}</span></span>`;
    };

    const odoStrips = [];
    STATS.forEach((stat) => {
      const wrap = document.createElement("div");
      wrap.className = stat.live ? "stat-item stat-live" : "stat-item";
      const dt = document.createElement("dt");
      dt.className = "stat-label";
      if (stat.live) dt.innerHTML = `<span class="live-dot" aria-hidden="true"></span>${stat.label}`;
      else dt.textContent = stat.label;
      const dd = document.createElement("dd");
      dd.className = "stat-value";
      const odo = document.createElement("span");
      odo.className = "odo";
      const sr = document.createElement("span");
      sr.className = "sr-only";
      sr.textContent = stat.value;
      odo.appendChild(sr);
      [...stat.value].forEach((ch, idx) => {
        if (/\d/.test(ch)) {
          const dw = document.createElement("span");
          dw.className = "odo-digit"; dw.setAttribute("aria-hidden", "true");
          const strip = document.createElement("span");
          strip.className = "odo-strip";
          strip.style.setProperty("--d", prefersReduced ? ch : "0");
          strip.style.setProperty("--k", String(idx));
          strip.dataset.target = ch;
          strip.innerHTML = "<span>0</span><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span><span>9</span>";
          odoStrips.push(strip);
          dw.appendChild(strip); odo.appendChild(dw);
        } else {
          const charEl = document.createElement("span");
          charEl.setAttribute("aria-hidden", "true");
          charEl.textContent = ch === " " ? "\u00a0" : ch;
          odo.appendChild(charEl);
        }
      });
      dd.appendChild(odo); wrap.appendChild(dt); wrap.appendChild(dd); statsEl.appendChild(wrap);
    });

    const activateOdometers = () => odoStrips.forEach((s) => s.style.setProperty("--d", s.dataset.target));
    renderPinCard(activeCountry);

    const globe = createGlobe(canvasEl, pinEl, {
      bounds: stageEl,
      initial: activeCountry,
      points: COUNTRIES.map((c) => ({ lat: c.lat, lon: c.lon, tags: c.tags })),
      relays: GLOBAL_RELAYS,
      ...GLOBE_OPTS,
      onDraw: (ctx, _now, w, h, r) => {
        const cx = w / 2, cyPos = h * GLOBE_OPTS.cy;
        const grad = ctx.createRadialGradient(cx, cyPos, 0.96 * r, cx, cyPos, 1.09 * r);
        grad.addColorStop(0, `rgba(${rimRGB}, 0)`);
        grad.addColorStop(0.32, `rgba(${rimRGB}, 0.1)`);
        grad.addColorStop(1, `rgba(${rimRGB}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath(); ctx.arc(cx, cyPos, 1.09 * r, 0, TAU); ctx.fill();
        ctx.strokeStyle = `rgba(${rimRGB}, 0.28)`;
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(cx, cyPos, r, 0, TAU); ctx.stroke();
      },
      onPick: (idx) => setActiveCountry(idx)
    });

    function setActiveCountry(idx) {
      if (idx === activeCountry && hasEntered) return;
      activeCountry = idx;
      chipButtons.forEach((btn, i) => {
        if (i === idx) btn.setAttribute("aria-current", "true");
        else btn.removeAttribute("aria-current");
      });
      renderPinCard(idx);
      if (hasEntered) globe.focus(idx);
    }

    const startAutoCycle = () => {
      clearInterval(cycleTimer);
      if (prefersReduced) return;
      cycleTimer = window.setInterval(() => {
        if (!isVisible || chipHovering || globe.busy()) return;
        setActiveCountry((activeCountry + 1) % COUNTRIES.length);
      }, 4200);
    };

    const globeIo = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting;
        isVisible = visible;
        globe.setRunning(visible);
        if (visible && !hasEntered) {
          hasEntered = true;
          hzRoot.dataset.seen = "";
          globe.focus(activeCountry, { from: 0.9 });
          window.setTimeout(activateOdometers, 250);
          startAutoCycle();
        }
      },
      { rootMargin: "0px 0px -10% 0px" }
    );
    globeIo.observe(stageEl);

    document.addEventListener("visibilitychange", () => {
      globe.setRunning(isVisible && !document.hidden);
    });
  })();

  /* Auto-scale live miniature deliverable iframes (1280x800 -> card box) */
  const miniFrameBoxes = Array.from(document.querySelectorAll("[data-mini-frame]"));
  const updateMiniFrames = () => {
    miniFrameBoxes.forEach((box) => {
      const iframe = box.querySelector(".deliv-iframe");
      if (!iframe) return;
      const scale = box.clientWidth / 1280;
      if (scale > 0) iframe.style.transform = `scale(${scale.toFixed(5)})`;
    });
  };
  if (miniFrameBoxes.length && "ResizeObserver" in window) {
    const ro = new ResizeObserver(updateMiniFrames);
    miniFrameBoxes.forEach((b) => ro.observe(b));
  }
  window.addEventListener("resize", updateMiniFrames);
  requestAnimationFrame(updateMiniFrames);

  /* ------------------------------------------------------------------------
     2. Sticky Mission Illumination + Scroll Portals
     ------------------------------------------------------------------------ */
  const updateHeroParallax = () => {};

  const missionSec = document.getElementById("mission");
  const missionEnEl = document.getElementById("missionScrubEn");
  const scrubUnits = [];

  if (missionEnEl) {
    const raw = (missionEnEl.dataset.scrubText || missionEnEl.textContent || "").trim();
    const tokens = raw.split(/(\s+)/);
    missionEnEl.innerHTML = "";
    tokens.forEach((token) => {
      if (/^\s+$/.test(token)) {
        missionEnEl.appendChild(document.createTextNode(token));
        return;
      }
      const wordWrap = document.createElement("span");
      wordWrap.className = "scrub-word";
      Array.from(token).forEach((ch) => {
        const span = document.createElement("span");
        const pool = cipherPoolFor(ch);
        span.className = prefersReduced ? "scrub-unit is-lit" : "scrub-unit is-hidden";
        span.textContent = ch;
        wordWrap.appendChild(span);
        scrubUnits.push({ el: span, target: ch, pool, glyph: ch });
      });
      missionEnEl.appendChild(wordWrap);
    });
  }

  let lastLitCount = -1;
  const updateMissionScrub = () => {
    if (!missionSec || scrubUnits.length === 0) return;
    if (prefersReduced) {
      if (lastLitCount !== scrubUnits.length) {
        scrubUnits.forEach((u) => {
          u.el.textContent = u.target;
          u.el.className = "scrub-unit is-lit";
        });
        lastLitCount = scrubUnits.length;
      }
      return;
    }
    const rect = missionSec.getBoundingClientRect();
    const vh = window.innerHeight;
    if (rect.bottom < -80 || rect.top > vh + 80) return;
    const totalTravel = Math.max(1, rect.height - vh * 0.65);
    const progress = Math.max(0, Math.min(1, (vh * 0.25 - rect.top) / totalTravel));
    const litCount = Math.round(progress * scrubUnits.length);
    if (litCount === lastLitCount) return;
    lastLitCount = litCount;

    const lockWindow = 2;
    const scrambleLead = 6;
    const isComplete = litCount >= scrubUnits.length;

    for (let i = 0; i < scrubUnits.length; i++) {
      const u = scrubUnits[i];
      if (isComplete || i < litCount - lockWindow) {
        if (!u.el.classList.contains("is-lit")) {
          u.el.textContent = u.target;
          u.el.className = "scrub-unit is-lit";
        }
      } else if (i < litCount) {
        u.el.textContent = u.target;
        u.el.className = "scrub-unit is-locking";
      } else if (litCount > 0 && i < litCount + scrambleLead) {
        u.glyph = pickCipherGlyph(u.pool, u.glyph);
        u.el.textContent = u.glyph;
        u.el.className = "scrub-unit is-scrambling";
      } else {
        if (!u.el.classList.contains("is-hidden")) {
          u.el.textContent = u.target;
          u.el.className = "scrub-unit is-hidden";
        }
      }
    }
  };

  const portalStages = Array.from(document.querySelectorAll("[data-portal]"));
  const portalCache = new WeakMap();
  const updatePortals = () => {
    if (prefersReduced) return;
    const vh = window.innerHeight;
    portalStages.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < -120 || r.top > vh + 120) return;
      let enterP = (vh * 0.88 - r.top) / (vh * 0.66);
      enterP = Math.max(0, Math.min(1, enterP));
      const p = enterP;
      const pad = ((1 - p) * 3.4).toFixed(2);
      const rad = ((1 - p) * 34).toFixed(1);
      const key = `${pad}|${rad}`;
      if (portalCache.get(el) === key) return;
      portalCache.set(el, key);
      el.style.setProperty("--portal-pad", `${pad}%`);
      el.style.setProperty("--portal-rad", `${rad}px`);
    });
  };

  const topNav = document.getElementById("topNav");
  const navProgress = document.getElementById("navProgress");
  const navLinks = Array.from(document.querySelectorAll(".top-nav__link"));
  const sections = navLinks.map((l) => document.querySelector(l.getAttribute("href"))).filter(Boolean);
  const darkSections = Array.from(document.querySelectorAll('[data-nav-theme="dark"]'));

  let cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const updateMaxScroll = () => {
    cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  };
  window.addEventListener("resize", updateMaxScroll);

  let updateCraftSticky = null;

  let scrollRaf = 0;
  const runScrollFrame = () => {
    scrollRaf = 0;
    const y = window.scrollY;
    if (navProgress) {
      navProgress.style.setProperty("--scroll-p", Math.min(1, y / cachedMaxScroll).toFixed(4));
    }

    let activeId = "";
    if (y > 260) {
      for (const sec of sections) {
        if (sec.getBoundingClientRect().top <= 180) activeId = sec.id;
      }
    }
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", activeId !== "" && link.getAttribute("href") === `#${activeId}`);
    });

    if (topNav) {
      const isScrolled = y > 60;
      const inDark =
        isScrolled &&
        darkSections.some((sec) => {
          const r = sec.getBoundingClientRect();
          return r.top <= 28 && r.bottom >= 28;
        });
      topNav.classList.toggle("is-dark", inDark);
      topNav.classList.toggle("is-scrolled", isScrolled && !inDark);
    }

    updateHeroParallax(y);
    updateMissionScrub();
    updatePortals();
    if (updateCraftSticky) updateCraftSticky();
  };

  const onScroll = () => {
    if (!scrollRaf) {
      scrollRaf = requestAnimationFrame(runScrollFrame);
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", () => {
    updateMaxScroll();
    onScroll();
  });
  runScrollFrame();

  /* ------------------------------------------------------------------------
     2.5 Viewport-Aware Animation Zones + Lazy Iframe Hydration
     ------------------------------------------------------------------------ */
  const animZones = Array.from(document.querySelectorAll("[data-anim-zone]"));
  let miniTermInView = false;
  let resumeMiniTerm = null;
  let wfInView = false;
  let wfFirstDecoded = false;
  let triggerWfDecode = null;
  let syncWfAutoPlay = null;
  let globeInView = false;
  let syncGlobeAnim = null;
  let syncPillarsAutoPlay = null;
  let prdInView = false;
  let syncPrdAutoPlay = null;

  if ("IntersectionObserver" in window) {
    const zoneIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const visible = entry.isIntersecting;
          entry.target.classList.toggle("is-in-view", visible);
          if (visible) entry.target.classList.add("has-entered");
          if (entry.target.id === "engineering") {
            miniTermInView = visible;
            if (visible && resumeMiniTerm) resumeMiniTerm();
          }
          if (entry.target.id === "workflow") {
            wfInView = visible;
            if (visible && !wfFirstDecoded && triggerWfDecode) {
              wfFirstDecoded = true;
              triggerWfDecode();
            }
            if (syncWfAutoPlay) syncWfAutoPlay();
          }
          if (entry.target.id === "pillars") {
            globeInView = visible;
            if (syncGlobeAnim) syncGlobeAnim();
            if (syncPillarsAutoPlay) syncPillarsAutoPlay();
          }
          if (entry.target.id === "prd-loop") {
            prdInView = visible;
            if (syncPrdAutoPlay) syncPrdAutoPlay();
          }
        });
      },
      { threshold: 0.01, rootMargin: "120px 0px" }
    );
    animZones.forEach((z) => zoneIo.observe(z));

    const lazyIframes = Array.from(document.querySelectorAll("iframe[data-src]"));
    if (lazyIframes.length) {
      const iframeIo = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const ifr = entry.target;
            if (ifr.dataset.src && !ifr.getAttribute("src")) {
              ifr.src = ifr.dataset.src;
            }
            iframeIo.unobserve(ifr);
          });
        },
        { rootMargin: "320px 0px" }
      );
      lazyIframes.forEach((ifr) => iframeIo.observe(ifr));
    }
  } else {
    animZones.forEach((z) => z.classList.add("is-in-view"));
    miniTermInView = true;
  }

  /* ------------------------------------------------------------------------
     3. IntersectionObserver Kinetic Entrances
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll(".reveal, .reveal-stage");
  if ("IntersectionObserver" in window && !prefersReduced) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -36px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ------------------------------------------------------------------------
     4. 4-Stage AI Workflow Circuit + Gestalt Boards + Full Prompts
     ------------------------------------------------------------------------ */
  const wfStages = [
    {
      file: "prompts/01-competitive-research.md",
      role: "角色：产品设计师 · 竞品收集与重点归纳",
      out: "产出：5 大页面设计支柱 ✓",
      code: `# Role & Context
我是一名产品设计师，正在筹备「G123 开发者平台（面向中国游戏开发者的全球 H5 发行平台）」。
请先完整阅读我提供的业务背景、现有官网链接（G123.JP / CTW）与目标用户画像。

# Research Scope
请横向检索并分析以下 8 个直接与间接竞品：
1. Xbox Developer   2. Steamworks        3. WeGame 开发者
4. Epic Dev         5. TapTap 开发者     6. Ubisoft
7. PlayStation Partners                  8. Microsoft Game Dev

# Analysis Dimensions
1. 价值主张与首屏叙事：如何在 5 秒内说服开发者入驻？
2. 信任背书与数据呈现：流量规模、全球覆盖、分成模式与成功案例的展示顺序
3. 接入成本与工具表达：SDK、文档与自动化开发工具如何降低技术心理门槛
4. 转化路径设计：顶部导航深度、CTA 措辞以及入驻表单长短
5. 信息架构共性与差异：整理为可对照的模块矩阵

# Output & Guardrails
- 先不要直接输出线框或视觉方案，先完成结构化对比分析
- 每条设计结论必须附带明确竞品依据，并收敛出 5 条指导首版架构的设计重点
- 若目标市场或分成边界存在缺失，请先列出问题向我追问确认。`,
      note: "通过“禁止直接给方案 + 结论带依据 + 缺失先追问”三重约束，避免 AI 输出空泛模板。",
    },
    {
      file: "prompts/02-prd-visual-qa.md",
      role: "角色：产品设计师 · PRD 定义与低保真 Visual QA",
      out: "产出：6 项核心架构收敛 ✓",
      code: `# Phase A · 基于调研生成首版 PRD 与 0~1 可滚动原型
基于确认的 5 条核心设计重点，完成「G123 开发者平台主页」PRD 定义，并立即生成一份无装饰的单页可滚动 HTML 原型，用于直观审阅信息密度与叙事节奏。

# Phase B · Visual QA 定点修正指令
审阅 0~1 原型后，请严格按以下模块顺序重构：
1. 全局 Header + 4 Tab 居中（首页 / G123 / 文档 / Lagent）+ 右侧开始接入 CTA
2. 沉浸式 Hero：五联动漫 IP 视觉突出「让你的游戏走向全球」
3. 庞大用户体量：删去待定注释，直出 4 组数据（200+ 地区 / 22 语言 / 38 货币 / 数亿玩家）
4. 为什么开发者选择 G123：升级为即点即玩、全球分发、数据分析三张视觉特性卡
5. AI 驱动自动化接入：用 30s 三阶段拟真终端替代静态列表，强调「数周 → 数小时」
6. 热门上线游戏：实装三行交错正版动漫 IP 封面跑马灯
7. 3 步接入平台：收束为「商务签约 → 接入平台 → 全球上线」一体面板。`,
      note: "先渲染无修饰的 0~1 可滚动网页具象化，再用结构化指令定点标注“精简 / 增加 / 替换”，修改命中率远高于零散对话。",
    },
    {
      file: "prompts/03-design-md-lovart.md",
      role: "角色：视觉设计师 · 双官网 Design.md 与 Lovart 重绘",
      out: "产出：风格 1 + 3 五联定稿 ✓",
      code: `# Phase A · 提炼双官网 Design.md（替代读取庞大 Figma 组件库）
分别提取 G123.JP（#E3FF34 品牌高光 + 4px/8px 栅格）与 CTW.inc（#010101 暗黑基底 + 玻璃层级 + Inter 排版）的设计 Token，覆盖方向、色彩、字号、卡片、按钮、间距、圆角与渐晕 8 个维度。

# Phase B · Lovart 首屏 IP 素材去噪与五联组合
1. 单图重绘：剥离原始游戏海报中的活动 Logo 与杂乱文字，统一高质感暗调二次元轮廓光
2. 五联斜切组合：按五联斜切比例（外侧 682px / 中央三联 900px）编排景深，中央保留暗场托起白色主标题与 #E3FF34 主按钮。`,
      note: "轻量 Design.md 大幅节省上下文 Token，配合 Lovart 重绘彻底解决原始爬取素材的杂乱问题。",
    },
    {
      file: "prompts/04-cursor-figma-mcp.md",
      role: "角色：设计工程师 · Figma MCP × Cursor 交付校准",
      out: "产出：三端页面 + 4 项动效 ✓",
      code: `# Reading Order & Fidelity
1. 先行读取根目录 Design.md（唯一视觉真源，禁止硬编码第二套样式）
2. 通过 Figma MCP 读取开发者主页、文档页、L-Agent 下载页，完整适配三端响应式断点

# Four Custom Motion Specifications
1. 五联首屏入场：中心面板先亮，两侧间隔 300ms 依次淡入
2. 核心优势三卡：赋予 float(5.5s) / sway(6s) / drift(9s) 三套错峰呼吸曲线，悬停暂停
3. 拟真 AI 终端：模拟真人敲击节奏演播 l-agent onboard 三步流水线，固定高度自动上推裁切旧行
4. 三行 IP 跑马灯：两侧边缘渐隐羽化，一三行向右、二行向左匀速循环

# Guardrails
若节点信息缺失或与约束冲突，必须先追问设计师；编码完成后在 Cursor Design Mode 逐帧校准。`,
      note: "将动效写成具象可感知的节奏规范，再由设计师在 Cursor Design Mode 亲自闭环最后一公里视觉走查。",
    },
  ];

  const wfNodes = document.querySelectorAll("#wfTabs .wf-node");
  const wfPanes = document.querySelectorAll("[data-wf-pane]");
  const wfFileEl = document.getElementById("wfWindowFile");
  const wfRoleEl = document.getElementById("wfWindowRole");
  const wfOutEl = document.getElementById("wfVisualOut");
  const wfCodeEl = document.getElementById("wfWindowCode");
  const wfNoteEl = document.getElementById("wfStageNote");
  const wfCopyBtn = document.getElementById("wfCopyBtn");

  let wfCurrentIdx = 0;
  let wfAutoTimer = 0;
  let wfHovered = false;
  const wfWorkbench = document.querySelector(".wf-workbench");

  const clearWfAuto = () => {
    if (wfAutoTimer) {
      clearInterval(wfAutoTimer);
      wfAutoTimer = 0;
    }
  };

  syncWfAutoPlay = () => {
    clearWfAuto();
    if (!wfInView || wfHovered || prefersReduced) return;
    wfAutoTimer = setInterval(() => {
      renderWfStage((wfCurrentIdx + 1) % wfStages.length);
    }, 5000);
  };

  const renderWfStage = (idx) => {
    wfCurrentIdx = idx;
    const s = wfStages[idx] || wfStages[0];
    wfNodes.forEach((b, i) => {
      const active = i === idx;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });
    wfPanes.forEach((p) => {
      const isMatch = Number(p.dataset.wfPane) === idx;
      p.classList.toggle("is-active", isMatch);
      if (isMatch) {
        const scene = p.querySelector(".wf-scene");
        if (scene) {
          scene.style.display = "none";
          void scene.offsetWidth;
          scene.style.display = "";
        }
      }
    });
    if (wfFileEl) decodePlainText(wfFileEl, s.file, { duration: 320, lead: 6 });
    if (wfRoleEl) decodePlainText(wfRoleEl, s.role, { duration: 360, lead: 6 });
    if (wfOutEl) decodePlainText(wfOutEl, s.out, { duration: 340, lead: 5, delay: 40 });
    if (wfCodeEl) {
      wfCodeEl.scrollTop = 0;
      decodePlainText(wfCodeEl, s.code, { duration: 540, lead: 24, startEmpty: true });
    }
    if (wfNoteEl) decodePlainText(wfNoteEl, s.note, { duration: 440, lead: 8, delay: 70 });
  };

  wfNodes.forEach((btn) => {
    btn.addEventListener("click", () => {
      renderWfStage(Number(btn.dataset.wf));
      syncWfAutoPlay();
    });
  });

  if (wfWorkbench) {
    wfWorkbench.addEventListener("mouseenter", () => {
      wfHovered = true;
      clearWfAuto();
    });
    wfWorkbench.addEventListener("mouseleave", () => {
      wfHovered = false;
      syncWfAutoPlay();
    });
  }

  if (wfCopyBtn && wfCodeEl) {
    wfCopyBtn.addEventListener("click", async () => {
      try {
        const rawPrompt = (wfStages[wfCurrentIdx] && wfStages[wfCurrentIdx].code) || wfCodeEl.textContent;
        await navigator.clipboard.writeText(rawPrompt.trim());
        wfCopyBtn.textContent = "已复制 ✓";
        setTimeout(() => (wfCopyBtn.textContent = "复制 Prompt"), 1600);
      } catch {
        wfCopyBtn.textContent = "请手动复制";
      }
    });
  }
  triggerWfDecode = () => renderWfStage(wfCurrentIdx);
  renderWfStage(0);

  /* ------------------------------------------------------------------------
     5. Five Pillars Visual Kinetic Accordion + 3s Auto-Carousel (No Progress Bar)
     ------------------------------------------------------------------------ */
  const pillarAcc = document.getElementById("strategyAccordion");
  const pillarCols = Array.from(document.querySelectorAll("#strategyAccordion .pillar-col"));
  let pillarIdx = 0;
  let pillarAutoTimer = 0;
  let pillarHovered = false;

  const activatePillar = (idx) => {
    if (!pillarCols.length) return;
    const nextIdx = ((idx % pillarCols.length) + pillarCols.length) % pillarCols.length;
    const changed = nextIdx !== pillarIdx;
    pillarIdx = nextIdx;
    pillarCols.forEach((c, i) => c.classList.toggle("is-expanded", i === pillarIdx));

    if (changed && !prefersReduced) {
      const activeCol = pillarCols[pillarIdx];
      if (!activeCol) return;
      const titleEl = activeCol.querySelector(".pillar-col__title");
      const detailEl = activeCol.querySelector(".pillar-col__detail");
      if (titleEl) {
        if (!titleEl.dataset.cipherText) titleEl.dataset.cipherText = titleEl.textContent || "";
        decodePlainText(titleEl, titleEl.dataset.cipherText, { duration: 280, lead: 4 });
      }
      if (detailEl) {
        if (!detailEl.dataset.cipherText) detailEl.dataset.cipherText = detailEl.textContent || "";
        decodePlainText(detailEl, detailEl.dataset.cipherText, { duration: 380, lead: 8, startEmpty: true, delay: 40 });
      }
      activeCol.querySelectorAll(".p-stat-cell strong").forEach((st, sIdx) => {
        if (!st.dataset.cipherText) st.dataset.cipherText = st.textContent || "";
        decodePlainText(st, st.dataset.cipherText, { duration: 300, lead: 4, delay: sIdx * 45 });
      });
    }
  };

  const clearPillarAuto = () => {
    if (pillarAutoTimer) {
      clearInterval(pillarAutoTimer);
      pillarAutoTimer = 0;
    }
  };

  syncPillarsAutoPlay = () => {
    clearPillarAuto();
    if (!globeInView || pillarHovered || prefersReduced || !pillarCols.length) return;
    pillarAutoTimer = setInterval(() => {
      activatePillar(pillarIdx + 1);
    }, 3000);
  };

  pillarCols.forEach((col, i) => {
    col.addEventListener("click", () => {
      activatePillar(i);
      syncPillarsAutoPlay();
    });
    col.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activatePillar(i);
        syncPillarsAutoPlay();
      }
    });
    col.addEventListener("mouseenter", () => {
      if (window.innerWidth > 1024) activatePillar(i);
    });
  });

  if (pillarAcc) {
    pillarAcc.addEventListener("mouseenter", () => {
      pillarHovered = true;
      clearPillarAuto();
    });
    pillarAcc.addEventListener("mouseleave", () => {
      pillarHovered = false;
      syncPillarsAutoPlay();
    });
  }

  /* ------------------------------------------------------------------------
     5.5 Pillar 04: Rotating 3D Dotted Globe + Animated Global Connection Arcs
     ------------------------------------------------------------------------ */
  const globeCanvas = document.getElementById("pillarGlobeCanvas");
  if (globeCanvas && globeCanvas.getContext) {
    const ctx = globeCanvas.getContext("2d");
    const pillarCard = globeCanvas.closest(".pillar-col");
    const W = 280;
    const H = 280;
    const CX = W / 2;
    const CY = H / 2;
    const R = 104;
    const TILT = 0.28;
    const cosTilt = Math.cos(TILT);
    const sinTilt = Math.sin(TILT);

    // Fibonacci sphere lattice (220 evenly distributed 3D surface points)
    const dots = [];
    const N = 220;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const radAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const x = Math.cos(theta) * radAtY;
      const z = Math.sin(theta) * radAtY;
      // Subtle landmass clustering modulation
      const wave =
        Math.sin(theta * 2.4 + y * 3.1) * Math.cos(y * 4.2 - theta * 1.3);
      dots.push({ x, y, z, land: wave > -0.18 });
    }

    const latLngToVec = (latDeg, lngDeg) => {
      const lat = (latDeg * Math.PI) / 180;
      const lng = (lngDeg * Math.PI) / 180;
      return {
        x: Math.cos(lat) * Math.cos(lng),
        y: -Math.sin(lat),
        z: Math.cos(lat) * Math.sin(lng),
      };
    };

    // Hub: China/East Asia -> Global Publishing Destinations
    const hubOrigin = latLngToVec(31, 121);
    const targets = [
      { vec: latLngToVec(35.6, 139.7), lime: true, phase: 0.0 },   // Tokyo
      { vec: latLngToVec(48.8, 2.3), lime: false, phase: 0.22 },   // Europe
      { vec: latLngToVec(37.7, -122.4), lime: true, phase: 0.45 }, // North America
      { vec: latLngToVec(1.3, 103.8), lime: false, phase: 0.68 },  // Southeast Asia
      { vec: latLngToVec(-23.5, -46.6), lime: true, phase: 0.85 }, // South America
    ];

    const buildArcPoints = (a, b, steps = 28) => {
      const pts = [];
      const dot = Math.max(-1, Math.min(1, a.x * b.x + a.y * b.y + a.z * b.z));
      const ang = Math.acos(dot);
      const lift = 0.22 + (ang / Math.PI) * 0.26;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        let x = a.x * (1 - t) + b.x * t;
        let y = a.y * (1 - t) + b.y * t;
        let z = a.z * (1 - t) + b.z * t;
        const len = Math.hypot(x, y, z) || 1;
        const alt = 1 + Math.sin(t * Math.PI) * lift;
        pts.push({ x: (x / len) * alt, y: (y / len) * alt, z: (z / len) * alt });
      }
      return pts;
    };

    const arcs = targets.map((tg) => ({
      pts: buildArcPoints(hubOrigin, tg.vec, 30),
      target: tg.vec,
      lime: tg.lime,
      phase: tg.phase,
    }));

    const project = (p, rotY) => {
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const x1 = p.x * cosY - p.z * sinY;
      const z1 = p.x * sinY + p.z * cosY;
      const y2 = p.y * cosTilt - z1 * sinTilt;
      const z2 = p.y * sinTilt + z1 * cosTilt;
      const persp = 3.1 / (3.1 - z2 * 0.55);
      return {
        sx: CX + x1 * R * persp,
        sy: CY + y2 * R * persp,
        z: z2,
      };
    };

    let rotY = -1.65;
    let globeRaf = 0;
    let lastTs = 0;

    const drawGlobe = (ts) => {
      globeRaf = 0;
      const dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0.016;
      lastTs = ts;
      if (!prefersReduced) {
        rotY += dt * 0.34;
      }

      const isDark = pillarCard ? pillarCard.classList.contains("is-expanded") : true;
      const dotRGB = isDark ? "255,255,255" : "20,20,24";
      const ringRGB = isDark ? "255,255,255" : "20,20,24";
      const arcBaseRGB = isDark ? "255,255,255" : "24,24,27";
      const limeColor = isDark ? "#E3FF34" : "#8FA800";

      ctx.clearRect(0, 0, W, H);

      // 1. Subtle 3D Sphere Shading & Rim
      const sphereGrad = ctx.createRadialGradient(
        CX - R * 0.32,
        CY - R * 0.32,
        R * 0.08,
        CX,
        CY,
        R * 1.05
      );
      if (isDark) {
        sphereGrad.addColorStop(0, "rgba(255,255,255,0.11)");
        sphereGrad.addColorStop(0.55, "rgba(255,255,255,0.03)");
        sphereGrad.addColorStop(1, "rgba(0,0,0,0.22)");
      } else {
        sphereGrad.addColorStop(0, "rgba(20,20,24,0.02)");
        sphereGrad.addColorStop(0.65, "rgba(20,20,24,0.06)");
        sphereGrad.addColorStop(1, "rgba(20,20,24,0.14)");
      }
      ctx.beginPath();
      ctx.arc(CX, CY, R, 0, Math.PI * 2);
      ctx.fillStyle = sphereGrad;
      ctx.fill();
      ctx.strokeStyle = `rgba(${ringRGB},${isDark ? 0.16 : 0.15})`;
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // 2. Subtle Rotating Latitude Wireframe Rings
      const latRings = [-0.45, 0, 0.45];
      ctx.lineWidth = 0.85;
      latRings.forEach((latY) => {
        const ringR = Math.sqrt(1 - latY * latY);
        ctx.beginPath();
        for (let i = 0; i <= 48; i++) {
          const a = (i / 48) * Math.PI * 2;
          const pt = project({ x: Math.cos(a) * ringR, y: latY, z: Math.sin(a) * ringR }, rotY);
          if (i === 0) ctx.moveTo(pt.sx, pt.sy);
          else ctx.lineTo(pt.sx, pt.sy);
        }
        ctx.strokeStyle = `rgba(${ringRGB},${isDark ? 0.08 : 0.09})`;
        ctx.stroke();
      });

      // 3. 3D Depth-Sorted Sphere Dots
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const p = project(d, rotY);
        const depth = (p.z + 1) * 0.5; // 0 (back) -> 1 (front)
        const alpha = (d.land ? 0.14 + depth * 0.72 : 0.05 + depth * 0.22);
        const rad = (d.land ? 1.1 + depth * 1.45 : 0.75 + depth * 0.65);
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, rad, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${dotRGB},${alpha.toFixed(3)})`;
        ctx.fill();
      }

      // 4. Elevated 3D Great-Circle Connection Arcs + Traveling Signal Pulses
      const timeSec = ts * 0.001;
      arcs.forEach((arc) => {
        const projPts = arc.pts.map((pt) => project(pt, rotY));

        // Base arc path (faded smoothly on back hemisphere)
        for (let i = 1; i < projPts.length; i++) {
          const p0 = projPts[i - 1];
          const p1 = projPts[i];
          const zAvg = (p0.z + p1.z) * 0.5;
          if (zAvg < -0.35) continue;
          const vis = Math.max(0.08, Math.min(1, (zAvg + 0.35) / 1.1));
          ctx.beginPath();
          ctx.moveTo(p0.sx, p0.sy);
          ctx.lineTo(p1.sx, p1.sy);
          ctx.strokeStyle = arc.lime
            ? isDark
              ? `rgba(227,255,52,${(vis * 0.42).toFixed(3)})`
              : `rgba(118,142,0,${(vis * 0.48).toFixed(3)})`
            : `rgba(${arcBaseRGB},${(vis * 0.26).toFixed(3)})`;
          ctx.lineWidth = arc.lime ? 1.5 : 1.1;
          ctx.stroke();
        }

        // Animated traveling comet pulse along the 3D arc
        if (!prefersReduced) {
          const headT = (timeSec * 0.38 + arc.phase) % 1;
          const headIdx = headT * (projPts.length - 1);
          const tailLen = 6;
          for (let k = 0; k < tailLen; k++) {
            const idx1 = Math.floor(headIdx - k);
            const idx0 = idx1 - 1;
            if (idx0 < 0 || idx1 >= projPts.length) continue;
            const p0 = projPts[idx0];
            const p1 = projPts[idx1];
            const zAvg = (p0.z + p1.z) * 0.5;
            if (zAvg < -0.15) continue;
            const fade = (1 - k / tailLen) * Math.min(1, (zAvg + 0.25) / 0.85);
            ctx.beginPath();
            ctx.moveTo(p0.sx, p0.sy);
            ctx.lineTo(p1.sx, p1.sy);
            ctx.strokeStyle = isDark
              ? `rgba(227,255,52,${(fade * 0.95).toFixed(3)})`
              : `rgba(130,156,0,${(fade * 0.95).toFixed(3)})`;
            ctx.lineWidth = 2.4 - (k / tailLen) * 1.1;
            ctx.lineCap = "round";
            ctx.stroke();
          }
        }

        // Target Node Beacon
        const tgP = projPts[projPts.length - 1];
        if (tgP.z > -0.12) {
          const a = Math.min(1, (tgP.z + 0.2) / 0.8);
          ctx.beginPath();
          ctx.arc(tgP.sx, tgP.sy, 3.2, 0, Math.PI * 2);
          ctx.fillStyle = arc.lime ? limeColor : `rgba(${dotRGB},${a.toFixed(2)})`;
          ctx.fill();
        }
      });

      // 5. Origin Hub Node (China / East Asia)
      const orgP = project(hubOrigin, rotY);
      if (orgP.z > -0.15) {
        ctx.beginPath();
        ctx.arc(orgP.sx, orgP.sy, 6.5, 0, Math.PI * 2);
        ctx.fillStyle = isDark ? "rgba(227,255,52,0.22)" : "rgba(143,168,0,0.22)";
        ctx.fill();
        ctx.beginPath();
        ctx.arc(orgP.sx, orgP.sy, 3.4, 0, Math.PI * 2);
        ctx.fillStyle = limeColor;
        ctx.fill();
      }

      if (globeInView && !prefersReduced) {
        globeRaf = requestAnimationFrame(drawGlobe);
      }
    };

    syncGlobeAnim = () => {
      if (globeInView && !prefersReduced) {
        if (!globeRaf) {
          lastTs = 0;
          globeRaf = requestAnimationFrame(drawGlobe);
        }
      } else if (globeRaf) {
        cancelAnimationFrame(globeRaf);
        globeRaf = 0;
      }
    };

    // Initial static paint so it's crisp immediately
    drawGlobe(0);
    if (pillarCard) {
      pillarCard.addEventListener("mouseenter", () => {
        if (!globeRaf) drawGlobe(performance.now());
      });
      pillarCard.addEventListener("click", () => {
        if (!globeRaf) drawGlobe(performance.now());
      });
    }
  }

  /* ------------------------------------------------------------------------
     6. Internally Scrollable 0~1 Pure Prototype + 3s Auto-Advancing Sync
     ------------------------------------------------------------------------ */
  const morphTheater = document.querySelector(".morph-theater");
  const morphViewport = document.getElementById("morphViewport");
  const morphPins = Array.from(document.querySelectorAll("#morphPins .morph-pin"));
  const protoSecs = Array.from(document.querySelectorAll("#protoDoc .proto-sec"));

  let prdCurrentIdx = 0;
  let prdAutoTimer = 0;
  let prdHovered = false;

  const activatePrdPin = (idx, shouldScroll = true) => {
    if (!morphPins.length) return;
    prdCurrentIdx = ((idx % morphPins.length) + morphPins.length) % morphPins.length;
    const pin = morphPins[prdCurrentIdx];
    const targetId = pin.dataset.protoTarget;

    morphPins.forEach((p, i) => {
      const active = i === prdCurrentIdx;
      p.classList.remove("is-active");
      if (active) {
        void p.offsetWidth;
        p.classList.add("is-active");
      }
    });

    const targetEl = document.getElementById(targetId);
    protoSecs.forEach((s) => s.classList.toggle("is-focus", s === targetEl));
    if (shouldScroll && morphViewport && targetEl) {
      morphViewport.scrollTo({
        top: Math.max(0, targetEl.offsetTop - 44),
        behavior: "smooth",
      });
    }
  };

  const clearPrdAuto = () => {
    if (prdAutoTimer) {
      clearInterval(prdAutoTimer);
      prdAutoTimer = 0;
    }
  };

  syncPrdAutoPlay = () => {
    clearPrdAuto();
    if (!prdInView || prdHovered || prefersReduced || !morphPins.length) return;
    prdAutoTimer = setInterval(() => {
      activatePrdPin(prdCurrentIdx + 1, true);
    }, 3000);
  };

  morphPins.forEach((pin, i) => {
    pin.addEventListener("click", () => {
      activatePrdPin(i, true);
      syncPrdAutoPlay();
    });
  });

  if (morphTheater) {
    morphTheater.addEventListener("mouseenter", () => {
      prdHovered = true;
      clearPrdAuto();
    });
    morphTheater.addEventListener("mouseleave", () => {
      prdHovered = false;
      syncPrdAutoPlay();
    });
  }

  /* ------------------------------------------------------------------------
     7. Dual Design System Live Switcher (G123.JP.html & CTW.html)
     ------------------------------------------------------------------------ */
  const dsConfigs = {
    g123: {
      src: "./G123.JP.html",
      tokens: [
        { swatch: "#e3ff34", label: "Brand Primary #E3FF34" },
        { swatch: "#ffffff", label: "Surface #FFFFFF" },
        { swatch: "#262626", label: "Ink #262626" },
        { swatch: "#303136", label: "Header #303136" },
      ],
    },
    ctw: {
      src: "./ctw.html",
      tokens: [
        { swatch: "#010101", label: "Main BG #010101" },
        { swatch: "#1a1a1a", label: "Elevated #1A1A1A" },
        { swatch: "#ffffff", label: "Text #FFFFFF" },
        { swatch: "#04ccff", label: "CTW Accent #04CCFF" },
      ],
    },
  };

  const dsTabs = document.querySelectorAll("#dsTabs .ds-tab");
  const dsIframe = document.getElementById("dsIframe");
  const dsOpenLink = document.getElementById("dsOpenLink");
  const dsTokenBar = document.getElementById("dsTokenBar");

  const renderDs = (key, forceLoad = false) => {
    const cfg = dsConfigs[key] || dsConfigs.g123;
    dsTabs.forEach((t) => {
      const active = t.dataset.ds === key;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });
    if (dsIframe) {
      if (forceLoad || dsIframe.getAttribute("src")) {
        dsIframe.src = cfg.src;
      } else {
        dsIframe.dataset.src = cfg.src;
      }
    }
    if (dsOpenLink) dsOpenLink.href = cfg.src;
    if (dsTokenBar) {
      dsTokenBar.innerHTML = cfg.tokens
        .map(
          (tk) =>
            `<span class="ds-token-chip"><span class="ds-token-swatch" style="background:${tk.swatch};"></span><span data-ds-tok>${tk.label}</span></span>`
        )
        .join("");
      if (forceLoad && !prefersReduced) {
        dsTokenBar.querySelectorAll("[data-ds-tok]").forEach((el, idx) => {
          decodePlainText(el, el.textContent || "", { duration: 320, lead: 6, delay: idx * 45 });
        });
      }
    }
  };

  dsTabs.forEach((tab) => tab.addEventListener("click", () => renderDs(tab.dataset.ds, true)));
  renderDs("g123", false);

  /* ------------------------------------------------------------------------
     8. Sticky Full-Screen 3D Monitor Choreography + Compact Pop-Up 3 Style Cards
     ------------------------------------------------------------------------ */
  const craftSec = document.getElementById("hero-craft");
  const craftMonitorFull = document.getElementById("craftMonitorFull");
  const craftFloatCards = Array.from(document.querySelectorAll("#craftFloatDock .craft-float-card"));
  const craftScreenDraft = document.getElementById("craftScreenDraft");
  const craftMonitorUrl = document.getElementById("craftMonitorUrl");

  /* Exact 2D Projective Homography Solver -> CSS matrix3d() for 3D Monitor in #hero-craft */
  const craftScreenSlot = document.getElementById("craftScreenSlot");
  const craftLiveBrowser = document.getElementById("craftLiveBrowser");
  const CRAFT_VIRTUAL_W = 1440;
  const CRAFT_VIRTUAL_H = 860;
  const CRAFT_NORM_CORNERS = [
    [512.4 / 3744, 15.7 / 1798],
    [3149.7 / 3744, 26.3 / 1798],
    [3559.4 / 3744, 1096.4 / 1798],
    [184.3 / 3744, 1097.2 / 1798],
  ];

  function solveCraftLinear(A, b) {
    const n = b.length;
    const M = A.map((row, i) => [...row, b[i]]);
    for (let col = 0; col < n; col++) {
      let pivot = col;
      for (let row = col + 1; row < n; row++) {
        if (Math.abs(M[row][col]) > Math.abs(M[pivot][col])) pivot = row;
      }
      [M[col], M[pivot]] = [M[pivot], M[col]];
      const div = M[col][col];
      if (Math.abs(div) < 1e-12) return null;
      for (let j = col; j <= n; j++) M[col][j] /= div;
      for (let row = 0; row < n; row++) {
        if (row === col) continue;
        const factor = M[row][col];
        for (let j = col; j <= n; j++) M[row][j] -= factor * M[col][j];
      }
    }
    return M.map((row) => row[n]);
  }

  function computeCraftMatrix3d(srcPts, dstPts) {
    const A = [];
    const b = [];
    for (let i = 0; i < 4; i++) {
      const [x, y] = srcPts[i];
      const [u, v] = dstPts[i];
      A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]);
      b.push(u);
      A.push([0, 0, 0, x, y, 1, -v * x, -v * y]);
      b.push(v);
    }
    const h = solveCraftLinear(A, b);
    if (!h) return "";
    const m = [
      h[0], h[3], 0, h[6],
      h[1], h[4], 0, h[7],
      0,    0,    1, 0,
      h[2], h[5], 0, 1,
    ];
    return `matrix3d(${m.map((v) => Number(v.toFixed(10))).join(",")})`;
  }

  const updateCraftMonitorHomography = () => {
    if (!craftScreenSlot || !craftLiveBrowser) return;
    const w = craftScreenSlot.clientWidth;
    const h = craftScreenSlot.clientHeight;
    if (w < 10 || h < 10) return;
    const src = [
      [0, 0],
      [CRAFT_VIRTUAL_W, 0],
      [CRAFT_VIRTUAL_W, CRAFT_VIRTUAL_H],
      [0, CRAFT_VIRTUAL_H],
    ];
    const dst = CRAFT_NORM_CORNERS.map(([nx, ny]) => [nx * w, ny * h]);
    const mat = computeCraftMatrix3d(src, dst);
    if (mat) craftLiveBrowser.style.transform = mat;
  };

  if (craftScreenSlot && "ResizeObserver" in window) {
    new ResizeObserver(updateCraftMonitorHomography).observe(craftScreenSlot);
  }
  window.addEventListener("resize", updateCraftMonitorHomography);
  requestAnimationFrame(updateCraftMonitorHomography);

  /* Sticky Scroll Choreography: Pin Full Screen -> Lift Monitor Slightly & Pop Up 3 Compact Cards */
  const easeOutCubicCraft = (t) => 1 - Math.pow(1 - t, 3);
  let lastCraftKey = "";

  updateCraftSticky = () => {
    if (!craftSec || !craftFloatCards.length) return;
    if (prefersReduced || window.innerWidth <= 960) {
      craftFloatCards.forEach((c) => {
        c.style.setProperty("--card-o", "1");
        c.style.setProperty("--card-y", "0px");
        c.style.setProperty("--card-s", "1");
      });
      if (craftMonitorFull) {
        craftMonitorFull.style.setProperty("--craft-mon-y", "0px");
        craftMonitorFull.style.setProperty("--craft-mon-s", "1");
      }
      return;
    }

    const rect = craftSec.getBoundingClientRect();
    const vh = window.innerHeight;
    if (rect.bottom < -80 || rect.top > vh + 80) return;

    const travel = Math.max(1, rect.height - vh);
    const p = Math.max(0, Math.min(1, -rect.top / travel));
    const key = p.toFixed(3);
    if (key === lastCraftKey) return;
    lastCraftKey = key;

    // Monitor stays anchored near bottom with subtle scale-back so it never crowds the title
    const monP = easeOutCubicCraft(Math.max(0, Math.min(1, (p - 0.1) / 0.52)));
    if (craftMonitorFull) {
      craftMonitorFull.style.setProperty("--craft-mon-y", `${(-monP * 12).toFixed(1)}px`);
      craftMonitorFull.style.setProperty("--craft-mon-s", (1 - monP * 0.045).toFixed(4));
    }

    // Staggered spring pop-up for the 4 compact style cards (Final + 3 Drafts)
    const starts = [0.10, 0.22, 0.34, 0.46];
    const span = 0.26;
    craftFloatCards.forEach((card, i) => {
      const st = starts[i] !== undefined ? starts[i] : 0.46;
      const raw = Math.max(0, Math.min(1, (p - st) / span));
      const e = easeOutCubicCraft(raw);
      card.style.setProperty("--card-o", e.toFixed(3));
      card.style.setProperty("--card-y", `${((1 - e) * 64).toFixed(1)}px`);
      card.style.setProperty("--card-s", (0.9 + e * 0.1).toFixed(4));
    });
  };

  /* Click any popped-up card to switch between Live Final Site (1st card) & 3 Exploratory Drafts */
  craftFloatCards.forEach((card) => {
    card.addEventListener("click", () => {
      craftFloatCards.forEach((c) => c.classList.remove("is-selected"));
      card.classList.add("is-selected");
      if (card.dataset.craftMode === "live") {
        if (craftScreenDraft) craftScreenDraft.classList.remove("is-visible");
        if (craftMonitorUrl) craftMonitorUrl.textContent = card.dataset.craftLabel || "G123 Developer.JP";
      } else {
        if (craftScreenDraft && card.dataset.craftDraft) {
          craftScreenDraft.src = card.dataset.craftDraft;
          craftScreenDraft.classList.add("is-visible");
        }
        if (craftMonitorUrl && card.dataset.craftLabel) {
          craftMonitorUrl.textContent = card.dataset.craftLabel;
        }
      }
    });
  });

  updateCraftSticky();

  /* ------------------------------------------------------------------------
     9. Simultaneous 3-Screen Spotlight Bento (#token-sync)
     ------------------------------------------------------------------------ */
  const syncCards = Array.from(document.querySelectorAll("#syncBento .sync-card"));

  const updateSyncCardScales = () => {
    syncCards.forEach((card) => {
      const stage = card.querySelector("[data-sync-stage]");
      const iframe = card.querySelector(".sync-card__iframe");
      if (!stage || !iframe) return;
      const scale = stage.clientWidth / 1280;
      if (scale > 0) {
        iframe.style.width = "1280px";
        iframe.style.height = `${Math.ceil(stage.clientHeight / scale)}px`;
        iframe.style.transform = `scale(${scale.toFixed(5)})`;
      }
    });
  };

  const promoteSyncCard = (targetCard) => {
    if (!targetCard || targetCard.classList.contains("is-main")) return;
    syncCards.forEach((c) => {
      const isMain = c === targetCard;
      c.classList.toggle("is-main", isMain);
      if (isMain) {
        c.removeAttribute("role");
        c.removeAttribute("tabindex");
      } else {
        c.setAttribute("role", "button");
        c.setAttribute("tabindex", "0");
      }
    });
    requestAnimationFrame(updateSyncCardScales);
  };

  syncCards.forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest(".sync-card__ext")) return;
      promoteSyncCard(card);
    });
    card.addEventListener("keydown", (e) => {
      if ((e.key === "Enter" || e.key === " ") && !card.classList.contains("is-main")) {
        e.preventDefault();
        promoteSyncCard(card);
      }
    });
  });

  if (syncCards.length && "ResizeObserver" in window) {
    const syncRo = new ResizeObserver(updateSyncCardScales);
    syncCards.forEach((c) => {
      const st = c.querySelector("[data-sync-stage]");
      if (st) syncRo.observe(st);
    });
  }
  window.addEventListener("resize", updateSyncCardScales);
  requestAnimationFrame(updateSyncCardScales);

  /* ------------------------------------------------------------------------
     10. Authentic 3-Gate Human-Paced Terminal Demo (Referenced from G123开发者平台.html)
     ------------------------------------------------------------------------ */
  const miniTermEl = document.getElementById("liveMiniTerm");
  if (miniTermEl) {
    const scriptLines = [
      { t: "cmd", text: 'l-agent onboard --project "my-rpg" --auto 3' },
      { t: "dim", text: "> Plan: SDK + login + payments → i18n (22) → publisher" },
      { t: "cmd", text: 'l-agent sdk init --game "my-rpg" --platform h5' },
      { t: "ok", text: "> Step 1 complete · SDK / login / payments ✓" },
      { t: "cmd", text: "l-agent i18n bootstrap --locales 22 --base zh-Hans" },
      { t: "ok", text: "> Step 2 ready · 22-language CAT queued ✓" },
      { t: "cmd", text: "l-agent publisher link --region global --edge-cdn" },
      { t: "done", text: "> All 3 gates wired · ready for G123 launch ✓" },
    ];

    const renderRowHtml = (item, sliceText, withCursor) => {
      const cursor = withCursor ? '<span class="mini-term__cursor"></span>' : "";
      if (item.t === "cmd") {
        return `<div><span class="term-p1">$</span> <span class="term-p2">${sliceText}</span>${cursor}</div>`;
      }
      const cls = item.t === "ok" ? "term-ok" : item.t === "done" ? "term-done" : "term-dim";
      return `<div class="${cls}">${sliceText}${cursor}</div>`;
    };

    if (prefersReduced) {
      miniTermEl.innerHTML = scriptLines.slice(-5).map((l) => renderRowHtml(l, l.text, false)).join("");
    } else {
      let lineIdx = 0;
      let charIdx = 0;
      let rendered = [];
      let termTimer = 0;

      const paintTerm = (typingItem) => {
        let html = rendered.map((l) => renderRowHtml(l, l.text, false)).join("");
        if (typingItem !== null) {
          html += renderRowHtml(typingItem, typingItem.sliceText, true);
        } else {
          html += `<div><span class="term-p1">$</span> <span class="mini-term__cursor"></span></div>`;
        }
        miniTermEl.innerHTML = html;
        miniTermEl.scrollTop = miniTermEl.scrollHeight;
      };

      const tick = () => {
        termTimer = 0;
        if (!miniTermInView) return;
        if (lineIdx >= scriptLines.length) {
          paintTerm(null);
          termTimer = setTimeout(() => {
            lineIdx = 0;
            charIdx = 0;
            rendered = [];
            tick();
          }, 3400);
          return;
        }
        const cur = scriptLines[lineIdx];
        charIdx += 1;
        paintTerm({ t: cur.t, sliceText: cur.text.slice(0, charIdx) });

        if (charIdx >= cur.text.length) {
          rendered.push(cur);
          lineIdx += 1;
          charIdx = 0;
          termTimer = setTimeout(tick, 420 + Math.random() * 320);
          return;
        }
        const ch = cur.text[charIdx - 1];
        let delay = 18 + Math.random() * 24;
        if (ch === " " || ch === "-" || ch === "." || ch === '"') delay += 48;
        if (Math.random() < 0.05) delay += 130;
        termTimer = setTimeout(tick, delay);
      };

      resumeMiniTerm = () => {
        if (!termTimer && miniTermInView) tick();
      };
      paintTerm(null);
      if (miniTermInView) tick();
    }
  }

  /* ------------------------------------------------------------------------
     11. Authentic G123 Developer Center Chat Onboarding Workspace (Restored from localhost:8789)
     ------------------------------------------------------------------------ */
  const wsShell = document.getElementById("devWsShell");
  if (wsShell) {
    const wsSteps = [
      {
        id: 1,
        title: "SDK、登录支付接入",
        desc: "点击左侧任务里的下载工具进入 L-Agent，自动完成 SDK、登录与支付注入。",
        aiReply: [
          "Eternal Arena 的上一项任务已记录完成。",
          "下一步请处理：2. i18n 接入 任务 2 是 i18n 接入。完成后我们会基于你的游戏内容帮你翻译成 22 门语言。你处理完后直接回复“已完成”，或者在左侧把任务标记完成即可。"
        ]
      },
      {
        id: 2,
        title: "i18n 接入",
        desc: "完成接入后，我们会协助把游戏翻译成 22 门语言。",
        aiReply: [
          "22 门语言包配置已校验通过。",
          "下一步请处理：3. publisher 接入。系统将自动配置全球投放归因与边缘分发节点，完成后回复“已完成”或在左侧标记即可。"
        ]
      },
      {
        id: 3,
        title: "publisher 接入",
        desc: "接入全球发行投放归因与多区域边缘 CDN 节点。",
        aiReply: [
          "Publisher 节点已联通并完成归因验证。",
          "最后一步：4. 提交游戏信息。上传游戏图标、简介与审核素材，即可进入 G123.JP 全球上架队列。"
        ]
      },
      {
        id: 4,
        title: "提交游戏信息",
        desc: "提交商店图标、简介与素材包，等待预发布审核上线。",
        aiReply: [
          "全部 4 项接入任务已完成，Eternal Arena（APP-ETERNAL-0261）已进入 G123.JP 全球上架审核队列。"
        ]
      }
    ];

    const stepsEl = document.getElementById("devWsSteps");
    const topPanelEl = document.getElementById("devWsTopPanel");
    const msgsEl = document.getElementById("devWsMsgs");
    const progBadgeEl = document.getElementById("devWsProgBadge");
    const topProgEl = document.getElementById("devWsTopProg");
    const inlineProgEl = document.getElementById("devWsInlineProg");
    const inlineDoneBtn = document.getElementById("devWsInlineDone");
    const chatTitleEl = document.getElementById("devWsChatTitle");
    const inputEl = document.getElementById("devWsInput");
    const sendBtn = document.getElementById("devWsSend");
    const resetBtn = document.getElementById("devWsReset");
    const collapseBtn = document.getElementById("devWsCollapseBtn");
    const topDropBtn = document.getElementById("devWsTopDropBtn");
    const schemeBtns = Array.from(document.querySelectorAll("#devWsSchemes .dev-ws-scheme"));
    const subBtns = Array.from(document.querySelectorAll("#devWsSubPills .dev-ws-subpill"));

    const buildInitialMsgs = () => [
      {
        role: "ai",
        paras: [
          "合同已签署成功，接下来开始 Eternal Arena（APP-ETERNAL-0261）的接入任务。",
          "当前需要完成：1.SDK、登录支付接入",
          '当前先完成任务1：请对接 SDK、登录和支付。点击左侧任务里的“下载工具”进入 <span class="dev-ws-lime-link">L-Agent</span>，按提示完成接入；如果过程中有任何疑问，直接在这里问我。'
        ]
      },
      { role: "user", text: "已完成：1. SDK、登录支付接入" },
      {
        role: "ai",
        paras: [
          "Eternal Arena 的上一项任务已记录完成。",
          "下一步请处理：2. i18n 接入 任务 2 是 i18n 接入。完成后我们会基于你的游戏内容帮你翻译成 22 门语言。你处理完后直接回复“已完成”，或者在左侧把任务标记完成即可。"
        ]
      }
    ];

    let doneCount = 1; // Matches localhost:8789 default state (1/4 completed, step 2 active)
    let wsMsgs = buildInitialMsgs();

    const userSvg =
      '<svg width="14" height="14" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="5.5" r="2.4" stroke="currentColor" stroke-width="1.3"/><path d="M3.6 13c.6-2.2 2.2-3.3 4.4-3.3s3.8 1.1 4.4 3.3" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>';

    const renderWs = () => {
      const progText = `${doneCount}/${wsSteps.length}`;
      if (progBadgeEl) progBadgeEl.textContent = progText;
      if (topProgEl) topProgEl.textContent = progText;
      if (inlineProgEl) inlineProgEl.textContent = progText;

      if (chatTitleEl) {
        const isCollapsed = wsShell.dataset.scheme === "s1" && wsShell.dataset.sub === "collapsed";
        chatTitleEl.textContent = isCollapsed ? "CHATBOX (APP-ETERNAL-0261)" : "CHATBOX";
      }

      if (stepsEl) {
        stepsEl.innerHTML = wsSteps
          .map((st, idx) => {
            const isDone = idx < doneCount;
            const isActive = idx === doneCount;
            return `<div class="dev-ws-step ${isDone ? "is-done" : ""} ${isActive ? "is-active" : ""}">
              <div class="dev-ws-step__top">
                <span>${st.title}</span>
                ${isDone ? '<span class="dev-ws-check">✓</span>' : isActive ? '<span class="dev-ws-ring"></span>' : ""}
              </div>
              ${
                isActive
                  ? `<p class="dev-ws-step__desc">${st.desc}</p>
                     <div class="dev-ws-step__act">
                       <button class="dev-ws-donebtn" type="button" data-ws-advance="1">标记已完成</button>
                     </div>`
                  : ""
              }
            </div>`;
          })
          .join("");
      }

      if (topPanelEl) {
        topPanelEl.innerHTML = wsSteps
          .map((st, idx) => {
            const isDone = idx < doneCount;
            const isActive = idx === doneCount;
            return `<div class="dev-ws-topcard ${isActive ? "is-active" : ""}">
              <strong>${idx + 1}. ${st.title}</strong>
              <span>${isDone ? "已完成 ✓" : isActive ? "进行中" : "待办"}</span>
              ${isActive ? '<button class="dev-ws-donebtn" type="button" data-ws-advance="1" style="margin-top:4px;align-self:flex-start;">标记已完成</button>' : ""}
            </div>`;
          })
          .join("");
      }

      if (inlineDoneBtn) {
        inlineDoneBtn.textContent = doneCount >= wsSteps.length ? "已全部完成 ✓" : "标记当前已完成";
        inlineDoneBtn.disabled = doneCount >= wsSteps.length;
        inlineDoneBtn.style.opacity = doneCount >= wsSteps.length ? "0.5" : "1";
      }

      if (msgsEl) {
        msgsEl.innerHTML = wsMsgs
          .map((m) => {
            if (m.role === "user") {
              return `<div class="dev-ws-msg dev-ws-msg--user">
                <span class="dev-ws-user-ico" aria-hidden="true">${userSvg}</span>
                <div class="dev-ws-user-bubble">${m.text}</div>
              </div>`;
            }
            const body = (m.paras || [m.text]).map((p) => `<p>${p}</p>`).join("");
            return `<div class="dev-ws-msg dev-ws-msg--ai">
              <span class="dev-ws-ai-ico" aria-hidden="true">G</span>
              <div class="dev-ws-ai-text">${body}</div>
            </div>`;
          })
          .join("");
        msgsEl.scrollTop = msgsEl.scrollHeight;
      }
    };

    const advanceWs = () => {
      if (doneCount >= wsSteps.length) return;
      const cur = wsSteps[doneCount];
      wsMsgs.push({ role: "user", text: `已完成：${cur.id}. ${cur.title}` });
      wsMsgs.push({ role: "ai", paras: cur.aiReply });
      doneCount += 1;
      renderWs();
    };

    const sendUserMsg = () => {
      if (!inputEl) return;
      const val = inputEl.value.trim();
      if (!val) return;
      inputEl.value = "";
      if (val.includes("完成")) {
        advanceWs();
        return;
      }
      wsMsgs.push({ role: "user", text: val });
      let reply = "你可以直接点击左侧当前任务中的「标记已完成」，或回复“已完成”推进下一步接入任务。";
      if (val.toLowerCase().includes("l-agent") || val.includes("下载")) {
        reply = "L-Agent 支持 macOS 与 Windows，在上方「三端同步」板块可直接预览桌面端落地页。";
      } else if (val.toLowerCase().includes("i18n") || val.includes("语言")) {
        reply = "完成 i18n 接入后，平台会自动协助将游戏文本翻译为 22 门全球语言。";
      }
      wsMsgs.push({ role: "ai", paras: [reply] });
      renderWs();
    };

    wsShell.addEventListener("click", (e) => {
      if (e.target.closest("[data-ws-advance]")) {
        advanceWs();
      }
    });

    if (inlineDoneBtn) inlineDoneBtn.addEventListener("click", advanceWs);
    if (sendBtn) sendBtn.addEventListener("click", sendUserMsg);
    if (inputEl) {
      inputEl.addEventListener("keydown", (e) => {
        if (e.key === "Enter") sendUserMsg();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        doneCount = 1;
        wsMsgs = buildInitialMsgs();
        renderWs();
      });
    }

    schemeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const sch = btn.dataset.scheme;
        schemeBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        wsShell.dataset.scheme = sch;
        if (sch === "s2") wsShell.classList.add("is-top-open");
        else wsShell.classList.remove("is-top-open");
        renderWs();
      });
    });

    subBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        subBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        wsShell.dataset.sub = btn.dataset.sub;
        renderWs();
      });
    });

    if (collapseBtn) {
      collapseBtn.addEventListener("click", () => {
        const nextSub = wsShell.dataset.sub === "collapsed" ? "list" : "collapsed";
        wsShell.dataset.sub = nextSub;
        subBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.sub === nextSub));
        renderWs();
      });
    }

    if (topDropBtn) {
      topDropBtn.addEventListener("click", () => {
        wsShell.classList.toggle("is-top-open");
      });
    }

    renderWs();
  }

  /* Embedded Original Onboarding Prototype Responsive Desktop Scaling */
  const onboardingEmbed = document.getElementById("onboardingEmbed");
  const onboardingIframe = document.getElementById("onboardingIframe");
  if (onboardingEmbed && onboardingIframe) {
    const updateOnboardingScale = () => {
      const w = onboardingEmbed.clientWidth;
      const h = onboardingEmbed.clientHeight;
      if (w < 10 || h < 10) return;
      const targetW = 1088;
      if (w < targetW) {
        const scale = w / targetW;
        onboardingIframe.style.width = `${targetW}px`;
        onboardingIframe.style.height = `${Math.ceil(h / scale)}px`;
        onboardingIframe.style.transform = `scale(${scale.toFixed(5)})`;
      } else {
        onboardingIframe.style.width = "100%";
        onboardingIframe.style.height = "100%";
        onboardingIframe.style.transform = "";
      }
    };
    if ("ResizeObserver" in window) {
      new ResizeObserver(updateOnboardingScale).observe(onboardingEmbed);
    }
    window.addEventListener("resize", updateOnboardingScale);
    requestAnimationFrame(updateOnboardingScale);
  }
})();
