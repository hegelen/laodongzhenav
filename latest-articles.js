// ==================== latest-articles.js ====================
// 抓取日期:  2026-12-19 22:06:35
// 只抓取最近14天内的文章，共 20 篇
// 目标 20 篇，实际 20 篇

const latestArticlesByYear = {
  "2000": [
    {
      "name": "Luca",
      "year": "00",
      "title": "2026年片单汇总疑未上班",
      "url": "https://wulujia.com/notes/sp-note-20261219-115158/",
      "date": "2026-12-19"
    }
  ],
  "2002": [
    {
      "name": "seth",
      "year": "02",
      "title": "Your greatest teacher",
      "url": "https://seths.blog/2026/12/your-greatest-teacher/",
      "date": "2026-12-19"
    }
  ],
  "2004": [
    {
      "name": "TonyBai",
      "year": "04",
      "title": "Anthropic 造了一门给 AI 写的编程语言，人类还需要学吗？",
      "url": "https://tonybai.com/2026/12/19/anthropic-rattle-programming-language-for-ai-agents/",
      "date": "2026-12-19"
    },
    {
      "name": "我的天",
      "year": "04",
      "title": "从正版CD到X档案",
      "url": "https://www.xlanda.net/posts/22697",
      "date": "2026-12-19"
    }
  ],
  "2005": [
    {
      "name": "ACEVS",
      "year": "05",
      "title": "回合制游戏看法",
      "url": "https://acevs.com/5440/",
      "date": "2026-12-19"
    }
  ],
  "2006": [
    {
      "name": "SEISAMUSE",
      "year": "06",
      "title": "风骚律师s03e07",
      "url": "https://www.seis-jun.xyz/blog/2026-12-19-better-call-saul-s03e07.html",
      "date": "2026-12-19"
    }
  ],
  "2008": [
    {
      "name": "杜郎俊赏",
      "year": "08",
      "title": "杭州初雪",
      "url": "https://dujun.io/1669aa39-47bd-5b68-af14-ab89e924033d.html",
      "date": "2026-12-19"
    }
  ],
  "2009": [
    {
      "name": "1900的灯泡店",
      "year": "09",
      "title": "12月读书",
      "url": "https://1900.live/12yue-du-shu/",
      "date": "2026-12-19"
    }
  ],
  "2017": [
    {
      "name": "串串狗小刊",
      "year": "17",
      "title": "Cloudflare 发布了 2026 年的互联网报告",
      "url": "https://www.ccgxk.com/971.html",
      "date": "2026-12-19"
    },
    {
      "name": "雨中野游",
      "year": "17",
      "title": "博客服务器稳定在线 888 天",
      "url": "https://hqidi.com/233.html",
      "date": "2026-12-19"
    }
  ],
  "2018": [
    {
      "name": "TendCode",
      "year": "18",
      "title": "一次做减法的博客重构：从 Django + MySQL 到 Go + SQLite",
      "url": "https://tendcode.com/subject/article/blog-refactor-go-sqlite/",
      "date": "2026-12-19"
    }
  ],
  "2019": [
    {
      "name": "jdeal",
      "year": "19",
      "title": "片刻・Jdeal 发布了一条新动态~",
      "url": "https://www.jdeal.cn/cross.html#5389",
      "date": "2026-12-19"
    }
  ],
  "2020": [
    {
      "name": "yihong0618",
      "year": "20",
      "title": "来 DOTA",
      "url": "https://blog.yihong0618.me/posts/issue-348/",
      "date": "2026-12-19"
    }
  ],
  "2021": [
    {
      "name": "DevNow",
      "year": "21",
      "title": "Product Hunt 热榜 2026-12-19：Agentcall、Revolte 2.0、Inflow AI",
      "url": "https://www.laughingzhu.cn/posts/ph-daily-2026-12-19",
      "date": "2026-12-19"
    },
    {
      "name": "老苏",
      "year": "21",
      "title": "免疫治疗选药，先分清受体和配体",
      "url": "https://www.laosu.cc/archives/3431.html",
      "date": "2026-12-19"
    },
    {
      "name": "Save The Web Project",
      "year": "21",
      "title": "软盘考古学：如何存档软盘",
      "url": "https://blog.save-web.org/blog/2026/12/19/floppy-archaeology-how-to/",
      "date": "2026-12-19"
    }
  ],
  "2023": [
    {
      "name": "鹿泽",
      "year": "23",
      "title": "图片SEO终极实战指南：从性能交付到AI多模态排名的全链路优化策略",
      "url": "https://www.bailuze.com/24884.html",
      "date": "2026-12-19"
    },
    {
      "name": "Siwei Li",
      "year": "23",
      "title": "途锐免费刷全屏无线 CarPlay 和仪表地图",
      "url": "https://siwei.li/touareg-mh2p-fullscreen-wireless-carplay/",
      "date": "2026-12-19"
    }
  ],
  "2025": [
    {
      "name": "Marcus",
      "year": "25",
      "title": "重构家庭服务器进行时",
      "url": "https://immarcus.com/blog/refactoring-home-lab",
      "date": "2026-12-19"
    }
  ],
  "2026": [
    {
      "name": "Sheep5",
      "year": "26",
      "title": "电动车仪表坏了还能骑吗？一次真实维修记录",
      "url": "https://sheep5.net/archives/26121916.html",
      "date": "2026-12-19"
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
