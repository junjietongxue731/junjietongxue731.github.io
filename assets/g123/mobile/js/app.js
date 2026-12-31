import {
  ASSETS,
  CATEGORIES,
  GAMES,
  DISCOVER_COLLECTIONS,
  QUICK_PLAY_GAMES,
  NEWS_LIST,
  USER_PROFILE,
  AI_QUICK_PROMPTS,
  AI_PROACTIVE_SCENARIOS,
  INGAME_REWARDS,
  LANGUAGES,
  getGameById,
  getNewsById,
} from './data.js';
import { ICONS } from './icons.js';

// =========================================================
// Application State
// =========================================================
const state = {
  route: 'home', // 'home' | 'search' | 'profile' | 'game-detail' | 'news-list' | 'news-detail'
  history: [],
  heroIndex: 0,
  prevHeroIndex: -1,
  pinnedGameIds: [...QUICK_PLAY_GAMES.frequent],
  recentGameIds: [...QUICK_PLAY_GAMES.recent],
  searchQuery: '',
  selectedCategory: 'ALL',
  searchCatSwitchCount: 0,
  proactiveScenarioId: null,
  proactiveShownAt: 0,
  proactiveShownScrollTop: 0,
  triggeredScenarios: new Set(),
  hasReturnedFromGame: false,
  aiWakeOpen: false,
  aiWakeExpanded: false,
  aiWakeMode: null, // 'recommend' | 'guide' | null
  aiWakeDraft: '',
  aiThinking: false,
  aiThinkingText: 'AI 思考中...',
  aiRecommendTurn: 0,
  aiGuideTurn: 0,
  ingame: {
    open: false,
    gameId: 'kakegurui',
    assistantOpen: false,
    mode: 'rewards', // 'rewards' | 'chat'
    rewardsClaimed: false,
    messages: [
      {
        role: 'assistant',
        text: '零喰清算，卡在当前棋盘节点了吗？可以问我命运回廊升级路线、道具使用技巧，或看看限时 1 元新手大礼包～',
      },
    ],
  },
  newsCategory: '全部',
  newsSearchOpen: false,
  newsSearchQuery: '',
  activeGameId: 'kakegurui',
  activeNewsId: 'news-8',
  detailExpanded: false,
  preregisteredIds: new Set(),
  snsConnected: new Set(
    USER_PROFILE.snsAccounts.filter((s) => s.connected).map((s) => s.id),
  ),
  language: 'zh-TW',
  quickPlayCollapsed: false,
  aiMessages: [],
};

// DOM References
const viewportEl = document.getElementById('screen-viewport');
const quickPlayEl = document.getElementById('quick-play-bar');
const proactiveAiEl = document.getElementById('ai-proactive-bubble');
const aiWakeRootEl = document.getElementById('ai-wake-root');
const detailStickyCtaEl = document.getElementById('detail-sticky-cta');
const bottomNavEl = document.getElementById('bottom-nav');
const modalRootEl = document.getElementById('modal-root');
const toastRootEl = document.getElementById('toast-root');
const statusBarEl = document.querySelector('.ios-status-bar');

function updateStatusBarBackdrop() {
  if (!statusBarEl) return;
  const allowTransparent =
    (state.route === 'profile' || state.route === 'game-detail') &&
    viewportEl.scrollTop <= 8 &&
    !state.ingame.open;
  statusBarEl.classList.toggle('is-transparent', allowTransparent);
}

let toastTimer = null;
let heroTimer = null;
let proactiveTimer = null;
let searchLingerTimer = null;
let aiReplyTimer = null;
let aiStreamTimer = null;

// =========================================================
// Toast & Helpers
// =========================================================
function showToast(msg) {
  if (toastTimer) clearTimeout(toastTimer);
  toastRootEl.innerHTML = `<div class="toast-pill">${escapeHtml(msg)}</div>`;
  toastTimer = setTimeout(() => {
    toastRootEl.innerHTML = '';
  }, 2200);
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function navigate(route, params = {}) {
  const mainTabs = ['home', 'search', 'profile'];
  if (!mainTabs.includes(route)) {
    state.history.push({
      route: state.route,
      activeGameId: state.activeGameId,
      activeNewsId: state.activeNewsId,
      selectedCategory: state.selectedCategory,
    });
  } else {
    state.history = [];
  }

  state.route = route;
  if (params.gameId) {
    state.activeGameId = params.gameId;
    state.detailExpanded = false;
  }
  if (params.newsId) {
    state.activeNewsId = params.newsId;
  }
  if (params.category) {
    state.selectedCategory = params.category;
  }
  if (route === 'home') {
    state.quickPlayCollapsed = false;
  }
  if (route === 'search') {
    state.searchCatSwitchCount = 0;
  }

  // Navigating naturally clears open wake bar & previous proactive prompt
  state.aiWakeOpen = false;
  clearProactiveBubble(true);

  viewportEl.scrollTop = 0;
  renderAll();
  scheduleContextualProactiveAi();
}

function goBack() {
  const prevRoute = state.route;
  const prev = state.history.pop();
  if (prev) {
    state.route = prev.route;
    state.activeGameId = prev.activeGameId;
    state.activeNewsId = prev.activeNewsId;
    state.selectedCategory = prev.selectedCategory;
  } else {
    state.route = 'home';
  }
  state.aiWakeOpen = false;
  clearProactiveBubble(true);
  viewportEl.scrollTop = 0;
  renderAll();

  if (state.route === 'home' && prevRoute === 'game-detail') {
    state.hasReturnedFromGame = true;
    scheduleContextualProactiveAi();
  } else if (state.route === 'home' && (prevRoute === 'news-list' || prevRoute === 'news-detail')) {
    triggerProactiveScenario('preregPush', 900);
  }
}

// =========================================================
// Render: Bottom Navigation & Floating Layers
// =========================================================
let bottomNavInitialized = false;

function renderBottomNav() {
  const mainTabs = ['home', 'search', 'profile'];
  const showNav = mainTabs.includes(state.route);
  bottomNavEl.classList.toggle('hidden', !showNav);
  if (!showNav) return;

  if (!bottomNavInitialized) {
    bottomNavEl.innerHTML = `
      <div class="bottom-nav-pill apple-liquid-glass">
        <div class="nav-tab-indicator" id="nav-tab-indicator"></div>
        <button class="nav-tab-btn" data-nav="home" aria-label="主頁">
          <img class="nav-tab-icon" src="${ASSETS.navHome}" alt="主頁" />
        </button>
        <button class="nav-tab-btn" data-nav="search" aria-label="搜尋遊戲庫">
          <img class="nav-tab-icon" src="${ASSETS.navSearch}" alt="搜尋" />
        </button>
        <button class="nav-tab-btn" data-nav="profile" aria-label="個人中心">
          <img class="nav-tab-icon" src="${ASSETS.navProfile}" alt="個人" />
        </button>
      </div>
      <button class="ai-orb-trigger" data-action="open-ai" aria-label="開啟 G123 AI 遊戲助手">
        <span class="ai-orb-sphere" aria-hidden="true"></span>
        <img class="ai-orb-icon" src="${ASSETS.aiOrbIcon}" alt="G123 AI" />
      </button>
    `;
    bottomNavInitialized = true;
  }

  const activeIdx = mainTabs.indexOf(state.route);
  const indicator = document.getElementById('nav-tab-indicator');
  if (indicator && activeIdx >= 0) {
    indicator.style.transform = `translateX(${activeIdx * 100}%)`;
  }
  bottomNavEl.querySelectorAll('.nav-tab-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.nav === state.route);
  });
}

function renderQuickPlayBar() {
  const show = state.route === 'home';
  quickPlayEl.classList.toggle('hidden', !show);
  if (!show) return;

  quickPlayEl.classList.toggle('collapsed', state.quickPlayCollapsed);

  const frequentHtml = state.pinnedGameIds
    .map((id) => {
      const g = getGameById(id);
      return `<button class="quick-play-avatar frequent" data-launch-game="${g.id}" data-longpress-unpin="${g.id}" title="${escapeHtml(g.shortTitle)}（長按取消常駐）">
        <img src="${g.icon}" alt="${escapeHtml(g.shortTitle)}" />
      </button>`;
    })
    .join('');

  const recentHtml = state.recentGameIds
    .filter((id) => !state.pinnedGameIds.includes(id))
    .map((id) => {
      const g = getGameById(id);
      return `<button class="quick-play-avatar" data-open-game="${g.id}" data-longpress-pin="${g.id}" title="${escapeHtml(g.shortTitle)}（長按設為常駐）">
        <img src="${g.icon}" alt="${escapeHtml(g.shortTitle)}" />
      </button>`;
    })
    .join('');

  quickPlayEl.innerHTML = `
    <div class="quick-play-group no-scrollbar">${frequentHtml}</div>
    ${recentHtml ? '<div class="quick-play-divider"></div>' : ''}
    ${recentHtml ? `<div class="quick-play-group no-scrollbar">${recentHtml}</div>` : ''}
  `;
}

// =========================================================
// Behavior-Driven Proactive AI Floating Bubble (Zero Close Button)
// =========================================================
function clearProactiveBubble(immediate = false) {
  if (proactiveTimer) {
    clearTimeout(proactiveTimer);
    proactiveTimer = null;
  }
  if (searchLingerTimer) {
    clearTimeout(searchLingerTimer);
    searchLingerTimer = null;
  }
  if (!state.proactiveScenarioId) return;
  if (immediate) {
    state.proactiveScenarioId = null;
    proactiveAiEl.classList.add('hidden');
    proactiveAiEl.classList.remove('is-hiding');
    proactiveAiEl.innerHTML = '';
    return;
  }
  proactiveAiEl.classList.add('is-hiding');
  const prevId = state.proactiveScenarioId;
  setTimeout(() => {
    if (state.proactiveScenarioId === prevId) {
      state.proactiveScenarioId = null;
      proactiveAiEl.classList.add('hidden');
      proactiveAiEl.classList.remove('is-hiding');
      proactiveAiEl.innerHTML = '';
    }
  }, 240);
}

function triggerProactiveScenario(scenarioId, delayMs = 0, force = false) {
  if (!AI_PROACTIVE_SCENARIOS[scenarioId]) return;
  if (!force && state.triggeredScenarios.has(scenarioId)) return;
  if (state.aiWakeOpen || state.ingame.open) return;
  // Rule 1: Never pop up while Home quick-play capsule is visible
  if (state.route === 'home' && !state.quickPlayCollapsed) return;

  if (proactiveTimer) clearTimeout(proactiveTimer);
  proactiveTimer = setTimeout(() => {
    if (state.aiWakeOpen || state.ingame.open) return;
    if (scenarioId === 'searchNoPick' && state.route !== 'search') return;
    if (scenarioId !== 'searchNoPick' && (state.route !== 'home' || !state.quickPlayCollapsed)) return;

    state.triggeredScenarios.add(scenarioId);
    state.proactiveScenarioId = scenarioId;
    state.proactiveShownAt = Date.now();
    state.proactiveShownScrollTop = viewportEl.scrollTop;
    renderProactiveAiBubble();
  }, delayMs);
}

function scheduleContextualProactiveAi() {
  if (state.route === 'home') {
    // Only trigger on Home once quick-play capsule has collapsed on scroll
    if (!state.quickPlayCollapsed) return;
    if (state.hasReturnedFromGame && !state.triggeredScenarios.has('secondVisit')) {
      triggerProactiveScenario('secondVisit', 500);
    } else if (!state.triggeredScenarios.has('firstVisit')) {
      triggerProactiveScenario('firstVisit', 450);
    }
  } else if (state.route === 'search') {
    if (document.documentElement.classList.contains('is-embed')) return;
    if (searchLingerTimer) clearTimeout(searchLingerTimer);
    searchLingerTimer = setTimeout(() => {
      if (state.route === 'search' && !state.aiWakeOpen && !state.ingame.open) {
        triggerProactiveScenario('searchNoPick', 0, true);
      }
    }, 2600);
  }
}

