// ==================== latest-articles.js ====================
// 抓取日期:  2026-12-01 09:01:07
// 只抓取最近14天内的文章，共 20 篇
// 目标 20 篇，实际 20 篇

const latestArticlesByYear = {
  "2002": [
    {
      "name": "seth",
      "year": "02",
      "title": "Conflict might be their goal",
      "url": "https://seths.blog/2026/11/conflict-might-be-their-goal/",
      "date": "2026-11-30"
    }
  ],
  "2004": [
    {
      "name": "我的天",
      "year": "04",
      "title": "茹",
      "url": "https://www.xlanda.net/posts/22656",
      "date": "2026-12-01"
    }
  ],
  "2005": [
    {
      "name": "Gea-Suan Lin",
      "year": "05",
      "title": "Amazon S3 可以邊上傳邊下載了",
      "url": "https://blog.gslin.org/archives/2026/12/01/13402/amazon-s3-%e5%8f%af%e4%bb%a5%e9%82%8a%e4%b8%8a%e5%82%b3%e9%82%8a%e4%b8%8b%e8%bc%89%e4%ba%86/",
      "date": "2026-11-30"
    }
  ],
  "2006": [
    {
      "name": "SEISAMUSE",
      "year": "06",
      "title": "负重前行",
      "url": "https://www.seis-jun.xyz/blog/2026-12-01-carry-the-weight.html",
      "date": "2026-11-30"
    }
  ],
  "2007": [
    {
      "name": "苏洋",
      "year": "07",
      "title": "Linux 软件包下载加速实践：APT Proxy、S3 缓存与离线仓库",
      "url": "https://soulteary.com/2026/11/30/linux-package-download-acceleration-practice-apt-proxy-s3-cache-and-offline-repository.html",
      "date": "2026-11-30"
    },
    {
      "name": "老杨",
      "year": "07",
      "title": "轻阁：面向智能体的轻量级个人知识库",
      "url": "https://yangyq.net/2026/12/qinge-a-lightweight-personal-knowledge-base-for-agents.html",
      "date": "2026-12-01"
    },
    {
      "name": "悠见",
      "year": "07",
      "title": "理智永远是稀缺的",
      "url": "https://yufm.com/662571.html",
      "date": "2026-12-01"
    }
  ],
  "2011": [
    {
      "name": "forecho",
      "year": "11",
      "title": "用波段点分清趋势与震荡：Tim Fairweather 的逐根 K 线刻意练习",
      "url": "https://blog.forecho.com/price-action-swing-points-trend-vs-trading-range.html",
      "date": "2026-11-30"
    }
  ],
  "2013": [
    {
      "name": "林羽凡",
      "year": "13",
      "title": "“林羽凡笔记”Web端的Ai助理页增加默认文案",
      "url": "https://www.linyufan.com/post/6158",
      "date": "2026-11-30"
    }
  ],
  "2014": [
    {
      "name": "孤斗",
      "year": "14",
      "title": "一个没有「然后」的故事",
      "url": "https://d-d.design/single/20697",
      "date": "2026-11-30"
    }
  ],
  "2016": [
    {
      "name": "幻影",
      "year": "16",
      "title": "去年我做了个疯狂决定：给娃注册了个域名，让他从小当“域名佬”",
      "url": "https://blog.52hyjs.com/post-1294.html",
      "date": "2026-11-30"
    }
  ],
  "2019": [
    {
      "name": "安静角落",
      "year": "19",
      "title": "电影：无名圣人",
      "url": "https://wuziya.com/327.html",
      "date": "2026-11-30"
    }
  ],
  "2020": [
    {
      "name": "初然忆",
      "year": "20",
      "title": "大叔的婚礼",
      "url": "https://www.imcry.vip/post/2026-11-30-2032/",
      "date": "2026-11-30"
    }
  ],
  "2021": [
    {
      "name": "WSH",
      "year": "21",
      "title": "随想录V",
      "url": "https://www.wsh233.cn/post/随想录v",
      "date": "2026-11-30"
    },
    {
      "name": "老苏",
      "year": "21",
      "title": "弥散性血管内凝血，三套评分的取舍",
      "url": "https://www.laosu.net/archives/3232.html",
      "date": "2026-11-30"
    },
    {
      "name": "DevNow",
      "year": "21",
      "title": "Product Hunt 热榜 2026-11-30：Voice Cursor、Nashra、Skillland",
      "url": "https://www.laughingzhu.cn/posts/ph-daily-2026-11-30",
      "date": "2026-11-30"
    }
  ],
  "2023": [
    {
      "name": "鹿泽",
      "year": "23",
      "title": "Shopify SEO迁移清单：保护流量、排名和收入的11个步骤",
      "url": "https://www.bailuze.com/24763.html",
      "date": "2026-12-01"
    }
  ],
  "2024": [
    {
      "name": "无名",
      "year": "24",
      "title": "欧卡 2 1.62 模组发布 – 熏黑尾灯改装件模组",
      "url": "https://wuminboke.site/uncategorized/ets2-smoked-taillight-for-all-trucks-mod/",
      "date": "2026-11-30"
    }
  ],
  "2025": [
    {
      "name": "心记",
      "year": "25",
      "title": "测试",
      "url": "https://blog.moodlog.cn/moments/qiZypKnw",
      "date": "2026-12-01"
    }
  ],
  "2026": [
    {
      "name": "Sheep5",
      "year": "26",
      "title": "今天又是棒棒哒！",
      "url": "https://sheep5.net/archives/26120114.html",
      "date": "2026-12-01"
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
