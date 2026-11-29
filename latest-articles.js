// ==================== latest-articles.js ====================
// 抓取日期:  2026-11-29 00:24:03
// 只抓取最近14天内的文章，共 20 篇
// 目标 20 篇，实际 20 篇

const latestArticlesByYear = {
  "2003": [
    {
      "name": "愆伏",
      "year": "03",
      "title": "你是在使用 AI，还是在向 AI 许愿？",
      "url": "https://www.tortorse.com/archives/using-ai-or-making-wishes/",
      "date": "2026-11-28"
    }
  ],
  "2004": [
    {
      "name": "delphij",
      "year": "04",
      "title": "为什么FreeBSD虚拟化环境中会优先使用TSC-low而不是kvmclock？",
      "url": "https://blog.delphij.net/posts/2026/11/kvmclock/",
      "date": "2026-11-28"
    },
    {
      "name": "竹炉山房",
      "year": "04",
      "title": "有点厉害",
      "url": "https://synyan.cn/t/64429",
      "date": "2026-11-28"
    },
    {
      "name": "我的天",
      "year": "04",
      "title": "开会时练字",
      "url": "https://www.xlanda.net/posts/22650",
      "date": "2026-11-28"
    }
  ],
  "2005": [
    {
      "name": "ACEVS",
      "year": "05",
      "title": "碎片2026年11月28日",
      "url": "https://acevs.com/5395/",
      "date": "2026-11-28"
    },
    {
      "name": "Gea-Suan Lin",
      "year": "05",
      "title": "用 agy 時遇到地區限制的問題",
      "url": "https://blog.gslin.org/archives/2026/11/29/13398/%e7%94%a8-agy-%e6%99%82%e9%81%87%e5%88%b0%e5%9c%b0%e5%8d%80%e9%99%90%e5%88%b6%e7%9a%84%e5%95%8f%e9%a1%8c/",
      "date": "2026-11-28"
    },
    {
      "name": "王志勇",
      "year": "05",
      "title": "什么样的博文URL美化是最好的？",
      "url": "https://www.auiou.com/pub/2248",
      "date": "2026-11-28"
    }
  ],
  "2006": [
    {
      "name": "SEISAMUSE",
      "year": "06",
      "title": "墨水香薰铺",
      "url": "https://www.seis-jun.xyz/blog/2026-11-28-Shop-of-ink-and-incense.html",
      "date": "2026-11-28"
    }
  ],
  "2009": [
    {
      "name": "欧雷流",
      "year": "09",
      "title": "我的 AI 外包实战：用数字员工做项目的一人公司",
      "url": "https://ourai.ws/posts/summary-of-ai-native-software-outsourcing-project-experience/",
      "date": "2026-11-28"
    }
  ],
  "2013": [
    {
      "name": "蛋蛋",
      "year": "13",
      "title": "晨诗三版",
      "url": "https://wuqishi.com/archives/morning-poem-3-times",
      "date": "2026-11-28"
    }
  ],
  "2014": [
    {
      "name": "孤斗",
      "year": "14",
      "title": "你敢聊性吗？",
      "url": "https://d-d.design/single/20655",
      "date": "2026-11-28"
    }
  ],
  "2017": [
    {
      "name": "科学空间",
      "year": "17",
      "title": "Bytepiece 0.8.0：更高效的Unigram Tokenizer",
      "url": "https://kexue.fm/archives/12024",
      "date": "2026-11-28"
    },
    {
      "name": "碎言",
      "year": "17",
      "title": "最近怎么样？",
      "url": "https://www.suiyan.cc/blog/20261128192626",
      "date": "2026-11-28"
    }
  ],
  "2020": [
    {
      "name": "优世界",
      "year": "20",
      "title": "我结束了一段内耗的关系",
      "url": "https://usj.cc/20261128151737.html",
      "date": "2026-11-28"
    }
  ],
  "2021": [
    {
      "name": "DevNow",
      "year": "21",
      "title": "Product Hunt 热榜 2026-11-28：Wizstar R1、Depost AI、Contral",
      "url": "https://www.laughingzhu.cn/posts/ph-daily-2026-11-28",
      "date": "2026-11-28"
    },
    {
      "name": "WSH",
      "year": "21",
      "title": "午潮山上等日落",
      "url": "https://www.wsh233.cn/post/wu-chao-shan-shang-deng-ri-luo",
      "date": "2026-11-28"
    }
  ],
  "2023": [
    {
      "name": "兔哥",
      "year": "23",
      "title": "Antigravity 报错 Agent terminated due to error：原因与解决方法（含 User location is not supported）",
      "url": "https://uuzi.net/antigravity-agent-terminated-due-to-error/",
      "date": "2026-11-28"
    },
    {
      "name": "鹿泽",
      "year": "23",
      "title": "如何制定一份能真正落地执行的SEO内容策略？",
      "url": "https://www.bailuze.com/24727.html",
      "date": "2026-11-28"
    }
  ],
  "2025": [
    {
      "name": "礼印外盒",
      "year": "25",
      "title": "主题日志 | RivenGeo：让 AI 能直接引用文章",
      "url": "https://liyinwaihe.com/30.html",
      "date": "2026-11-28"
    }
  ],
  "2026": [
    {
      "name": "Sheep5",
      "year": "26",
      "title": "爱玛电动车电池真的很耐用",
      "url": "https://sheep5.net/archives/26112812.html",
      "date": "2026-11-28"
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
