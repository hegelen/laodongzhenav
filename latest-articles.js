// ==================== latest-articles.js ====================
// 抓取日期:  2026-12-06 00:57:08
// 只抓取最近14天内的文章，共 20 篇
// 目标 20 篇，实际 20 篇

const latestArticlesByYear = {
  "2000": [
    {
      "name": "Luca",
      "year": "00",
      "title": "小众App夹缝生存之道",
      "url": "https://wulujia.com/notes/sp-note-20261205-230316/",
      "date": "2026-12-05"
    }
  ],
  "2002": [
    {
      "name": "seth",
      "year": "02",
      "title": "Infrastructure precepts",
      "url": "https://seths.blog/2026/12/infrastructure-precepts/",
      "date": "2026-12-05"
    }
  ],
  "2003": [
    {
      "name": "愆伏",
      "year": "03",
      "title": "2013，原来她们也在用",
      "url": "https://www.tortorse.com/archives/they-were-using-pregnancy-reminder-too-2013/",
      "date": "2026-12-05"
    }
  ],
  "2004": [
    {
      "name": "TonyBai",
      "year": "04",
      "title": "Rex 定制指南：用 Lua 打造自己的终端工作流",
      "url": "https://tonybai.com/2026/12/06/rex-lua-custom-terminal-workflow/",
      "date": "2026-12-05"
    }
  ],
  "2005": [
    {
      "name": "ACEVS",
      "year": "05",
      "title": "国际歌",
      "url": "https://acevs.com/5409/",
      "date": "2026-12-05"
    }
  ],
  "2008": [
    {
      "name": "杜郎俊赏",
      "year": "08",
      "title": "机人协同",
      "url": "https://dujun.io/b3f6fc89-660a-5c55-827c-8d37494ce120.html",
      "date": "2026-12-05"
    },
    {
      "name": "Wandai",
      "year": "08",
      "title": "准备前往海口",
      "url": "https://twd2.me/archives/21321",
      "date": "2026-12-05"
    }
  ],
  "2010": [
    {
      "name": "宇间草",
      "year": "10",
      "title": "80后，系统一直在更新，我们一直没卸载",
      "url": "https://2days.org/565.html",
      "date": "2026-12-05"
    }
  ],
  "2011": [
    {
      "name": "君子不器",
      "year": "11",
      "title": "2026年11月：全员躺平、城市书房与拥抱 AI",
      "url": "https://www.colinjiang.com/archives/2026-11-lying-flat-study-room-and-ai.html",
      "date": "2026-12-05"
    }
  ],
  "2014": [
    {
      "name": "孤斗",
      "year": "14",
      "title": "说不完的以前",
      "url": "https://d-d.design/single/20707",
      "date": "2026-12-05"
    }
  ],
  "2016": [
    {
      "name": "太隐",
      "year": "16",
      "title": "为爱结婚，是一场革命",
      "url": "https://wangyurui.com/posts/dang-hun-yin-kai-shi-tan-ai-qing-0bf43716",
      "date": "2026-12-05"
    }
  ],
  "2017": [
    {
      "name": "碎言",
      "year": "17",
      "title": "Pi+Strata+Qwen4-35B-A3B-Compact 到底能不能打？",
      "url": "https://www.suiyan.cc/blog/20261205215143",
      "date": "2026-12-05"
    }
  ],
  "2018": [
    {
      "name": "黑桃三",
      "year": "18",
      "title": "今天好热，再见断点",
      "url": "https://heitaosan.com/article/249",
      "date": "2026-12-05"
    }
  ],
  "2019": [
    {
      "name": "passo",
      "year": "19",
      "title": "Protecting Docs Taste at Scale",
      "url": "https://passo.uno/protecting-docs-taste-wtd-australia-2026/",
      "date": "2026-12-05"
    }
  ],
  "2020": [
    {
      "name": "Battle Le",
      "year": "20",
      "title": "Apple Watch Ultra 4",
      "url": "https://battlele.com/apple-watch-ultra-4/",
      "date": "2026-12-20"
    },
    {
      "name": "yihong0618",
      "year": "20",
      "title": "影之刃与传承",
      "url": "https://blog.yihong0618.me/posts/issue-352/",
      "date": "2026-12-05"
    }
  ],
  "2021": [
    {
      "name": "DevNow",
      "year": "21",
      "title": "Product Hunt 热榜 2026-12-05：SoduWork、finerd split、Otari by Mozilla AI",
      "url": "https://www.laughingzhu.cn/posts/ph-daily-2026-12-05",
      "date": "2026-12-05"
    },
    {
      "name": "记录生活",
      "year": "21",
      "title": "完蛋了，我好像被绑架了，软绑架那种，求解",
      "url": "https://9sb.net/archives/its-over-i-feel-like-ive-been-kidnapped-soft-kidnapping-solving-it.html",
      "date": "2026-12-05"
    }
  ],
  "2023": [
    {
      "name": "鹿泽",
      "year": "23",
      "title": "最常见的SEO错误：请查看如何在公司中避免这些问题",
      "url": "https://www.bailuze.com/24797.html",
      "date": "2026-12-05"
    },
    {
      "name": "兔哥",
      "year": "23",
      "title": "国内优化线路 VPS 怎么选？一篇讲明白",
      "url": "https://uuzi.net/vps-china-optimized-routes-guide/",
      "date": "2026-12-05"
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
