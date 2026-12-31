import {
  SAMPLE_UPLOAD_IMAGES,
  createInitialGames,
  getNextTaskReply,
} from './data.js';

// =========================================================
// SVG Icons (Crisp 1:1 Lucide / Phosphor equivalents)
// =========================================================
const ICONS = {
  gamepad: (size = 14) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <line x1="6" y1="11" x2="10" y2="11"/><line x1="8" y1="9" x2="8" y2="13"/>
      <line x1="15" y1="12" x2="15.01" y2="12"/><line x1="18" y1="10" x2="18.01" y2="10"/>
      <path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"/>
    </svg>`,
  chat: (size = 14) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>
    </svg>`,
  chevronRight: (size = 16) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="m9 18 6-6-6-6"/>
    </svg>`,
  chevronDown: (size = 16) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="m6 9 6 6 6-6"/>
    </svg>`,
  check: (size = 13) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="#4BDE7F" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="20 6 9 17 4 12"/>
    </svg>`,
  progressRing: (size = 18) => `
    <svg width="${size}" height="${size}" viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="10" r="7" stroke="rgba(227,255,52,0.22)" stroke-width="2"/>
      <path d="M10 3 A7 7 0 0 1 17 10" stroke="#E3FF34" stroke-width="2" stroke-linecap="round"/>
    </svg>`,
  paperclip: (size = 18) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      <path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>
    </svg>`,
  arrowUp: (size = 16) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
      <path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>
    </svg>`,
  user: (size = 16) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/>
      <circle cx="12" cy="7" r="4"/>
    </svg>`,
  close: (size = 11) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
    </svg>`,
  reset: (size = 12) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>
    </svg>`,
  image: (size = 14) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      <rect width="18" height="18" x="3" y="3" rx="2" ry="2"/>
      <circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>
    </svg>`,
  upload: (size = 14) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
      <polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
    </svg>`,
};

// =========================================================
// Application State
// =========================================================
const state = {
  scheme: 'scheme1', // 'scheme1' | 'scheme2' | 'scheme3'
  s1Style: 'list', // 'list' | 'card'
  s1Collapsed: false,
  s2OverlayMode: 'top', // 'top' | 'drawer'
  s2Open: false,
  s3GameMenuOpen: false,
  attachMenuOpen: false,
  activeNav: '首页',
  games: createInitialGames(),
  selectedGameId: 'eternal',
  expandedTaskIds: {}, // { [gameId_taskId]: boolean }
  draftText: '',
  draftImages: [],
  activeAnchorId: 'e-m1',
  toastTimer: null,
  toastText: '',
};

const appEl = document.getElementById('app');

// =========================================================
// Helpers
// =========================================================
function getSelectedGame() {
  return state.games.find((g) => g.id === state.selectedGameId) || state.games[0];
}

function getGameBadge(game) {
  const doneCount = game.tasks.filter((t) => t.status === 'done').length;
  if (doneCount === game.tasks.length) {
    return { text: '已上线', type: 'online' };
  }
  return { text: `${doneCount}/${game.tasks.length}`, type: 'progress' };
}