function renderProactiveAiBubble() {
  const quickPlayVisible = state.route === 'home' && !state.quickPlayCollapsed;
  const show =
    Boolean(state.proactiveScenarioId) &&
    ['home', 'search'].includes(state.route) &&
    !quickPlayVisible &&
    !state.aiWakeOpen &&
    !state.ingame.open;

  proactiveAiEl.classList.toggle('hidden', !show);
  proactiveAiEl.classList.remove('is-hiding', 'above-quickplay');
  if (!show) return;

  if (state.proactiveScenarioId === 'dailyActivityClaim') {
    const kake = getGameById('kakegurui');
    if (state.dailyActivityClaimed) {
      proactiveAiEl.innerHTML = `
        <div class="ai-glow-card">
          <div class="ai-claim-greet">已为你一键领取今日免费道具！</div>
          <div class="ai-claim-list">
            <div>· 骰子 ×70、金币 50 万</div>
            <div>· R 级角色 早乙女芽亞里</div>
          </div>
          <div><span class="ai-claim-done">✓ 已发放至《狂赌之渊》游戏邮箱</span></div>
        </div>
      `;
    } else {
      proactiveAiEl.innerHTML = `
        <div class="ai-glow-card">
          <div class="ai-claim-greet">
            零喰清算，早上好呀！需要我帮你领取今日
            <span class="ai-dark-chip"><img src="${kake.icon}" alt="狂赌之渊" /><span>狂赌之渊</span></span>
            免费道具吗？
          </div>
          <div class="ai-claim-list">
            <div>· 登入第五天奖励：骰子*10、金币50万</div>
            <div>· 每日上线奖励：骰子*10</div>
            <div>· 五一登入活动：骰子*50、R级角色 早乙女芽亞里</div>
          </div>
          <div class="ai-claim-actions">
            <button type="button" class="ai-claim-btn" data-proactive-action="claim-daily-activities">一键领取</button>
          </div>
        </div>
      `;
    }
    return;
  }

  const sc = AI_PROACTIVE_SCENARIOS[state.proactiveScenarioId];
  if (!sc) return;
  const g = getGameById(sc.gameId);

  proactiveAiEl.innerHTML = `
    <div class="ai-glow-card">
      ${escapeHtml(sc.prefix)}<button class="ai-dark-chip" data-proactive-action="${sc.action}" data-game-id="${g.id}">
        <img src="${g.icon}" alt="${escapeHtml(sc.chipLabel)}" />
        <span>${escapeHtml(sc.chipLabel)}</span>
      </button>${escapeHtml(sc.suffix)}
    </div>
  `;
}

// =========================================================
// User-Initiated Platform AI Wake Bar (7516:58672)
// - Clean 2-row input bar when opened
// - Clicking 游戏推荐 / 攻略助手 sends immediately -> AI Thinking -> Streaming Reply
// =========================================================
function renderAiWakeBar() {
  const show = state.aiWakeOpen && ['home', 'search', 'profile'].includes(state.route) && !state.ingame.open;
  aiWakeRootEl.classList.toggle('hidden', !show);
  if (!show) {
    aiWakeRootEl.innerHTML = '';
    return;
  }

  const expanded = state.aiWakeExpanded && (state.aiMessages.length > 0 || state.aiThinking);

  const headerHtml = expanded
    ? `
      <div class="ai-wake-header">
        <div class="ai-wake-header-title">
          <span>G123 AI 助手</span>
        </div>
        <div class="ai-wake-header-actions">
          <button type="button" data-action="ai-collapse-wake" aria-label="收起" style="display:flex;align-items:center;opacity:0.65;">
            ${ICONS.chevronDown(16, '#ffffff')}
          </button>
        </div>
      </div>
    `
    : '';

  const historyHtml = expanded
    ? `
      <div class="ai-wake-history no-scrollbar" id="ai-wake-history">
        ${state.aiMessages
          .map((m) => {
            if (m.role === 'user') {
              return `<div class="ai-chat-bubble-user">${escapeHtml(m.text)}</div>`;
            }
            const showRecs = m.showRecs !== false && m.recommendedGameIds && m.recommendedGameIds.length;
            const recsHtml = showRecs
              ? m.recommendedGameIds
                  .map((id) => {
                    const g = getGameById(id);
                    return `
                      <div class="ai-rec-card" data-ai-open-game="${g.id}">
                        <img src="${g.icon}" alt="${escapeHtml(g.shortTitle)}" />
                        <div style="flex:1;min-width:0;">
                          <div style="font-size:12.5px;font-weight:600;color:#fff;" class="line-clamp-1">${escapeHtml(g.title)}</div>
                          <div style="font-size:10.5px;color:rgba(255,255,255,0.62);margin-top:2px;" class="line-clamp-1">${escapeHtml(g.subtitle)}</div>
                        </div>
                        <span class="btn-start-neon" style="min-width:46px;height:22px;font-size:11px;">查看</span>
                      </div>
                    `;
                  })
                  .join('')
              : '';
            return `
              <div class="ai-chat-bubble-assistant">
                <div class="ai-reply-text">${escapeHtml(m.text)}</div>
                ${recsHtml}
              </div>
            `;
          })
          .join('')}
        ${
          state.aiThinking
            ? `
          <div class="ai-thinking-row">
            <span class="ai-thinking-dots"><span></span><span></span><span></span></span>
            <span>${escapeHtml(state.aiThinkingText)}</span>
          </div>
        `
            : ''
        }
      </div>
    `
    : '';

  const hasText = Boolean(state.aiWakeDraft.trim()) && !state.aiThinking;
  aiWakeRootEl.innerHTML = `
    <div class="ai-wake-shell ${expanded ? 'is-expanded' : ''}">
      ${headerHtml}
      ${historyHtml}
      <form class="ai-wake-bar" id="ai-wake-form">
        <input
          id="ai-wake-input"
          class="ai-wake-input"
          type="text"
          value="${escapeHtml(state.aiWakeDraft)}"
          placeholder="${state.aiThinking ? 'AI 正在思考回复中...' : '你可以问我游戏推荐...'}"
          autocomplete="off"
          ${state.aiThinking ? 'disabled' : ''}
        />
        <div class="ai-wake-toolbar">
          <div class="ai-wake-tools-left">
            <button type="button" class="ai-wake-attach-btn" data-action="toast" data-msg="支持上传游戏截图询问卡点攻略" aria-label="上传截图">
              ${ICONS.paperclip(15)}
            </button>
            <button type="button" class="ai-wake-mode-chip" data-wake-mode="recommend" ${state.aiThinking ? 'disabled' : ''}>游戏推荐</button>
            <button type="button" class="ai-wake-mode-chip" data-wake-mode="guide" ${state.aiThinking ? 'disabled' : ''}>攻略助手</button>
          </div>
          <button type="submit" class="ai-wake-send-btn ${hasText ? 'ready' : ''}" id="ai-wake-send-btn" aria-label="发送" ${state.aiThinking ? 'disabled' : ''}>
            ${ICONS.arrowUp(16, 'currentColor')}
          </button>
        </div>
      </form>
    </div>
  `;

  const historyEl = document.getElementById('ai-wake-history');
  if (historyEl) historyEl.scrollTop = historyEl.scrollHeight;

  const inputEl = document.getElementById('ai-wake-input');
  const sendBtn = document.getElementById('ai-wake-send-btn');
  inputEl?.addEventListener('input', (e) => {
    state.aiWakeDraft = e.target.value;
    sendBtn?.classList.toggle('ready', Boolean(state.aiWakeDraft.trim()) && !state.aiThinking);
  });

  const formEl = document.getElementById('ai-wake-form');
  formEl?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (state.aiThinking) return;
    const text = state.aiWakeDraft.trim();
    if (!text) return;
    state.aiWakeDraft = '';
    handleAiQuery(text);
  });
}

function renderDetailStickyCta() {
  const show = state.route === 'game-detail';
  detailStickyCtaEl.classList.toggle('hidden', !show);
  if (!show) return;

  const game = getGameById(state.activeGameId);
  const isPrereg = game.isPrereg;
  const alreadyReg = state.preregisteredIds.has(game.id);
  const label = isPrereg ? (alreadyReg ? '已完成事前登錄 ✓' : '立即事前登錄') : '开始游戏';

  detailStickyCtaEl.innerHTML = `
    <button class="btn-play-sticky" data-action="${isPrereg ? 'toggle-prereg' : 'launch-game'}" data-game-id="${game.id}">
      ${label}
    </button>
  `;
}

