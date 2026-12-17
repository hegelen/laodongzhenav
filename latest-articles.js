// ==================== latest-articles.js ====================
// 抓取日期:  2026-12-17 00:59:26
// 只抓取最近14天内的文章，共 20 篇
// 目标 20 篇，实际 20 篇

const latestArticlesByYear = {
  "2000": [
    {
      "name": "Luca",
      "year": "00",
      "title": "重读tk旧文恰合当下推荐",
      "url": "https://wulujia.com/notes/sp-note-20261216-232259/",
      "date": "2026-12-16"
    }
  ],
  "2002": [
    {
      "name": "seth",
      "year": "02",
      "title": "What’s the interface?",
      "url": "https://seths.blog/2026/12/whats-the-interface/",
      "date": "2026-12-16"
    }
  ],
  "2003": [
    {
      "name": "爱情在线",
      "year": "03",
      "title": "母亲",
      "url": "https://aqzx.com/blog_view.asp?id=71",
      "date": "2026-12-16"
    }
  ],
  "2004": [
    {
      "name": "TonyBai",
      "year": "04",
      "title": "AI 写代码的时代，为什么古老的属性测试突然火了？",
      "url": "https://tonybai.com/2026/12/17/ai-coding-era-property-based-testing/",
      "date": "2026-12-16"
    }
  ],
  "2005": [
    {
      "name": "ACEVS",
      "year": "05",
      "title": "谷situasian逢场作裔科学词薛定谔的亚裔",
      "url": "https://acevs.com/5434/",
      "date": "2026-12-16"
    },
    {
      "name": "春田",
      "year": "05",
      "title": "１１０５．潜在意識を上手に使う",
      "url": "http://kaikeimura.way-nifty.com/blog/2026/12/post-9d4118.html",
      "date": "2026-12-16"
    }
  ],
  "2006": [
    {
      "name": "SEISAMUSE",
      "year": "06",
      "title": "祷告",
      "url": "https://www.seis-jun.xyz/blog/2026-12-17-pray.html",
      "date": "2026-12-16"
    },
    {
      "name": "忘记了回忆",
      "year": "06",
      "title": "显示器",
      "url": "https://ltmltm.cn/bk/1520.html",
      "date": "2026-12-16"
    }
  ],
  "2008": [
    {
      "name": "四火的唠叨",
      "year": "08",
      "title": "聊聊 AI 时代里创作型职业的变革",
      "url": "https://www.raychase.net/8383",
      "date": "2026-12-16"
    }
  ],
  "2013": [
    {
      "name": "林羽凡",
      "year": "13",
      "title": "为什么身边的人总更倾向于相信“外人”，而总是不相信自己身边的人，甚至亲人",
      "url": "https://www.linyufan.com/post/6174",
      "date": "2026-12-16"
    }
  ],
  "2015": [
    {
      "name": "WordPress 知识宝库",
      "year": "15",
      "title": "모두의 AI는 살아남을까: 정부 주도 AI가 가진 구조적 한계",
      "url": "https://www.thewordcracker.com/blog/moodu-ai-government-ai-structural-limitations/",
      "date": "2026-12-16"
    }
  ],
  "2017": [
    {
      "name": "雨中野游",
      "year": "17",
      "title": "博客折腾悖论",
      "url": "https://hqidi.com/232.html",
      "date": "2026-12-16"
    },
    {
      "name": "串串狗小刊",
      "year": "17",
      "title": "AI 模型破解了加密算法？放心，没那么严重！",
      "url": "https://www.ccgxk.com/968.html",
      "date": "2026-12-16"
    },
    {
      "name": "碎言",
      "year": "17",
      "title": "Rust学习笔记：基础入门（对比 Python / JavaScript）",
      "url": "https://www.suiyan.cc/blog/20261216213129",
      "date": "2026-12-16"
    }
  ],
  "2018": [
    {
      "name": "云奚小屋",
      "year": "18",
      "title": "公益，让世界更温暖",
      "url": "https://yxgoa.cn/index.php/archives/13/",
      "date": "2026-12-16"
    }
  ],
  "2020": [
    {
      "name": "初然忆",
      "year": "20",
      "title": "复联五？看的我非常恼火！",
      "url": "https://www.imcry.vip/post/2026-12-16-2040/",
      "date": "2026-12-16"
    },
    {
      "name": "我不是咕咕鸽",
      "year": "20",
      "title": "我是怎么低成本给 Claude 准备固定出口 IP 的",
      "url": "https://blog.laoda.de/archives/claude-fixed-exit-ip",
      "date": "2026-12-16"
    }
  ],
  "2021": [
    {
      "name": "DevNow",
      "year": "21",
      "title": "Product Hunt 热榜 2026-12-16：Karpo Land、Krisp Voice Isolation API、tiun Revenue Agent",
      "url": "https://www.laughingzhu.cn/posts/ph-daily-2026-12-16",
      "date": "2026-12-16"
    },
    {
      "name": "老苏",
      "year": "21",
      "title": "如何看懂乙型肝炎病毒DNA定量检测报告",
      "url": "https://www.laosu.cc/archives/3427.html",
      "date": "2026-12-16"
    }
  ],
  "2023": [
    {
      "name": "鹿泽",
      "year": "23",
      "title": "小企业SEO完整指南",
      "url": "https://www.bailuze.com/24858.html",
      "date": "2026-12-17"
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