function getVisibleMessages(game) {
  if (state.scheme === 'scheme3' && game.scheme3ExtraMessages) {
    return [...game.messages, ...game.scheme3ExtraMessages];
  }
  return game.messages;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderInlineMarkdown(str) {
  return escapeHtml(str)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/`([^`]+)`/g, '<code>$1</code>');
}

function renderMarkdownBlocks(blocks) {
  return (blocks || [])
    .map((block) => {
      if (block.type === 'heading') {
        return `<div class="md-heading">${block.step ? `<span class="md-step-accent">${escapeHtml(block.step)}</span>` : ''}<span>${escapeHtml(block.text)}</span></div>`;
      }
      if (block.type === 'list') {
        return `<ul class="md-list">${block.items.map((item) => `<li>${renderInlineMarkdown(item)}</li>`).join('')}</ul>`;
      }
      if (block.type === 'quote') {
        return `<div class="md-quote">${renderInlineMarkdown(block.text)}</div>`;
      }
      if (block.type === 'code') {
        return `
          <div class="md-code-block">
            <code>${escapeHtml(block.code)}</code>
            <button type="button" class="md-copy-btn" data-action="copy-code" data-code="${escapeHtml(block.code)}">复制</button>
          </div>`;
      }
      return `<p>${renderInlineMarkdown(block.text)}</p>`;
    })
    .join('');
}

function renderAvatar(game, sizeClass, extraClass = '') {
  if (game.avatarType === 'image') {
    return `
      <div class="game-avatar img-avatar ${sizeClass} ${extraClass}">
        <img src="${game.avatarSrc}" alt="${escapeHtml(game.name)}" />
      </div>`;
  }
  return `
    <div class="game-avatar text-avatar ${sizeClass} ${extraClass}">
      <span>${escapeHtml(game.avatarText)}</span>
    </div>`;
}

function renderTaskDescription(task) {
  if (task.descType === 'l-agent') {
    return `请下载 <button type="button" class="lime-link" data-action="download-l-agent">L-Agent</button>，按提示完成 SDK、登录和支付接入。`;
  }
  return escapeHtml(task.desc);
}

function showToast(text) {
  state.toastText = text;
  const toastEl = document.getElementById('global-toast');
  if (toastEl) {
    toastEl.querySelector('.toast-text').textContent = text;
    toastEl.classList.add('show');
  }
  if (state.toastTimer) clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => {
    const el = document.getElementById('global-toast');
    if (el) el.classList.remove('show');
  }, 2400);
}

function scrollChatToBottom() {
  requestAnimationFrame(() => {
    const scroller = document.getElementById('chat-messages');
    if (scroller) {
      scroller.scrollTop = scroller.scrollHeight;
    }
  });
}

// =========================================================
// Actions
// =========================================================
function completeTask(gameId, taskId) {
  const game = state.games.find((g) => g.id === gameId);
  if (!game) return;
  const idx = game.tasks.findIndex((t) => t.id === taskId);
  if (idx === -1 || game.tasks[idx].status !== 'active') return;

  const completed = game.tasks[idx];
  completed.status = 'done';

  const nextTask = game.tasks[idx + 1] || null;
  if (nextTask && nextTask.status === 'pending') {
    nextTask.status = 'active';
  }

  game.messages.push({
    id: 'u-' + Date.now(),
    role: 'user',
    text: `已完成：${completed.step}. ${completed.title}`,
  });
  game.messages.push(getNextTaskReply(game, completed, nextTask));

  // If in scheme 3, remove mock extra messages once user interacts directly
  if (game.scheme3ExtraMessages) {
    delete game.scheme3ExtraMessages;
  }

  showToast(`已标记完成：${completed.title}`);
  render();
  scrollChatToBottom();
}

function sendMessage() {
  const text = state.draftText.trim();
  const images = [...state.draftImages];
  if (!text && images.length === 0) return;

  const game = getSelectedGame();
  if (game.scheme3ExtraMessages) {
    delete game.scheme3ExtraMessages;
  }

  game.messages.push({
    id: 'u-' + Date.now(),
    role: 'user',
    text,
    images,
  });

  state.draftText = '';
  state.draftImages = [];
  state.attachMenuOpen = false;

  const activeTask = game.tasks.find((t) => t.status === 'active');
  if (activeTask && (text.includes('已完成') || text.includes('完成'))) {
    const idx = game.tasks.indexOf(activeTask);
    activeTask.status = 'done';
    const nextTask = game.tasks[idx + 1] || null;
    if (nextTask && nextTask.status === 'pending') {
      nextTask.status = 'active';
    }
    game.messages.push(getNextTaskReply(game, activeTask, nextTask));
    showToast(`已同步更新任务进度：${activeTask.title}`);
  } else if (images.length > 0) {
    game.messages.push({
      id: 'a-' + (Date.now() + 1),
      role: 'ai',
      anchor: '已收到上传素材',
      paragraphs: [
        `已收到你上传的 ${images.length} 张素材${text ? `及说明「${text.slice(0, 28)}${text.length > 28 ? '…' : ''}」` : ''}。`,
        activeTask
          ? `当前进行中任务为「${activeTask.step}. ${activeTask.title}」，校验完成后可点击「标记已完成」或直接回复“已完成”进入下一步。`
          : '素材已归档至游戏资料库，如需提交版本审核请随时告知。',
      ],
    });
  } else {
    game.messages.push({
      id: 'a-' + (Date.now() + 1),
      role: 'ai',
      anchor: text.slice(0, 16),
      paragraphs: [
        activeTask
          ? `关于「${activeTask.title}」的接入问题已收到。你可以先通过 L-Agent 自检当前环境配置，或直接把报错截图发给我排查。`
          : `${game.name}（${game.appId}）目前已上线，如需版本更新或运营支持，请提供具体需求说明。`,
      ],
    });
  }

  render();
  scrollChatToBottom();
}

function resetDemo() {
  state.games = createInitialGames();
  state.selectedGameId = 'eternal';
  state.expandedTaskIds = {};
  state.draftText = '';
  state.draftImages = [];
  state.s2Open = false;
  state.s3GameMenuOpen = false;
  state.attachMenuOpen = false;
  showToast('已重置接入演示状态');
  render();
}

// =========================================================
// Renderers
// =========================================================
function renderHeader() {
  const navItems = ['首页', 'G123', '文档', 'L-Agent'];
  const schemes = [
    { id: 'scheme1', label: '方案一：侧边栏' },
    { id: 'scheme2', label: '方案二：顶部展开' },
    { id: 'scheme3', label: '方案三：输入框' },
  ];

  return `
    <header class="site-header">
      <a class="header-logo" href="#top" data-action="noop">
        <img src="public/assets/header-logo.svg" alt="G123 开发者中心" />
      </a>
      <nav class="header-nav" aria-label="主导航">
        ${navItems
          .map(
            (item) => `
          <button
            type="button"
            class="nav-tab ${state.activeNav === item ? 'active' : ''}"
            data-action="nav"
            data-nav="${item}"
          >${item}</button>`
          )
          .join('')}
      </nav>
      <div class="header-right">
        <div class="scheme-switcher" role="tablist" aria-label="切换方案">
          ${schemes
            .map(
              (s) => `
            <button
              type="button"
              role="tab"
              aria-selected="${state.scheme === s.id}"
              class="scheme-btn ${state.scheme === s.id ? 'active' : ''}"
              data-action="set-scheme"
              data-scheme="${s.id}"
            >${s.label}</button>`
            )
            .join('')}
        </div>
      </div>
    </header>
  `;
}

function renderSubbar() {
  let width = 800;
  if (state.scheme === 'scheme1') {
    width = state.s1Collapsed ? 880 : 1040;
  }

  let leftControls = '';
  if (state.scheme === 'scheme1') {
    leftControls = `
      <div class="sub-pill-group">
        <button type="button" class="sub-pill ${!state.s1Collapsed && state.s1Style === 'list' ? 'active' : ''}" data-action="set-s1-style" data-style="list">列表式</button>
        <button type="button" class="sub-pill ${!state.s1Collapsed && state.s1Style === 'card' ? 'active' : ''}" data-action="set-s1-style" data-style="card">卡片式</button>
        <button type="button" class="sub-pill ${state.s1Collapsed ? 'active' : ''}" data-action="toggle-s1-collapse">收起态</button>
      </div>
    `;
  } else if (state.scheme === 'scheme2') {
    leftControls = `
      <div class="sub-pill-group">
        <button type="button" class="sub-pill ${state.s2OverlayMode === 'top' ? 'active' : ''}" data-action="set-s2-mode" data-mode="top">横向面板</button>
        <button type="button" class="sub-pill ${state.s2OverlayMode === 'drawer' ? 'active' : ''}" data-action="set-s2-mode" data-mode="drawer">右侧抽屉</button>
      </div>
    `;
  }

  return `
    <div class="subbar" style="width: min(100%, ${width}px)">
      <div class="subbar-left">${leftControls}</div>
      <button type="button" class="reset-btn" data-action="reset-demo">
        ${ICONS.reset(12)}
        <span>重置状态</span>
      </button>
    </div>
  `;
}

function renderAccordionTaskList(game, isDrawer = false) {
  return `
    <div class="s1-task-list ${isDrawer ? 'drawer-bg' : ''}">
      ${game.tasks
        .map((task) => {
          const key = `${game.id}_${task.id}`;
          const isExpanded =
            task.status === 'active' || Boolean(state.expandedTaskIds[key]);

          let statusIcon = '';
          if (task.status === 'done') {
            statusIcon = `<span class="task-status-icon">${ICONS.check(13)}</span>`;
          } else if (task.status === 'active') {
            statusIcon = `<span class="task-status-icon">${ICONS.progressRing(18)}</span>`;
          }

          return `
            <div class="s1-task-item ${task.status}">
              <div class="s1-task-head" data-action="toggle-task" data-game="${game.id}" data-task="${task.id}">
                <div class="s1-task-title-wrap">
                  ${task.status === 'active' ? '<span class="s1-active-bar"></span>' : ''}
                  <span class="s1-task-title">${escapeHtml(task.title)}</span>
                </div>
                ${statusIcon}
              </div>
              ${
                isExpanded
                  ? `
                <div class="task-desc">${renderTaskDescription(task)}</div>
                ${
                  task.status === 'active'
                    ? `
                  <div class="task-actions">
                    <button type="button" class="complete-btn" data-action="complete-task" data-game="${game.id}" data-task="${task.id}">标记已完成</button>
                  </div>`
                    : ''
                }
              `
                  : ''
              }
            </div>
          `;
        })
        .join('')}
    </div>
  `;
}

function renderAccordionGames(isDrawer = false) {
  return state.games
    .map((game) => {
      const selected = game.id === state.selectedGameId;
      const badge = getGameBadge(game);
      return `
        <div class="s1-game-group">
          <div class="s1-game-row ${selected ? 'selected' : ''}" data-action="select-game" data-game="${game.id}">
            ${renderAvatar(game, 'size-48', selected ? 'active-glow' : '')}
            <div class="game-meta">
              <div class="game-meta-top">
                <span class="game-name">${escapeHtml(game.name)}</span>
                <span class="status-badge ${badge.type}">${badge.text}</span>
              </div>
              <div class="game-appid">${escapeHtml(game.appId)}</div>
            </div>
          </div>
          ${selected ? renderAccordionTaskList(game, isDrawer) : ''}
        </div>
      `;
    })
    .join('');
}

function renderScheme1Sidebar() {
  if (state.s1Collapsed) {
    return `
      <aside class="sidebar collapsed">
        <button type="button" class="collapsed-header-btn" data-action="toggle-s1-collapse" title="展开侧边栏">
          ${ICONS.gamepad(14)}
          <span>GAME</span>
        </button>
        <div class="sidebar-body custom-scroll">
          ${state.games
            .map((game) => {
              const selected = game.id === state.selectedGameId;
              const badge = getGameBadge(game);
              return `
                <div class="collapsed-rail-item ${selected ? 'selected' : ''}" data-action="select-game" data-game="${game.id}" title="${escapeHtml(game.name)} (${game.appId})">
                  <div class="avatar-dot-wrap">
                    ${renderAvatar(game, 'size-48', selected ? 'active-glow' : '')}
                    <span class="status-dot ${badge.type}"></span>
                  </div>
                </div>
              `;
            })
            .join('')}
        </div>
      </aside>
    `;
  }

  const headerHtml = `
    <div class="panel-header">
      <div class="panel-title">
        ${ICONS.gamepad(14)}
        <span>GAMES</span>
      </div>
      <button type="button" class="icon-btn" data-action="toggle-s1-collapse" title="收起侧边栏">
        ${ICONS.chevronRight(16)}
      </button>
    </div>
  `;

  if (state.s1Style === 'card') {
    const selectedGame = getSelectedGame();
    const badge = getGameBadge(selectedGame);
    return `
      <aside class="sidebar">
        ${headerHtml}
        <div class="s2-avatar-strip">
          ${state.games
            .map((game) => {
              const selected = game.id === state.selectedGameId;
              return `
                <button type="button" class="s2-avatar-btn ${selected ? 'selected' : ''}" data-action="select-game" data-game="${game.id}" title="${escapeHtml(game.name)}">
                  ${renderAvatar(game, 'size-48', selected ? 'active-glow' : '')}
                  ${selected ? '<span class="s2-triangle"></span>' : ''}
                </button>
              `;
            })
            .join('')}
        </div>
        <div class="s2-detail-area custom-scroll">
          <div class="s2-game-head">
            <div class="game-meta-top">
              <span class="game-name">${escapeHtml(selectedGame.name)}</span>
              <span class="status-badge ${badge.type}">${badge.text}</span>
            </div>
            <div class="game-appid">${escapeHtml(selectedGame.appId)}</div>
          </div>
          <div class="s2-card-list">
            ${selectedGame.tasks
              .map((task) => {
                const key = `${selectedGame.id}_${task.id}`;
                const isExpanded =
                  task.status === 'active' || Boolean(state.expandedTaskIds[key]);
                let statusIcon = '';
                if (task.status === 'done') {
                  statusIcon = `<span class="task-status-icon">${ICONS.check(13)}</span>`;
                } else if (task.status === 'active') {
                  statusIcon = `<span class="task-status-icon">${ICONS.progressRing(18)}</span>`;
                }
                return `
                  <div class="s2-task-card ${task.status}">
                    <div class="s2-task-card-head" data-action="toggle-task" data-game="${selectedGame.id}" data-task="${task.id}">
                      <span class="s2-task-card-title">${escapeHtml(task.title)}</span>
                      ${statusIcon}
                    </div>
                    ${
                      isExpanded
                        ? `
                      <div class="task-desc">${renderTaskDescription(task)}</div>
                      ${
                        task.status === 'active'
                          ? `
                        <div class="task-actions">
                          <button type="button" class="complete-btn" data-action="complete-task" data-game="${selectedGame.id}" data-task="${task.id}">标记已完成</button>
                        </div>`
                          : ''
                      }
                    `
                        : ''
                    }
                  </div>
                `;
              })
              .join('')}
          </div>
        </div>
      </aside>
    `;
  }

  return `
    <aside class="sidebar">
      ${headerHtml}
      <div class="sidebar-body custom-scroll">
        ${renderAccordionGames(false)}
      </div>
    </aside>
  `;
}

function renderIntroMessageBody() {
  if (state.scheme === 'scheme3') {
    return `
      <p>合同已签署成功，接下来开始 <strong>Eternal Arena</strong>（<code>APP-ETERNAL-0261</code>）的接入任务：</p>
      <ul class="ai-task-ul">
        <li><strong>SDK、登录支付接入</strong></li>
        <li>i18n 接入</li>
        <li>publisher 接入</li>
        <li>提交游戏信息</li>
      </ul>
      <div class="md-heading"><span class="md-step-accent">1.</span><span>SDK、登录支付接入</span></div>
      <p>
        请先完成 <code>SDK</code>、登录和支付对接，点击下载：
        <button type="button" class="l-agent-chip" data-action="download-l-agent">
          <img src="public/assets/l-agent-icon.svg" alt="" />
          <span>L-AGENT</span>
        </button>
        ，按提示完成接入；如果过程中有任何疑问，直接在这里问我。
      </p>
    `;
  }

  if (state.scheme === 'scheme2' && state.s2OverlayMode === 'top') {
    return `
      <p>合同已签署成功，接下来开始 <strong>Eternal Arena</strong>（<code>APP-ETERNAL-0261</code>）的接入任务：</p>
      <ul class="ai-task-ul">
        <li><strong>SDK、登录支付接入</strong></li>
        <li>i18n 接入</li>
        <li>publisher 接入</li>
        <li>提交游戏信息</li>
      </ul>
      <div class="md-heading"><span class="md-step-accent">1.</span><span>SDK、登录支付接入</span></div>
      <p>请对接 <code>SDK</code>、登录和支付，点击顶部 <button type="button" class="lime-link" data-action="download-l-agent">L-Agent</button> 下载并按提示完成接入；有任何疑问随时在这里问我。</p>
    `;
  }

  if (state.scheme === 'scheme2' && state.s2OverlayMode === 'drawer') {
    return `
      <p>合同已签署成功，接下来开始 <strong>Eternal Arena</strong>（<code>APP-ETERNAL-0261</code>）的接入任务。</p>
      <div class="md-heading"><span class="md-step-accent">1.</span><span>SDK、登录支付接入</span></div>
      <p>请先对接 <code>SDK</code>、登录和支付。点击顶部 <button type="button" class="lime-link" data-action="download-l-agent">L-Agent</button> 下载并按提示完成接入；如果过程中有任何疑问，直接在这里问我。</p>
    `;
  }

  return `
    <p>合同已签署成功，接下来开始 <strong>Eternal Arena</strong>（<code>APP-ETERNAL-0261</code>）的接入任务。</p>
    <div class="md-heading"><span class="md-step-accent">1.</span><span>SDK、登录支付接入</span></div>
    <p>请先对接 <code>SDK</code>、登录和支付。点击左侧任务里的“下载工具”进入 <button type="button" class="lime-link" data-action="download-l-agent">L-Agent</button>，按提示完成接入；如果过程中有任何疑问，直接在这里问我。</p>
  `;
}

function renderMessages(game) {
  const msgs = getVisibleMessages(game);

  return msgs
    .map((msg) => {
      if (msg.role === 'user') {
        return `
          <div class="chat-msg user" id="msg-${msg.id}">
            <div class="user-bubble-wrap">
              ${
                msg.images && msg.images.length
                  ? `
                <div class="user-msg-images">
                  ${msg.images.map((src) => `<img src="${src}" alt="上传图片" />`).join('')}
                </div>`
                  : ''
              }
              ${msg.text ? `<div class="user-bubble">${escapeHtml(msg.text)}</div>` : ''}
            </div>
            <div class="msg-avatar user">${ICONS.user(14)}</div>
          </div>
        `;
      }

      let bodyHtml = '';
      if (msg.kind === 'intro') {
        bodyHtml = renderIntroMessageBody();
      } else if (msg.blocks) {
        bodyHtml = renderMarkdownBlocks(msg.blocks);
        if (msg.hasLAgentChip) {
          bodyHtml += `
            <p>
              点击下载：
              <button type="button" class="l-agent-chip" data-action="download-l-agent">
                <img src="public/assets/l-agent-icon.svg" alt="" />
                <span>L-AGENT</span>
              </button>
            </p>`;
        }
      } else {
        bodyHtml = (msg.paragraphs || [])
          .map((p) => `<p>${renderInlineMarkdown(p)}</p>`)
          .join('');
      }

      return `
        <div class="chat-msg ai" id="msg-${msg.id}">
          <div class="msg-avatar ai">
            <img src="public/assets/ai-avatar.svg" alt="G123 AI" />
          </div>
          <div class="ai-body">${bodyHtml}</div>
        </div>
      `;
    })
    .join('');
}

function renderScheme3AnchorRail(game) {
  const msgs = getVisibleMessages(game);
  const anchors = msgs
    .filter((m) => m.role === 'ai' && m.anchor)
    .map((m) => ({ id: m.id, label: m.anchor }));

  if (anchors.length === 0) return '';

  return `
    <div class="anchor-rail-zone" id="anchor-rail-zone">
      <div class="anchor-popover">
        ${anchors
          .map(
            (a) => `
          <button
            type="button"
            class="anchor-item ${state.activeAnchorId === a.id ? 'active' : ''}"
            data-action="jump-anchor"
            data-msg-id="${a.id}"
          >${escapeHtml(a.label)}</button>`
          )
          .join('')}
      </div>
      <div class="anchor-rail" aria-label="对话目录">
        ${anchors
          .map(
            (a) =>
              `<span class="anchor-dash ${state.activeAnchorId === a.id ? 'active' : ''}"></span>`
          )
          .join('')}
      </div>
    </div>
  `;
}

function renderScheme2Overlays(game) {
  if (!state.s2Open) return '';

  if (state.s2OverlayMode === 'drawer') {
    return `
      <div class="s2-right-drawer" id="s2-overlay">
        <div class="s2-drawer-head">
          <div style="display:flex;align-items:center;gap:8px;min-width:0;">
            ${renderAvatar(game, 'size-24')}
            <span class="panel-subtitle" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">(${escapeHtml(game.appId)})</span>
          </div>
          <button type="button" class="icon-btn" data-action="toggle-s2-open" title="收起抽屉">
            ${ICONS.chevronRight(16)}
          </button>
        </div>
        <div class="sidebar-body custom-scroll">
          ${renderAccordionGames(true)}
        </div>
      </div>
    `;
  }

  return `
    <div class="s2-top-overlay" id="s2-overlay">
      <div class="s2-top-games">
        ${state.games
          .map((g) => {
            const selected = g.id === state.selectedGameId;
            const badge = getGameBadge(g);
            return `
              <button type="button" class="s2-game-card ${selected ? 'selected' : ''}" data-action="select-game" data-game="${g.id}">
                ${renderAvatar(g, 'size-40', selected ? 'active-glow' : '')}
                <div class="game-meta">
                  <div class="game-meta-top">
                    <span class="game-name sm">${escapeHtml(g.name)}</span>
                    <span class="status-badge ${badge.type}">${badge.text}</span>
                  </div>
                  <div class="game-appid">${escapeHtml(g.appId)}</div>
                </div>
              </button>
            `;
          })
          .join('')}
      </div>
      <div class="s2-steps-row">
        ${game.tasks
          .map((task) => {
            const circleContent =
              task.status === 'done' ? ICONS.check(12) : `${task.step}`;
            return `
              <div class="s2-step-col ${task.status}">
                <span class="s2-step-circle">${circleContent}</span>
                <span class="s2-step-label" title="${escapeHtml(task.topTitle)}">${escapeHtml(task.topTitle)}</span>
                ${
                  task.status === 'active'
                    ? `<button type="button" class="complete-btn compact" data-action="complete-task" data-game="${game.id}" data-task="${task.id}">标记已完成</button>`
                    : ''
                }
              </div>
            `;
          })
          .join('')}
      </div>
    </div>
  `;
}

function renderComposer(game) {
  const canSend = state.draftText.trim().length > 0 || state.draftImages.length > 0;
  const uploadStrip = state.draftImages.length
    ? `
      <div class="upload-strip">
        ${state.draftImages
          .map(
            (src, idx) => `
          <div class="upload-thumb">
            <img src="${src}" alt="预览图 ${idx + 1}" />
            <button type="button" class="thumb-remove" data-action="remove-image" data-index="${idx}" title="移除图片">
              ${ICONS.close(10)}
            </button>
          </div>`
          )
          .join('')}
      </div>`
    : '';

  const attachMenu = state.attachMenuOpen
    ? `
      <div class="attach-menu">
        <button type="button" class="attach-menu-item" data-action="trigger-file-input">
          ${ICONS.upload(14)}
          <span>上传本地图片</span>
        </button>
        <button type="button" class="attach-menu-item" data-action="insert-sample-images">
          ${ICONS.image(14)}
          <span>插入示例图片 (4张)</span>
        </button>
      </div>`
    : '';

  if (state.scheme === 'scheme3') {
    const popover = state.s3GameMenuOpen
      ? `
        <div class="s3-game-popover">
          ${state.games
            .map((g) => {
              const selected = g.id === state.selectedGameId;
              return `
                <button type="button" class="s3-game-option ${selected ? 'selected' : ''}" data-action="select-game-s3" data-game="${g.id}">
                  ${renderAvatar(g, 'size-24', selected ? 'active-glow' : '')}
                  <span class="game-name sm">${escapeHtml(g.name)}</span>
                  <span class="panel-subtitle">(${escapeHtml(g.appId)})</span>
                </button>
              `;
            })
            .join('')}
        </div>`
      : '';

    return `
      <div class="composer-area">
        <div class="composer-box">
          ${uploadStrip}
          <div class="composer-double-top">
            <textarea
              id="chat-input"
              class="composer-textarea custom-scroll"
              rows="1"
              placeholder="输入消息..."
            >${escapeHtml(state.draftText)}</textarea>
          </div>
          <div class="composer-double-bar">
            <div class="composer-double-left">
              ${attachMenu}
              ${popover}
              <button type="button" class="composer-icon-btn ${state.attachMenuOpen ? 'active' : ''}" data-action="toggle-attach-menu" title="添加图片">
                ${ICONS.paperclip(18)}
              </button>
              <button type="button" class="composer-icon-btn ${state.s3GameMenuOpen ? 'active' : ''}" data-action="toggle-s3-games" title="切换游戏">
                ${ICONS.gamepad(18)}
              </button>
              <button type="button" class="game-context-pill" data-action="toggle-s3-games">
                ${renderAvatar(game, 'size-24')}
                <span class="game-name sm">${escapeHtml(game.name)}</span>
                <span class="panel-subtitle">(${escapeHtml(game.appId)})</span>
              </button>
            </div>
            <button type="button" class="send-btn ${canSend ? 'ready' : ''}" data-action="send-message" title="发送">
              ${ICONS.arrowUp(16)}
            </button>
          </div>
        </div>
        <input id="file-upload-input" type="file" accept="image/*" multiple hidden />
      </div>
    `;
  }

  return `
    <div class="composer-area">
      <div class="composer-box">
        ${uploadStrip}
        <div class="composer-single-row" style="position:relative;">
          ${attachMenu}
          <button type="button" class="composer-icon-btn ${state.attachMenuOpen ? 'active' : ''}" data-action="toggle-attach-menu" title="添加图片">
            ${ICONS.paperclip(18)}
          </button>
          <textarea
            id="chat-input"
            class="composer-textarea custom-scroll"
            rows="1"
            placeholder="输入消息..."
          >${escapeHtml(state.draftText)}</textarea>
          <button type="button" class="send-btn ${canSend ? 'ready' : ''}" data-action="send-message" title="发送">
            ${ICONS.arrowUp(16)}
          </button>
        </div>
      </div>
      <input id="file-upload-input" type="file" accept="image/*" multiple hidden />
    </div>
  `;
}

function renderChatbox(game) {
  const isScheme2 = state.scheme === 'scheme2';
  const showCollapsedAppId = state.scheme === 'scheme1' && state.s1Collapsed;

  let headerRight = '';
  if (isScheme2) {
    headerRight = `
      <button type="button" class="s2-trigger ${state.s2Open ? 'open' : ''}" data-action="toggle-s2-open">
        ${renderAvatar(game, 'size-24')}
        <span class="panel-subtitle">(${escapeHtml(game.appId)})</span>
        <span class="caret">${ICONS.chevronDown(15)}</span>
      </button>
    `;
  }

  return `
    <section class="chatbox-pane">
      <div class="panel-header ${isScheme2 ? 'tall' : ''}">
        <div class="panel-title">
          ${ICONS.chat(isScheme2 ? 16 : 14)}
          <span>CHATBOX</span>
          ${showCollapsedAppId ? `<span class="panel-subtitle">(${escapeHtml(game.appId)})</span>` : ''}
        </div>
        ${headerRight}
      </div>

      ${isScheme2 ? renderScheme2Overlays(game) : ''}

      <div class="chat-scroll-wrap">
        <div class="chat-messages custom-scroll" id="chat-messages">
          ${renderMessages(game)}
        </div>
        ${state.scheme === 'scheme3' ? renderScheme3AnchorRail(game) : ''}
      </div>

      ${renderComposer(game)}
    </section>
  `;
}

function renderWorkspace() {
  const game = getSelectedGame();
  if (state.scheme === 'scheme1') {
    return `
      <div class="workspace-window scheme-1 ${state.s1Collapsed ? 'collapsed' : ''}">
        ${renderScheme1Sidebar()}
        ${renderChatbox(game)}
      </div>
    `;
  }
  if (state.scheme === 'scheme2') {
    return `
      <div class="workspace-window scheme-2">
        ${renderChatbox(game)}
      </div>
    `;
  }
  return `
    <div class="workspace-window scheme-3">
      ${renderChatbox(game)}
    </div>
  `;
}

function renderFooter() {
  return `
    <footer class="site-footer">
      <div class="footer-left">
        <img src="public/assets/footer-logo.svg" alt="G123" />
        <p class="footer-copy">© CTW Inc. All rights reserved.  A Nasdaq-listed company.</p>
      </div>
      <div class="footer-links">
        <a href="#g123" data-action="noop">G123 Games</a>
        <a href="#about" data-action="noop">关于我们</a>
        <a href="#terms" data-action="noop">服务条款</a>
        <a href="#privacy" data-action="noop">隐私权政策</a>
      </div>
    </footer>
  `;
}

function autoResizeTextarea(el) {
  if (!el) return;
  el.style.height = 'auto';
  el.style.height = Math.min(el.scrollHeight, 96) + 'px';
}

function render() {
  // Preserve chat scroll position if already rendered
  const prevScroller = document.getElementById('chat-messages');
  const prevScrollTop = prevScroller ? prevScroller.scrollTop : null;

  appEl.innerHTML = `
    <div class="page-shell">
      ${renderHeader()}
      <main class="main-stage">
        ${renderSubbar()}
        ${renderWorkspace()}
      </main>
      ${renderFooter()}
    </div>
    <div class="toast ${state.toastText ? '' : ''}" id="global-toast">
      <span class="toast-dot"></span>
      <span class="toast-text">${escapeHtml(state.toastText)}</span>
    </div>
  `;

  const nextScroller = document.getElementById('chat-messages');
  if (nextScroller && prevScrollTop !== null) {
    nextScroller.scrollTop = prevScrollTop;
  }

  const inputEl = document.getElementById('chat-input');
  if (inputEl) {
    autoResizeTextarea(inputEl);
    inputEl.addEventListener('input', (e) => {
      state.draftText = e.target.value;
      autoResizeTextarea(e.target);
      const sendBtn = document.querySelector('[data-action="send-message"]');
      if (sendBtn) {
        const ready =
          state.draftText.trim().length > 0 || state.draftImages.length > 0;
        sendBtn.classList.toggle('ready', ready);
      }
    });
    inputEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
      }
    });
  }

  const fileInput = document.getElementById('file-upload-input');
  if (fileInput) {
    fileInput.addEventListener('change', (e) => {
      const files = Array.from(e.target.files || []);
      if (!files.length) return;
      files.forEach((file) => {
        const url = URL.createObjectURL(file);
        state.draftImages.push(url);
      });
      state.attachMenuOpen = false;
      render();
    });
  }
}

// =========================================================
// Global Delegated Event Listeners
// =========================================================
document.addEventListener('click', (e) => {
  const target = e.target.closest('[data-action]');

  // Close popovers when clicking outside
  if (!target) {
    let changed = false;
    if (state.attachMenuOpen && !e.target.closest('.attach-menu')) {
      state.attachMenuOpen = false;
      changed = true;
    }
    if (state.s3GameMenuOpen && !e.target.closest('.s3-game-popover')) {
      state.s3GameMenuOpen = false;
      changed = true;
    }
    if (
      state.scheme === 'scheme2' &&
      state.s2Open &&
      !e.target.closest('#s2-overlay') &&
      !e.target.closest('.s2-trigger')
    ) {
      state.s2Open = false;
      changed = true;
    }
    if (changed) render();
    return;
  }

  const action = target.dataset.action;

  switch (action) {
    case 'noop':
      e.preventDefault();
      break;

    case 'nav':
      state.activeNav = target.dataset.nav;
      render();
      break;

    case 'set-scheme':
      state.scheme = target.dataset.scheme;
      state.attachMenuOpen = false;
      state.s3GameMenuOpen = false;
      render();
      break;

    case 'set-s1-style':
      state.s1Style = target.dataset.style;
      state.s1Collapsed = false;
      render();
      break;

    case 'toggle-s1-collapse':
      state.s1Collapsed = !state.s1Collapsed;
      render();
      break;

    case 'set-s2-mode':
      state.s2OverlayMode = target.dataset.mode;
      state.s2Open = true;
      render();
      break;

    case 'toggle-s2-open':
      state.s2Open = !state.s2Open;
      render();
      break;

    case 'select-game':
      state.selectedGameId = target.dataset.game;
      render();
      break;

    case 'select-game-s3':
      state.selectedGameId = target.dataset.game;
      state.s3GameMenuOpen = false;
      render();
      break;

    case 'toggle-s3-games':
      state.s3GameMenuOpen = !state.s3GameMenuOpen;
      state.attachMenuOpen = false;
      render();
      break;

    case 'toggle-task': {
      const key = `${target.dataset.game}_${target.dataset.task}`;
      state.expandedTaskIds[key] = !state.expandedTaskIds[key];
      render();
      break;
    }

    case 'complete-task':
      e.stopPropagation();
      completeTask(target.dataset.game, target.dataset.task);
      break;

    case 'download-l-agent':
      e.stopPropagation();
      showToast('正在准备下载 L-Agent 接入工具…');
      break;

    case 'copy-code':
      e.stopPropagation();
      if (navigator.clipboard && target.dataset.code) {
        navigator.clipboard.writeText(target.dataset.code).catch(() => {});
      }
      showToast('已复制命令到剪贴板');
      break;

    case 'toggle-attach-menu':
      state.attachMenuOpen = !state.attachMenuOpen;
      state.s3GameMenuOpen = false;
      render();
      break;

    case 'trigger-file-input': {
      const input = document.getElementById('file-upload-input');
      if (input) input.click();
      break;
    }

    case 'insert-sample-images':
      state.draftImages = [...SAMPLE_UPLOAD_IMAGES];
      if (!state.draftText) {
        state.draftText = '游戏名：Dragon Realm Tactics';
      }
      state.attachMenuOpen = false;
      render();
      break;

    case 'remove-image': {
      const idx = Number(target.dataset.index);
      state.draftImages.splice(idx, 1);
      render();
      break;
    }

    case 'send-message':
      sendMessage();
      break;

    case 'jump-anchor': {
      const msgId = target.dataset.msgId;
      state.activeAnchorId = msgId;
      const msgEl = document.getElementById(`msg-${msgId}`);
      if (msgEl) {
        msgEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        msgEl.classList.remove('highlight-flash');
        void msgEl.offsetWidth;
        msgEl.classList.add('highlight-flash');
      }
      document.querySelectorAll('.anchor-item').forEach((el) => {
        el.classList.toggle('active', el.dataset.msgId === msgId);
      });
      break;
    }

    case 'reset-demo':
      resetDemo();
      break;
  }
});

// Initial render
render();
