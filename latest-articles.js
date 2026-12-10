// ==================== latest-articles.js ====================
// 抓取日期:  2026-12-10 08:13:25
// 只抓取最近14天内的文章，共 20 篇
// 目标 20 篇，实际 20 篇

const latestArticlesByYear = {
  "2004": [
    {
      "name": "TonyBai",
      "year": "04",
      "title": "AI 写的 Go 代码怎么证明正确？土豆姐的答案是 Lean 4",
      "url": "https://tonybai.com/2026/12/10/go-formal-verification-with-lean4/",
      "date": "2026-12-09"
    },
    {
      "name": "竹炉山房",
      "year": "04",
      "title": "风吹幡动",
      "url": "https://synyan.cn/t/64590",
      "date": "2026-12-10"
    }
  ],
  "2005": [
    {
      "name": "王志勇",
      "year": "05",
      "title": "数码评测(82)：最保险的数据保存方案",
      "url": "https://www.auiou.com/pub/2252",
      "date": "2026-12-09"
    }
  ],
  "2006": [
    {
      "name": "SEISAMUSE",
      "year": "06",
      "title": "Pmal Teerts",
      "url": "https://www.seis-jun.xyz/blog/2026-12-10-Pmal-Teerts.html",
      "date": "2026-12-09"
    },
    {
      "name": "郑永",
      "year": "06",
      "title": "好久没来，VPS都过期了",
      "url": "https://xptt.com/657755.html",
      "date": "2026-12-10"
    }
  ],
  "2008": [
    {
      "name": "杜郎俊赏",
      "year": "08",
      "title": "杭州 110 太有安全感了！",
      "url": "https://dujun.io/awesome-hangzhou-110.html",
      "date": "2026-12-09"
    }
  ],
  "2013": [
    {
      "name": "林羽凡",
      "year": "13",
      "title": "我艹，这韭菜割，哗啦哗啦的",
      "url": "https://www.linyufan.com/post/6169",
      "date": "2026-12-10"
    }
  ],
  "2014": [
    {
      "name": "运营不加班",
      "year": "14",
      "title": "Antigravity 做了一支 32 秒嘉峪关短片",
      "url": "https://nops.icu/archives/288/",
      "date": "2026-12-10"
    }
  ],
  "2016": [
    {
      "name": "幻影",
      "year": "16",
      "title": "115网盘这波周年礼真香：永久空间干到137.98T，根本用不完哈哈",
      "url": "https://blog.52hyjs.com/post-1295.html",
      "date": "2026-12-10"
    }
  ],
  "2017": [
    {
      "name": "串串狗小刊",
      "year": "17",
      "title": "无聊的知识变成AI小游戏，想学什么，就玩什么",
      "url": "https://www.ccgxk.com/959.html",
      "date": "2026-12-09"
    }
  ],
  "2019": [
    {
      "name": "紫塞",
      "year": "19",
      "title": "AI 不会让你更轻松：从博客次日收录聊到一人公司的脑力过载",
      "url": "https://zisai.com/posts/ai-is-not-making-us-relaxed-t1-indexing-and-opc-reflections/",
      "date": "2026-12-09"
    },
    {
      "name": "凌飞",
      "year": "19",
      "title": "乌合之众",
      "url": "https://www.llingfei.com/713.html",
      "date": "2026-12-10"
    },
    {
      "name": "Zeruns",
      "year": "19",
      "title": "糖糕云 14900K 高防游戏云VPS，4核8G 15兆 仅需161元/月，MC开服最佳选择！",
      "url": "https://blog.zeruns.com/archives/974.html",
      "date": "2026-12-09"
    }
  ],
  "2020": [
    {
      "name": "yihong0618",
      "year": "20",
      "title": "第一次团建",
      "url": "https://blog.yihong0618.me/posts/issue-150/",
      "date": "2026-12-09"
    },
    {
      "name": "初然忆",
      "year": "20",
      "title": "如果没装拦截插件，我真以为网上的广告变少了",
      "url": "https://www.imcry.vip/post/2026-12-10-1404/",
      "date": "2026-12-10"
    },
    {
      "name": "onlytl",
      "year": "20",
      "title": "MQTT Pilot：我做了一个桌面 MQTT 调试工具",
      "url": "http://onlytl.com/archives/tuTOvuCX",
      "date": "2026-12-10"
    }
  ],
  "2021": [
    {
      "name": "DevNow",
      "year": "21",
      "title": "Product Hunt 热榜 2026-12-09：Buffy by Freebuff、Evals by Agnost AI、Concourse",
      "url": "https://www.laughingzhu.cn/posts/ph-daily-2026-12-09",
      "date": "2026-12-09"
    }
  ],
  "2024": [
    {
      "name": "姓王者",
      "year": "24",
      "title": "Steam 只用 IPv6 下载游戏：校园网免流量计费",
      "url": "https://xingwangzhe.fun/posts/steam-download-ipv6-only/",
      "date": "2026-12-10"
    }
  ],
  "2025": [
    {
      "name": "Marcus",
      "year": "25",
      "title": "蚂蚁与木竿的面试题（一）",
      "url": "https://www.immarcus.com/blog/ants-on-a-stick-interview-puzzle-1",
      "date": "2026-12-10"
    },
    {
      "name": "礼印外盒",
      "year": "25",
      "title": "龙生九子 其名天禄",
      "url": "https://liyinwaihe.com/moments/Nho02jMN",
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
