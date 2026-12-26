// ==================== latest-articles.js ====================
// 抓取日期:  2026-12-26 22:51:11
// 只抓取最近14天内的文章，共 20 篇
// 目标 20 篇，实际 20 篇

const latestArticlesByYear = {
  "2000": [
    {
      "name": "Luca",
      "year": "00",
      "title": "求测知识星球桌面版是否顺手",
      "url": "https://wulujia.com/notes/sp-note-20261226-123621/",
      "date": "2026-12-26"
    }
  ],
  "2002": [
    {
      "name": "seth",
      "year": "02",
      "title": "Almanak",
      "url": "https://seths.blog/2026/12/almanak/",
      "date": "2026-12-26"
    }
  ],
  "2003": [
    {
      "name": "愆伏",
      "year": "03",
      "title": "AI 说测试通过了，然后呢？",
      "url": "https://www.tortorse.com/archives/ai-says-tests-passed-now-what/",
      "date": "2026-12-25"
    }
  ],
  "2005": [
    {
      "name": "Gea-Suan Lin",
      "year": "05",
      "title": "Meta 的眼鏡在荷蘭被禁售",
      "url": "https://blog.gslin.org/archives/2026/12/26/13436/meta-%e7%9a%84%e7%9c%bc%e9%8f%a1%e5%9c%a8%e8%8d%b7%e8%98%ad%e8%a2%ab%e7%a6%81%e5%94%ae/",
      "date": "2026-12-25"
    },
    {
      "name": "ACEVS",
      "year": "05",
      "title": "另一种游戏",
      "url": "https://acevs.com/5455/",
      "date": "2026-12-26"
    }
  ],
  "2006": [
    {
      "name": "SEISAMUSE",
      "year": "06",
      "title": "风骚律师s03e09",
      "url": "https://www.seis-jun.xyz/blog/2026-12-26-better-call-saul-s03e09.html",
      "date": "2026-12-26"
    }
  ],
  "2007": [
    {
      "name": "树下语",
      "year": "07",
      "title": "AI真的让效率提升了,但是有些无法替代。",
      "url": "https://yishu-life.com/index.php/archives/570.html",
      "date": "2026-12-26"
    },
    {
      "name": "朱小呆",
      "year": "07",
      "title": "我的2026 | 有人走了，有人还在",
      "url": "https://zhujay.com/blog/blog_detail.html?id=1313",
      "date": "2026-12-26"
    }
  ],
  "2008": [
    {
      "name": "Kwx",
      "year": "08",
      "title": "ChatGPT 新会话需重连5次解决方法",
      "url": "https://kwx.cc/post/4000",
      "date": "2026-12-26"
    }
  ],
  "2012": [
    {
      "name": "Cysime",
      "year": "12",
      "title": "记一次HomePod Siri故障与修复",
      "url": "https://blog.cysi.me/2026/12/homepod-siri-connection-issue/",
      "date": "2026-12-26"
    }
  ],
  "2013": [
    {
      "name": "林羽凡",
      "year": "13",
      "title": "”林羽凡笔记“的灵动岛应用开发第一个大版本完成了",
      "url": "https://www.linyufan.com/post/6183",
      "date": "2026-12-26"
    }
  ],
  "2016": [
    {
      "name": "woodu",
      "year": "16",
      "title": "2026",
      "url": "https://woodu.me/2026-2/",
      "date": "2026-12-26"
    }
  ],
  "2017": [
    {
      "name": "串串狗小刊",
      "year": "17",
      "title": "Web出海之善用变体词和GPT",
      "url": "https://www.ccgxk.com/codeother/979.html",
      "date": "2026-12-26"
    }
  ],
  "2018": [
    {
      "name": "guanngxu",
      "year": "18",
      "title": "电平转换器基础知识",
      "url": "https://www.guanngxu.com/asBsvJSki/",
      "date": "2026-12-26"
    }
  ],
  "2019": [
    {
      "name": "Zeruns",
      "year": "19",
      "title": "【开源】CommentGuard - Typecho 评论防垃圾插件，提交评论先过人机验证，五种方式可切换",
      "url": "https://blog.zeruns.com/archives/981.html",
      "date": "2026-12-26"
    }
  ],
  "2020": [
    {
      "name": "Battle Le",
      "year": "20",
      "title": "2026 好物分享",
      "url": "https://battlele.com/2026-buy/",
      "date": "2026-12-25"
    },
    {
      "name": "初然忆",
      "year": "20",
      "title": "转向正常人的作息",
      "url": "https://www.imcry.vip/post/2026-12-26-2304/",
      "date": "2026-12-26"
    },
    {
      "name": "HEMING",
      "year": "20",
      "title": "highendnetwork Seednet.Lavender",
      "url": "https://heming.org/3575.html",
      "date": "2026-12-26"
    }
  ],
  "2021": [
    {
      "name": "DevNow",
      "year": "21",
      "title": "Product Hunt 热榜 2026-12-26：Pushary for Partners、Bun 1.5、Hunted Space 3",
      "url": "https://www.laughingzhu.cn/posts/ph-daily-2026-12-26",
      "date": "2026-12-26"
    }
  ],
  "2023": [
    {
      "name": "鹿泽",
      "year": "23",
      "title": "什么是必应？Microsoft Bing搜索的定义与功能",
      "url": "https://www.bailuze.com/24944.html",
      "date": "2026-12-26"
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
