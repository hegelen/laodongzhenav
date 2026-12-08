// ==================== latest-articles.js ====================
// 抓取日期:  2026-12-08 06:28:54
// 只抓取最近14天内的文章，共 20 篇
// 目标 20 篇，实际 20 篇

const latestArticlesByYear = {
  "2004": [
    {
      "name": "TonyBai",
      "year": "04",
      "title": "写了 10 多年 Go，我不得不承认：AI 时代 Rust 的增长最猛，但赢家却不是它",
      "url": "https://tonybai.com/2026/12/08/ai-rewrites-software-world-rust-winner/",
      "date": "2026-12-07"
    },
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
      "name": "ACEVS",
      "year": "05",
      "title": "碎片2026年12月8日",
      "url": "https://acevs.com/5415/",
      "date": "2026-12-08"
    },
    {
      "name": "Gea-Suan Lin",
      "year": "05",
      "title": "Linux 上本機攔截 TCP connection 的核心問題",
      "url": "https://blog.gslin.org/archives/2026/12/08/13414/linux-%e4%b8%8a%e6%9c%ac%e6%a9%9f%e6%94%94%e6%88%aa-tcp-connection-%e7%9a%84%e6%a0%b8%e5%bf%83%e5%95%8f%e9%a1%8c/",
      "date": "2026-12-08"
    }
  ],
  "2006": [
    {
      "name": "SEISAMUSE",
      "year": "06",
      "title": "古法秘传",
      "url": "https://www.seis-jun.xyz/blog/2026-12-08-Secret-Ancient-Fomula.html",
      "date": "2026-12-07"
    }
  ],
  "2008": [
    {
      "name": "杜郎俊赏",
      "year": "08",
      "title": "我将半小时运维蒸馏成了一句话",
      "url": "https://dujun.io/b31b4913-87f7-5185-b534-defef51e47cb.html",
      "date": "2026-12-07"
    }
  ],
  "2009": [
    {
      "name": "欧雷流",
      "year": "09",
      "title": "自媒体「百日连更挑战」落败",
      "url": "https://ourai.ws/posts/concluding-regaining-the-feel-for-getting-things-done-phase/",
      "date": "2026-12-07"
    },
    {
      "name": "老刘",
      "year": "09",
      "title": "读《有本事》",
      "url": "https://www.iliu.org/posts/youbenshi/",
      "date": "2026-12-07"
    }
  ],
  "2012": [
    {
      "name": "水拍石",
      "year": "12",
      "title": "资源型城市的GDP虚假“财富”",
      "url": "https://www.leitao.cn/11683.html",
      "date": "2026-12-07"
    },
    {
      "name": "郭晓力",
      "year": "12",
      "title": "一些小判断-20261207",
      "url": "https://guoxiaoli.com/post/683.html",
      "date": "2026-12-07"
    }
  ],
  "2014": [
    {
      "name": "孤斗",
      "year": "14",
      "title": "我迷恋不属于我的你",
      "url": "https://d-d.design/single/20712",
      "date": "2026-12-07"
    }
  ],
  "2019": [
    {
      "name": "凌飞",
      "year": "19",
      "title": "理想国（二）",
      "url": "https://www.llingfei.com/708.html",
      "date": "2026-12-08"
    }
  ],
  "2020": [
    {
      "name": "yihong0618",
      "year": "20",
      "title": "从错误中学习",
      "url": "https://blog.yihong0618.me/posts/issue-326/",
      "date": "2026-12-08"
    },
    {
      "name": "資工小廢物 - JN",
      "year": "20",
      "title": "自由書寫 | 上了 Yoon 的 Podcast",
      "url": "https://blog.giveanornot.com/free-writing/",
      "date": "2026-12-07"
    },
    {
      "name": "Battle Le",
      "year": "20",
      "title": "Ricoh 理光 GR IV：一台极致「偏科」的口袋机",
      "url": "https://battlele.com/gr-4/",
      "date": "2026-12-08"
    }
  ],
  "2021": [
    {
      "name": "WSH",
      "year": "21",
      "title": "随想录VI",
      "url": "https://www.wsh233.cn/post/随想录vi",
      "date": "2026-12-07"
    },
    {
      "name": "Save The Web Project",
      "year": "21",
      "title": "Why Erasure Coding on Tape Is NOT a Category Error",
      "url": "https://blog.save-web.org/blog/2026/12/08/why-erasure-coding-on-tape-is-not-a-category-error/",
      "date": "2026-12-07"
    },
    {
      "name": "DevNow",
      "year": "21",
      "title": "Product Hunt 热榜 2026-12-07：Mira、Ultramock、2026 Year in Code",
      "url": "https://www.laughingzhu.cn/posts/ph-daily-2026-12-07",
      "date": "2026-12-07"
    }
  ],
  "2023": [
    {
      "name": "核桃",
      "year": "23",
      "title": "周末闲游，赴一场午后的风与花",
      "url": "https://www.htaoo.com/record/947.html",
      "date": "2026-12-08"
    },
    {
      "name": "鹿泽",
      "year": "23",
      "title": "小企业本地SEO：2026年Google优化指南",
      "url": "https://www.bailuze.com/24807.html",
      "date": "2026-12-08"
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
