/* Bundled classic script for file:// & http(s):// compatibility */
(function () {
  'use strict';
const ICONS = {
  chevronRight: (size = 18, color = 'currentColor') => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
      <path d="M9 18l6-6-6-6"/>
    </svg>
  `,
  chevronLeft: (size = 22, color = 'white') => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M15 18l-6-6 6-6"/>
    </svg>
  `,
  chevronDown: (size = 14, color = 'currentColor') => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M6 9l6 6 6-6"/>
    </svg>
  `,
  search: (size = 20, color = 'currentColor') => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="11" cy="11" r="7.5"/>
      <path d="M20 20l-3.8-3.8"/>
    </svg>
  `,
  gamepad: (size = 24, active = false) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${active ? '#ffffff' : 'rgba(255,255,255,0.68)'}" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">
      <rect x="2.5" y="6.5" width="19" height="11" rx="5.5"/>
      <path d="M8 9.8v4.4M5.8 12h4.4"/>
      <circle cx="15.8" cy="10.8" r="0.9" fill="${active ? '#ffffff' : 'rgba(255,255,255,0.68)'}" stroke="none"/>
      <circle cx="17.8" cy="13.2" r="0.9" fill="${active ? '#ffffff' : 'rgba(255,255,255,0.68)'}" stroke="none"/>
    </svg>
  `,
  navSearch: (size = 23, active = false) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${active ? '#ffffff' : 'rgba(255,255,255,0.68)'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="11" cy="11" r="7.2"/>
      <path d="M19.8 19.8l-3.6-3.6"/>
    </svg>
  `,
  navProfile: (size = 23, active = false) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${active ? '#ffffff' : 'rgba(255,255,255,0.68)'}" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="9.2"/>
      <circle cx="12" cy="9.4" r="3"/>
      <path d="M6.6 18.6c1.2-2.2 3.1-3.3 5.4-3.3s4.2 1.1 5.4 3.3"/>
    </svg>
  `,
  starSpark: () => `
    <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
      <path d="M6.4 0.5L7.6 4.4L11.5 5.6L7.6 6.8L6.4 10.7L5.2 6.8L1.3 5.6L5.2 4.4L6.4 0.5Z" fill="#e3ff34"/>
    </svg>
  `,
  youtubePlay: () => `
    <div class="yt-play-btn" aria-hidden="true">
      <svg width="42" height="30" viewBox="0 0 42 30" fill="none">
        <rect width="42" height="30" rx="8" fill="#FF0000"/>
        <path d="M17.2 9.5L27.5 15L17.2 20.5V9.5Z" fill="white"/>
      </svg>
    </div>
  `,
  calendar: (size = 15) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.72)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <rect x="3" y="4.5" width="18" height="16.5" rx="2.5"/>
      <path d="M3 9.5h18M8 2.5v4M16 2.5v4"/>
    </svg>
  `,
  linkBadge: () => `
    <span class="sns-linked-badge" aria-label="已綁定">
      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
      </svg>
    </span>
  `,
  snsIcon: (id, size = 36) => {
    switch (id) {
      case 'line':
        return `<div class="sns-circle sns-line" style="width:${size}px;height:${size}px;">
          <svg width="${Math.round(size * 0.58)}" height="${Math.round(size * 0.58)}" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 3C6.5 3 2 6.6 2 11c0 2.5 1.4 4.8 3.7 6.3-.2.8-.6 2-.7 2.3-.1.3.1.5.4.4.3-.1 2.2-1.4 3.1-2 .9.2 1.9.3 2.9.3 5.5 0 10-3.6 10-8S17.5 3 12 3zm-3.8 9.6H6.6V9.2h1v2.5h1.2v.9h-.6zm2 0h-1V9.2h1v3.4zm4.4 0h-.9l-1.5-2v2h-1V9.2h.9l1.5 2v-2h1v3.4zm3.1-2.5h-1.4v.6h1.3v.8h-1.3v.6h1.4v.5h-2.4V9.2h2.4v.9z"/>
          </svg>
        </div>`;
      case 'google':
        return `<div class="sns-circle sns-google" style="width:${size}px;height:${size}px;">
          <svg width="${Math.round(size * 0.68)}" height="${Math.round(size * 0.68)}" viewBox="0 0 24 24">
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
          </svg>
        </div>`;
      case 'x':
        return `<div class="sns-circle sns-x" style="width:${size}px;height:${size}px;">
          <svg width="${Math.round(size * 0.52)}" height="${Math.round(size * 0.52)}" viewBox="0 0 24 24" fill="white">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
          </svg>
        </div>`;
      case 'facebook':
        return `<div class="sns-circle sns-fb" style="width:${size}px;height:${size}px;">
          <svg width="${Math.round(size * 0.55)}" height="${Math.round(size * 0.55)}" viewBox="0 0 24 24" fill="currentColor">
            <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"/>
          </svg>
        </div>`;
      case 'apple':
      default:
        return `<div class="sns-circle sns-apple" style="width:${size}px;height:${size}px;">
          <svg width="${Math.round(size * 0.52)}" height="${Math.round(size * 0.52)}" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
          </svg>
        </div>`;
    }
  },
  globe: () => `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="9.5"/>
      <path d="M2.5 12h19M12 2.5a14.5 14.5 0 0 1 0 19M12 2.5a14.5 14.5 0 0 0 0 19"/>
    </svg>
  `,
  devCenter: () => `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <rect x="3" y="4" width="18" height="16" rx="3"/>
      <path d="M9 10l-2 2 2 2M15 10l2 2-2 2M13 9l-2 6"/>
    </svg>
  `,
  about: () => `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 2.5l8 4.5v10l-8 4.5-8-4.5V7l8-4.5z"/>
      <path d="M12 11v5M12 8h.01"/>
    </svg>
  `,
  faq: () => `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="9.5"/>
      <path d="M9.4 9.3a2.7 2.7 0 0 1 5.2 1c0 1.8-2.6 2.1-2.6 3.5"/>
      <circle cx="12" cy="17" r="0.8" fill="white" stroke="none"/>
    </svg>
  `,
  company: () => `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M16 11h4a1 1 0 0 1 1 1v9M2 21h20"/>
      <path d="M8 7h2M12 7h2M8 11h2M12 11h2M8 15h2M12 15h2"/>
    </svg>
  `,
  gMark: (size = 24, color = '#ffffff') => `
    <svg width="${size}" height="${size}" viewBox="0 0 28 28" fill="none">
      <path d="M19.5 6H10.8C8.1 6 6 8.1 6 10.8v6.4C6 19.9 8.1 22 10.8 22h7.6c1.9 0 3.6-1.5 3.6-3.5V13h-7.8v3.1h4.4v2.3c0 .3-.2.5-.5.5h-6.8c-1 0-1.9-.8-1.9-1.9v-5.8c0-1 .8-1.9 1.9-1.9h8.2V6z" fill="${color}"/>
    </svg>
  `,
  close: (size = 18, color = 'currentColor') => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round">
      <path d="M18 6L6 18M6 6l12 12"/>
    </svg>
  `,
  send: (size = 16, color = '#0d0d0d') => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>
    </svg>
  `,
  arrowUp: (size = 16, color = 'currentColor') => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 19V5M5 12l7-7 7 7"/>
    </svg>
  `,
  paperclip: (size = 15, color = 'rgba(255,255,255,0.58)') => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/>
    </svg>
  `,
  chatBubble: (size = 17, color = 'rgba(255,255,255,0.85)') => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
      <path d="M8 9h8M8 13h5"/>
    </svg>
  `,
  aiGradientMark: (size = 24) => `
    <svg width="${size}" height="${size}" viewBox="0 0 28 28" fill="none">
      <defs>
        <linearGradient id="aiGradMark" x1="2" y1="2" x2="26" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#8c96e7"/>
          <stop offset="50%" stop-color="#f2b0fc"/>
          <stop offset="100%" stop-color="#686dff"/>
        </linearGradient>
      </defs>
      <path d="M18.2 5.2H11.2C8.3 5.2 6 7.5 6 10.4v2.4h3.2v-2.1c0-1.3 1-2.3 2.3-2.3h6.7V5.2z" fill="url(#aiGradMark)"/>
      <path d="M22 12.2h-6.6v3h3.4v2.4c0 1.2-1 2.2-2.2 2.2h-2.4v3.2h2.7c2.9 0 5.1-2.3 5.1-5.1v-5.7z" fill="url(#aiGradMark)"/>
      <path d="M9.8 14.5l1.1 3.1 3.1 1.1-3.1 1.1-1.1 3.1-1.1-3.1-3.1-1.1 3.1-1.1 1.1-3.1z" fill="url(#aiGradMark)"/>
      <path d="M14.2 12l.55 1.45 1.45.55-1.45.55-.55 1.45-.55-1.45-1.45-.55 1.45-.55.55-1.45z" fill="#f2b0fc"/>
    </svg>
  `,
  playMini: () => `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1a1a1a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="2.5" y="6.5" width="19" height="11" rx="5.5"/>
      <path d="M8 10v4M6 12h4"/>
      <circle cx="15.5" cy="11" r="0.9" fill="#1a1a1a" stroke="none"/>
      <circle cx="17.5" cy="13" r="0.9" fill="#1a1a1a" stroke="none"/>
    </svg>
  `,
  statusTag: (status = 'active', label = '进行中') => {
    const isActive = status === 'active';
    const fill = isActive ? '#0d0d0d' : '#acacac';
    const stroke = isActive ? '#e3ff34' : 'none';
    const textFill = isActive ? '#e3ff34' : '#0c0c0c';
    return `
      <svg width="48" height="20" viewBox="0 0 48 19.5" fill="none" style="flex-shrink:0;display:block;" aria-label="${label}">
        <path d="M0.625 3C0.625 1.688 1.688 0.625 3 0.625H39.98L47.18 9.75L39.98 18.875H3C1.688 18.875 0.625 17.812 0.625 16.5V3Z" fill="${fill}" stroke="${stroke}" stroke-width="1.25"/>
        <text x="6.5" y="13.5" fill="${textFill}" font-size="10.5" font-weight="500" font-family="'PingFang SC','Hiragino Sans','Noto Sans TC',sans-serif">${label}</text>
      </svg>
    `;
  },
};


const IMG = './public/images/figma';

const ASSETS = {
  logo: `${IMG}/g123-logo.svg`,
  aiOrbIcon: `${IMG}/ai-orb-icon.svg`,
  aiOrbFull: `${IMG}/ai-orb-full.webp`,
  vipBadgeR10: `${IMG}/vip-badge-r10.webp`,
  rank1: `${IMG}/rank-badge-1.webp`,
  rank2: `${IMG}/rank-badge-2.webp`,
  navHome: `${IMG}/nav-home.svg?v=9`,
  navSearch: `${IMG}/nav-search.svg?v=9`,
  navProfile: `${IMG}/nav-profile.svg?v=9`,
  ingameKakegurui: `${IMG}/ingame-kakegurui.webp`,
};

const CATEGORIES = [
  'ALL',
  '8月TOP',
  '新遊戲',
  'IP遊戲',
  'RPG',
  '戰略遊戲',
  '卡牌',
  'MMO',
  '消磨時間',
  '免費遊戲',
];

const GAMES = [
  {
    id: 'kakegurui',
    title: '狂賭之淵 ALL IN',
    shortTitle: '狂賭之淵',
    subtitle: '來吧，讓我們瘋狂豪賭！',
    rating: 8.9,
    genreText: 'IP遊戲 ⋅ 棋盤遊戲',
    detailGenre: 'IP遊戲 ⋅ RPG',
    categories: ['ALL', '8月TOP', '新遊戲', 'IP遊戲', 'RPG', '卡牌', '免費遊戲'],
    icon: `${IMG}/icon-kakegurui.webp?v=8`,
    banner: `${IMG}/banner-kakegurui.webp`,
    videoThumb: `${IMG}/video-kakegurui.webp`,
    screenshots: [
      `${IMG}/detail-kakegurui-1.webp`,
      `${IMG}/detail-kakegurui-2.webp`,
      `${IMG}/detail-kakegurui-3.webp`,
    ],
    url: 'https://g123.jp/game/kakegurui',
    rank: 3,
    isHero: true,
    heat: '20K',
    isNew: true,
    isVideoFeatured: true,
    price: '基本免費（遊戲內道具付費）',
    description:
      '擲骰子前進的「戰略大富翁」遊戲！本作是根據擲出的骰子點數推進棋盤上的角色，一邊活用獲得的硬幣和道具，一邊與對手進行心理戰的遊戲。每個格子都會發生不同事件，根據持有道具數調整賭注或選擇對戰對手，體驗原作般心跳加速的百花王學園豪賭對決！',
    faq: [
      { q: '需要下載 App 或註冊帳號嗎？', a: '完全不需要！G123 所有遊戲均為免下載 HTML5 網頁遊戲，點擊 Start 即可在手機或電腦瀏覽器立即遊玩。' },
      { q: '如何保存遊戲進度？', a: '在個人中心綁定 Google、X 或 LINE 帳號，即可跨裝置自動同步您的百花王學園對局紀錄與角色養成進度。' },
      { q: '新手開局推薦培養哪些角色？', a: '建議優先提升蛇喰夢子與早乙女芽亞里的籌碼倍率技能，搭配免費登入贈送的 SSR 骰子可快速衝榜。' },
    ],
  },
  {
    id: 'queensblade',
    title: '女王之刃Limit Break',
    shortTitle: 'クイブレ',
    subtitle: '與美鬥士們開始盛大壯麗的冒險之旅！',
    rating: 8.7,
    genreText: 'IP遊戲 ⋅ RPG',
    detailGenre: 'RPG ⋅ IP遊戲',
    categories: ['ALL', '8月TOP', 'IP遊戲', 'RPG', '卡牌', '免費遊戲'],
    icon: `${IMG}/icon-queensblade.webp?v=8`,
    banner: `${IMG}/banner-kakegurui.webp`,
    videoThumb: `${IMG}/news-6-hyakka-launch.webp`,
    screenshots: [
      `${IMG}/detail-kakegurui-1.webp`,
      `${IMG}/detail-kakegurui-2.webp`,
      `${IMG}/detail-kakegurui-3.webp`,
    ],
    url: 'https://g123.jp/game/queensblade',
    rank: 1,
    isHero: false,
    isNew: false,
    price: '基本免費（遊戲內道具付費）',
    description:
      '集結《女王之刃》歷代人氣美鬥士的華麗回合制 RPG！無需繁複操作即可體驗自動戰鬥與震撼必殺技演出。自由編組專屬隊伍，挑戰競技場與跨服公會戰，解鎖限定美鬥士插畫與專屬語音。',
    faq: [
      { q: '離線時角色會繼續成長嗎？', a: '會的！支援 24 小時離線掛機收益，再次打開瀏覽器即可一鍵領取大量經驗值與強化素材。' },
      { q: '可以與其他玩家組隊嗎？', a: '加入騎士團即可參與每日 Boss 討伐與賽季公會對抗賽，贏取限定頭像框與抽卡券。' },
    ],
  },
  {
    id: 'maidragon',
    title: '小林家的龍女僕朵龍幻想曲',
    shortTitle: '小林さんちのメイドラゴン ファンタジア',
    subtitle: '♡♡小林さん♡♡との愛を育むRPG',
    rating: 8.8,
    genreText: 'IP遊戲 ⋅ RPG',
    detailGenre: 'MMO ⋅ IP遊戲',
    categories: ['ALL', '8月TOP', '新遊戲', 'IP遊戲', 'RPG', 'MMO', '免費遊戲'],
    icon: `${IMG}/icon-maidragon.webp?v=8`,
    banner: `${IMG}/banner-maidragon.webp`,
    videoThumb: `${IMG}/banner-maidragon.webp`,
    screenshots: [
      `${IMG}/detail-kakegurui-2.webp`,
      `${IMG}/detail-kakegurui-1.webp`,
      `${IMG}/detail-kakegurui-3.webp`,
    ],
    url: 'https://g123.jp/game/maidragon',
    rank: 2,
    isHero: true,
    heat: '16.8K',
    isNew: true,
    price: '基本免費（遊戲內道具付費）',
    description:
      '與托爾、康娜、露科亞等龍族夥伴展開溫馨又熱鬧的日常奇幻 RPG！重現動畫經典名場面，透過料理、換裝與羈絆事件加深與小林家的感情，還能組建龍族冒險小隊挑戰異世界秘境。',
    faq: [
      { q: '新玩家登入有送限定角色嗎？', a: '完成新手教學即可領取 SSR 托爾（女僕裝）與連續 7 天免費十連抽獎勵！' },
      { q: '遊戲支援橫屏或直屏遊玩嗎？', a: '專為手機直屏單手操作優化，通勤或休息片刻都能輕鬆遊玩。' },
    ],
  },
  {
    id: 'doraemon',
    title: '哆啦A夢漫畫旅行家',
    shortTitle: '哆啦A夢漫畫旅行家',
    subtitle: '未知星出發！與秘密道具一起展開大冒險',
    rating: 8.9,
    genreText: 'IP遊戲 ⋅ RPG',
    detailGenre: 'IP遊戲 ⋅ RPG',
    categories: ['ALL', '8月TOP', '新遊戲', 'IP遊戲', 'RPG', '消磨時間', '免費遊戲'],
    icon: `${IMG}/icon-doraemon.webp?v=8`,
    banner: `${IMG}/banner-maidragon.webp`,
    videoThumb: `${IMG}/video-shinchan.webp`,
    screenshots: [
      `${IMG}/detail-kakegurui-1.webp`,
      `${IMG}/detail-kakegurui-3.webp`,
    ],
    url: 'https://g123.jp/game/doraemon',
    price: '基本免費（遊戲內道具付費）',
    description:
      '與哆啦A夢、大雄、靜香、胖虎、小夫一同踏上漫畫星球的線上冒險 RPG！靈活運用竹蜻蜓、空氣砲、縮小燈等經典秘密道具突破關卡，與好友協力守護漫畫世界的和平。',
    faq: [
      { q: '支援多人協力關卡嗎？', a: '支援最多 4 人即時連線挑戰大型 Boss 關卡，共享豐富道具獎勵。' },
    ],
  },
  {
    id: 'shinchan',
    title: '蠟筆小新 我的走格子大作戰',
    shortTitle: '蠟筆小新 走格子',
    subtitle: '充滿遊戲心！自製走格子遊戲體驗',
    rating: 8.8,
    genreText: 'IP遊戲 ⋅ 棋盤遊戲',
    detailGenre: 'IP遊戲 ⋅ 休閒',
    categories: ['ALL', '8月TOP', 'IP遊戲', '消磨時間', '卡牌', '免費遊戲'],
    icon: `${IMG}/icon-shinchan.webp?v=8`,
    banner: `${IMG}/video-shinchan.webp`,
    videoThumb: `${IMG}/video-shinchan.webp`,
    screenshots: [
      `${IMG}/detail-kakegurui-1.webp`,
      `${IMG}/detail-kakegurui-2.webp`,
    ],
    url: 'https://g123.jp/game/shinchan',
    isVideoFeatured: true,
    price: '基本免費（遊戲內道具付費）',
    description:
      '收錄超過 40 種充滿春日部風格的趣味走格子關卡！與小新、小白、春日部防衛隊一起擲骰子收集小餅乾，還能自由裝飾專屬基地，體驗輕鬆歡樂的休閒派對時光。',
    faq: [
      { q: '每天只需玩幾分鐘也能拿滿獎勵嗎？', a: '是的，每日任務約 5 分鐘即可完成，非常適合利用碎片時間輕鬆遊玩。' },
    ],
  },
  {
    id: 'sword',
    title: '轉生就是劍 勇者衝擊',
    shortTitle: '轉生就是劍',
    subtitle: '獸耳少女與溺愛的劍之Roguelike RPG',
    rating: 8.7,
    genreText: 'IP遊戲 ⋅ RPG',
    detailGenre: 'IP遊戲 ⋅ Roguelike',
    categories: ['ALL', '新遊戲', 'IP遊戲', 'RPG', '免費遊戲'],
    icon: `${IMG}/icon-sword.webp?v=8`,
    banner: `${IMG}/video-sword.webp`,
    videoThumb: `${IMG}/video-sword.webp`,
    screenshots: [
      `${IMG}/detail-kakegurui-3.webp`,
      `${IMG}/detail-kakegurui-2.webp`,
    ],
    url: 'https://g123.jp/game/tenken',
    isVideoFeatured: true,
    price: '基本免費（遊戲內道具付費）',
    description:
      '化身魔劍「師父」與黑貓族少女芙蘭並肩作戰！爽快割草結合隨機技能構築的 Roguelike RPG，每場戰鬥都能自由搭配雷電、火焰與劍術連攜，召喚夥伴助陣戰力倍增！',
    faq: [
      { q: '手殘黨也能輕鬆通關嗎？', a: '內建智能輔助走位與技能推薦系統，單手滑動即可享受爽快無雙連擊。' },
    ],
  },
  {
    id: 'kusuriya',
    title: '藥師少女的獨語 後宮異聞錄',
    shortTitle: '藥師少女的獨語',
    subtitle: '識破毒藥，以藥開路——！',
    rating: 8.5,
    genreText: 'IP遊戲 ⋅ RPG',
    detailGenre: 'IP遊戲 ⋅ 模擬養成',
    categories: ['ALL', '新遊戲', 'IP遊戲', 'RPG', '戰略遊戲', '免費遊戲'],
    icon: `${IMG}/icon-kusuriya.webp?v=8`,
    banner: `${IMG}/news-5-kusuriya-launch.webp`,
    videoThumb: `${IMG}/news-1-kusuriya-50k.webp`,
    preregPoster: `${IMG}/prereg-kusuriya.webp?v=23`,
    isPrereg: true,
    heat: '50K',
    screenshots: [
      `${IMG}/detail-kakegurui-2.webp`,
      `${IMG}/detail-kakegurui-1.webp`,
    ],
    url: 'https://g123.jp/game/kusuriya',
    price: '基本免費（遊戲內道具付費）',
    description:
      '人氣動畫《藥師少女的獨語》首款官方模擬養成遊戲！跟隨貓貓在華麗卻暗潮洶湧的後宮中收集藥草、調配秘藥、破解重重宮廷謎案，並與壬氏大人一同推進專屬故事篇章。',
    faq: [
      { q: '事前預約 5 萬人獎勵如何領取？', a: '遊戲正式上線後登入建立角色，即可於遊戲內信箱直接領取貓貓限定新造型與大量元寶。' },
    ],
  },
  {
    id: 'assassin',
    title: '身為暗殺者的我明顯比勇者還強 影之破壞',
    shortTitle: '身為暗殺者的我明顯比勇者還強',
    subtitle: '潛伏暗影，一擊破敵的異世界自動戰鬥 RPG',
    rating: 8.5,
    genreText: 'IP遊戲 ⋅ RPG',
    detailGenre: 'IP遊戲 ⋅ RPG',
    categories: ['ALL', 'IP遊戲', 'RPG', 'MMO', '免費遊戲'],
    icon: `${IMG}/icon-assassin.webp?v=8`,
    banner: `${IMG}/news-3-assassin-collab.webp`,
    videoThumb: `${IMG}/news-3-assassin-collab.webp`,
    screenshots: [
      `${IMG}/detail-kakegurui-3.webp`,
      `${IMG}/detail-kakegurui-1.webp`,
    ],
    url: 'https://g123.jp/game/sutetsuyo',
    price: '基本免費（遊戲內道具付費）',
    description:
      '以超越勇者的暗殺者數值縱橫異世界迷宮！收錄暗影突襲、裝備鍛造與夥伴編組系統，現正與《異世界魔王與召喚少女的奴隸魔術Ω》展開限時聯動活動。',
    faq: [
      { q: '聯動角色可以免費獲得嗎？', a: '參與活動登入簽到與完成聯動副本任務，即可免費兌換限定聯動夥伴與專屬武器！' },
    ],
  },
  {
    id: 'smartphone',
    title: '帶著智慧型手機闖蕩異世界 幻想連結',
    shortTitle: '帶著智慧型手機闖蕩異世界',
    subtitle: '與美少女夥伴開啟悠閒奇幻的異世界放置冒險',
    rating: 8.5,
    genreText: 'IP遊戲 ⋅ RPG',
    detailGenre: 'IP遊戲 ⋅ 放置RPG',
    categories: ['ALL', 'IP遊戲', 'RPG', '卡牌', '免費遊戲'],
    icon: `${IMG}/icon-smartphone.webp?v=8`,
    banner: `${IMG}/banner-maidragon.webp`,
    videoThumb: `${IMG}/banner-maidragon.webp`,
    screenshots: [
      `${IMG}/detail-kakegurui-2.webp`,
      `${IMG}/detail-kakegurui-3.webp`,
    ],
    url: 'https://g123.jp/game/isesuma',
    price: '基本免費（遊戲內道具付費）',
    description:
      '與冬夜及由美娜、艾爾賽、琳賽等九位未婚妻一同展開奇幻冒險！融合全屬性魔法與智慧型手機輔助系統，輕鬆放置即可收穫滿滿戰利品。',
    faq: [
      { q: '手機與電腦資料互通嗎？', a: '完全互通，透過 G123 帳號登入即可隨時在手機或 PC 瀏覽器無縫續玩。' },
    ],
  },
  {
    id: 'rope',
    title: '解繩大師',
    shortTitle: '解繩大師',
    subtitle: '一指解開千結百扣，超紓壓腦力益智挑戰',
    rating: 8.0,
    genreText: '休閒 ⋅ 消磨時間',
    detailGenre: '休閒 ⋅ 益智',
    categories: ['ALL', '消磨時間', '戰略遊戲', '免費遊戲'],
    icon: `${IMG}/icon-rope.webp?v=8`,
    banner: `${IMG}/video-shinchan.webp`,
    videoThumb: `${IMG}/video-shinchan.webp`,
    screenshots: [
      `${IMG}/detail-kakegurui-1.webp`,
      `${IMG}/detail-kakegurui-2.webp`,
    ],
    url: 'https://g123.jp/game/ropemaster',
    price: '基本免費（遊戲內道具付費）',
    description:
      '隨時隨地秒開即玩的 3D 物理繩結解謎遊戲！觀察繩索交錯規律，移動固定銷釘在限定步數內解開所有糾纏，數百道由淺入深的關卡等你挑戰。',
    faq: [
      { q: '卡關時有提示功能嗎？', a: '每關都提供免費步數提示與撤銷功能，輕鬆享受解謎樂趣無壓力。' },
    ],
  },
  {
    id: 'strike',
    title: '噬血狂襲 黎明破曉',
    shortTitle: '噬血狂襲黎明破曉',
    subtitle: '「從現在開始，就是我的戰爭了！」真祖覺醒 RPG',
    rating: 8.9,
    genreText: 'IP遊戲 ⋅ RPG',
    detailGenre: 'IP遊戲 ⋅ 卡牌RPG',
    categories: ['ALL', '8月TOP', 'IP遊戲', 'RPG', '卡牌', '免費遊戲'],
    icon: `${IMG}/icon-strike.webp?v=8`,
    banner: `${IMG}/banner-kakegurui.webp`,
    videoThumb: `${IMG}/video-sword.webp`,
    screenshots: [
      `${IMG}/detail-kakegurui-3.webp`,
      `${IMG}/detail-kakegurui-1.webp`,
    ],
    url: 'https://g123.jp/game/stb',
    price: '基本免費（遊戲內道具付費）',
    description:
      '重返弦神島！與第四真祖曉古城、劍巫姬柊雪菜攜手召喚眷獸迎戰強敵。華麗動態必殺技與深度眷獸育成，帶來熱血沸騰的學園異能戰鬥體驗。',
    faq: [
      { q: '眷獸如何解鎖？', a: '推進主線劇情與提升角色好感度即可陸續覺醒十二隻強大眷獸。' },
    ],
  },
  {
    id: 'hotd',
    title: '學園默示錄 HIGH SCHOOL OF THE DEAD DAY 0',
    shortTitle: '學園默示錄 DAY 0',
    subtitle: '在極限世界中活下來吧。生存塔防正式開戰！',
    rating: 8.6,
    genreText: 'IP遊戲 ⋅ 戰略遊戲',
    detailGenre: 'IP遊戲 ⋅ 生存塔防',
    categories: ['ALL', '新遊戲', 'IP遊戲', '戰略遊戲', '免費遊戲'],
    icon: `${IMG}/icon-hotd.webp?v=8`,
    banner: `${IMG}/prereg-hotd.webp?v=23`,
    videoThumb: `${IMG}/prereg-hotd.webp?v=23`,
    preregPoster: `${IMG}/prereg-hotd.webp?v=23`,
    isPrereg: true,
    screenshots: [
      `${IMG}/detail-kakegurui-3.webp`,
      `${IMG}/detail-kakegurui-1.webp`,
    ],
    url: 'https://g123.jp/game/hotd',
    price: '基本免費（遊戲內道具付費）',
    description:
      '病毒肆虐的極限生存戰！指揮小室孝、毒島冴子、宮本麗等人構築防線，搭配武士刀與現代槍械抵禦屍潮進攻，體驗緊張刺激的戰略塔防玩法。',
    faq: [
      { q: '事前登錄可以獲得什麼特典？', a: '預約即可於開服領取 SSR 毒島冴子體驗卡與 3,000 生存補給鑽石。' },
    ],
  },
  {
    id: 'slime300',
    title: '持續狩獵史萊姆三百年，不知不覺就練到LV MAX 魔女工坊',
    shortTitle: '持續狩獵史萊姆三百年',
    subtitle: '與亞梓莎一起悠哉打怪練等的輕鬆戰鬥 RPG',
    rating: 8.6,
    genreText: 'IP遊戲 ⋅ 輕鬆RPG',
    detailGenre: '輕鬆戰鬥RPG',
    categories: ['ALL', '新遊戲', 'IP遊戲', 'RPG', '消磨時間', '免費遊戲'],
    icon: `${IMG}/icon-slime300.webp?v=8`,
    banner: `${IMG}/news-8-slime300-beta.webp`,
    videoThumb: `${IMG}/news-8-slime300-beta.webp`,
    isPrereg: true,
    screenshots: [
      `${IMG}/detail-kakegurui-2.webp`,
      `${IMG}/detail-kakegurui-1.webp`,
    ],
    url: 'https://g123.jp/game/slime300',
    price: '基本免費（遊戲內道具付費）',
    description:
      '改編自森田季節累計銷量突破 300 萬冊的人氣輕小說！在高原之家與萊卡、法露法、夏露夏展開悠哉慢活與調藥日常，輕鬆狩獵史萊姆邁向 LV MAX！',
    faq: [
      { q: '先行體驗活動如何參加？', a: '完成事前預約並加入官方 LINE 好友，即可優先獲得 5,000 名限額體驗資格通知。' },
    ],
  },
  {
    id: 'vividarmy',
    title: 'Vivid Army ビビッドアーミー',
    shortTitle: 'Vivid Army',
    subtitle: '合成即升級！爽快陸海空即時戰略大作',
    rating: 8.8,
    genreText: '戰略遊戲 ⋅ MMO',
    detailGenre: '戰略遊戲 ⋅ MMO',
    categories: ['ALL', '8月TOP', '戰略遊戲', 'MMO', '消磨時間', '免費遊戲'],
    icon: `${IMG}/icon-cat-2.webp`,
    banner: `${IMG}/news-4-wixoss-update.webp`,
    videoThumb: `${IMG}/news-4-wixoss-update.webp`,
    screenshots: [
      `${IMG}/detail-kakegurui-1.webp`,
      `${IMG}/detail-kakegurui-3.webp`,
    ],
    url: 'https://g123.jp/game/vividarmy',
    price: '基本免費（遊戲內道具付費）',
    description:
      'G123 殿堂級超人氣即時戰略遊戲！獨創「拖曳合成秒升級」系統，無需漫長建造等待，與可愛的英雄少女指揮官率領陸海空聯軍征戰全球伺服器！',
    faq: [
      { q: '新手加入聯盟有什麼好處？', a: '加入活躍聯盟可獲得大量資源加速援助、集結打怪獎勵與每週領土分紅。' },
    ],
  },
];

const DISCOVER_COLLECTIONS = [
  {
    id: 'strategy',
    title: '戰略遊戲',
    targetCategory: '戰略遊戲',
    icons: [
      `${IMG}/icon-queensblade.webp`,
      `${IMG}/icon-cat-1.webp`,
      `${IMG}/icon-hotd.webp`,
      `${IMG}/icon-kusuriya.webp`,
    ],
  },
  {
    id: 'card',
    title: '卡牌遊戲',
    targetCategory: '卡牌',
    icons: [
      `${IMG}/icon-kakegurui.webp`,
      `${IMG}/icon-cat-2.webp`,
      `${IMG}/icon-cat-3.webp`,
      `${IMG}/icon-doraemon.webp`,
    ],
  },
  {
    id: 'rpg',
    title: 'RPG',
    targetCategory: 'RPG',
    icons: [
      `${IMG}/icon-cat-4.webp`,
      `${IMG}/icon-maidragon.webp`,
      `${IMG}/icon-sword.webp`,
      `${IMG}/icon-strike.webp`,
    ],
  },
];

const QUICK_PLAY_GAMES = {
  frequent: ['kakegurui'],
  recent: ['doraemon', 'shinchan', 'kusuriya', 'sword'],
};

const NEWS_LIST = [
  {
    id: 'news-1',
    title: '新模擬遊戲「藥師少女的獨語 後宮異聞錄」事前預約突破5萬人！',
    category: '官方',
    status: 'active',
    statusLabel: '进行中',
    date: '7/21～8/21',
    homeTime: '本日 11:00',
    image: `${IMG}/news-1-kusuriya-50k.webp`,
    gameId: 'kusuriya',
    publishedAgo: '本日 11:00',
    introHeading: '《藥師少女的獨語 後宮異聞錄》事前預約 5 萬人達成紀念！',
    body: [
      '感謝各位玩家熱情支持！官方網頁模擬遊戲《藥師少女的獨語 後宮異聞錄》全球事前預約人數正式突破 50,000 人！',
      '為慶祝達成里程碑，除已解鎖的全部預約資源禮包外，今日同步公開主角「貓貓」的遊戲限定華麗新造型，上線後所有完成預約的玩家皆可免費領取。',
      '現在加入官方 LINE 好友或透過 G123 頁面完成預約，還可再抽豪華實體周邊好禮！',
    ],
    copyright: ['©Natsu Hyuuga, Imagica Infos / The Apothecary Diaries Project', '©CTW, INC. All rights reserved.'],
    eventDetails: [
      { label: '舉辦期間', value: '7月21日(一)～8月21日(四)' },
      { label: '目標達成', value: '50,000人突破（限定造型已解鎖）' },
      { label: '對象', value: '所有完成事前預約之 G123 玩家' },
      { label: '參加方式', value: '點擊下方按鈕加入官方 LINE 或頁面預約即可完成' },
    ],
    ctaLabel: '立即事前預約',
  },
  {
    id: 'news-2',
    title: '「轉生成蜘蛛又怎樣！迷宮的支配者」與動畫「為美好的世界獻上祝福！」的聯動本日開啟！',
    category: '活动',
    status: 'active',
    statusLabel: '进行中',
    date: '7/26～8/29',
    homeTime: '2天前',
    image: `${IMG}/news-2-kumo-konosuba.webp`,
    gameId: 'kakegurui',
    publishedAgo: '2天前',
    introHeading: '超人氣異世界夢幻聯動正式開跑！阿克婭、惠惠、達克妮絲登場',
    body: [
      '《轉生成蜘蛛又怎樣！迷宮的支配者》與人氣動畫《為美好的世界獻上祝福！》展開盛大跨界聯動活動！',
      '活動期間登入遊戲即可免費領取聯動限定獎勵，並可透過專屬劇情副本招募阿克婭、惠惠（爆裂魔法）與達克妮絲加入迷宮討伐隊伍。',
      '同步推出限時聯動轉蛋與全服 Boss 討伐排行，切勿錯過！',
    ],
    copyright: ['©Okina BABA, Tsukasa KIRYU/KADOKAWA', '©CTW, INC. All rights reserved.'],
    eventDetails: [
      { label: '舉辦期間', value: '7月26日(六)～8月29日(五)' },
      { label: '活動獎勵', value: '聯動限定 SSR 角色＆專屬裝備免費兌換' },
      { label: '對象', value: '全伺服器玩家' },
      { label: '參加方式', value: '登入遊戲點擊主介面「聯動祭典」橫幅即可參加' },
    ],
    ctaLabel: '立即進入活動',
  },
  {
    id: 'news-3',
    title: '「身為暗殺者的我明顯比勇者還強 影之破壞」與動畫「異世界魔王與召喚少女的奴隸魔術Ω」的聯動本日開始！',
    category: '活动',
    status: 'active',
    statusLabel: '进行中',
    date: '7/12～7/31',
    homeTime: '5天前',
    image: `${IMG}/news-3-assassin-collab.webp`,
    gameId: 'assassin',
    publishedAgo: '5天前',
    introHeading: '暗影與魔王的強強聯手！聯動角色限時參戰',
    body: [
      '《身為暗殺者的我明顯比勇者還強 影之破壞》正式開啟與《異世界魔王與召喚少女的奴隸魔術Ω》的特別聯動！',
      '雪拉、蕾姆與魯瑪琪娜等高人氣角色將以專屬技能與原創語音降臨戰場，與晶一同迎戰全新暗影領域頭目。',
    ],
    copyright: ['©Matsuri Akai/OVERLAP', '©CTW, INC. All rights reserved.'],
    eventDetails: [
      { label: '舉辦期間', value: '7月30日(三)～8月13日(三)' },
      { label: '登入福利', value: '連續登入 7 天贈送 100 連抽券' },
      { label: '對象', value: '全伺服器玩家' },
      { label: '參加方式', value: '直接啟動遊戲即可體驗聯動劇情' },
    ],
    ctaLabel: '立即開始遊戲',
  },
  {
    id: 'news-4',
    title: '『WIXOSS-多重宇宙』確定進行超大型更新！',
    category: '资讯',
    status: 'active',
    statusLabel: '进行中',
    date: '1個月前',
    homeTime: '1個月前',
    image: `${IMG}/news-4-wixoss-update.webp`,
    gameId: 'vividarmy',
    publishedAgo: '1個月前',
    introHeading: '全新賽季系統與高階牌組構築功能重磅登場',
    body: [
      '《WIXOSS-多重宇宙》即將迎來上線以來最大規模改版！全新「多重維度競技場」與進階覺醒系統同步實裝。',
      '更新維護後登入的所有玩家皆可領取免費十連召喚券與全新 UR 紀念卡牌。',
    ],
    copyright: ['©LRIG/Project WDA ©TOMY', '©CTW, INC. All rights reserved.'],
    eventDetails: [
      { label: '更新時間', value: '預計本月下旬正式實裝' },
      { label: '改版福利', value: '全服發放 3,000 鑽石與 UR 紀念卡' },
      { label: '對象', value: '所有玩家' },
      { label: '參加方式', value: '更新完成後登入即可自動領取' },
    ],
    ctaLabel: '查看相關遊戲',
  },
  {
    id: 'news-5',
    title: '『藥師少女的獨語 後宮異聞錄』正式上線！',
    category: '官方',
    status: 'active',
    statusLabel: '进行中',
    date: '1個月前',
    homeTime: '1個月前',
    image: `${IMG}/news-5-kusuriya-launch.webp`,
    gameId: 'kusuriya',
    publishedAgo: '1個月前',
    introHeading: '在遊戲中親身體驗藥師少女的華麗後宮世界！',
    body: [
      '眾所期待的《藥師少女的獨語 後宮異聞錄》現已在 G123 平台正式開服！無須下載安裝，打開瀏覽器立即暢玩。',
      '開服慶典同步推出新人 14 日登入豪禮、貓貓調藥試煉與限定卡池機率 UP！',
    ],
    copyright: ['©Natsu Hyuuga, Imagica Infos', '©CTW, INC. All rights reserved.'],
    eventDetails: [
      { label: '開服日期', value: '好評營運中' },
      { label: '開服好禮', value: '事前預約全階段獎勵＋SSR夥伴自選箱' },
      { label: '對象', value: '所有新註冊玩家' },
      { label: '參加方式', value: '點擊立即遊玩即可開啟後宮冒險' },
    ],
    ctaLabel: '立即開始遊戲',
  },
  {
    id: 'news-6',
    title: '『百花繚亂 劍姬紀事』正式上線！',
    category: '官方',
    status: 'active',
    statusLabel: '进行中',
    date: '2個月前',
    homeTime: '2個月前',
    image: `${IMG}/news-6-hyakka-launch.webp`,
    gameId: 'queensblade',
    publishedAgo: '2個月前',
    introHeading: '絢麗劍姬物語開幕！豪送豪華開服召喚禮包',
    body: [
      '人氣系列最新作《百花繚亂 劍姬紀事》於 G123 正式開服！與柳生十兵衛、真田幸村等劍姬締結羈絆，體驗熱血華麗的即時戰鬥。',
    ],
    copyright: ['©Akira Suzuki・Niθ/HobbyJAPAN', '©CTW, INC. All rights reserved.'],
    eventDetails: [
      { label: '開服狀態', value: '好評營運中' },
      { label: '新人特典', value: '首週免費 200 抽' },
      { label: '對象', value: '全伺服器新玩家' },
      { label: '參加方式', value: '免下載直接開啟遊玩' },
    ],
    ctaLabel: '立即開始遊戲',
  },
  {
    id: 'news-7',
    title: '「轉生就是劍 勇者衝擊」前導 PV 首次公開！',
    category: '资讯',
    status: 'active',
    statusLabel: '进行中',
    date: '2個月前',
    homeTime: '2個月前',
    image: `${IMG}/news-7-sword-pv.webp`,
    gameId: 'sword',
    publishedAgo: '2個月前',
    introHeading: '黑貓少女芙蘭與魔劍師父的爽快動作演出搶先看！',
    body: [
      '《轉生就是劍 勇者衝擊》首支官方前導 PV 正式解禁！影片完整展示了芙蘭的華麗連擊、多屬性魔法融合與夥伴助陣系統。',
      '同步開放事前預約抽獎活動，完成預約即可鎖定開服限定裝備！',
    ],
    copyright: ['©Yuu Tanaka, Llo/MICRO MAGAZINE', '©CTW, INC. All rights reserved.'],
    eventDetails: [
      { label: '預約期間', value: '即日起至正式上線前' },
      { label: '預約特典', value: '魔劍強化素材大禮包＋SSR技能書' },
      { label: '對象', value: '所有玩家' },
      { label: '參加方式', value: '前往遊戲詳情頁立即遊玩或觀看 PV' },
    ],
    ctaLabel: '觀看 PV 並遊玩',
  },
  {
    id: 'news-8',
    title: '「持續狩獵史萊姆三百年，不知不覺就練到LV MAX 魔女工坊」先行體驗活動確定舉行！',
    category: '活动',
    status: 'ended',
    statusLabel: '已结束',
    date: '2個月前',
    homeTime: '一週間前',
    image: `${IMG}/news-8-slime300-beta.webp`,
    gameId: 'slime300',
    publishedAgo: '一週間前',
    introHeading: '《持續狩獵史萊姆三百年，不知不覺就練到LV MAX》是什麼？',
    body: [
      '改編自森田季節的輕小說，系列累計銷量突破300萬冊。',
      '2021年4月動畫化，2025年4月起播出第二季，是以可愛角色和輕鬆世界觀為特色的異世界轉生作品。',
      '描繪轉生後少女們日常生活的故事廣受好評，並持續推出多部漫畫化及衍生作品，是人氣悠哉日常喜劇。',
    ],
    copyright: ['©Kisetsu Morita-SB Creative Corp./slime300 project2', '©CTW, INC. All rights reserved.'],
    eventDetails: [
      { label: '舉辦期間', value: '7月9日(週三)〜遊戲正式上線前' },
      { label: '招募人數', value: '5,000名' },
      { label: '對象', value: '7月9日(週三)前完成事前預約者優先邀請' },
      { label: '參加方式', value: '加入官方 LINE 好友或於遊戲官方頁面完成預約' },
    ],
    ctaLabel: '立即事前預約',
  },
];

const USER_PROFILE = {
  id: 'GW1RSOVQ',
  vipLevel: 'R10',
  monthlySpend: '1,293,240',
  vipProgressCurrent: 12700,
  vipProgressTotal: 50000,
  vipProgressPercent: 68,
  daysTogether: 1203,
  gamesPlayedCount: 6,
  playedGameIds: ['doraemon', 'queensblade', 'maidragon', 'kakegurui', 'shinchan', 'kusuriya'],
  snsAccounts: [
    { id: 'line', name: 'LINE', connected: false },
    { id: 'google', name: 'Google', connected: true },
    { id: 'x', name: 'X', connected: true },
    { id: 'facebook', name: 'Facebook', connected: false },
    { id: 'apple', name: 'Apple', connected: false },
  ],
};

const AI_QUICK_PROMPTS = [
  {
    id: 'recommend',
    label: '個性化推薦',
    query: '根據我常玩的蠟筆小新，推薦類似又刺激的新遊戲',
    reply: '根據您常玩的《蠟筆小新 我的走格子大作戰》，特別為您精選《狂賭之淵 ALL IN》！同樣以擲骰前進、格子事件觸發與資源博弈為核心玩法，但加入了原作高張力的心理對決與籌碼翻倍機制，現在登入還送 SSR 角色體驗券。',
    recommendedGameIds: ['kakegurui', 'doraemon'],
  },
  {
    id: 'welfare',
    label: '福利雷達',
    query: '幫我查一下今天有哪些進行中的聯動或預約福利？',
    reply: '目前為您偵測到 3 項高價值福利進行中：\n1.《藥師少女的獨語》事前預約突破 5 萬人，解鎖貓貓限定新造型。\n2.《暗殺者》×《異世界魔王》聯動登入即領 100 連抽。\n3.《蜘蛛子》×《美好世界》聯動副本限時開放兌換 SSR 夥伴！',
    recommendedGameIds: ['kusuriya', 'assassin'],
  },
  {
    id: 'guide',
    label: '攻略助手',
    query: '《狂賭之淵 ALL IN》新手開荒怎麼快速衝榜？',
    reply: '開荒核心三步驟：\n① 優先把首日贈送的籌碼投資在「蛇喰夢子」的倍率天賦上；\n② 棋盤中段遇到高風險格時善用「逆轉骰子」道具；\n③ 每日 12:00 與 20:00 參與百花王學園限時錦標賽，可額外拿 3 倍金幣！',
    recommendedGameIds: ['kakegurui'],
  },
  {
    id: 'rewards',
    label: '一鍵領獎指引',
    query: '我的 R10 VIP 帳號今天有哪些未領取獎勵？',
    reply: '尊貴的 R10 會員 GW1RSOVQ，偵測到您今日有 2 筆待領取權益：\n• G123 每日專屬免費 500 積分（距升級還差 37,300 點）\n•《女王之刃 Limit Break》24 小時離線掛機寶箱已滿，建議立即開啟領取！',
    recommendedGameIds: ['queensblade', 'maidragon'],
  },
];

const AI_PROACTIVE_SCENARIOS = {
  firstVisit: {
    id: 'firstVisit',
    gameId: 'kakegurui',
    chipLabel: '狂赌之渊',
    action: 'open-ingame-rewards',
    prefix: '今天「狂赌之渊」的第七天登入礼包奖励非常丰厚，对于你升级命运回廊非常有帮助。快去领取 ',
    suffix: '',
  },
  secondVisit: {
    id: 'secondVisit',
    gameId: 'kakegurui',
    chipLabel: '狂赌之渊',
    action: 'open-ingame-pack',
    prefix: '「狂赌之渊」限时骰子礼包只需100元100个，超绝性价比。正好你进入下一张地图需要骰子。礼包链接 ',
    suffix: '',
  },
  preregPush: {
    id: 'preregPush',
    gameId: 'doraemon',
    chipLabel: '哆啦A梦',
    action: 'open-game-detail',
    prefix: '「哆啦A梦」一周后即将上线，预约人数超过10万人。预约后开服即可获得价值2000元的预约好礼 ',
    suffix: '',
  },
  searchNoPick: {
    id: 'searchNoPick',
    gameId: 'kakegurui',
    chipLabel: '狂赌之渊',
    action: 'open-game-detail',
    prefix: '您没有找到中意的游戏吗？根据您常玩的蜡笔小新向您推荐 ',
    suffix: ' 。同样以掷骰前进、事件触发与资源博弈为核心玩法，还可体验更刺激的心理对决。',
  },
};

const INGAME_REWARDS = [
  '登入第五天奖励，骰子*10、金币50万',
  '每日上线奖励，骰子*10',
  '五一登入活动，骰子*50、R级角色 早乙女芽亞里',
];

const LANGUAGES = [
  { code: 'ja', label: '日本語', native: '日本語' },
  { code: 'zh-TW', label: '繁體中文', native: '繁體中文（當前）' },
  { code: 'zh-CN', label: '简体中文', native: '简体中文' },
  { code: 'en', label: 'English', native: 'English' },
];

function getGameById(id) {
  return GAMES.find((g) => g.id === id) || GAMES[0];
}

function getNewsById(id) {
  return NEWS_LIST.find((n) => n.id === id) || NEWS_LIST[0];
}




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

})();