// =========================================================
// SCREEN 1: HOME
// =========================================================
function renderHomeScreen() {
  const heroGames = [
    getGameById('kakegurui'),
    getGameById('maidragon'),
    getGameById('kusuriya'),
  ];
  const hero = heroGames[state.heroIndex % heroGames.length];

  const rankingGames = [
    getGameById('queensblade'),
    getGameById('maidragon'),
    getGameById('kakegurui'),
  ];

  const newGames = [getGameById('maidragon'), getGameById('kakegurui')];
  const videoGames = [
    getGameById('kakegurui'),
    getGameById('shinchan'),
    getGameById('sword'),
  ];
  const preregGames = [getGameById('hotd'), getGameById('kusuriya')];
  const latestNews = NEWS_LIST.slice(0, 3);

  return `
    <div class="home-screen">
      <!-- Brand Header -->
      <header class="home-brand-bar">
        <img src="${ASSETS.logo}" alt="G123" class="brand-logo" />
        <div class="brand-tagline">
          <span class="brand-neon-mark"></span>
          <span>無料ゲームが今すぐ遊べるゲームサービス</span>
        </div>
      </header>

      <!-- Hero Featured Card Deck (Insert Transition) -->
      <section class="hero-carousel">
        <div class="hero-deck" id="hero-deck">
          ${heroGames
            .map((h, idx) => {
              const cls =
                idx === state.heroIndex
                  ? 'is-active'
                  : idx === state.prevHeroIndex
                    ? 'is-leaving'
                    : 'is-entering';
              return `
                <div class="hero-card ${cls}" data-hero-slide="${idx}">
                  <div class="hero-banner-wrap" data-open-game="${h.id}">
                    ${
                      h.heat
                        ? `<span class="hero-heat-pill">
                            <svg width="11" height="11" viewBox="0 0 24 24" fill="#e3ff34" aria-hidden="true">
                              <path d="M12.6 2.2c.4 2.7-1.1 4.6-2.5 6.1-1.4 1.5-2.6 3-2.6 5.2 0 2.5 2 4.5 4.5 4.5s4.5-2 4.5-4.5c0-1.6-.7-3-1.8-4.2-.1 1.1-.6 2-1.4 2.5.4-2.5-.1-5.8-.7-9.6zM12 22c-4.4 0-8-3.4-8-7.8 0-3.4 2-5.8 3.9-7.8 1.5-1.6 3-3.2 2.8-5.4 0-.4.5-.6.8-.4 3.4 2.2 5.2 5.4 5.2 8.2 1.9 1.6 3.3 3.7 3.3 5.4 0 4.4-3.6 7.8-8 7.8z"/>
                            </svg>
                            <span>${escapeHtml(h.heat)}</span>
                          </span>`
                        : ''
                    }
                    <img class="hero-banner-img" src="${h.banner}" alt="${escapeHtml(h.title)}" />
                  </div>
                  <div class="hero-footer">
                    <div class="hero-footer-blur" style="background-image:url('${h.banner}')"></div>
                    <div class="hero-footer-content">
                      <div class="hero-game-meta" data-open-game="${h.id}">
                        <img class="hero-game-icon" src="${h.icon}" alt="${escapeHtml(h.title)}" />
                        <div style="min-width:0;">
                          <div class="hero-game-title line-clamp-1">${escapeHtml(h.title)}</div>
                          <div class="hero-game-sub line-clamp-1">${escapeHtml(h.subtitle)}</div>
                        </div>
                      </div>
                      <button class="btn-start-neon" data-launch-game="${h.id}">Start</button>
                    </div>
                  </div>
                </div>
              `;
            })
            .join('')}
        </div>
      </section>

      <!-- ランキング -->
      <section class="section-block">
        <div class="section-header">
          <button class="section-header-btn" data-nav="search" data-category="8月TOP">
            <h2 class="section-title">ランキング</h2>
            ${ICONS.chevronRight(18, '#ffffff')}
          </button>
        </div>
        <div class="h-scroll-row no-scrollbar">
          ${rankingGames
            .map((g, idx) => {
              const medalHtml =
                idx === 0
                  ? `<img class="rank-medal" src="${ASSETS.rank1}" alt="1" />`
                  : idx === 1
                    ? `<img class="rank-medal" src="${ASSETS.rank2}" alt="2" />`
                    : `<span class="rank-medal-bronze">3</span>`;
              return `
                <button class="ranking-card" data-open-game="${g.id}">
                  ${medalHtml}
                  <div class="ranking-icon-wrap">
                    <img class="ranking-icon" src="${g.icon}" alt="${escapeHtml(g.shortTitle)}" />
                  </div>
                  <div class="ranking-name line-clamp-1">${escapeHtml(g.shortTitle)}</div>
                  <div class="ranking-genre line-clamp-1">${escapeHtml(g.detailGenre)}</div>
                </button>
              `;
            })
            .join('')}
        </div>
      </section>

      <!-- 新作ゲーム -->
      <section class="section-block">
        <div class="section-header">
          <button class="section-header-btn" data-nav="search" data-category="新遊戲">
            <h2 class="section-title">新作ゲーム</h2>
            ${ICONS.chevronRight(18, '#ffffff')}
          </button>
        </div>
        <div class="h-scroll-row no-scrollbar" style="gap:16px;">
          ${newGames
            .map(
              (g) => `
            <div class="newgame-card">
              <img class="newgame-banner" src="${g.banner}" alt="${escapeHtml(g.title)}" data-open-game="${g.id}" />
              <div class="newgame-footer">
                <div class="hero-footer-blur" style="background-image:url('${g.banner}')"></div>
                <div class="hero-footer-content">
                  <div class="hero-game-meta" data-open-game="${g.id}">
                    <img class="newgame-icon" src="${g.icon}" alt="${escapeHtml(g.shortTitle)}" />
                    <div style="min-width:0;">
                      <div class="hero-game-title line-clamp-1">${escapeHtml(g.shortTitle)}</div>
                      <div class="hero-game-sub line-clamp-1">${escapeHtml(g.subtitle)}</div>
                    </div>
                  </div>
                  <button class="btn-start-glass" data-launch-game="${g.id}">Start</button>
                </div>
              </div>
            </div>
          `,
            )
            .join('')}
        </div>
      </section>

      <!-- お勧めします -->
      <section class="section-block">
        <div class="section-header">
          <button class="section-header-btn" data-nav="search" data-category="ALL">
            <h2 class="section-title">お勧めします</h2>
            ${ICONS.chevronRight(18, '#ffffff')}
          </button>
        </div>
        <div class="video-list">
          ${videoGames
            .map(
              (g) => `
            <div>
              <div class="video-card-thumb" data-open-video="${g.id}">
                <img src="${g.videoThumb}" alt="${escapeHtml(g.title)}" />
                <div class="video-card-overlay">
                  ${ICONS.youtubePlay()}
                </div>
              </div>
              <div class="video-card-meta">
                <div class="video-card-left" data-open-game="${g.id}">
                  <img class="video-game-icon" src="${g.icon}" alt="${escapeHtml(g.title)}" />
                  <div style="min-width:0;">
                    <div class="video-game-title line-clamp-1">${escapeHtml(g.title)}</div>
                    <div class="video-game-sub line-clamp-1">${escapeHtml(g.subtitle)}</div>
                  </div>
                </div>
                <button class="btn-start-neon" data-launch-game="${g.id}">Start</button>
              </div>
            </div>
          `,
            )
            .join('')}
        </div>
        <button class="btn-find-games" data-nav="search" data-category="ALL">
          ゲームを見つける
        </button>
      </section>

      <!-- 事前預約 -->
      <section class="section-block">
        <div class="section-header">
          <button class="section-header-btn" data-nav="news-list">
            <h2 class="section-title-sm">事前預約</h2>
            ${ICONS.chevronRight(16, '#ffffff')}
          </button>
        </div>
        <div class="h-scroll-row no-scrollbar" style="gap:16px;">
          ${preregGames
            .map((g) => {
              const registered = state.preregisteredIds.has(g.id);
              return `
                <div class="prereg-card">
                  <img class="prereg-poster" src="${g.preregPoster}" alt="${escapeHtml(g.title)}" data-open-game="${g.id}" />
                  <div class="prereg-footer">
                    <div class="hero-footer-blur" style="background-image:url('${g.preregPoster}')"></div>
                    <div class="prereg-meta-row" data-open-game="${g.id}">
                      <img class="prereg-icon" src="${g.icon}" alt="${escapeHtml(g.shortTitle)}" />
                      <div style="min-width:0;">
                        <div class="prereg-title line-clamp-1">${escapeHtml(g.title)}</div>
                        <div class="prereg-sub line-clamp-1">${escapeHtml(g.subtitle)}</div>
                      </div>
                    </div>
                    <button class="btn-prereg ${registered ? 'registered' : ''}" data-action="toggle-prereg" data-game-id="${g.id}">
                      ${registered ? '已預約 ✓' : '事前登錄'}
                    </button>
                  </div>
                </div>
              `;
            })
            .join('')}
        </div>
      </section>

      <!-- 最新情報 -->
      <section class="section-block">
        <div class="section-header">
          <button class="section-header-btn" data-nav="news-list">
            <h2 class="section-title">最新情報</h2>
            ${ICONS.chevronRight(18, '#ffffff')}
          </button>
        </div>
        <div class="home-news-list">
          ${latestNews
            .map(
              (n) => `
            <article class="news-row-card" data-open-news="${n.id}">
              <img class="news-thumb" src="${n.image}" alt="${escapeHtml(n.title)}" />
              <div class="news-row-info">
                <div class="news-row-title line-clamp-2">${escapeHtml(n.title)}</div>
                <div class="news-meta-line">
                  ${ICONS.statusTag(n.status, n.statusLabel)}
                  <span class="news-row-time">${escapeHtml(n.date)}</span>
                </div>
              </div>
            </article>
          `,
            )
            .join('')}
        </div>
      </section>

      <!-- ゲームを発見する -->
      <section class="section-block" style="margin-bottom:0;">
        <div class="section-header">
          <h2 class="section-title">ゲームを発見する</h2>
        </div>
        <div class="h-scroll-row no-scrollbar" style="gap:14px;">
          ${DISCOVER_COLLECTIONS.map(
            (col) => `
            <button class="discover-card" data-nav="search" data-category="${col.targetCategory}">
              <div class="discover-stack">
                <div class="discover-layer-2"></div>
                <div class="discover-layer-1"></div>
                <div class="discover-grid">
                  ${col.icons.map((src) => `<img src="${src}" alt="" />`).join('')}
                </div>
              </div>
              <span class="discover-label">${escapeHtml(col.title)}</span>
            </button>
          `,
          ).join('')}
        </div>
      </section>
    </div>
  `;
}

// =========================================================
// SCREEN 2: SEARCH / GAME LIBRARY
// =========================================================
function getFilteredGames() {
  const q = state.searchQuery.trim().toLowerCase();
  return GAMES.filter((g) => {
    const matchCat =
      state.selectedCategory === 'ALL' ||
      g.categories.includes(state.selectedCategory);
    if (!matchCat) return false;
    if (!q) return true;
    return (
      g.title.toLowerCase().includes(q) ||
      g.shortTitle.toLowerCase().includes(q) ||
      g.subtitle.toLowerCase().includes(q) ||
      g.genreText.toLowerCase().includes(q) ||
      g.categories.some((c) => c.toLowerCase().includes(q))
    );
  });
}

function renderGameRow(g) {
  return `
    <div class="game-list-row" data-open-game="${g.id}">
      <img class="game-list-icon" src="${g.icon}" alt="${escapeHtml(g.title)}" />
      <div class="game-list-info">
        <div class="game-list-title line-clamp-1">${escapeHtml(g.title)}</div>
        <div class="game-list-rating-row">
          ${ICONS.starSpark()}
          <span class="rating-num">${g.rating.toFixed(1)}</span>
          <span class="rating-genre">${escapeHtml(g.genreText)}</span>
        </div>
        <div class="game-list-sub line-clamp-1">${escapeHtml(g.subtitle)}</div>
      </div>
      <button class="btn-start-dark" data-launch-game="${g.id}">Start</button>
    </div>
  `;
}

function renderSearchScreen() {
  const filtered = getFilteredGames();
  return `
    <div class="search-screen">
      <div class="search-bar-wrap">
        <div class="search-input-box">
          ${ICONS.search(18, '#595959')}
          <input
            id="game-search-input"
            class="search-input"
            type="text"
            value="${escapeHtml(state.searchQuery)}"
            placeholder="Search"
            autocomplete="off"
          />
          ${
            state.searchQuery
              ? `<button class="search-clear-btn" data-action="clear-search">${ICONS.close(12, '#ffffff')}</button>`
              : ''
          }
        </div>
      </div>

      <div class="search-body">
        <aside class="search-sidebar">
          ${CATEGORIES.map(
            (cat) => `
            <button class="cat-tab-btn ${state.selectedCategory === cat ? 'active' : ''}" data-select-cat="${cat}">
              ${escapeHtml(cat)}
            </button>
          `,
          ).join('')}
        </aside>

        <section class="search-results-col">
          ${
            filtered.length
              ? filtered.map(renderGameRow).join('')
              : `<div class="empty-search-state">未找到符合「${escapeHtml(state.searchQuery)}」的遊戲，試試問右下角 AI 助手為您推薦！</div>`
          }
        </section>
      </div>
    </div>
  `;
}

