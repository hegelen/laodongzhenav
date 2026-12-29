// ==================== latest-articles.js ====================
// 抓取日期:  2026-12-29 02:23:04
// 只抓取最近14天内的文章，共 20 篇
// 目标 20 篇，实际 20 篇

const latestArticlesByYear = {
  "2002": [
    {
      "name": "seth",
      "year": "02",
      "title": "Would you rather…",
      "url": "https://seths.blog/2026/12/would-you-rather/",
      "date": "2026-12-28"
    }
  ],
  "2003": [
    {
      "name": "王通",
      "year": "03",
      "title": "王通：个人场域的训练方法，快速提升你的意识力",
      "url": "https://www.ufoer.com/post/14944.html",
      "date": "2026-12-28"
    }
  ],
  "2004": [
    {
      "name": "TonyBai",
      "year": "04",
      "title": "Go 和 Rust 都没有的 try/catch，Blood 却加上了",
      "url": "https://tonybai.com/2026/12/29/blood-error-handling-try-catch/",
      "date": "2026-12-28"
    }
  ],
  "2005": [
    {
      "name": "Gea-Suan Lin",
      "year": "05",
      "title": "OpenSSH 10.7 幾個蠻重要的宣告",
      "url": "https://blog.gslin.org/archives/2026/12/29/13441/openssh-10-7-%e5%b9%be%e5%80%8b%e8%a0%bb%e9%87%8d%e8%a6%81%e7%9a%84%e5%ae%a3%e5%91%8a/",
      "date": "2026-12-28"
    },
    {
      "name": "王志勇",
      "year": "05",
      "title": "AI永远查不到的信息",
      "url": "https://www.auiou.com/pub/2261",
      "date": "2026-12-28"
    },
    {
      "name": "ACEVS",
      "year": "05",
      "title": "本来釜底抽芯，现在造芯的设备都可能被限制了",
      "url": "https://acevs.com/5463/",
      "date": "2026-12-29"
    }
  ],
  "2006": [
    {
      "name": "SEISAMUSE",
      "year": "06",
      "title": "狗剩",
      "url": "https://www.seis-jun.xyz/blog/2026-12-29-name.html",
      "date": "2026-12-28"
    }
  ],
  "2012": [
    {
      "name": "水拍石",
      "year": "12",
      "title": "年少轻狂",
      "url": "https://www.leitao.cn/11723.html",
      "date": "2026-12-28"
    },
    {
      "name": "郭晓力",
      "year": "12",
      "title": "2026年终总结",
      "url": "https://guoxiaoli.com/post/686.html",
      "date": "2026-12-28"
    }
  ],
  "2013": [
    {
      "name": "蛋蛋",
      "year": "13",
      "title": "《第九场，别回头》｜我给小乖乖搭了一座旧剧场",
      "url": "https://wuqishi.com/archives/ninth-show-dont-look-back",
      "date": "2026-12-28"
    }
  ],
  "2015": [
    {
      "name": "elmagnifico",
      "year": "15",
      "title": "BE6500Pro开启SSH的新方式",
      "url": "https://elmagnifico.tech/2026/12/29/MiRouter-BE6500Pro-SSH/",
      "date": "2026-12-28"
    },
    {
      "name": "WordPress 知识宝库",
      "year": "15",
      "title": "워드프레스 문의폼 메일이 안 온다면? Resend로 해결하기",
      "url": "https://www.thewordcracker.com/intermediate/fix-wordpress-contact-form-email-issues-with-resend/",
      "date": "2026-12-28"
    }
  ],
  "2017": [
    {
      "name": "2broear",
      "year": "17",
      "title": "市长热线– 日常记事（二百二十四）",
      "url": "https://blog.2broear.com/weblog/28-12-2026_%e5%b8%82%e9%95%bf%e7%83%ad%e7%ba%bf-%e6%97%a5%e5%b8%b8%e8%ae%b0%e4%ba%8b%ef%bc%88%e4%ba%8c%e7%99%be%e4%ba%8c%e5%8d%81%e5%9b%9b%ef%bc%89",
      "date": "2026-12-28"
    }
  ],
  "2019": [
    {
      "name": "So!azy",
      "year": "19",
      "title": "嘴毒的人，往往心最善",
      "url": "https://blog.solazy.me/20261228/",
      "date": "2026-12-28"
    }
  ],
  "2020": [
    {
      "name": "HEMING",
      "year": "20",
      "title": "Tennessee,USA Residential Broadband VPS",
      "url": "https://heming.org/3582.html",
      "date": "2026-12-29"
    }
  ],
  "2021": [
    {
      "name": "DevNow",
      "year": "21",
      "title": "Product Hunt 热榜 2026-12-28：Product Hunt Wrapped 2026、T3 Code v0.1.18、Blood Browser",
      "url": "https://www.laughingzhu.cn/posts/ph-daily-2026-12-28",
      "date": "2026-12-28"
    },
    {
      "name": "老苏",
      "year": "21",
      "title": "医疗品牌的底子，是信任不是流量",
      "url": "https://www.laosu.cc/archives/3446.html",
      "date": "2026-12-28"
    }
  ],
  "2023": [
    {
      "name": "兔哥",
      "year": "23",
      "title": "解决家庭网络总是断网，三五分钟之后又恢复正常的问题",
      "url": "https://uuzi.net/home-network-disconnect-fix/",
      "date": "2026-12-29"
    },
    {
      "name": "湘铭",
      "year": "23",
      "title": "我的2026，想家的一年！",
      "url": "https://xiangming.site/1241.html",
      "date": "2026-12-28"
    }
  ],
  "2025": [
    {
      "name": "Marcus",
      "year": "25",
      "title": "云 ☁",
      "url": "https://immarcus.com/blog/cloud",
      "date": "2026-12-29"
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
