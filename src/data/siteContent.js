const quotes = [
  '愿每一次停留，都能让心情慢一点，再亮一点。',
  '把喜欢的东西认真保存下来，也是在保存生活的光。',
  '欢迎来到 kilque，这里放一些记录，也放一些小小分享。',
  '今天也要把温柔留给自己，把好奇留给世界。',
  '愿你在这里看到的，不只是内容，还有一点轻松。',
  '有些作品是完成，有些作品只是留痕，它们都值得被记住。',
  '慢慢走也没关系，重要的是别丢掉自己的节奏。'
];

const resources = [
  {
    title: '软件测试简历 2026',
    description: '当前整理过的一版简历文档，作为公开分享资料继续保留。',
    category: '文档教学',
    type: 'download',
    href: encodeURI('/软件测试_杨刚简历2026.docx'),
    actionLabel: '下载文档',
    tags: ['resume', 'docx', 'share']
  },
  {
    title: 'Charles 教学文档',
    description: '自己留存和分享的教学资料，后续还可以继续往这里补充。',
    category: '文档教学',
    type: 'download',
    href: '/yg_20221117Charles.docx',
    actionLabel: '下载文档',
    tags: ['charles', 'guide', 'download']
  },
  {
    title: 'Calculator 小工具',
    description: '练习时做的计算器页面，保留下来作为一个小作品入口。',
    category: '工具',
    type: 'link',
    href: '/calculator.html',
    actionLabel: '打开工具',
    tags: ['tool', 'calculator', 'practice']
  }
];

export { quotes, resources };