// =========================================================
// SCREEN 3: PROFILE
// =========================================================
function renderProfileScreen() {
  const playedIcons = USER_PROFILE.playedGameIds
    .slice(0, 5)
    .map((id) => getGameById(id).icon);

  const currentLang =
    LANGUAGES.find((l) => l.code === state.language)?.label || '繁體中文';

  return `
    <div class="profile-screen">
      <div class="profile-ambient-bg"></div>
      <img class="profile-watermark" src="${ASSETS.logo}" alt="" aria-hidden="true" />

      <!-- Ambient Sparkles -->
      <span class="sparkle-dot" style="top:68px;left:162px;animation-delay:0s;">✦</span>
      <span class="sparkle-dot" style="top:106px;left:114px;animation-delay:0.8s;">✦</span>
      <span class="sparkle-dot" style="top:138px;right:56px;animation-delay:1.4s;">✦</span>
      <span class="sparkle-dot" style="top:196px;left:84px;animation-delay:2.1s;">✦</span>

      <div class="profile-content">
        <!-- Avatar & UID -->
        <div class="profile-user-header">
          <div class="profile-avatar">
            ${ICONS.gMark(28, '#ffffff')}
          </div>
          <div class="profile-uid font-inter">${USER_PROFILE.id}</div>
        </div>

        <!-- VIP R10 Card -->
        <div class="vip-card" data-action="open-vip-sheet">
          <img class="vip-badge-3d" src="${ASSETS.vipBadgeR10}" alt="VIP R10" />
          <div>
            <div class="vip-spend-row">
              <span class="vip-yen font-inter">¥</span>
              <span class="vip-amount">${USER_PROFILE.monthlySpend}</span>
            </div>
            <div class="vip-spend-label">本月消费（JYP)</div>
          </div>
          <div>
            <div class="vip-progress-meta">${USER_PROFILE.vipProgressCurrent}/${USER_PROFILE.vipProgressTotal}</div>
            <div class="vip-progress-track">
              <div class="vip-progress-fill" style="width:${USER_PROFILE.vipProgressPercent}%"></div>
            </div>
          </div>
        </div>

        <!-- Dual Stats Cards -->
        <div class="profile-stats-grid">
          <button class="stat-card" data-action="toast" data-msg="已陪伴 G123 走過 1,203 天！">
            <div class="stat-value-row">
              <span class="stat-big-num">${USER_PROFILE.daysTogether}</span>
              <span class="stat-unit">天</span>
            </div>
            <div class="stat-label">陪伴的時間</div>
          </button>

          <button class="stat-card" data-action="open-played-games">
            <div class="stat-value-row" style="align-items:center;">
              <span class="stat-big-num">${USER_PROFILE.gamesPlayedCount}</span>
              <span class="stat-unit">款</span>
              <div class="played-icons-strip">
                ${playedIcons.map((src) => `<img src="${src}" alt="" />`).join('')}
              </div>
            </div>
            <div class="stat-label">陪伴的游戏</div>
          </button>
        </div>

        <!-- SNS 連携 -->
        <h3 class="profile-sub-heading">SNS連携</h3>
        <div class="sns-card liquid-glass-dark">
          ${USER_PROFILE.snsAccounts
            .map((sns) => {
              const isBound = state.snsConnected.has(sns.id);
              return `
                <button class="sns-item-btn ${isBound ? 'bound' : 'unbound'}" data-toggle-sns="${sns.id}">
                  <div class="sns-icon-wrap">
                    ${ICONS.snsIcon(sns.id, 38)}
                    ${isBound ? ICONS.linkBadge() : ''}
                  </div>
                  <span class="sns-name font-inter">${sns.name}</span>
                </button>
              `;
            })
            .join('')}
        </div>

        <!-- 設定＆情報 -->
        <h3 class="profile-sub-heading">設定＆情報</h3>
        <div class="settings-card liquid-glass-dark">
          <button class="settings-row" data-action="open-lang-sheet">
            <span class="settings-row-left">
              ${ICONS.globe()}
              <span>語言</span>
            </span>
            <span class="settings-row-right">
              <span>${currentLang}</span>
              ${ICONS.chevronRight(16, 'rgba(255,255,255,0.5)')}
            </span>
          </button>
          <button class="settings-row" data-action="toast" data-msg="前往 G123 開發者中心 (developers.g123.jp)">
            <span class="settings-row-left">
              ${ICONS.devCenter()}
              <span>開發者中心</span>
            </span>
            ${ICONS.chevronRight(16, 'rgba(255,255,255,0.5)')}
          </button>
          <button class="settings-row" data-action="toast" data-msg="G123 — 免下載 HTML5 網頁遊戲平台">
            <span class="settings-row-left">
              ${ICONS.about()}
              <span>關於G123</span>
            </span>
            ${ICONS.chevronRight(16, 'rgba(255,255,255,0.5)')}
          </button>
          <button class="settings-row" data-action="open-ai">
            <span class="settings-row-left">
              ${ICONS.faq()}
              <span>常見問題</span>
            </span>
            ${ICONS.chevronRight(16, 'rgba(255,255,255,0.5)')}
          </button>
          <button class="settings-row" data-action="toast" data-msg="營運公司：CTW, INC. (Tokyo, Japan)">
            <span class="settings-row-left">
              ${ICONS.company()}
              <span>營運公司</span>
            </span>
            ${ICONS.chevronRight(16, 'rgba(255,255,255,0.5)')}
          </button>
        </div>

        <div class="profile-legal-links">
          <button data-action="toast" data-msg="已開啟服務條款">服務條款</button>
          <span> 丨 </span>
          <button data-action="toast" data-msg="已開啟隱私權政策">隱私權政策</button>
          <span> 丨 </span>
          <button data-action="toast" data-msg="已開啟網站地圖">網站地圖</button>
        </div>
      </div>
    </div>
  `;
}

// =========================================================
// SCREEN 4: GAME DETAIL
// =========================================================
function renderGameDetailScreen() {
  const g = getGameById(state.activeGameId);
  const relatedEvents = NEWS_LIST.slice(0, 2);
  const recommendedGames = GAMES.filter((x) => x.id !== g.id).slice(0, 4);

  return `
    <div class="detail-screen">
      <!-- Top Video Cover -->
      <div class="detail-video-hero" data-open-video="${g.id}">
        <img src="${g.videoThumb || g.banner}" alt="${escapeHtml(g.title)}" />
        <div class="detail-hero-gradient"></div>
        <button class="detail-back-btn" data-action="go-back" aria-label="返回">
          ${ICONS.chevronLeft(20, '#ffffff')}
        </button>
        <div class="detail-play-center">
          ${ICONS.youtubePlay()}
        </div>
      </div>

      <!-- Blurred Header Bar -->
      <div class="detail-glass-bar">
        <div class="detail-glass-blur" style="background-image:url('${g.videoThumb || g.banner}')"></div>
        <div class="detail-glass-inner">
          <div class="detail-header-left">
            <img class="detail-icon" src="${g.icon}" alt="${escapeHtml(g.title)}" />
            <div style="min-width:0;">
              <div class="detail-title line-clamp-1">${escapeHtml(g.title)}</div>
              <div class="detail-genre">${escapeHtml(g.detailGenre)}</div>
              <div class="detail-sub line-clamp-1">${escapeHtml(g.subtitle)}</div>
            </div>
          </div>
          <button class="btn-start-neon" style="min-width:68px;" data-launch-game="${g.id}">Start</button>
        </div>
      </div>

      <!-- Vertical Screenshots -->
      <div class="detail-screenshots no-scrollbar">
        ${g.screenshots
          .map(
            (src, idx) => `
          <img class="detail-shot" src="${src}" alt="${escapeHtml(g.title)} 畫面 ${idx + 1}" data-open-lightbox="${src}" />
        `,
          )
          .join('')}
      </div>

      <!-- Description & Expandable FAQ -->
      <div class="detail-desc-block">
        <p class="detail-desc-text ${state.detailExpanded ? '' : 'line-clamp-4'}">
          ${escapeHtml(g.description)}
        </p>

        ${
          state.detailExpanded && g.faq?.length
            ? `
          <div class="detail-faq-list">
            ${g.faq
              .map(
                (item) => `
              <div class="detail-faq-item">
                <div class="detail-faq-q">Q. ${escapeHtml(item.q)}</div>
                <div class="detail-faq-a">${escapeHtml(item.a)}</div>
              </div>
            `,
              )
              .join('')}
          </div>
        `
            : ''
        }

        <button class="detail-more-btn" data-action="toggle-detail-expand">
          <span>${state.detailExpanded ? '收起' : '更多'}</span>
          <span style="display:inline-flex;transform:rotate(${state.detailExpanded ? '180deg' : '0deg'});transition:transform 0.2s;">
            ${ICONS.chevronDown(14, 'rgba(255,255,255,0.55)')}
          </span>
        </button>
      </div>

      <!-- 官方账号 -->
      <section class="detail-section">
        <h3 class="detail-section-title">官方账号</h3>
        <div class="official-sns-row">
          <button class="official-sns-btn" style="background:#06c755;color:#fff;" data-action="toast" data-msg="已開啟 ${escapeHtml(g.shortTitle)} 官方 LINE">
            ${ICONS.snsIcon('line', 40)}
          </button>
          <button class="official-sns-btn" style="background:#000;border:1px solid rgba(255,255,255,0.16);" data-action="toast" data-msg="已開啟 ${escapeHtml(g.shortTitle)} 官方 X">
            ${ICONS.snsIcon('x', 40)}
          </button>
          <button class="official-sns-btn" style="background:#1877f2;color:#fff;" data-action="toast" data-msg="已開啟 ${escapeHtml(g.shortTitle)} 官方 Facebook">
            ${ICONS.snsIcon('facebook', 40)}
          </button>
          <button class="official-sns-btn" style="background:#3a3a3c;color:#fff;" data-action="toast" data-msg="已開啟 ${escapeHtml(g.shortTitle)} 官方頁面">
            ${ICONS.snsIcon('apple', 40)}
          </button>
        </div>
      </section>

      <!-- 相关活动 -->
      <section class="detail-section">
        <h3 class="detail-section-title">相关活动</h3>
        <div class="detail-events-list">
          ${relatedEvents
            .map(
              (n) => `
            <article class="news-row-card" data-open-news="${n.id}">
              <img class="news-thumb" src="${n.image}" alt="${escapeHtml(n.title)}" />
              <div class="news-row-info">
                <div class="news-row-title line-clamp-2">${escapeHtml(n.title)}</div>
                <div class="news-meta-line">
                  ${ICONS.statusTag(n.status, n.statusLabel)}
                  <span class="news-row-time">${escapeHtml(n.date)}</span>
                </div>
              </div>
            </article>
          `,
            )
            .join('')}
        </div>
      </section>

      <!-- 推荐游戏 -->
      <section class="detail-section">
        <h3 class="detail-section-title">推荐游戏</h3>
        <div class="detail-recs-list">
          ${recommendedGames.map(renderGameRow).join('')}
        </div>
      </section>
    </div>
  `;
}

// =========================================================
// SCREEN 5: NEWS LIST
// =========================================================
function renderNewsListScreen() {
  const filters = ['全部', '官方', '活动', '资讯'];
  const q = state.newsSearchQuery.trim().toLowerCase();
  const filtered = NEWS_LIST.filter((n) => {
    const matchCat =
      state.newsCategory === '全部' || n.category === state.newsCategory;
    if (!matchCat) return false;
    if (!q) return true;
    return (
      n.title.toLowerCase().includes(q) ||
      n.introHeading.toLowerCase().includes(q)
    );
  });

  return `
    <div class="news-list-screen">
      <header class="top-nav-bar">
        <div class="top-nav-left">
          <button data-action="go-back" aria-label="返回" style="display:flex;align-items:center;">
            ${ICONS.chevronLeft(22, '#ffffff')}
          </button>
          <h1 class="top-nav-title font-inter">NEWS</h1>
        </div>
        <button data-action="toggle-news-search" aria-label="搜尋新聞" style="padding:4px;">
          ${ICONS.search(21, '#ffffff')}
        </button>
      </header>

      ${
        state.newsSearchOpen
          ? `
        <div class="search-bar-wrap" style="margin-top:8px;margin-bottom:4px;">
          <div class="search-input-box">
            ${ICONS.search(17, '#595959')}
            <input
              id="news-search-input"
              class="search-input"
              type="text"
              value="${escapeHtml(state.newsSearchQuery)}"
              placeholder="搜尋新聞或活動關鍵字..."
              autocomplete="off"
            />
            ${
              state.newsSearchQuery
                ? `<button class="search-clear-btn" data-action="clear-news-search">${ICONS.close(12, '#ffffff')}</button>`
                : ''
            }
          </div>
        </div>
      `
          : ''
      }

      <div class="news-filter-row">
        ${filters
          .map(
            (cat) => `
          <button class="news-filter-pill ${state.newsCategory === cat ? 'active' : ''}" data-select-news-cat="${cat}">
            ${cat}
          </button>
        `,
          )
          .join('')}
      </div>

      <div class="news-cards-wrap">
        ${
          filtered.length
            ? filtered
                .map(
                  (n) => `
            <article class="news-row-card" data-open-news="${n.id}">
              <img class="news-thumb" src="${n.image}" alt="${escapeHtml(n.title)}" />
              <div class="news-row-info">
                <div class="news-row-title line-clamp-2">${escapeHtml(n.title)}</div>
                <div class="news-meta-line">
                  ${ICONS.statusTag(n.status, n.statusLabel)}
                  <span class="news-row-time">${escapeHtml(n.date)}</span>
                </div>
              </div>
            </article>
          `,
                )
                .join('')
            : `<div class="empty-search-state">暫無符合條件的新聞資訊</div>`
        }
      </div>
    </div>
  `;
}

