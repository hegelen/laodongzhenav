// ==================== latest-articles.js ====================
// 抓取日期:  2026-12-17 22:49:05
// 只抓取最近14天内的文章，共 20 篇
// 目标 20 篇，实际 20 篇

const latestArticlesByYear = {
  "2000": [
    {
      "name": "Luca",
      "year": "00",
      "title": "不为清单",
      "url": "https://wulujia.com/checklists/not-to-do/",
      "date": "2026-12-17"
    }
  ],
  "2002": [
    {
      "name": "seth",
      "year": "02",
      "title": "Ugly fonts",
      "url": "https://seths.blog/2026/12/ugly-fonts/",
      "date": "2026-12-17"
    }
  ],
  "2004": [
    {
      "name": "我的天",
      "year": "04",
      "title": "喜欢但不敢说",
      "url": "https://www.xlanda.net/posts/22693",
      "date": "2026-12-17"
    },
    {
      "name": "TonyBai",
      "year": "04",
      "title": "号称最完整的 Go 解释器：Yaegi v2 如何逼近原生 Go？",
      "url": "https://tonybai.com/2026/12/18/yaegi-v2-complete-go-interpreter/",
      "date": "2026-12-17"
    },
    {
      "name": "竹炉山房",
      "year": "04",
      "title": "卖飞好痛苦",
      "url": "https://synyan.cn/t/64706",
      "date": "2026-12-17"
    }
  ],
  "2005": [
    {
      "name": "王志勇",
      "year": "05",
      "title": "微博程序新设想(2)",
      "url": "https://www.auiou.com/pub/2256",
      "date": "2026-12-17"
    },
    {
      "name": "ACEVS",
      "year": "05",
      "title": "以太坊防量子破解转换架构成本低，币值会提升吗？",
      "url": "https://acevs.com/5436/",
      "date": "2026-12-17"
    }
  ],
  "2006": [
    {
      "name": "SEISAMUSE",
      "year": "06",
      "title": "祷告",
      "url": "https://www.seis-jun.xyz/blog/2026-12-17-pray.html",
      "date": "2026-12-16"
    }
  ],
  "2008": [
    {
      "name": "河马",
      "year": "08",
      "title": "Colocrossing IPMI KVM console 问题",
      "url": "https://www.iamhippo.com/2026-12/1981.html",
      "date": "2026-12-17"
    }
  ],
  "2010": [
    {
      "name": "Jeray",
      "year": "10",
      "title": "百丈岭 - 雾凇，一路泥巴",
      "url": "https://hi.jeray.wang/L/234.html",
      "date": "2026-12-17"
    }
  ],
  "2011": [
    {
      "name": "forecho",
      "year": "11",
      "title": "用价格行为百科全书读懂开盘到午盘：Brad Wolff 的二元决策与早盘剧本",
      "url": "https://blog.forecho.com/brad-wolff-open-to-midday-encyclopedia-guide.html",
      "date": "2026-12-17"
    }
  ],
  "2017": [
    {
      "name": "串串狗小刊",
      "year": "17",
      "title": "左脚蹬右脚复刻，百刀控屏 Skydive 有平替了！",
      "url": "https://www.ccgxk.com/969.html",
      "date": "2026-12-17"
    }
  ],
  "2019": [
    {
      "name": "紫塞",
      "year": "19",
      "title": "从算力测试到销量预测：模型复杂度与预测能力的边界",
      "url": "https://zisai.com/before-the-first-order/",
      "date": "2026-12-17"
    },
    {
      "name": "吴诗涛",
      "year": "19",
      "title": "不自知与平庸",
      "url": "https://shitao5.org/posts/unawareness-and-mediocrity/",
      "date": "2026-12-17"
    }
  ],
  "2020": [
    {
      "name": "yihong0618",
      "year": "20",
      "title": "来 DOTA",
      "url": "https://blog.yihong0618.me/posts/issue-348/",
      "date": "2026-12-17"
    }
  ],
  "2021": [
    {
      "name": "WSH",
      "year": "21",
      "title": "百丈岭徒步寻雾凇",
      "url": "https://www.wsh233.cn/post/百丈岭徒步寻雾凇",
      "date": "2026-12-17"
    },
    {
      "name": "DevNow",
      "year": "21",
      "title": "Product Hunt 热榜 2026-12-17：G-MOS、Kea by Heard Labs、Willow Notetaker",
      "url": "https://www.laughingzhu.cn/posts/ph-daily-2026-12-17",
      "date": "2026-12-17"
    }
  ],
  "2023": [
    {
      "name": "湘铭",
      "year": "23",
      "title": "突来的幸福！",
      "url": "https://xiangming.site/1226.html",
      "date": "2026-12-17"
    },
    {
      "name": "鹿泽",
      "year": "23",
      "title": "基于实体SEO优化的全面指南",
      "url": "https://www.bailuze.com/24859.html",
      "date": "2026-12-17"
    }
  ],
  "2026": [
    {
      "name": "Sheep5",
      "year": "26",
      "title": "收到我老爸送的围巾",
      "url": "https://sheep5.net/archives/26121712.html",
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
