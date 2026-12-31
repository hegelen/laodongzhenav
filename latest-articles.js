// ==================== latest-articles.js ====================
// 抓取日期:  2026-12-31 00:28:42
// 只抓取最近14天内的文章，共 20 篇
// 目标 20 篇，实际 20 篇

const latestArticlesByYear = {
  "2002": [
    {
      "name": "seth",
      "year": "02",
      "title": "Age of slop (age of possibility)",
      "url": "https://seths.blog/2026/12/age-of-slop-age-of-possibility/",
      "date": "2026-12-30"
    }
  ],
  "2003": [
    {
      "name": "王通",
      "year": "03",
      "title": "王通：吸引力法则的本质原理，你也可以持续心想事成",
      "url": "https://www.ufoer.com/post/14954.html",
      "date": "2026-12-30"
    }
  ],
  "2004": [
    {
      "name": "TonyBai",
      "year": "04",
      "title": "AI 写 Go 代码，这 10 类 Bug 依然要小心",
      "url": "https://tonybai.com/2026/12/31/ai-go-code-10-bugs-to-watch/",
      "date": "2026-12-30"
    }
  ],
  "2005": [
    {
      "name": "当下",
      "year": "05",
      "title": "2026年空瓶合集",
      "url": "https://blog.fueis.com/26-empty",
      "date": "2026-12-30"
    },
    {
      "name": "ACEVS",
      "year": "05",
      "title": "小区门口来了网红葱花饼",
      "url": "https://acevs.com/5465/",
      "date": "2026-12-30"
    },
    {
      "name": "Gea-Suan Lin",
      "year": "05",
      "title": "NIST 發表 Cryptographic Algorithm Transitions",
      "url": "https://blog.gslin.org/archives/2026/12/31/13447/nist-%e7%99%bc%e8%a1%a8-cryptographic-algorithm-transitions/",
      "date": "2026-12-30"
    },
    {
      "name": "破袜子",
      "year": "05",
      "title": "2026读书记录",
      "url": "https://pewae.com/2026/12/2026-reading-record.html",
      "date": "2026-12-30"
    },
    {
      "name": "月光",
      "year": "05",
      "title": "月光博客2026年推荐阅读文章",
      "url": "https://www.williamlong.info/archives/7575.html",
      "date": "2026-12-30"
    }
  ],
  "2007": [
    {
      "name": "龙天小筑",
      "year": "07",
      "title": "诸城印象2026-大同",
      "url": "https://www.dragongod.net/2026/12/%e8%af%b8%e5%9f%8e%e5%8d%b0%e8%b1%a12026-%e5%a4%a7%e5%90%8c/",
      "date": "2026-12-30"
    },
    {
      "name": "朱小呆",
      "year": "07",
      "title": "写给博友们的新年明信片",
      "url": "https://zhujay.com/talk/talk_detail.html?id=1314",
      "date": "2026-12-30"
    }
  ],
  "2009": [
    {
      "name": "异数",
      "year": "09",
      "title": "随笔 || 2026年年终总结",
      "url": "https://www.yishu.pro/436.html",
      "date": "2026-12-30"
    }
  ],
  "2015": [
    {
      "name": "WordPress 知识宝库",
      "year": "15",
      "title": "Wordfence 스캔과 CPU 급상승: 클라우드웨이즈 워드프레스 장애 사례",
      "url": "https://www.thewordcracker.com/basic/wordfence-scan-cpu-spike-cloudways-wordpress/",
      "date": "2026-12-30"
    }
  ],
  "2017": [
    {
      "name": "串串狗小刊",
      "year": "17",
      "title": "Web 出海之 Waffo 收款迎来大升级！",
      "url": "https://www.ccgxk.com/codeother/982.html",
      "date": "2026-12-30"
    }
  ],
  "2018": [
    {
      "name": "吖远zzy",
      "year": "18",
      "title": "一台安卓手机上跑4个系统？（Android、iOS、鸿蒙、Windows）这几个开源项目也太酷了吧！",
      "url": "https://www.hzv5.cn/2026/12/30/AndroidRun-HarmonyOS-iOS-Win11/",
      "date": "2026-12-30"
    }
  ],
  "2019": [
    {
      "name": "So!azy",
      "year": "19",
      "title": "职场里的「人精」",
      "url": "https://blog.solazy.me/20261230/",
      "date": "2026-12-30"
    },
    {
      "name": "新世界的大门",
      "year": "19",
      "title": "2026-09-01 / 邮寄",
      "url": "https://blog.xinshijiededa.men/daily/119/",
      "date": "2026-12-30"
    }
  ],
  "2020": [
    {
      "name": "我不是咕咕鸽",
      "year": "20",
      "title": "用 Docker 自建开源版 NotebookLM——Open Notebook，跨资料问答、自由切换国产与本地模型｜好玩儿的Docker项目",
      "url": "https://blog.laoda.de/archives/docker-compose-install-open-notebook",
      "date": "2026-12-30"
    },
    {
      "name": "Battle Le",
      "year": "20",
      "title": "感冒、流感和发烧有什么区别？如何正确用药，避免盲目吃药",
      "url": "https://battlele.com/cold-flu-fever-medicine-guide/",
      "date": "2026-12-30"
    }
  ],
  "2021": [
    {
      "name": "DAIDAIFU",
      "year": "21",
      "title": "玩游戏和被游戏玩",
      "url": "https://www.ddf.im/index.php/2026/12/30/1295.html",
      "date": "2026-12-30"
    },
    {
      "name": "DevNow",
      "year": "21",
      "title": "Product Hunt 热榜 2026-12-30：Claude Saved Logins、Mito Upload Your Existing Labs、NVIDIA Open Computer Agent (NOCA)",
      "url": "https://www.laughingzhu.cn/posts/ph-daily-2026-12-30",
      "date": "2026-12-30"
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