// =========================================================
// SCREEN 6: NEWS DETAIL
// =========================================================
function renderNewsDetailScreen() {
  const n = getNewsById(state.activeNewsId);
  const linkedGame = getGameById(n.gameId);
  const alreadyReg = state.preregisteredIds.has(linkedGame.id);

  return `
    <div class="news-detail-screen">
      <header class="top-nav-bar">
        <div class="top-nav-left" style="flex:1;">
          <button data-action="go-back" aria-label="返回" style="display:flex;align-items:center;flex-shrink:0;">
            ${ICONS.chevronLeft(22, '#ffffff')}
          </button>
          <h1 class="top-nav-title-sm line-clamp-1">${escapeHtml(n.title)}</h1>
        </div>
      </header>

      <div class="article-meta-bar">
        <div class="article-author">
          <span class="g-badge-circle">${ICONS.gMark(13, '#0d0d0d')}</span>
          <span>G123公式</span>
        </div>
        <div class="article-date">
          ${ICONS.calendar(15)}
          <span>${escapeHtml(n.publishedAgo)}</span>
        </div>
      </div>

      <!-- 遊戲基本資訊 (Intro) -->
      <div class="article-section-bar">
        <span class="article-section-accent"></span>
        <span class="article-section-heading">遊戲基本資訊</span>
      </div>

      <div class="article-body-wrap">
        <h2 class="article-subheading">${escapeHtml(n.introHeading)}</h2>
        <img class="article-hero-img" src="${n.image}" alt="${escapeHtml(n.title)}" />
        ${n.body.map((p) => `<p class="article-paragraph">${escapeHtml(p)}</p>`).join('')}
        <div class="article-copyright">
          ${n.copyright.map((c) => `<div>${escapeHtml(c)}</div>`).join('')}
        </div>
      </div>

      <!-- 遊戲基本資訊 (Linked Game Card) -->
      <div class="article-section-bar">
        <span class="article-section-accent"></span>
        <span class="article-section-heading">遊戲基本資訊</span>
      </div>

      <div class="article-game-card">
        <div class="article-game-row" data-open-game="${linkedGame.id}">
          <img class="article-game-icon" src="${linkedGame.icon}" alt="${escapeHtml(linkedGame.title)}" />
          <div style="min-width:0;">
            <div class="article-game-title">${escapeHtml(linkedGame.title)}</div>
            <div class="article-game-spec">類型：${escapeHtml(linkedGame.detailGenre)}</div>
            <div class="article-game-spec">價格：${escapeHtml(linkedGame.price)}</div>
          </div>
        </div>
        <button
          class="btn-article-primary"
          data-action="${linkedGame.isPrereg ? 'toggle-prereg' : 'launch-game'}"
          data-game-id="${linkedGame.id}"
        >
          ${ICONS.playMini()}
          <span>${linkedGame.isPrereg && alreadyReg ? '已完成事前預約 ✓' : escapeHtml(n.ctaLabel)}</span>
        </button>
      </div>

      <!-- 活动详情 -->
      <div class="article-section-bar">
        <span class="article-section-accent"></span>
        <span class="article-section-heading">活动详情</span>
      </div>

      <div class="event-detail-list">
        ${n.eventDetails
          .map(
            (row) => `
          <div><strong>【${escapeHtml(row.label)}】</strong>${escapeHtml(row.value)}</div>
        `,
          )
          .join('')}
      </div>

      <div style="padding:0 16px;">
        <button class="btn-article-primary" data-action="toast" data-msg="已跳轉官方 LINE 好友預約完成！">
          加入官方LINE好友預約
        </button>
        <button class="btn-article-outline" data-open-game="${linkedGame.id}">
          遊戲官方頁面預約
        </button>
      </div>
    </div>
  `;
}

// =========================================================
// MODALS & INTERACTIVE SHEETS
// =========================================================
function closeModal() {
  modalRootEl.innerHTML = '';
}

function toggleAiWakeBar(forceState = null) {
  const next = forceState !== null ? forceState : !state.aiWakeOpen;
  state.aiWakeOpen = next;
  if (next) {
    clearProactiveBubble(true);
    state.aiWakeExpanded = state.aiMessages.length > 0 || state.aiThinking;
  }
  renderAiWakeBar();
  if (next && !state.aiThinking) {
    setTimeout(() => document.getElementById('ai-wake-input')?.focus(), 60);
  }
}

function resolveAiReply(text, preset = null) {
  if (preset) {
    return {
      thinking: preset.thinking || '正在为你思考最合适的方案...',
      reply: preset.reply,
      recIds: preset.recommendedGameIds || [],
    };
  }
  const lower = text.toLowerCase();
  if (lower.includes('福利') || lower.includes('活動') || lower.includes('活动') || lower.includes('預約') || lower.includes('预约')) {
    return {
      thinking: '正在扫描今日 G123 联动活动与高价值福利...',
      reply: AI_QUICK_PROMPTS[1].reply,
      recIds: ['kusuriya', 'assassin'],
    };
  }
  if (lower.includes('攻略') || lower.includes('新手') || lower.includes('狂賭') || lower.includes('狂赌') || lower.includes('命运回廊')) {
    return {
      thinking: '正在检索《狂赌之渊》最新开荒路线与养成攻略...',
      reply: AI_QUICK_PROMPTS[2].reply,
      recIds: ['kakegurui'],
    };
  }
  if (lower.includes('vip') || lower.includes('領獎') || lower.includes('领奖') || lower.includes('r10')) {
    return {
      thinking: '正在检查 R10 会员 GW1RSOVQ 的待领权益...',
      reply: AI_QUICK_PROMPTS[3].reply,
      recIds: ['queensblade'],
    };
  }
  if (lower.includes('推薦') || lower.includes('推荐') || lower.includes('游戏')) {
    return {
      thinking: '正在分析你常玩的游戏偏好与近期热度榜...',
      reply: AI_QUICK_PROMPTS[0].reply,
      recIds: ['kakegurui', 'doraemon'],
    };
  }
  return {
    thinking: '正在理解你的需求并匹配 G123 游戏库...',
    reply: `已为你分析「${text}」！结合当前人气与免下载即玩体验，推荐以下两款好评作品：`,
    recIds: ['kakegurui', 'maidragon'],
  };
}

function handleAiQuery(text, preset = null) {
  if (state.aiThinking) return;
  if (aiReplyTimer) clearTimeout(aiReplyTimer);
  if (aiStreamTimer) clearInterval(aiStreamTimer);

  const plan = resolveAiReply(text, preset);

  // Step 1: Immediately send user message & enter authentic AI thinking state
  state.aiMessages.push({ role: 'user', text });
  state.aiThinking = true;
  state.aiThinkingText = plan.thinking;
  state.aiWakeOpen = true;
  state.aiWakeExpanded = true;
  renderAiWakeBar();

  // Step 2: After realistic thinking delay, stream reply smoothly then reveal cards
  aiReplyTimer = setTimeout(() => {
    state.aiThinking = false;
    const msg = {
      role: 'assistant',
      text: '',
      recommendedGameIds: plan.recIds,
      showRecs: false,
    };
    state.aiMessages.push(msg);
    renderAiWakeBar();

    const fullText = plan.reply;
    let cursor = 0;
    aiStreamTimer = setInterval(() => {
      cursor = Math.min(fullText.length, cursor + 4);
      msg.text = fullText.slice(0, cursor);
      if (cursor >= fullText.length) {
        clearInterval(aiStreamTimer);
        aiStreamTimer = null;
        msg.showRecs = true;
      }
      renderAiWakeBar();
    }, 22);
  }, 920);
}

function openGameLauncher(gameId, opts = {}) {
  const g = getGameById(gameId);
  state.aiWakeOpen = false;
  renderAiWakeBar();
  clearProactiveBubble(true);

  modalRootEl.innerHTML = `
    <div class="launcher-overlay">
      <div class="launcher-bg-blur" style="background-image:url('${g.banner || g.icon}')"></div>
      <div class="launcher-content">
        <img class="launcher-icon" src="${g.icon}" alt="${escapeHtml(g.title)}" />
        <div style="font-size:17px;font-weight:700;color:#fff;">${escapeHtml(g.title)}</div>
        <div style="font-size:12px;color:rgba(255,255,255,0.68);margin-top:6px;">免下載 HTML5 雲端秒開中...</div>
        <div class="launcher-progress-bar">
          <div id="launcher-fill" class="launcher-progress-fill" style="width:28%;"></div>
        </div>
        <div id="launcher-status" style="font-size:11.5px;color:#e3ff34;">正在載入遊戲資源 28%</div>
      </div>
    </div>
  `;

  let progress = 28;
  const interval = setInterval(() => {
    progress = Math.min(100, progress + 36);
    const fill = document.getElementById('launcher-fill');
    const status = document.getElementById('launcher-status');
    if (!fill) {
      clearInterval(interval);
      return;
    }
    fill.style.width = `${progress}%`;
    if (progress >= 100) {
      clearInterval(interval);
      status.textContent = '進入遊戲中...';
      setTimeout(() => openInGameStage(gameId, opts), 220);
    } else {
      status.textContent = `正在載入遊戲資源 ${progress}%`;
    }
  }, 180);
}

// =========================================================
// G123 GAME In-Game Playable Stage + Floating Mini AI Assistant (7516:58732)
// =========================================================
function openInGameStage(gameId, opts = {}) {
  state.ingame.open = true;
  state.ingame.gameId = gameId || 'kakegurui';
  state.ingame.mode = opts.mode || 'rewards';
  state.ingame.assistantOpen = opts.autoOpenAssistant !== false;

  if (opts.injectPackTip) {
    state.ingame.mode = 'chat';
    state.ingame.messages = [
      {
        role: 'assistant',
        text: '检测到你正准备冲刺下一张地图！「狂赌之渊」限时骰子礼包 100元得100个骰子（附赠 1 元新手大礼包入口），现在入手性价比最高，需要帮你直达礼包页或先查看命运回廊攻略吗？',
      },
    ];
  }

  renderInGameStage();
}

function exitInGameStage() {
  state.ingame.open = false;
  state.ingame.assistantOpen = false;
  closeModal();
  state.hasReturnedFromGame = true;
  if (state.route === 'home') {
    scheduleContextualProactiveAi();
  }
}

