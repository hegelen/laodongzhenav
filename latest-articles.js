// ==================== latest-articles.js ====================
// 抓取日期:  2026-12-11 09:45:36
// 只抓取最近14天内的文章，共 20 篇
// 目标 20 篇，实际 20 篇

const latestArticlesByYear = {
  "2000": [
    {
      "name": "Luca",
      "year": "00",
      "title": "半年啃完权力经纪人",
      "url": "https://wulujia.com/notes/sp-note-20261211-090238/",
      "date": "2026-12-11"
    }
  ],
  "2002": [
    {
      "name": "seth",
      "year": "02",
      "title": "Voice and the uncanny valley",
      "url": "https://seths.blog/2026/12/voice-and-the-uncanny-valley/",
      "date": "2026-12-10"
    }
  ],
  "2003": [
    {
      "name": "阮一峰",
      "year": "03",
      "title": "科技爱好者周刊（第 423 期）：密码学发生了什么事",
      "url": "http://www.ruanyifeng.com/blog/2026/12/weekly-issue-423.html",
      "date": "2026-12-10"
    }
  ],
  "2004": [
    {
      "name": "我的天",
      "year": "04",
      "title": "在银座吃怪味大肠",
      "url": "https://www.xlanda.net/posts/22678",
      "date": "2026-12-11"
    }
  ],
  "2005": [
    {
      "name": "破袜子",
      "year": "05",
      "title": "每夫吐槽（123）",
      "url": "https://pewae.com/2026/12/random_kuso_123.html",
      "date": "2026-12-10"
    },
    {
      "name": "佐仔志",
      "year": "05",
      "title": "把博客搬上新 VPS 后，我留下的这几样“刚刚好”的技术",
      "url": "https://www.jinbo123.com/8347.html",
      "date": "2026-12-11"
    },
    {
      "name": "0x01 byte",
      "year": "05",
      "title": "如何学油画",
      "url": "https://1byte.io/articles/painting/",
      "date": "2026-12-11"
    }
  ],
  "2006": [
    {
      "name": "SEISAMUSE",
      "year": "06",
      "title": "-- .. -.-. .-. --- .-- .- ...- .",
      "url": "https://www.seis-jun.xyz/blog/2026-12-11---..-.-..-.---.--.-...-..html",
      "date": "2026-12-10"
    }
  ],
  "2012": [
    {
      "name": "水拍石",
      "year": "12",
      "title": "求刷流量大佬放过",
      "url": "https://www.leitao.cn/11696.html",
      "date": "2026-12-10"
    }
  ],
  "2013": [
    {
      "name": "林羽凡",
      "year": "13",
      "title": "刚才试用了下网易的智能体工具Lobsterai，我只能说好家伙",
      "url": "https://www.linyufan.com/post/6170",
      "date": "2026-12-11"
    },
    {
      "name": "WEB骇客",
      "year": "13",
      "title": "23年老工程师辞职赌AI，5个月后他说：唱衰的和吹捧的都错了",
      "url": "https://www.webhek.com/post/building-with-ai/",
      "date": "2026-12-11"
    }
  ],
  "2017": [
    {
      "name": "串串狗小刊",
      "year": "17",
      "title": "几百亿Token做的安卓投屏工具，近乎完美！",
      "url": "https://www.ccgxk.com/960.html",
      "date": "2026-12-10"
    }
  ],
  "2019": [
    {
      "name": "So!azy",
      "year": "19",
      "title": "廉价的「对不起」",
      "url": "https://blog.solazy.me/20261211/",
      "date": "2026-12-11"
    }
  ],
  "2020": [
    {
      "name": "yihong0618",
      "year": "20",
      "title": "八次离职",
      "url": "https://blog.yihong0618.me/posts/issue-345/",
      "date": "2026-12-11"
    },
    {
      "name": "初然忆",
      "year": "20",
      "title": "前两天反馈了EdgeOne-Makers的一处显示问题",
      "url": "https://www.imcry.vip/post/2026-12-11-1448/",
      "date": "2026-12-11"
    }
  ],
  "2021": [
    {
      "name": "DevNow",
      "year": "21",
      "title": "Product Hunt 热榜 2026-12-11：Bond、Kilo Desktop、AI Search Console by Writesonic",
      "url": "https://www.laughingzhu.cn/posts/ph-daily-2026-12-11",
      "date": "2026-12-11"
    }
  ],
  "2023": [
    {
      "name": "小野",
      "year": "23",
      "title": "免费注册.cv域名一年",
      "url": "https://lb5.net/287.html",
      "date": "2026-12-10"
    },
    {
      "name": "鹿泽",
      "year": "23",
      "title": "YouTube SEO：完整搜索优化指南",
      "url": "https://www.bailuze.com/24822.html",
      "date": "2026-12-11"
    }
  ],
  "2025": [
    {
      "name": "Marcus",
      "year": "25",
      "title": "棋魂之钟",
      "url": "https://www.immarcus.com/blog/hikaru-no-go-no-tokei",
      "date": "2026-12-11"
    }
  ],
  "2026": [
    {
      "name": "Sheep5",
      "year": "26",
      "title": "使用 Obsidian 的这半年，我得到了什么？",
      "url": "https://sheep5.net/archives/26121111.html",
      "date": "2026-12-11"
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
