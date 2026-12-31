export const SAMPLE_UPLOAD_IMAGES = [
  'public/assets/upload-thumb-1.webp',
  'public/assets/upload-thumb-2.webp',
  'public/assets/upload-thumb-3.webp',
  'public/assets/upload-thumb-4.webp',
];

export function createInitialGames() {
  return [
    {
      id: 'dragon',
      name: '龙界战术',
      enName: 'Dragon Realm Tactics',
      appId: 'APP-DRAGON-1188',
      avatarType: 'image',
      avatarSrc: 'public/assets/dragon-icon.webp',
      tasks: [
        {
          id: 't1',
          step: 1,
          title: 'SDK、登录支付接入',
          topTitle: 'SDK、登录支付接入',
          status: 'done',
          descType: 'l-agent',
          desc: '请下载 L-Agent，按提示完成 SDK、登录和支付接入。',
        },
        {
          id: 't2',
          step: 2,
          title: 'i18n 接入',
          topTitle: 'i18n 接入',
          status: 'done',
          desc: '已完成 22 门语言本地化文案配置与验收。',
        },
        {
          id: 't3',
          step: 3,
          title: 'publisher 接入',
          topTitle: 'Publisher 接入',
          status: 'done',
          desc: '已完成自动化构建与发布通道配置。',
        },
        {
          id: 't4',
          step: 4,
          title: '提交游戏信息',
          topTitle: '提交游戏信息',
          status: 'done',
          desc: '商店素材、图标及多语言简介已审核通过并上线。',
        },
      ],
      messages: [
        {
          id: 'd-m1',
          role: 'ai',
          anchor: '龙界战术已正式上线',
          blocks: [
            {
              type: 'p',
              text: '**龙界战术**（`APP-DRAGON-1188`）的全部 4 项接入任务均已完成，当前状态为 **已上线**。',
            },
            {
              type: 'list',
              items: [
                '**版本更新**：随时上传新包体并触发灰度发布',
                '**多语言调整**：直接发送待修订的 `i18n` 词条 key',
                '**支付排查**：提供订单号即可查询回调日志',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'eternal',
      name: '永恒竞技场',
      enName: 'Eternal Arena',
      appId: 'APP-ETERNAL-0261',
      avatarType: 'text',
      avatarText: '永',
      tasks: [
        {
          id: 't1',
          step: 1,
          title: 'SDK、登录支付接入',
          topTitle: 'SDK、登录支付接入',
          status: 'done',
          descType: 'l-agent',
          desc: '请下载 L-Agent，按提示完成 SDK、登录和支付接入。',
        },
        {
          id: 't2',
          step: 2,
          title: 'i18n 接入',
          topTitle: 'i18n 接入',
          status: 'active',
          desc: '完成接入后，我们会协助把游戏翻译成 22 门语言。',
        },
        {
          id: 't3',
          step: 3,
          title: 'publisher 接入',
          topTitle: 'Publisher 接入',
          status: 'pending',
          desc: '接入 G123 Publisher CLI，配置自动打包与灰度发布流程。',
        },
        {
          id: 't4',
          step: 4,
          title: '提交游戏信息',
          topTitle: '提交游戏信息',
          status: 'pending',
          desc: '上传游戏图标、宣传图与多语言介绍，提交上线前最终审核。',
        },
      ],
      messages: [
        {
          id: 'e-m1',
          role: 'ai',
          anchor: '合同已签署成功，接下来开始',
          kind: 'intro',
        },
        {
          id: 'e-m2',
          role: 'user',
          text: '已完成：1. SDK、登录支付接入',
        },
        {
          id: 'e-m3',
          role: 'ai',
          anchor: 'Eternal Arena 的上一项任务',
          blocks: [
            {
              type: 'p',
              text: '**Eternal Arena** 的上一项任务（`1. SDK、登录支付接入`）已记录完成。',
            },
            {
              type: 'heading',
              step: '2.',
              text: 'i18n 接入',
            },
            {
              type: 'p',
              text: '接入多语言文案接口后，我们会基于你的游戏内容协助翻译成 **22 门语言**，并自动适配排版长度。',
            },
            {
              type: 'quote',
              text: '处理完成后直接回复 **“已完成”**，或在任务清单中点击 **标记已完成** 即可进入下一步。',
            },
          ],
        },
      ],
      scheme3ExtraMessages: [
        {
          id: 'e-m4',
          role: 'user',
          text: '已完成：2. i18n 接入',
        },
        {
          id: 'e-m5',
          role: 'ai',
          anchor: 'i18n 接入 任务',
          blocks: [
            {
              type: 'p',
              text: '收到，已记录 **2. i18n 接入** 的完成状态。后台将自动拉取词条包并启动 **22 门语言** 翻译校对。',
            },
            {
              type: 'p',
              text: '如需本地预览不同语种效果，可通过 L-Agent 一键切换语言环境。',
            },
          ],
          hasLAgentChip: true,
        },
        {
          id: 'e-m6',
          role: 'ai',
          anchor: 'publisher 接入',
          blocks: [
            {
              type: 'heading',
              step: '3.',
              text: 'publisher 接入',
            },
            {
              type: 'p',
              text: '请安装并初始化 `G123 Publisher CLI`，绑定后即可一键推送测试包至预发环境：',
            },
            {
              type: 'code',
              code: 'npx @g123/publisher init --app APP-ETERNAL-0261',
            },
          ],
        },
      ],
    },
  ];
}

export function getNextTaskReply(game, completedTask, nextTask) {
  if (!nextTask) {
    return {
      id: 'm-' + Date.now(),
      role: 'ai',
      anchor: `${game.name} 全部任务已完成`,
      blocks: [
        {
          type: 'p',
          text: `**${game.enName}**（\`${game.appId}\`）的 **${completedTask.step}. ${completedTask.title}** 已记录完成。`,
        },
        {
          type: 'quote',
          text: '全部 4 项接入任务均已完成，游戏状态已自动更新为 **已上线**。恭喜顺利接入 G123！',
        },
      ],
    };
  }

  const extraBlocks = [];
  if (nextTask.step === 3) {
    extraBlocks.push({
      type: 'code',
      code: `npx @g123/publisher init --app ${game.appId}`,
    });
  } else if (nextTask.step === 4) {
    extraBlocks.push({
      type: 'list',
      items: [
        '**游戏图标**：`512×512px` PNG（无透明圆角）',
        '**宣传横幅**：`1920×1080px` 主视觉素材',
        '**多语言简介**：中文 / 英文 / 日文基础描述',
      ],
    });
  }

  return {
    id: 'm-' + Date.now(),
    role: 'ai',
    anchor: nextTask.title,
    blocks: [
      {
        type: 'p',
        text: `**${game.enName}** 的上一项任务（\`${completedTask.step}. ${completedTask.title}\`）已记录完成。`,
      },
      {
        type: 'heading',
        step: `${nextTask.step}.`,
        text: nextTask.title,
      },
      {
        type: 'p',
        text: nextTask.desc,
      },
      ...extraBlocks,
      {
        type: 'quote',
        text: '处理完成后直接回复 **“已完成”**，或点击任务旁的 **标记已完成** 按钮即可。',
      },
    ],
  };
}