function handleInGameChat(text) {
  state.ingame.messages.push({ role: 'user', text });
  let reply = '';
  if (text.includes('1元') || text.includes('礼包')) {
    reply = '【1元新手大礼包】含：高级骰子×30、金币20万、SSR早乙女芽亚里体验卡（7天）。点击下方即可免跳转直购，助你轻松跨过命运回廊第 5 关卡点！';
  } else if (text.includes('命运回廊') || text.includes('攻略')) {
    reply = '命运回廊冲关技巧：① 优先用每日领取的 50 万金币把蛇喰梦子倍率升至 Lv.12；② 遇到高倍风险格前保留 2 颗遥控骰子；③ 集齐 70 颗免费骰子可一次连开 3 个宝箱。';
  } else if (text.includes('领取') || text.includes('道具')) {
    if (!state.ingame.rewardsClaimed) {
      state.ingame.rewardsClaimed = true;
      showToast('已一键领取：骰子×70、金币50万、R级角色 早乙女芽亞里！');
    }
    reply = '已帮你把今日全部免费道具收入背包！建议先用 50 万金币升级主力角色提升战力，再用 70 颗骰子推进下一张地图～';
  } else {
    reply = `收到你的问题「${text}」啦！建议优先利用今日免费领取的骰子与金币提升命运回廊等级，遇到卡关随时叫我。`;
  }
  state.ingame.messages.push({ role: 'assistant', text: reply });
  renderInGameStage();
}

function renderInGameStage() {
  if (!state.ingame.open) return;
  const g = getGameById(state.ingame.gameId);
  const bgImg = g.id === 'kakegurui' ? ASSETS.ingameKakegurui : (g.banner || g.videoThumb);

  const cardBodyHtml =
    state.ingame.mode === 'rewards'
      ? `
        <div>零喰清算，早上好呀！</div>
        <div>需要我帮你领取今日游戏内的免费道具吗？</div>
        <ul class="ingame-reward-list">
          ${INGAME_REWARDS.map(
            (item) => `<li class="${state.ingame.rewardsClaimed ? 'claimed' : ''}"><span>·</span><span>${escapeHtml(item)}</span></li>`,
          ).join('')}
        </ul>
        <div>如果您需要您可以和我说，领取道具。</div>
        <button class="btn-ingame-claim ${state.ingame.rewardsClaimed ? 'claimed' : ''}" data-action="ingame-claim-all">
          ${state.ingame.rewardsClaimed ? '已全部领取 ✓' : '一键领取'}
        </button>
        ${
          state.ingame.rewardsClaimed
            ? `<div class="ingame-followup-tip">已帮你全部收入背包（骰子×70、金币50万、R级角色 早乙女芽亞里）！建议先用 50 万金币升级「命运回廊」提高战力，再用骰子冲刺下一张地图～</div>`
            : ''
        }
      `
      : `
        <div class="ingame-chat-chips">
          <button class="ai-wake-mode-chip" data-ingame-prompt="升级命运回廊攻略">命运回廊攻略</button>
          <button class="ai-wake-mode-chip" data-ingame-prompt="查看1元新手大礼包">1元新手大礼包</button>
          <button class="ai-wake-mode-chip" data-ingame-prompt="领取今日免费道具">一键领道具</button>
        </div>
        <div class="ingame-chat-messages no-scrollbar" id="ingame-chat-messages">
          ${state.ingame.messages
            .map((m) => `<div class="ai-msg ${m.role}">${escapeHtml(m.text)}</div>`)
            .join('')}
        </div>
        <form class="ingame-chat-input-row" id="ingame-chat-form">
          <input id="ingame-chat-input" class="ai-wake-input" style="font-size:12.5px;" type="text" placeholder="问攻略、道具用法或性价比礼包..." autocomplete="off" />
          <button type="submit" class="ai-wake-send-btn ready" style="width:26px;height:26px;" aria-label="发送">
            ${ICONS.arrowUp(13, '#111111')}
          </button>
        </form>
      `;

  const cardHtml = state.ingame.assistantOpen
    ? `
      <div class="ingame-ai-card">
        <div class="ingame-ai-header">
          <div class="ingame-ai-brand">
            ${ICONS.aiGradientMark(24)}
            <span>AI 助手</span>
          </div>
          <div class="ingame-ai-actions">
            <button data-action="ingame-toggle-mode" aria-label="切换对话模式" style="display:flex;align-items:center;opacity:${state.ingame.mode === 'chat' ? '1' : '0.8'};">
              ${ICONS.chatBubble(17, state.ingame.mode === 'chat' ? '#f2b0fc' : 'rgba(255,255,255,0.85)')}
            </button>
            <span class="ingame-ai-divider"></span>
            <button data-action="ingame-close-card" aria-label="收起 AI 助手" style="display:flex;align-items:center;">
              ${ICONS.close(17, 'rgba(255,255,255,0.85)')}
            </button>
          </div>
        </div>
        <div class="ingame-ai-body">
          ${cardBodyHtml}
        </div>
      </div>
    `
    : '';

  modalRootEl.innerHTML = `
    <div class="ingame-stage">
      <img class="ingame-canvas-img" src="${bgImg}" alt="${escapeHtml(g.title)}" />
      <button class="ingame-exit-pill" data-action="exit-ingame">
        ${ICONS.chevronLeft(15, '#ffffff')}
        <span>返回 G123</span>
      </button>
      ${cardHtml}
      <button class="ingame-ai-orb" data-action="ingame-toggle-card" aria-label="游戏内 AI 助手">
        <span class="ai-orb-sphere" aria-hidden="true"></span>
        <img src="${ASSETS.aiOrbIcon}" alt="AI" />
      </button>
    </div>
  `;

  const msgEl = document.getElementById('ingame-chat-messages');
  if (msgEl) msgEl.scrollTop = msgEl.scrollHeight;

  const form = document.getElementById('ingame-chat-form');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('ingame-chat-input');
    const text = input?.value.trim();
    if (!text) return;
    handleInGameChat(text);
  });
}

function openVideoPreview(gameId) {
  const g = getGameById(gameId);
  modalRootEl.innerHTML = `
    <div class="center-modal-wrap" data-backdrop-close="true">
      <div style="width:100%;max-width:343px;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
          <span style="font-size:14px;font-weight:600;color:#fff;" class="line-clamp-1">${escapeHtml(g.title)} · 官方 PV</span>
          <button class="sheet-close-btn" data-action="close-modal">${ICONS.close(16, '#ffffff')}</button>
        </div>
        <div style="position:relative;border-radius:16px;overflow:hidden;border:1px solid rgba(255,255,255,0.15);background:#000;">
          <img src="${g.videoThumb || g.banner}" alt="" style="width:100%;aspect-ratio:16/9;object-fit:cover;display:block;opacity:0.9;" />
          <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgba(0,0,0,0.38);padding:16px;text-align:center;">
            <div style="font-size:13px;font-weight:600;color:#e3ff34;margin-bottom:8px;">正在播放官方宣傳預告</div>
            <div style="font-size:12px;color:rgba(255,255,255,0.82);margin-bottom:16px;">${escapeHtml(g.subtitle)}</div>
            <button class="btn-start-neon" style="height:32px;padding:0 20px;font-size:13px;" data-launch-game="${g.id}">立即試玩</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function openLightbox(src) {
  modalRootEl.innerHTML = `
    <div class="center-modal-wrap" data-action="close-modal">
      <img src="${src}" alt="遊戲截圖預覽" style="max-width:92%;max-height:78%;border-radius:16px;object-fit:contain;box-shadow:0 20px 60px rgba(0,0,0,0.7);" />
    </div>
  `;
}

function openLanguageSheet() {
  modalRootEl.innerHTML = `
    <div class="modal-backdrop" data-backdrop-close="true">
      <div class="modal-sheet">
        <div class="sheet-handle"></div>
        <div class="sheet-header">
          <span class="sheet-title">選擇語言</span>
          <button class="sheet-close-btn" data-action="close-modal">${ICONS.close(16, '#ffffff')}</button>
        </div>
        <div style="padding:10px 16px 28px;display:flex;flex-direction:column;gap:8px;">
          ${LANGUAGES.map(
            (lang) => `
            <button
              class="settings-row"
              style="padding:0 14px;border-radius:14px;background:${state.language === lang.code ? 'rgba(227,255,52,0.12)' : 'rgba(255,255,255,0.04)'};border:1px solid ${state.language === lang.code ? 'rgba(227,255,52,0.45)' : 'transparent'};"
              data-set-lang="${lang.code}"
            >
              <span style="font-size:14px;font-weight:500;color:${state.language === lang.code ? '#e3ff34' : '#ffffff'};">${lang.label}</span>
              ${state.language === lang.code ? '<span style="color:#e3ff34;font-weight:700;">✓</span>' : ''}
            </button>
          `,
          ).join('')}
        </div>
      </div>
    </div>
  `;
}

function openVipSheet() {
  modalRootEl.innerHTML = `
    <div class="modal-backdrop" data-backdrop-close="true">
      <div class="modal-sheet">
        <div class="sheet-handle"></div>
        <div class="sheet-header">
          <span class="sheet-title">G123 VIP R10 專屬權益</span>
          <button class="sheet-close-btn" data-action="close-modal">${ICONS.close(16, '#ffffff')}</button>
        </div>
        <div style="padding:16px 18px 28px;display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;align-items:center;gap:14px;padding:14px;border-radius:18px;background:linear-gradient(135deg,rgba(86,118,181,0.35),rgba(210,225,255,0.15));border:1px solid rgba(115,152,224,0.4);">
            <img src="${ASSETS.vipBadgeR10}" alt="R10" style="width:68px;height:auto;" />
            <div>
              <div style="font-size:16px;font-weight:700;color:#fff;">尊貴等級 R10</div>
              <div style="font-size:12px;color:rgba(255,255,255,0.72);margin-top:4px;">本月累計消費 ¥${USER_PROFILE.monthlySpend}</div>
              <div style="font-size:11.5px;color:#e3ff34;margin-top:3px;">距離下一里程碑還差 37,300 積分</div>
            </div>
          </div>
          <div class="detail-faq-item">
            <div class="detail-faq-q">專屬客服 1 對 1 極速通道</div>
            <div class="detail-faq-a">全天候優先響應遊戲帳號與儲值諮詢。</div>
          </div>
          <div class="detail-faq-item">
            <div class="detail-faq-q">每月限定禮包與新遊先行測試資格</div>
            <div class="detail-faq-a">搶先體驗未上市新遊並領取 R10 專屬高階道具箱。</div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function openPlayedGamesSheet() {
  const games = USER_PROFILE.playedGameIds.map(getGameById);
  modalRootEl.innerHTML = `
    <div class="modal-backdrop" data-backdrop-close="true">
      <div class="modal-sheet">
        <div class="sheet-handle"></div>
        <div class="sheet-header">
          <span class="sheet-title">陪伴的遊戲（${games.length} 款）</span>
          <button class="sheet-close-btn" data-action="close-modal">${ICONS.close(16, '#ffffff')}</button>
        </div>
        <div style="padding:14px 16px 28px;overflow-y:auto;display:flex;flex-direction:column;gap:14px;">
          ${games.map(renderGameRow).join('')}
        </div>
      </div>
    </div>
  `;
}

// =========================================================
// Master Render & Event Delegation
// =========================================================
function renderScreen() {
  switch (state.route) {
    case 'home':
      viewportEl.innerHTML = renderHomeScreen();
      break;
    case 'search':
      viewportEl.innerHTML = renderSearchScreen();
      bindSearchInput();
      break;
    case 'profile':
      viewportEl.innerHTML = renderProfileScreen();
      break;
    case 'game-detail':
      viewportEl.innerHTML = renderGameDetailScreen();
      break;
    case 'news-list':
      viewportEl.innerHTML = renderNewsListScreen();
      bindNewsSearchInput();
      break;
    case 'news-detail':
      viewportEl.innerHTML = renderNewsDetailScreen();
      break;
    default:
      viewportEl.innerHTML = renderHomeScreen();
  }
}

function bindSearchInput() {
  const input = document.getElementById('game-search-input');
  if (!input) return;
  input.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    const col = document.querySelector('.search-results-col');
    if (col) {
      const filtered = getFilteredGames();
      col.innerHTML = filtered.length
        ? filtered.map(renderGameRow).join('')
        : `<div class="empty-search-state">未找到符合「${escapeHtml(state.searchQuery)}」的遊戲</div>`;
      // Behavior trigger: 0 search matches → proactively recommend via AI bubble
      if (!filtered.length && state.searchQuery.trim()) {
        triggerProactiveScenario('searchNoPick', 260, true);
      } else if (filtered.length && state.proactiveScenarioId === 'searchNoPick') {
        clearProactiveBubble(false);
      }
    }
    // Keep clear button synced
    const box = input.closest('.search-input-box');
    const existingClear = box?.querySelector('.search-clear-btn');
    if (state.searchQuery && !existingClear && box) {
      const btn = document.createElement('button');
      btn.className = 'search-clear-btn';
      btn.dataset.action = 'clear-search';
      btn.innerHTML = ICONS.close(12, '#ffffff');
      box.appendChild(btn);
    } else if (!state.searchQuery && existingClear) {
      existingClear.remove();
    }
  });
}

