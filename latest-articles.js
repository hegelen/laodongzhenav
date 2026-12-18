// ==================== latest-articles.js ====================
// 抓取日期:  2026-12-18 22:47:47
// 只抓取最近14天内的文章，共 20 篇
// 目标 20 篇，实际 20 篇

const latestArticlesByYear = {
  "2002": [
    {
      "name": "seth",
      "year": "02",
      "title": "Information density",
      "url": "https://seths.blog/2026/12/information-density-2/",
      "date": "2026-12-18"
    }
  ],
  "2003": [
    {
      "name": "王通",
      "year": "03",
      "title": "王通：你只需要1000铁杆粉丝，就可以活的很逍遥",
      "url": "https://www.ufoer.com/post/14909.html",
      "date": "2026-12-18"
    }
  ],
  "2004": [
    {
      "name": "竹炉山房",
      "year": "04",
      "title": "别介",
      "url": "https://synyan.cn/t/64710",
      "date": "2026-12-18"
    }
  ],
  "2005": [
    {
      "name": "Gea-Suan Lin",
      "year": "05",
      "title": "Mistral 丟出兩個看起來很猛的模型 Mistral 5 Nano 與 Mistral 5 Flash",
      "url": "https://blog.gslin.org/archives/2026/12/18/13429/mistral-%e4%b8%9f%e5%87%ba%e5%85%a9%e5%80%8b%e7%9c%8b%e8%b5%b7%e4%be%86%e5%be%88%e7%8c%9b%e7%9a%84%e6%a8%a1%e5%9e%8b-mistral-5-nano-%e8%88%87-mistral-5-flash/",
      "date": "2026-12-18"
    },
    {
      "name": "ACEVS",
      "year": "05",
      "title": "碎片2026年12月18日",
      "url": "https://acevs.com/5438/",
      "date": "2026-12-18"
    }
  ],
  "2006": [
    {
      "name": "SEISAMUSE",
      "year": "06",
      "title": "诗社",
      "url": "https://www.seis-jun.xyz/blog/2026-12-18-poetry-club.html",
      "date": "2026-12-17"
    }
  ],
  "2010": [
    {
      "name": "lilydjwg",
      "year": "10",
      "title": "\n        Gemini 4 H根本不会写Rust——记bpv短暂的一生\n      ",
      "url": "https://blog.lilydjwg.me/posts/217061.html",
      "date": "2026-12-18"
    }
  ],
  "2011": [
    {
      "name": "灵尘居",
      "year": "11",
      "title": "安娜的档案（Anna’s Archive）停运了",
      "url": "https://lingchenzi.com/2026/12/9460.html",
      "date": "2026-12-18"
    }
  ],
  "2012": [
    {
      "name": "水拍石",
      "year": "12",
      "title": "风雪夜等他",
      "url": "https://www.leitao.cn/11705.html",
      "date": "2026-12-18"
    }
  ],
  "2014": [
    {
      "name": "孤斗",
      "year": "14",
      "title": "消费遗憾",
      "url": "https://d-d.design/single/20733",
      "date": "2026-12-18"
    }
  ],
  "2017": [
    {
      "name": "秋风于渭水",
      "year": "17",
      "title": "碎碎谈 · 12月18日 18:19",
      "url": "https://www.tjsky.net/shuoshuo/af3c3a9brb3r9qmkodcy5f",
      "date": "2026-12-18"
    },
    {
      "name": "串串狗小刊",
      "year": "17",
      "title": "美国诞生 AI 新职业！",
      "url": "https://www.ccgxk.com/970.html",
      "date": "2026-12-18"
    }
  ],
  "2019": [
    {
      "name": "jdeal",
      "year": "19",
      "title": "片刻・Jdeal 发布了一条新动态~",
      "url": "https://www.jdeal.cn/cross.html#5343",
      "date": "2026-12-18"
    }
  ],
  "2021": [
    {
      "name": "DevNow",
      "year": "21",
      "title": "Product Hunt 热榜 2026-12-18：LayerPx、Ateve、Vocci",
      "url": "https://www.laughingzhu.cn/posts/ph-daily-2026-12-18",
      "date": "2026-12-18"
    },
    {
      "name": "WSH",
      "year": "21",
      "title": "百丈岭徒步寻雾凇",
      "url": "https://www.wsh233.cn/post/百丈岭徒步寻雾凇",
      "date": "2026-12-17"
    }
  ],
  "2023": [
    {
      "name": "湘铭",
      "year": "23",
      "title": "被盯上了？",
      "url": "https://xiangming.site/1229.html",
      "date": "2026-12-18"
    },
    {
      "name": "无敌",
      "year": "23",
      "title": "Cloudflare AI Search 实战：从博客知识库搭建到实际应用",
      "url": "https://blog.tangwudi.com/technology/homedatacenter14860/",
      "date": "2026-12-18"
    },
    {
      "name": "枫林灯语",
      "year": "23",
      "title": "2026 年终总结 与 回忆录",
      "url": "https://blog.mfwt.top/index.php/archives/1814/",
      "date": "2026-12-18"
    },
    {
      "name": "鹿泽",
      "year": "23",
      "title": "2026年12月16日谷歌决定，未登录用户只能查看前三页搜索结果",
      "url": "https://www.bailuze.com/26939.html",
      "date": "2026-12-18"
    }
  ],
  "2025": [
    {
      "name": "Marcus",
      "year": "25",
      "title": "世界上最危险的人 - Dario Amodei",
      "url": "https://immarcus.com/blog/person-in-greatest-peril-dario-amodei",
      "date": "2026-12-18"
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
