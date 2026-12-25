// ==================== latest-articles.js ====================
// 抓取日期:  2026-12-25 23:28:26
// 只抓取最近14天内的文章，共 20 篇
// 目标 20 篇，实际 20 篇

const latestArticlesByYear = {
  "2000": [
    {
      "name": "Luca",
      "year": "00",
      "title": "重新回到知识星球认真使用",
      "url": "https://wulujia.com/notes/sp-note-20261225-202055/",
      "date": "2026-12-25"
    }
  ],
  "2001": [
    {
      "name": "nc-show",
      "year": "01",
      "title": "写在言泉输入法项目启动一周年 续",
      "url": "https://nicrosoft.net/blog/2355/",
      "date": "2026-12-25"
    }
  ],
  "2002": [
    {
      "name": "seth",
      "year": "02",
      "title": "Better is possible",
      "url": "https://seths.blog/2026/12/better-is-possible/",
      "date": "2026-12-25"
    }
  ],
  "2003": [
    {
      "name": "王通",
      "year": "03",
      "title": "王通：赚不到钱的人，往往是不会花钱",
      "url": "https://www.ufoer.com/post/14927.html",
      "date": "2026-12-25"
    }
  ],
  "2005": [
    {
      "name": "王志勇",
      "year": "05",
      "title": "更新提示：《最近的系统折腾小记》新增2",
      "url": "https://www.auiou.com/pub/10041",
      "date": "2026-12-25"
    },
    {
      "name": "ACEVS",
      "year": "05",
      "title": "碎片2026年12月24日",
      "url": "https://acevs.com/5453/",
      "date": "2026-12-25"
    },
    {
      "name": "Gea-Suan Lin",
      "year": "05",
      "title": "Meta 的眼鏡在荷蘭被禁售",
      "url": "https://blog.gslin.org/archives/2026/12/26/13436/meta-%e7%9a%84%e7%9c%bc%e9%8f%a1%e5%9c%a8%e8%8d%b7%e8%98%ad%e8%a2%ab%e7%a6%81%e5%94%ae/",
      "date": "2026-12-25"
    }
  ],
  "2006": [
    {
      "name": "SEISAMUSE",
      "year": "06",
      "title": "昨天",
      "url": "https://www.seis-jun.xyz/blog/2026-12-25-yesterday.html",
      "date": "2026-12-24"
    }
  ],
  "2009": [
    {
      "name": "标点符",
      "year": "09",
      "title": "Chronos-2 日频预测周节律校准实践指南",
      "url": "https://www.biaodianfu.com/chronos-2-day-of-week-effect/",
      "date": "2026-12-25"
    },
    {
      "name": "1900的灯泡店",
      "year": "09",
      "title": "记忆锚点",
      "url": "https://1900.live/post-20261225-144018-f5d217ce/",
      "date": "2026-12-25"
    }
  ],
  "2015": [
    {
      "name": "WordPress 知识宝库",
      "year": "15",
      "title": "워드프레스 Wordfence 플러그인 비활성화가 안 되는 문제 해결 방법",
      "url": "https://www.thewordcracker.com/basic/wordfence-plugin-cannot-be-deactivated-fix/",
      "date": "2026-12-25"
    }
  ],
  "2017": [
    {
      "name": "串串狗小刊",
      "year": "17",
      "title": "AI 时代，版本号命名法已经不合理了！",
      "url": "https://www.ccgxk.com/978.html",
      "date": "2026-12-25"
    }
  ],
  "2018": [
    {
      "name": "TendCode",
      "year": "18",
      "title": "浏览器插件开发：Popup、Options 与后台 Service Worker",
      "url": "https://tendcode.com/subject/article/browser-extension-popup-options-service-worker/",
      "date": "2026-12-25"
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
      "name": "呆哥",
      "year": "20",
      "title": "做了套新的表情系统，现在可以实时看到输入的表情了",
      "url": "https://www.bing.you/thread-67389.htm",
      "date": "2026-12-25"
    },
    {
      "name": "优世界",
      "year": "20",
      "title": "两个闷葫芦的相亲",
      "url": "https://usj.cc/20261225221426.html",
      "date": "2026-12-25"
    }
  ],
  "2023": [
    {
      "name": "Siwei Li",
      "year": "23",
      "title": "使用 T3 Code",
      "url": "https://siwei.li/why-i-use-t3-code/",
      "date": "2026-12-25"
    },
    {
      "name": "兔哥",
      "year": "23",
      "title": "做了个极简的科技情报聚合站 qingbao.cc：过滤水贴、外文中译，一页看完 10 大极客源",
      "url": "https://uuzi.net/qingbao-cc-tech-rss-radar/",
      "date": "2026-12-25"
    },
    {
      "name": "鹿泽",
      "year": "23",
      "title": "初创企业的Google SEO策略：有机增长的完整指南",
      "url": "https://www.bailuze.com/24938.html",
      "date": "2026-12-25"
    },
    {
      "name": "无敌",
      "year": "23",
      "title": "AI时代观察（三）：写作不再受限于自身的知识与能力",
      "url": "https://blog.tangwudi.com/technology/cognition14875/",
      "date": "2026-12-25"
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