function bindNewsSearchInput() {
  const input = document.getElementById('news-search-input');
  if (!input) return;
  input.focus();
  input.addEventListener('input', (e) => {
    state.newsSearchQuery = e.target.value;
    renderScreen();
    const newInput = document.getElementById('news-search-input');
    if (newInput) {
      newInput.focus();
      newInput.setSelectionRange(newInput.value.length, newInput.value.length);
    }
  });
}

function renderAll() {
  renderScreen();
  renderBottomNav();
  renderQuickPlayBar();
  renderProactiveAiBubble();
  renderAiWakeBar();
  renderDetailStickyCta();
  updateStatusBarBackdrop();
}

// Global Scroll Listener: Status Bar Backdrop + Quick-Play collapse + Behavior-driven Proactive AI triggers
viewportEl.addEventListener('scroll', () => {
  updateStatusBarBackdrop();
  // Rule 2: If proactive bubble is already open and user keeps scrolling away, dismiss it
  if (
    state.proactiveScenarioId &&
    Date.now() - state.proactiveShownAt > 500 &&
    Math.abs(viewportEl.scrollTop - state.proactiveShownScrollTop) > 70
  ) {
    clearProactiveBubble(false);
  }

  if (state.route === 'home') {
    const shouldCollapse = viewportEl.scrollTop > 110;
    if (shouldCollapse !== state.quickPlayCollapsed) {
      state.quickPlayCollapsed = shouldCollapse;
      quickPlayEl.classList.toggle('collapsed', shouldCollapse);
      if (!shouldCollapse) {
        // Quick-play reappeared: immediately hide any proactive AI bubble
        clearProactiveBubble(true);
      } else {
        // Quick-play just collapsed: now safe to show pending Home proactive AI prompt
        scheduleContextualProactiveAi();
      }
    }
    // Scrolling down into Pre-registration / Latest News triggers preregPush
    if (state.quickPlayCollapsed && viewportEl.scrollTop > 1350 && !state.triggeredScenarios.has('preregPush') && !state.proactiveScenarioId) {
      triggerProactiveScenario('preregPush', 350);
    }
  } else if (state.route === 'search') {
    // Scrolling deep in Search without selecting a game triggers AI recommendation
    if (viewportEl.scrollTop > 120 && !state.proactiveScenarioId && !state.triggeredScenarios.has('searchNoPick')) {
      triggerProactiveScenario('searchNoPick', 200);
    }
  }
});

// Rule 2: Any pointer interaction outside the proactive bubble immediately dismisses it
document.getElementById('phone-frame').addEventListener('pointerdown', (e) => {
  if (state.proactiveScenarioId && !e.target.closest('#ai-proactive-bubble')) {
    clearProactiveBubble(false);
  }
}, true);

// Global Click Delegation
document.getElementById('phone-frame').addEventListener('click', (e) => {
  if (e.target.dataset && e.target.dataset.backdropClose === 'true') {
    closeModal();
    return;
  }

  // Clicking outside the wake bar gently retracts it
  if (state.aiWakeOpen && !e.target.closest('#ai-wake-root') && !e.target.closest('[data-action="open-ai"]')) {
    toggleAiWakeBar(false);
  }

  const target = e.target.closest('[data-proactive-action], [data-wake-mode], [data-ingame-prompt], [data-launch-game], [data-open-game], [data-open-news], [data-open-video], [data-open-lightbox], [data-nav], [data-select-cat], [data-select-news-cat], [data-toggle-sns], [data-hero-dot], [data-ai-prompt], [data-ai-open-game], [data-set-lang], [data-action]');
  if (!target) return;

  if (target.dataset.proactiveAction) {
    e.stopPropagation();
    const act = target.dataset.proactiveAction;
    const gid = target.dataset.gameId;
    if (act === 'claim-daily-activities') {
      state.dailyActivityClaimed = true;
      renderProactiveAiBubble();
      showToast('已领取全部免费道具，已发放至邮箱 ✓');
      return;
    }
    clearProactiveBubble(true);
    if (act === 'open-ingame-rewards') {
      openGameLauncher(gid, { mode: 'rewards', autoOpenAssistant: true });
    } else if (act === 'open-ingame-pack') {
      openGameLauncher(gid, { mode: 'chat', autoOpenAssistant: true, injectPackTip: true });
    } else {
      navigate('game-detail', { gameId: gid });
    }
    return;
  }

  if (target.dataset.wakeMode) {
    if (state.aiThinking) return;
    const mode = target.dataset.wakeMode;
    state.aiWakeMode = mode;
    if (mode === 'recommend') {
      const recVariants = [
        {
          thinking: '正在分析你常玩的《蜡笔小新》偏好，匹配同玩法高口碑新游...',
          reply: AI_QUICK_PROMPTS[0].reply,
          recommendedGameIds: ['kakegurui', 'doraemon'],
        },
        {
          thinking: '正在为你筛选 8 月 TOP 人气动漫 IP 养成新作...',
          reply: '除了棋盘博弈类，近期平台热度飙升的两款人气 IP 养成 RPG 也很适合碎片时间畅玩，开局即送免费十连与限定角色：',
          recommendedGameIds: ['maidragon', 'queensblade'],
        },
        {
          thinking: '正在检索高期待新游与战略塔防口碑榜...',
          reply: '如果你想体验偏策略与剧情解谜的新作，强烈推荐这两款近期热度最高的作品，支持免下载秒开：',
          recommendedGameIds: ['kusuriya', 'hotd'],
        },
      ];
      const pick = recVariants[state.aiRecommendTurn % recVariants.length];
      state.aiRecommendTurn += 1;
      handleAiQuery('游戏推荐', pick);
    } else if (mode === 'guide') {
      const guideVariants = [
        {
          thinking: '正在读取你的《狂赌之渊》进度与命运回廊开荒攻略...',
          reply: AI_QUICK_PROMPTS[2].reply,
          recommendedGameIds: ['kakegurui'],
        },
        {
          thinking: '正在汇总今日进行中的联动福利与养成提醒...',
          reply: AI_QUICK_PROMPTS[1].reply,
          recommendedGameIds: ['kusuriya', 'assassin'],
        },
      ];
      const pick = guideVariants[state.aiGuideTurn % guideVariants.length];
      state.aiGuideTurn += 1;
      handleAiQuery('攻略助手', pick);
    }
    return;
  }

  if (target.dataset.ingamePrompt) {
    handleInGameChat(target.dataset.ingamePrompt);
    return;
  }

  if (target.dataset.launchGame) {
    e.stopPropagation();
    openGameLauncher(target.dataset.launchGame);
    return;
  }

  if (target.dataset.aiOpenGame) {
    state.aiWakeOpen = false;
    renderAiWakeBar();
    closeModal();
    navigate('game-detail', { gameId: target.dataset.aiOpenGame });
    return;
  }

  if (target.dataset.openGame) {
    closeModal();
    navigate('game-detail', { gameId: target.dataset.openGame });
    return;
  }

  if (target.dataset.openNews) {
    navigate('news-detail', { newsId: target.dataset.openNews });
    return;
  }

  if (target.dataset.openVideo) {
    openVideoPreview(target.dataset.openVideo);
    return;
  }

  if (target.dataset.openLightbox) {
    openLightbox(target.dataset.openLightbox);
    return;
  }

  if (target.dataset.nav) {
    navigate(target.dataset.nav, {
      category: target.dataset.category || undefined,
    });
    return;
  }

  if (target.dataset.selectCat) {
    state.selectedCategory = target.dataset.selectCat;
    state.searchCatSwitchCount += 1;
    renderScreen();
    // Behavior trigger: switching categories 2+ times without picking a game pops AI helper
    if (state.searchCatSwitchCount >= 2) {
      triggerProactiveScenario('searchNoPick', 300, true);
    }
    return;
  }

  if (target.dataset.selectNewsCat) {
    state.newsCategory = target.dataset.selectNewsCat;
    renderScreen();
    return;
  }

  if (target.dataset.toggleSns) {
    const id = target.dataset.toggleSns;
    const sns = USER_PROFILE.snsAccounts.find((s) => s.id === id);
    if (state.snsConnected.has(id)) {
      state.snsConnected.delete(id);
      showToast(`已解除 ${sns?.name || id} 帳號聯攜`);
    } else {
      state.snsConnected.add(id);
      showToast(`已完成 ${sns?.name || id} 帳號聯攜 ✓`);
    }
    renderScreen();
    return;
  }

  if (target.dataset.heroDot !== undefined) {
    e.stopPropagation();
    switchHeroSlide(Number(target.dataset.heroDot));
    return;
  }

  if (target.dataset.aiPrompt) {
    const preset = AI_QUICK_PROMPTS.find((p) => p.id === target.dataset.aiPrompt);
    if (preset) handleAiQuery(preset.query, preset);
    return;
  }

  if (target.dataset.setLang) {
    state.language = target.dataset.setLang;
    const langObj = LANGUAGES.find((l) => l.code === state.language);
    closeModal();
    renderScreen();
    showToast(`介面語言已切換為 ${langObj?.label}`);
    return;
  }

  const action = target.dataset.action;
  switch (action) {
    case 'go-back':
      e.stopPropagation();
      goBack();
      break;
    case 'open-ai':
      toggleAiWakeBar();
      break;
    case 'ai-collapse-wake':
      toggleAiWakeBar(false);
      break;
    case 'ai-reset-chat':
      if (aiReplyTimer) clearTimeout(aiReplyTimer);
      if (aiStreamTimer) clearInterval(aiStreamTimer);
      state.aiThinking = false;
      state.aiMessages = [];
      state.aiWakeMode = null;
      state.aiWakeExpanded = false;
      renderAiWakeBar();
      setTimeout(() => document.getElementById('ai-wake-input')?.focus(), 50);
      break;
    case 'close-modal':
      closeModal();
      break;
    case 'exit-ingame':
      exitInGameStage();
      break;
    case 'ingame-toggle-card':
      state.ingame.assistantOpen = !state.ingame.assistantOpen;
      renderInGameStage();
      break;
    case 'ingame-close-card':
      state.ingame.assistantOpen = false;
      renderInGameStage();
      break;
    case 'ingame-toggle-mode':
      state.ingame.mode = state.ingame.mode === 'rewards' ? 'chat' : 'rewards';
      renderInGameStage();
      break;
    case 'ingame-claim-all':
      if (!state.ingame.rewardsClaimed) {
        state.ingame.rewardsClaimed = true;
        showToast('已一键领取：骰子×70、金币50万、R级角色 早乙女芽亞里！');
        renderInGameStage();
      } else {
        showToast('今日免费道具已全部领取完毕');
      }
      break;
    case 'clear-search':
      state.searchQuery = '';
      renderScreen();
      break;
    case 'toggle-news-search':
      state.newsSearchOpen = !state.newsSearchOpen;
      if (!state.newsSearchOpen) state.newsSearchQuery = '';
      renderScreen();
      break;
    case 'clear-news-search':
      state.newsSearchQuery = '';
      renderScreen();
      break;
    case 'toggle-detail-expand':
      state.detailExpanded = !state.detailExpanded;
      renderScreen();
      break;
    case 'toggle-prereg': {
      const gid = target.dataset.gameId;
      const g = getGameById(gid);
      if (state.preregisteredIds.has(gid)) {
        state.preregisteredIds.delete(gid);
        showToast(`已取消《${g.shortTitle}》事前登錄`);
      } else {
        state.preregisteredIds.add(gid);
        showToast(`《${g.shortTitle}》事前登錄成功！開服將第一時間通知`);
      }
      renderScreen();
      renderDetailStickyCta();
      break;
    }
    case 'launch-game':
      openGameLauncher(target.dataset.gameId);
      break;
    case 'open-lang-sheet':
      openLanguageSheet();
      break;
    case 'open-vip-sheet':
      openVipSheet();
      break;
    case 'open-played-games':
      openPlayedGamesSheet();
      break;
    case 'toast':
      showToast(target.dataset.msg || '操作成功');
      break;
    default:
      break;
  }
});

