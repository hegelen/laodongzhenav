// ==================== latest-articles.js ====================
// 抓取日期:  2026-12-09 04:08:00
// 只抓取最近14天内的文章，共 20 篇
// 目标 20 篇，实际 20 篇

const latestArticlesByYear = {
  "2000": [
    {
      "name": "Luca",
      "year": "00",
      "title": "随手练习",
      "url": "https://wulujia.com/notes/sp-note-20261209-114302/",
      "date": "2026-12-09"
    }
  ],
  "2001": [
    {
      "name": "nc-show",
      "year": "01",
      "title": "【永恒的舞动】拔掉光纤那一刻，优雅第一次感到了害怕｜有声分镜剧",
      "url": "https://nicrosoft.net/blog/2351/",
      "date": "2026-12-08"
    }
  ],
  "2002": [
    {
      "name": "seth",
      "year": "02",
      "title": "“You’re making a big mistake”",
      "url": "https://seths.blog/2026/12/youre-making-a-big-mistake/",
      "date": "2026-12-08"
    }
  ],
  "2004": [
    {
      "name": "kaix.in",
      "year": "04",
      "title": "BLOG. RSS. AI.",
      "url": "https://kaix.in/2026/1208/",
      "date": "2026-12-08"
    }
  ],
  "2005": [
    {
      "name": "云风",
      "year": "05",
      "title": "利用本地模型校对错别字",
      "url": "https://blog.codingnow.com/2026/12/post.html",
      "date": "2026-12-08"
    },
    {
      "name": "Gea-Suan Lin",
      "year": "05",
      "title": "現在看起來應該是 Elliptic Curve Cryptography 的 Cryptanalysis 有進展了",
      "url": "https://blog.gslin.org/archives/2026/12/09/13416/%e7%8f%be%e5%9c%a8%e7%9c%8b%e8%b5%b7%e4%be%86%e6%87%89%e8%a9%b2%e6%98%af-elliptic-curve-cryptography-%e7%9a%84-cryptanalysis-%e6%9c%89%e9%80%b2%e5%b1%95%e4%ba%86/",
      "date": "2026-12-09"
    }
  ],
  "2006": [
    {
      "name": "SEISAMUSE",
      "year": "06",
      "title": "地震仪",
      "url": "https://www.seis-jun.xyz/blog/2026-12-09-seismometer.html",
      "date": "2026-12-08"
    }
  ],
  "2007": [
    {
      "name": "朱小呆",
      "year": "07",
      "title": "上新｜2027 星座月历，开启兑换",
      "url": "https://zhujay.com/talk/talk_detail.html?id=1305",
      "date": "2026-12-08"
    }
  ],
  "2009": [
    {
      "name": "标点符",
      "year": "09",
      "title": "Python 词频统计工具wordfreq",
      "url": "https://www.biaodianfu.com/wordfreq/",
      "date": "2026-12-08"
    },
    {
      "name": "张鑫旭",
      "year": "09",
      "title": "Loading Lazy懒加载终于可以用在音视频上啦",
      "url": "https://www.zhangxinxu.com/wordpress/2026/12/loading-lazy-video-audio/",
      "date": "2026-12-08"
    }
  ],
  "2013": [
    {
      "name": "小z",
      "year": "13",
      "title": "ZFM：一个零 WebView 的原生文件管理器，支持macOS / Windows",
      "url": "https://blog.xiaoz.org/archives/23811",
      "date": "2026-12-08"
    }
  ],
  "2017": [
    {
      "name": "碎言",
      "year": "17",
      "title": "是我不尊重，还是你不会尊重别人？",
      "url": "https://www.suiyan.cc/blog/20261208184810",
      "date": "2026-12-08"
    }
  ],
  "2019": [
    {
      "name": "凌飞",
      "year": "19",
      "title": "从生产力、生产关系与分配制度看社会主义经济建设",
      "url": "https://www.llingfei.com/710.html",
      "date": "2026-12-09"
    }
  ],
  "2020": [
    {
      "name": "Battle Le",
      "year": "20",
      "title": "Ricoh 理光 GR IV：一台极致「偏科」的口袋机",
      "url": "https://battlele.com/gr-4/",
      "date": "2026-12-08"
    },
    {
      "name": "資工小廢物 - JN",
      "year": "20",
      "title": "JN 最近在幹嘛（20261208 更新）",
      "url": "https://blog.giveanornot.com/now/20261208/",
      "date": "2026-12-08"
    }
  ],
  "2021": [
    {
      "name": "DevNow",
      "year": "21",
      "title": "Product Hunt 热榜 2026-12-08：Featurebase、Human Context MCP、Gemini 4 Live & Live Translate",
      "url": "https://www.laughingzhu.cn/posts/ph-daily-2026-12-08",
      "date": "2026-12-08"
    }
  ],
  "2023": [
    {
      "name": "Siwei Li",
      "year": "23",
      "title": "常用科研抗体厂家整理",
      "url": "https://siwei.li/common-research-antibody-vendors/",
      "date": "2026-12-09"
    }
  ],
  "2024": [
    {
      "name": "姓王者",
      "year": "24",
      "title": "我的站点不干净了",
      "url": "https://xingwangzhe.fun/posts/my-site-isnt-clean/",
      "date": "2026-12-09"
    }
  ],
  "2025": [
    {
      "name": "Marcus",
      "year": "25",
      "title": "按时间写博客",
      "url": "https://www.immarcus.com/blog/write-blog-within-time-slot",
      "date": "2026-12-09"
    }
  ],
  "2026": [
    {
      "name": "Sheep5",
      "year": "26",
      "title": "减肥真受罪",
      "url": "https://sheep5.net/archives/26120911.html",
      "date": "2026-12-09"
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
