// ==================== latest-articles.js ====================
// 抓取日期:  2026-12-12 10:13:28
// 只抓取最近14天内的文章，共 20 篇
// 目标 20 篇，实际 20 篇

const latestArticlesByYear = {
  "2000": [
    {
      "name": "Luca",
      "year": "00",
      "title": "厌倦 Omarchy 回归安静发行版",
      "url": "https://wulujia.com/notes/sp-note-20261212-140707/",
      "date": "2026-12-12"
    }
  ],
  "2002": [
    {
      "name": "seth",
      "year": "02",
      "title": "Dancing with the chicken",
      "url": "https://seths.blog/2026/12/dancing-with-the-chicken/",
      "date": "2026-12-12"
    }
  ],
  "2004": [
    {
      "name": "竹炉山房",
      "year": "04",
      "title": "主题Neon",
      "url": "https://synyan.cn/t/64609",
      "date": "2026-12-11"
    },
    {
      "name": "我的天",
      "year": "04",
      "title": "多种笔重复写一个字",
      "url": "https://www.xlanda.net/posts/22681",
      "date": "2026-12-12"
    },
    {
      "name": "TonyBai",
      "year": "04",
      "title": "Go 17:0 横扫 Rust？这份 AI 编程实测有点意外",
      "url": "https://tonybai.com/2026/12/12/rust-vs-go-1m-loc-ai-coding-benchmark/",
      "date": "2026-12-11"
    }
  ],
  "2005": [
    {
      "name": "Gea-Suan Lin",
      "year": "05",
      "title": "本地跑 Qwen4-35B-A3B",
      "url": "https://blog.gslin.org/archives/2026/12/12/13419/%e6%9c%ac%e5%9c%b0%e8%b7%91-qwen4-35b-a3b/",
      "date": "2026-12-12"
    },
    {
      "name": "ACEVS",
      "year": "05",
      "title": "碎片2026年12月12日",
      "url": "https://acevs.com/5426/",
      "date": "2026-12-12"
    }
  ],
  "2006": [
    {
      "name": "SEISAMUSE",
      "year": "06",
      "title": "我的大学回忆-河西篇：毕业",
      "url": "https://www.seis-jun.xyz/blog/2026-12-12-graduation.html",
      "date": "2026-12-12"
    }
  ],
  "2007": [
    {
      "name": "朱小呆",
      "year": "07",
      "title": "博客积分规则升级",
      "url": "https://zhujay.com/talk/talk_detail.html?id=1306",
      "date": "2026-12-11"
    }
  ],
  "2011": [
    {
      "name": "forecho",
      "year": "11",
      "title": "价格行为学 - Rose 的 Buy Zone 与 Sell Zone：精确画法与实盘交易规则",
      "url": "https://blog.forecho.com/price-action-rose-buy-sell-zones.html",
      "date": "2026-12-11"
    }
  ],
  "2013": [
    {
      "name": "林羽凡",
      "year": "13",
      "title": "企业Ai客服中，最重要的一点是及时“止损”",
      "url": "https://www.linyufan.com/post/6171",
      "date": "2026-12-12"
    }
  ],
  "2014": [
    {
      "name": "孤斗",
      "year": "14",
      "title": "那个时候的我，还在我这里",
      "url": "https://d-d.design/single/20717",
      "date": "2026-12-11"
    }
  ],
  "2015": [
    {
      "name": "WordPress 知识宝库",
      "year": "15",
      "title": "블로그스팟을 워드프레스로 옮기는 방법: BlogPort Migrator 사용법과 301 리디렉션 설정",
      "url": "https://www.thewordcracker.com/intermediate/blogger-to-wordpress-migration-blogport-migrator/",
      "date": "2026-12-11"
    }
  ],
  "2017": [
    {
      "name": "科学空间",
      "year": "17",
      "title": "Any-Gram：迈向任意阶的统计语言模型",
      "url": "https://kexue.fm/archives/12048",
      "date": "2026-12-12"
    },
    {
      "name": "串串狗小刊",
      "year": "17",
      "title": "2026 年 AI 现状报告",
      "url": "https://www.ccgxk.com/961.html",
      "date": "2026-12-11"
    }
  ],
  "2018": [
    {
      "name": "云奚小屋",
      "year": "18",
      "title": "阅读点亮童年",
      "url": "https://yxgoa.cn/index.php/archives/10/",
      "date": "2026-12-11"
    }
  ],
  "2020": [
    {
      "name": "資工小廢物 - JN",
      "year": "20",
      "title": "IndiePing 的新新功能！",
      "url": "https://blog.giveanornot.com/indieping-filter/",
      "date": "2026-12-11"
    }
  ],
  "2021": [
    {
      "name": "DevNow",
      "year": "21",
      "title": "Product Hunt 热榜 2026-12-12：Claude Duet、Altertable.ai、Nico",
      "url": "https://www.laughingzhu.cn/posts/ph-daily-2026-12-12",
      "date": "2026-12-12"
    }
  ],
  "2023": [
    {
      "name": "鹿泽",
      "year": "23",
      "title": "Naver SEO 优化：如何在韩国主流搜索引擎上排名？",
      "url": "https://www.bailuze.com/24824.html",
      "date": "2026-12-12"
    }
  ],
  "2025": [
    {
      "name": "Marcus",
      "year": "25",
      "title": "自由不能当饭吃",
      "url": "https://www.immarcus.com/blog/freedom-vs-food",
      "date": "2026-12-12"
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
