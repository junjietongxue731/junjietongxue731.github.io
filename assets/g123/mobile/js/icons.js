export const ICONS = {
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