function switchHeroSlide(nextIdx) {
  if (nextIdx === state.heroIndex) return;
  const deck = document.getElementById('hero-deck');
  if (!deck) {
    state.prevHeroIndex = state.heroIndex;
    state.heroIndex = nextIdx;
    return;
  }
  const prevIdx = state.heroIndex;
  state.prevHeroIndex = prevIdx;
  state.heroIndex = nextIdx;

  const slides = deck.querySelectorAll('[data-hero-slide]');
  slides.forEach((el) => {
    const idx = Number(el.dataset.heroSlide);
    el.classList.remove('is-active', 'is-leaving', 'is-entering');
    if (idx === nextIdx) {
      el.classList.add('is-entering');
      void el.offsetWidth;
      el.classList.remove('is-entering');
      el.classList.add('is-active');
    } else if (idx === prevIdx) {
      el.classList.add('is-leaving');
    } else {
      el.classList.add('is-entering');
    }
  });
}

// Horizontal swipe support for Hero card deck
let heroTouchStartX = null;
viewportEl.addEventListener('touchstart', (e) => {
  if (e.target.closest('#hero-deck')) {
    heroTouchStartX = e.touches[0].clientX;
  }
}, { passive: true });
viewportEl.addEventListener('touchend', (e) => {
  if (heroTouchStartX === null) return;
  const dx = e.changedTouches[0].clientX - heroTouchStartX;
  heroTouchStartX = null;
  if (Math.abs(dx) > 40) {
    const next = dx < 0 ? (state.heroIndex + 1) % 3 : (state.heroIndex + 2) % 3;
    switchHeroSlide(next);
  }
}, { passive: true });

// Long-press support on Quick-Play bar to pin / unpin games
let longPressTimer = null;
quickPlayEl.addEventListener('pointerdown', (e) => {
  const btn = e.target.closest('[data-longpress-pin], [data-longpress-unpin]');
  if (!btn) return;
  longPressTimer = setTimeout(() => {
    if (btn.dataset.longpressPin) {
      const id = btn.dataset.longpressPin;
      if (!state.pinnedGameIds.includes(id)) {
        state.pinnedGameIds.push(id);
        renderQuickPlayBar();
        showToast(`已將《${getGameById(id).shortTitle}》加入常駐入口`);
      }
    } else if (btn.dataset.longpressUnpin) {
      const id = btn.dataset.longpressUnpin;
      if (state.pinnedGameIds.length > 1) {
        state.pinnedGameIds = state.pinnedGameIds.filter((x) => x !== id);
        renderQuickPlayBar();
        showToast(`已取消《${getGameById(id).shortTitle}》常駐`);
      }
    }
  }, 480);
});
['pointerup', 'pointerleave', 'pointercancel'].forEach((evt) => {
  quickPlayEl.addEventListener(evt, () => {
    if (longPressTimer) {
      clearTimeout(longPressTimer);
      longPressTimer = null;
    }
  });
});

// Auto-rotate Home Hero every 5s (only when on home & no modal open)
heroTimer = setInterval(() => {
  if (state.route === 'home' && !modalRootEl.innerHTML && viewportEl.scrollTop < 60) {
    switchHeroSlide((state.heroIndex + 1) % 3);
  }
}, 5000);

// Initial Render & First-Visit Proactive AI Trigger
if (new URLSearchParams(window.location.search).get('embed') === '1') {
  document.documentElement.classList.add('is-embed');
}

renderAll();
scheduleContextualProactiveAi();

// Portfolio Showcase Bridge (?embed=1): allows parent walkthrough to drive live states cleanly
// while preserving 100% full user interactivity inside the phone at every stop.
const heatZoneEl = document.getElementById('thumb-heatzone-overlay');
let heatZoneTimer = null;

function setHeatZoneVisible(visible, delayMs = 0) {
  if (heatZoneTimer) {
    clearTimeout(heatZoneTimer);
    heatZoneTimer = null;
  }
  if (!heatZoneEl) return;
  if (!visible) {
    heatZoneEl.classList.remove('is-visible');
    return;
  }
  if (delayMs > 0) {
    heatZoneEl.classList.remove('is-visible');
    heatZoneTimer = setTimeout(() => {
      heatZoneTimer = null;
      if (state.route === 'home' && !state.quickPlayCollapsed) {
        heatZoneEl.classList.add('is-visible');
      }
    }, delayMs);
  } else {
    heatZoneEl.classList.add('is-visible');
  }
}

function getPreregSectionBlock() {
  const preregHeading = Array.from(viewportEl.querySelectorAll('.section-title-sm')).find((el) =>
    (el.textContent || '').includes('事前')
  );
  return preregHeading ? preregHeading.closest('.section-block') : null;
}

function getViewportElementTop(el) {
  if (!el) return null;
  const vr = viewportEl.getBoundingClientRect();
  const er = el.getBoundingClientRect();
  return er.top - vr.top + viewportEl.scrollTop;
}

window.addEventListener('message', (event) => {
  const data = event && event.data;
  if (!data) return;

  if (data.type === 'G123_SHOWCASE_HEATZONE') {
    setHeatZoneVisible(Boolean(data.visible), Number(data.delayMs || 0));
    return;
  }

  if (data.type !== 'G123_SHOWCASE_STEP') return;
  const step = data.step;

  function resetOverlays() {
    if (proactiveTimer) {
      clearTimeout(proactiveTimer);
      proactiveTimer = null;
    }
    if (searchLingerTimer) {
      clearTimeout(searchLingerTimer);
      searchLingerTimer = null;
    }
    setHeatZoneVisible(false, 0);
    state.ingame.open = false;
    state.ingame.assistantOpen = false;
    state.aiWakeOpen = false;
    state.aiWakeExpanded = false;
    state.proactiveScenarioId = null;
    proactiveAiEl.classList.add('hidden');
    proactiveAiEl.innerHTML = '';
    modalRootEl.innerHTML = '';
  }

  switch (step) {
    case 'home-hero':
      resetOverlays();
      state.route = 'home';
      state.history = [];
      state.quickPlayCollapsed = false;
      state.heroIndex = 0;
      renderAll();
      viewportEl.scrollTo({ top: 0, behavior: 'auto' });
      if (data.entered) {
        setHeatZoneVisible(true, 2000);
      }
      break;

    case 'home-feed': {
      resetOverlays();
      state.triggeredScenarios.add('firstVisit');
      if (state.route !== 'home') {
        state.route = 'home';
        state.history = [];
        renderAll();
      }
      state.quickPlayCollapsed = true;
      renderQuickPlayBar();
      const lastVideoCard = viewportEl.querySelector('.video-list > div:last-child');
      const cardTop = getViewportElementTop(lastVideoCard);
      const targetTop = cardTop !== null ? Math.max(0, cardTop - 56) : 1380;
      viewportEl.scrollTo({ top: targetTop, behavior: 'smooth' });
      break;
    }

    case 'ai-platform': {
      resetOverlays();
      if (state.route !== 'home') {
        state.route = 'home';
        state.history = [];
        state.quickPlayCollapsed = true;
        renderAll();
      } else {
        state.quickPlayCollapsed = true;
        renderQuickPlayBar();
      }
      state.dailyActivityClaimed = false;
      const preregBlock = getPreregSectionBlock();
      const preregTop = getViewportElementTop(preregBlock);
      // 滚动至「事前預約」贴近最顶部的位置，随后弹出 AI 一键领取卡片
      const topPrereg = preregTop !== null ? Math.max(600, preregTop - 62) : 1720;
      viewportEl.scrollTo({ top: topPrereg, behavior: 'smooth' });
      state.proactiveScenarioId = 'dailyActivityClaim';
      state.proactiveShownAt = Date.now() + 1400;
      state.proactiveShownScrollTop = topPrereg;
      renderProactiveAiBubble();
      break;
    }

    case 'library-search':
      resetOverlays();
      state.route = 'search';
      state.history = [];
      state.searchQuery = '';
      state.selectedCategory = 'ALL';
      renderAll();
      viewportEl.scrollTo({ top: 0, behavior: 'auto' });
      break;

    case 'library-ai-rec':
      resetOverlays();
      if (state.route !== 'search') {
        state.route = 'search';
        state.history = [];
        state.searchQuery = '';
        state.selectedCategory = 'ALL';
        renderAll();
      }
      viewportEl.scrollTo({ top: 240, behavior: 'smooth' });
      state.proactiveScenarioId = 'searchNoPick';
      state.proactiveShownAt = Date.now() + 1200;
      state.proactiveShownScrollTop = 240;
      renderProactiveAiBubble();
      break;

    case 'ai-ingame':
      resetOverlays();
      state.route = 'home';
      state.history = [];
      renderAll();
      openInGameStage('kakegurui', { mode: 'rewards', autoOpenAssistant: true });
      break;

    case 'game-detail':
      resetOverlays();
      state.route = 'game-detail';
      state.activeGameId = 'kakegurui';
      state.detailExpanded = false;
      renderAll();
      viewportEl.scrollTo({ top: 0, behavior: 'auto' });
      break;

    case 'news-list':
      resetOverlays();
      state.route = 'news-list';
      state.newsCategory = '全部';
      state.newsSearchOpen = false;
      state.newsSearchQuery = '';
      renderAll();
      viewportEl.scrollTo({ top: 0, behavior: 'auto' });
      break;

    case 'profile-vip':
      resetOverlays();
      state.route = 'profile';
      state.history = [];
      renderAll();
      viewportEl.scrollTo({ top: 0, behavior: 'auto' });
      break;

    default:
      break;
  }
});
