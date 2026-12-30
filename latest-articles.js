// ==================== latest-articles.js ====================
// 抓取日期:  2026-12-30 00:22:07
// 只抓取最近14天内的文章，共 20 篇
// 目标 20 篇，实际 20 篇

const latestArticlesByYear = {
  "2002": [
    {
      "name": "seth",
      "year": "02",
      "title": "Slogans vs. positioning",
      "url": "https://seths.blog/2026/12/slogans-vs-positioning/",
      "date": "2026-12-29"
    }
  ],
  "2003": [
    {
      "name": "王通",
      "year": "03",
      "title": "王通：五步打造持久的个人IP（直播干货整理）",
      "url": "https://www.ufoer.com/post/14948.html",
      "date": "2026-12-29"
    }
  ],
  "2005": [
    {
      "name": "ACEVS",
      "year": "05",
      "title": "本来釜底抽芯，现在造芯的设备都可能被限制了",
      "url": "https://acevs.com/5463/",
      "date": "2026-12-29"
    }
  ],
  "2006": [
    {
      "name": "SEISAMUSE",
      "year": "06",
      "title": "医嘱",
      "url": "https://www.seis-jun.xyz/blog/2026-12-30-lose.html",
      "date": "2026-12-30"
    }
  ],
  "2007": [
    {
      "name": "悠见",
      "year": "07",
      "title": "坚持写字，继续修行",
      "url": "https://yufm.com/662612.html",
      "date": "2026-12-29"
    }
  ],
  "2009": [
    {
      "name": "标点符",
      "year": "09",
      "title": "Chronos-3 预测模型系统解读",
      "url": "https://www.biaodianfu.com/chronos-3/",
      "date": "2026-12-29"
    }
  ],
  "2013": [
    {
      "name": "蛋蛋",
      "year": "13",
      "title": "我把微信的灰度开关，装进了自己的手机",
      "url": "https://wuqishi.com/archives/wclab-wechat-grayscale-switch-iphone",
      "date": "2026-12-29"
    }
  ],
  "2014": [
    {
      "name": "缙哥哥",
      "year": "14",
      "title": "阿里云盘26年12月最新扩容福利码分享",
      "url": "https://www.dujin.org/17569.html",
      "date": "2026-12-29"
    }
  ],
  "2015": [
    {
      "name": "满心",
      "year": "15",
      "title": "喜提马宝宝一枚",
      "url": "https://zhoutian.com/402.html",
      "date": "2026-12-29"
    },
    {
      "name": "elmagnifico",
      "year": "15",
      "title": "Courier 远程控制AI",
      "url": "https://elmagnifico.tech/2026/12/30/Courier/",
      "date": "2026-12-29"
    }
  ],
  "2017": [
    {
      "name": "zj",
      "year": "17",
      "title": "下厨房·自己做饭20261229",
      "url": "https://www.zjhuiwan.cn/info/20261229/5224582516470290.html",
      "date": "2026-12-29"
    },
    {
      "name": "碎言",
      "year": "17",
      "title": "读《尼采哲思录》的顿悟",
      "url": "https://suiyan.cc/blog/20261229213421",
      "date": "2026-12-29"
    }
  ],
  "2019": [
    {
      "name": "So!azy",
      "year": "19",
      "title": "别信什么「睡大觉理论」",
      "url": "https://blog.solazy.me/20261229/",
      "date": "2026-12-29"
    }
  ],
  "2020": [
    {
      "name": "Z次元",
      "year": "20",
      "title": "无标题",
      "url": "https://blog.ahzoo.cn/diary/",
      "date": "2026-12-29"
    },
    {
      "name": "HEMING",
      "year": "20",
      "title": "Tennessee,USA Residential Broadband VPS",
      "url": "https://heming.org/3582.html",
      "date": "2026-12-29"
    }
  ],
  "2021": [
    {
      "name": "Robes",
      "year": "21",
      "title": "Slowpage 玻璃拟态主题 · 首发 58 元",
      "url": "https://robes.xin/1287.html",
      "date": "2026-12-29"
    },
    {
      "name": "DevNow",
      "year": "21",
      "title": "Product Hunt 热榜 2026-12-29：AI Engineering from Scratch、Conjuro、World Model for Agentic Commerce",
      "url": "https://www.laughingzhu.cn/posts/ph-daily-2026-12-29",
      "date": "2026-12-29"
    }
  ],
  "2023": [
    {
      "name": "枫林灯语",
      "year": "23",
      "title": "论学校午晚餐（中学篇）",
      "url": "https://blog.mfwt.top/index.php/archives/1771/",
      "date": "2026-12-29"
    },
    {
      "name": "兔哥",
      "year": "23",
      "title": "解决家庭网络总是断网，三五分钟之后又恢复正常的问题",
      "url": "https://uuzi.net/home-network-disconnect-fix/",
      "date": "2026-12-29"
    }
  ],
  "2025": [
    {
      "name": "左手平凡",
      "year": "25",
      "title": "弹性布局 display: flex",
      "url": "https://blog.perass.com/archives/950.html",
      "date": "2026-12-29"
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
