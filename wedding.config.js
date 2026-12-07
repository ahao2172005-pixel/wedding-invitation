// 修改此文件即可更新喜帖。素材路径以 index.html 所在目录为起点。
// 留空的姓名、日期、时间、酒店及地址由页面自动显示为占位符。
window.weddingConfig = {
  groom: {
    name: '',
    role: '新郎',
    introduction: '〔在这里写一段新郎的自我介绍〕',
    photo: { src: '', alt: '新郎单人照' },
  },
  bride: {
    name: '',
    role: '新娘',
    introduction: '〔在这里写一段新娘的自我介绍〕',
    photo: { src: '', alt: '新娘单人照' },
  },
  opening: {
    lines: ['良缘已定', '喜结连理'],
    message: '良辰相邀，盼与您共赴喜宴。',
    // 建议使用带透明背景的双人 WebP 或 PNG。置空会恢复示例形象。
    coupleImage: 'assets/art/couple-personal.webp',
    coupleAlt: '身穿红色绣金婚服的 Q 版新人。新郎拱手微笑，新娘戴金色流苏发饰，手捧红玫瑰。',
  },
  story: [
    '〔相识〕在这里写下你们第一次见面的故事。',
    '〔相知〕在这里写下相处中最想记住的一个瞬间。',
    '〔相守〕在这里写下你们决定携手的那一天。',
  ],
  album: [
    { src: '', thumbnail: '', alt: '婚纱照', caption: '婚纱照' },
    { src: '', thumbnail: '', alt: '生活照', caption: '生活照' },
    { src: '', thumbnail: '', alt: '旅行照', caption: '旅行照' },
    { src: '', thumbnail: '', alt: '双人合影', caption: '双人合影' },
  ],
  wedding: {
    date: '',     // 如实填写日期，可附星期或农历
    time: '',     // 填写方便宾客阅读的时间
    venue: '',    // 酒店及厅名
    address: '',  // 酒店详细地址
    mapUrl: '',   // 从地图中复制 HTTPS 分享链接
    greeting: ['谨邀您与我们共同见证', '这一场关于爱与陪伴的美好约定'],
    closing: '期待您的到来，共赴这场美好。',
    schedule: [
      { time: '', title: '迎宾', description: '宾客签到，与新人合影留念。' },
      { time: '', title: '婚礼仪式', description: '敬请入席，共同见证结婚仪式。' },
      { time: '', title: '婚宴', description: '喜宴开席，与亲友共享这一刻。' },
    ],
  },
  music: {
    src: 'assets/audio/preview.m4a', // 可改为自己的 MP3 或 M4A 路径，留空则显示待补充
    demo: true,                       // 换成正式音乐后改为 false
  },
};
