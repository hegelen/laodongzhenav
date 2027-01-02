// ==================== latest-articles.js ====================
// 抓取日期:  2027-01-02 00:37:08
// 只抓取最近14天内的文章，共 20 篇
// 目标 20 篇，实际 20 篇

const latestArticlesByYear = {
  "2004": [
    {
      "name": "delphij",
      "year": "04",
      "title": "TLS证书密钥轮转：P-384与DANE迁移记录",
      "url": "https://blog.delphij.net/posts/2027/01/new-cert/",
      "date": "2027-01-01"
    }
  ],
  "2005": [
    {
      "name": "ACEVS",
      "year": "05",
      "title": "流放之路2懒人玩法",
      "url": "https://acevs.com/5470/",
      "date": "2027-01-01"
    },
    {
      "name": "月光",
      "year": "05",
      "title": "2026年财经年度总结",
      "url": "https://www.williamlong.info/archives/7576.html",
      "date": "2027-01-01"
    }
  ],
  "2006": [
    {
      "name": "黄杰敏",
      "year": "06",
      "title": "二〇二七新年贺词｜四十知微录",
      "url": "https://www.jiemin.com/archives/1847.html",
      "date": "2027-01-01"
    }
  ],
  "2009": [
    {
      "name": "lms",
      "year": "09",
      "title": "2026最后两天用AI升级了一下WordPress主题",
      "url": "https://lms.im/magic/upgrade-a-wordpress-theme-end-of-2026/",
      "date": "2027-01-01"
    },
    {
      "name": "标点符",
      "year": "09",
      "title": "上海打车难背后的数字逻辑",
      "url": "https://www.biaodianfu.com/logic-behind-the-surplus-capacity/",
      "date": "2027-01-01"
    },
    {
      "name": "老刘",
      "year": "09",
      "title": "回了一趟老家",
      "url": "https://www.iliu.org/posts/shoutou-old-house/",
      "date": "2027-01-01"
    },
    {
      "name": "1900的灯泡店",
      "year": "09",
      "title": "2026回望",
      "url": "https://1900.live/2026-huiwang/",
      "date": "2027-01-01"
    }
  ],
  "2011": [
    {
      "name": "唐巧",
      "year": "11",
      "title": "2026 年个人总结",
      "url": "https://blog.devtang.com/2027/01/01/2026-summary/",
      "date": "2027-01-01"
    }
  ],
  "2012": [
    {
      "name": "Cysime",
      "year": "12",
      "title": "新域名上线！（而且备案了）",
      "url": "https://blog.yukiakari.net/2027/01/beian-and-new-site-domain/",
      "date": "2027-01-01"
    },
    {
      "name": "水拍石",
      "year": "12",
      "title": "全国净资产超千万的家庭可能就200万户",
      "url": "https://www.leitao.cn/11730.html",
      "date": "2027-01-01"
    }
  ],
  "2017": [
    {
      "name": "串串狗小刊",
      "year": "17",
      "title": "黑科技，让安卓上直接跑 Winodws 应用程序！",
      "url": "https://www.ccgxk.com/984.html",
      "date": "2027-01-01"
    }
  ],
  "2018": [
    {
      "name": "TendCode",
      "year": "18",
      "title": "模型的思考强度怎么设？Codex、DSH、ZCode 配置对比",
      "url": "https://tendcode.com/subject/article/reasoning-effort-guide/",
      "date": "2027-01-01"
    }
  ],
  "2019": [
    {
      "name": "So!azy",
      "year": "19",
      "title": "新年好",
      "url": "https://blog.solazy.me/20270101/",
      "date": "2027-01-01"
    },
    {
      "name": "瓜老汉",
      "year": "19",
      "title": "2027新年快乐，迎接2027的到来！",
      "url": "http://www.gualaohan.com/post/833",
      "date": "2027-01-01"
    }
  ],
  "2020": [
    {
      "name": "資工小廢物 - JN",
      "year": "20",
      "title": "回顧 2026 的七個問題",
      "url": "https://blog.giveanornot.com/7-question-2026/",
      "date": "2027-01-01"
    },
    {
      "name": "优世界",
      "year": "20",
      "title": "博客 26 数据汇总",
      "url": "https://usj.cc/20270101141931.html",
      "date": "2027-01-01"
    },
    {
      "name": "Battle Le",
      "year": "20",
      "title": "2027 个体工商户报税指南：经营所得表申报记录",
      "url": "https://battlele.com/individual-business-tax-guide/",
      "date": "2027-01-01"
    }
  ],
  "2023": [
    {
      "name": "无敌",
      "year": "23",
      "title": "个人知识工程（三）：从博客文章到 LLM Wiki 的设计与实践",
      "url": "https://blog.tangwudi.com/technology/homedatacenter14906/",
      "date": "2027-01-01"
    }
  ],
  "2024": [
    {
      "name": "ImQi1",
      "year": "24",
      "title": "开源仓库被滥用，结果有些不尽人意",
      "url": "https://imqi1.com/content/note/1028",
      "date": "2027-01-01"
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
