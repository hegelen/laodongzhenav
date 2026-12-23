// ==================== latest-articles.js ====================
// 抓取日期:  2026-12-23 23:51:00
// 只抓取最近14天内的文章，共 20 篇
// 目标 20 篇，实际 20 篇

const latestArticlesByYear = {
  "2000": [
    {
      "name": "Luca",
      "year": "00",
      "title": "两年前放弃的业务有人做成了",
      "url": "https://wulujia.com/notes/sp-note-20261224-070454/",
      "date": "2026-12-23"
    }
  ],
  "2002": [
    {
      "name": "seth",
      "year": "02",
      "title": "Moving up the hierarchy",
      "url": "https://seths.blog/2026/12/moving-up-the-hierarchy/",
      "date": "2026-12-23"
    }
  ],
  "2004": [
    {
      "name": "竹炉山房",
      "year": "04",
      "title": "筑底or下探",
      "url": "https://synyan.cn/t/64723",
      "date": "2026-12-23"
    },
    {
      "name": "龙哥",
      "year": "04",
      "title": "博客联盟大幅升级",
      "url": "https://long.ge/18116.html",
      "date": "2026-12-23"
    }
  ],
  "2005": [
    {
      "name": "王志勇",
      "year": "05",
      "title": "夜晚靓歌(15)：肤色和发型/完美的女神音色",
      "url": "https://www.auiou.com/pub/2258",
      "date": "2026-12-23"
    }
  ],
  "2006": [
    {
      "name": "SEISAMUSE",
      "year": "06",
      "title": "车祸",
      "url": "https://www.seis-jun.xyz/blog/2026-12-24-dads-car-accident.html",
      "date": "2026-12-23"
    },
    {
      "name": "忘记了回忆",
      "year": "06",
      "title": "记录",
      "url": "https://ltmltm.cn/bk/1523.html",
      "date": "2026-12-23"
    }
  ],
  "2008": [
    {
      "name": "杜郎俊赏",
      "year": "08",
      "title": "我有两个女儿",
      "url": "https://dujun.io/i-have-two-daughters.html",
      "date": "2026-12-23"
    }
  ],
  "2009": [
    {
      "name": "1900的灯泡店",
      "year": "09",
      "title": "测试",
      "url": "https://1900.live/post-20261223-113023-88c3418d/",
      "date": "2026-12-23"
    }
  ],
  "2012": [
    {
      "name": "看川",
      "year": "12",
      "title": "抖音推出的「兴趣卡」，我花一天摸明白了",
      "url": "https://kanchuan.com/blog/246",
      "date": "2026-12-23"
    },
    {
      "name": "水拍石",
      "year": "12",
      "title": "2026年小结",
      "url": "https://www.leitao.cn/11716.html",
      "date": "2026-12-23"
    }
  ],
  "2013": [
    {
      "name": "林羽凡",
      "year": "13",
      "title": "我被Ai彻底搞废了，我的LinyufanMarkdownEditorTs编辑器增加了8类图表，可以渲染音乐五线谱，渲染流程图、时序图等",
      "url": "https://www.linyufan.com/post/6180",
      "date": "2026-12-23"
    }
  ],
  "2017": [
    {
      "name": "碎言",
      "year": "17",
      "title": "丙午这一年",
      "url": "https://suiyan.cc/blog/20261223093450",
      "date": "2026-12-23"
    },
    {
      "name": "串串狗小刊",
      "year": "17",
      "title": "Web 出海之多逛万兴的博客能发现新机会",
      "url": "https://www.ccgxk.com/codeother/976.html",
      "date": "2026-12-23"
    }
  ],
  "2019": [
    {
      "name": "So!azy",
      "year": "19",
      "title": "救场的代价",
      "url": "https://blog.solazy.me/20261223/",
      "date": "2026-12-23"
    }
  ],
  "2020": [
    {
      "name": "优世界",
      "year": "20",
      "title": "编译了一套写作App",
      "url": "https://usj.cc/20261223225220.html",
      "date": "2026-12-23"
    },
    {
      "name": "HEMING",
      "year": "20",
      "title": "PPFlight LIFT S3+ CN2GIA/9929/CMIN2",
      "url": "https://heming.org/3559.html",
      "date": "2026-12-23"
    },
    {
      "name": "資工小廢物 - JN",
      "year": "20",
      "title": "自由就是不自由，不自由就是自由",
      "url": "https://blog.giveanornot.com/rotten-threads/",
      "date": "2026-12-23"
    }
  ],
  "2021": [
    {
      "name": "DevNow",
      "year": "21",
      "title": "Product Hunt 热榜 2026-12-23：Shop Honestly、Claude Opus 5.6、Recupra",
      "url": "https://www.laughingzhu.cn/posts/ph-daily-2026-12-23",
      "date": "2026-12-23"
    }
  ],
  "2023": [
    {
      "name": "鹿泽",
      "year": "23",
      "title": "为什么语义SEO比关键词排名更重要？",
      "url": "https://www.bailuze.com/24921.html",
      "date": "2026-12-23"
    }
  ]
};

function getSortedYears() {
    return Object.keys(latestArticlesByYear).sort((a, b) => parseInt(a) - parseInt(b));
}

if (typeof window !== 'undefined') {
    window.latestArticlesByYear = latestArticlesByYear;
    window.getSortedYears = getSortedYears;
}

console.log('✅ 加载完成，共 ' + Object.keys(latestArticlesByYear).reduce((sum, y) => sum + latestArticlesByYear[y].length, 0) + ' 篇最近14天文章');
