
import { NavCategory, SearchGroup } from './types';

export const SEARCH_GROUPS: SearchGroup[] = [
  {
    id: 'common',
    name: '常用',
    engines: [
      { id: 'baidu', name: '百度', placeholder: '百度一下，你就知道', url: 'https://www.baidu.com/s?wd=' },
      { id: 'bing', name: '必应', placeholder: '微软 Bing 搜索', url: 'https://cn.bing.com/search?q=' },
      { id: 'google', name: '谷歌', placeholder: '谷歌搜索', url: 'https://www.google.com/search?q=' },
      { id: 'github', name: 'GitHub', placeholder: 'Search GitHub', url: 'https://github.com/search?q=' },
    ]
  },
  {
    id: 'community',
    name: '社区',
    engines: [
      { id: 'zhihu', name: '知乎', placeholder: '知乎搜索', url: 'https://www.zhihu.com/search?type=content&q=' },
      { id: 'weibo', name: '微博', placeholder: '微博搜索', url: 'https://s.weibo.com/weibo/' },
      { id: 'douban', name: '豆瓣', placeholder: '豆瓣搜索', url: 'https://www.douban.com/search?q=' },
    ]
  },
  {
    id: 'tools',
    name: '工具',
    engines: [
      { id: 'whois', name: 'Whois', placeholder: '域名信息查询', url: 'https://who.is/whois/' },
      { id: 'ping', name: 'Ping', placeholder: 'PING 检测', url: 'https://ping.chinaz.com/' },
    ]
  }
];

export const NAV_DATA: NavCategory[] = [
  {
    id: 'favorite',
    title: '常用工具',
    icon: 'fa-star',
    links: [
      { id: 'yuque', title: '语雀', description: '专业的云端知识库。', url: 'https://www.yuque.com/', icon: 'https://www.yuque.com/favicon.ico' },
      { id: 'qqmail', title: 'QQ 邮箱', description: '腾讯 QQ 邮箱。', url: 'http://mail.qq.com/', icon: 'https://mail.qq.com/favicon.ico' },
      { id: 'oschina', title: '开源中国', description: '中文开源技术交流社区。', url: 'https://www.oschina.net/', icon: 'https://www.oschina.net/favicon.ico' },
      { id: 'wechatmp', title: '公众号平台', description: '再小的个体也有自己的品牌。', url: 'https://mp.weixin.qq.com/', icon: 'https://res.wx.qq.com/a/wx_fed/assets/res/NTI4MWU5.ico' },
      { id: 'github', title: 'GitHub', description: 'GitHub 开源社区。', url: 'https://github.com/', icon: 'https://github.githubassets.com/favicons/favicon.svg' },
      { id: 'onlineps', title: '在线ps', description: '一键p图抠图工具', url: 'https://zaixianps.net/', icon: 'https://zaixianps.net/favicon.ico' },
      { id: 'mortgage', title: '房贷计算器', description: '房贷利率计算器', url: 'https://fangdaijisuanqi.vip', icon: 'https://fangdaijisuanqi.vip/favicon.ico' },
      { id: 'm3u8', title: 'm3u8在线播放器', description: 'm3u8/hls在线播放', url: 'https://m3u8player.org/', icon: 'https://m3u8player.org/favicon.ico' },
    ]
  },
  {
    id: 'research',
    title: '科研办公',
    icon: 'fa-flask',
    subCategories: [
      {
        id: 'bioinfo',
        title: '生物信息',
        links: [
          { id: 'ncbi', title: 'NCBI', description: 'National Center for Biotechnology Information.', url: 'https://www.ncbi.nlm.nih.gov/', icon: 'https://www.ncbi.nlm.nih.gov/favicon.ico' },
          { id: 'bioconda', title: 'Bioconda', description: 'Bioconda :: Anaconda.org.', url: 'https://anaconda.org/bioconda/', icon: 'https://anaconda.org/favicon.ico' },
          { id: 'cpan', title: 'CPAN', description: 'Search the CPAN.', url: 'https://metacpan.org/', icon: 'https://metacpan.org/favicon.ico' },
          { id: 'rproject', title: 'R Project', description: 'Statistical Computing.', url: 'https://www.r-project.org/', icon: 'https://www.r-project.org/favicon.ico' },
        ]
      },
      {
        id: 'cloud',
        title: '云服务器',
        links: [
          { id: 'aliyun', title: '阿里云', description: '上云就上阿里云。', url: 'https://www.aliyun.com/', icon: 'https://www.aliyun.com/favicon.ico' },
          { id: 'tencentcloud', title: '腾讯云', description: '产业智变，云启未来。', url: 'https://cloud.tencent.com/', icon: 'https://cloud.tencent.com/favicon.ico' },
          { id: 'huaweicloud', title: '华为云', description: '提供云计算服务。', url: 'https://www.huaweicloud.com/', icon: 'https://www.huaweicloud.com/favicon.ico' },
        ]
      }
    ]
  },
  {
    id: 'resources',
    title: '素材资源',
    icon: 'fa-folder-open',
    subCategories: [
      {
        id: 'icons',
        title: '图标素材',
        links: [
          { id: 'iconfinder', title: 'Iconfinder', description: 'Vector icons.', url: 'https://www.iconfinder.com', icon: 'https://www.iconfinder.com/favicon.ico' },
          { id: 'iconfont', title: 'iconfont', description: '阿里巴巴矢量图标库。', url: 'http://www.iconfont.cn/', icon: 'http://www.iconfont.cn/favicon.ico' },
          { id: 'flaticon', title: 'flaticon', description: 'Free vector icons.', url: 'https://www.flaticon.com/', icon: 'https://www.flaticon.com/favicon.ico' },
        ]
      },
      {
        id: 'font',
        title: '字体资源',
        links: [
          { id: 'googlefonts', title: 'Google Font', description: 'Great typography for the web.', url: 'https://fonts.google.com/', icon: 'https://fonts.gstatic.com/s/i/productlogos/fonts/v11/web-64dp/logo_fonts_color_64dp.png' },
          { id: 'dafont', title: 'Da Font', description: 'Freely downloadable fonts.', url: 'https://www.dafont.com/', icon: 'https://www.dafont.com/favicon.ico' },
        ]
      }
    ]
  },
  {
    id: 'development',
    title: '开发设计',
    icon: 'fa-tools',
    subCategories: [
      {
        id: 'graphics',
        title: '图形创意',
        links: [
          { id: 'photoshop', title: 'Photoshop', description: '专业的图像处理软件', url: 'https://www.adobe.com/cn/products/photoshop.html', icon: 'https://www.adobe.com/favicon.ico' },
          { id: 'blender', title: 'Blender', description: '开源 3D 创作套件。', url: 'https://www.blender.org/', icon: 'https://www.blender.org/favicon.ico' },
        ]
      },
      {
        id: 'ui',
        title: '界面设计',
        links: [
          { id: 'figma', title: 'Figma', description: 'Design, prototype, and collaborate.', url: 'https://www.figma.com/', icon: 'https://www.figma.com/favicon.ico' },
          { id: 'sketch', title: 'Sketch', description: 'The digital design toolkit', url: 'https://sketchapp.com/', icon: 'https://www.sketch.com/favicon.ico' },
        ]
      }
    ]
  }
];
