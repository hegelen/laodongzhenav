// ==================== latest-articles.js ====================
// 抓取日期:  2026-12-16 09:03:29
// 只抓取最近14天内的文章，共 20 篇
// 目标 20 篇，实际 20 篇

const latestArticlesByYear = {
  "2002": [
    {
      "name": "seth",
      "year": "02",
      "title": "The leverage ladder",
      "url": "https://seths.blog/2026/12/the-leverage-ladder/",
      "date": "2026-12-15"
    }
  ],
  "2004": [
    {
      "name": "我的天",
      "year": "04",
      "title": "当年偶遇《大明星》",
      "url": "https://www.xlanda.net/posts/22691",
      "date": "2026-12-16"
    },
    {
      "name": "TonyBai",
      "year": "04",
      "title": "Harness 越来越薄：大模型正在吞掉软件工厂",
      "url": "https://tonybai.com/2026/12/16/the-llm-eats-agentic-software-factory/",
      "date": "2026-12-15"
    }
  ],
  "2005": [
    {
      "name": "ACEVS",
      "year": "05",
      "title": "谷situasian逢场作裔科学词薛定谔的亚裔",
      "url": "https://acevs.com/5434/",
      "date": "2026-12-16"
    },
    {
      "name": "王志勇",
      "year": "05",
      "title": "更新提示：《真玄学心得(27)：真正的智能》新增",
      "url": "https://www.auiou.com/pub/10038",
      "date": "2026-12-15"
    },
    {
      "name": "Gea-Suan Lin",
      "year": "05",
      "title": "VirtualBox 的項目似乎停滯了",
      "url": "https://blog.gslin.org/archives/2026/12/16/13425/virtualbox-%e7%9a%84%e9%a0%85%e7%9b%ae%e4%bc%bc%e4%b9%8e%e5%81%9c%e6%bb%af%e4%ba%86/",
      "date": "2026-12-15"
    }
  ],
  "2006": [
    {
      "name": "SEISAMUSE",
      "year": "06",
      "title": "戒断互助会",
      "url": "https://www.seis-jun.xyz/blog/2026-12-16-mutual-aidgroup.html",
      "date": "2026-12-15"
    }
  ],
  "2007": [
    {
      "name": "朱小呆",
      "year": "07",
      "title": "2026徽章猎人圆满收官，菲克触发双彩蛋",
      "url": "https://zhujay.com/talk/talk_detail.html?id=1309",
      "date": "2026-12-15"
    }
  ],
  "2009": [
    {
      "name": "张鑫旭",
      "year": "09",
      "title": "查漏补缺，今日学习CacheStorage和navigator.storage",
      "url": "https://www.zhangxinxu.com/wordpress/2026/12/cachestorage-navigator-storage/",
      "date": "2026-12-15"
    }
  ],
  "2013": [
    {
      "name": "林羽凡",
      "year": "13",
      "title": "为什么身边的人总更倾向于相信“外人”，而总是不相信自己身边的人，甚至亲人",
      "url": "https://www.linyufan.com/post/6174",
      "date": "2026-12-16"
    }
  ],
  "2016": [
    {
      "name": "弹霄博科",
      "year": "16",
      "title": "豆包手机下线系统级智能体：这下真的只剩手机了",
      "url": "https://www.txisfine.cn/archives/249c5058.html",
      "date": "2026-12-15"
    }
  ],
  "2017": [
    {
      "name": "雨中野游",
      "year": "17",
      "title": "博客折腾悖论",
      "url": "https://hqidi.com/232.html",
      "date": "2026-12-16"
    },
    {
      "name": "碎言",
      "year": "17",
      "title": "Rust学习：初探",
      "url": "https://www.suiyan.cc/blog/20261216154354",
      "date": "2026-12-16"
    },
    {
      "name": "串串狗小刊",
      "year": "17",
      "title": "很让人放松的 AI 散步游戏，雨后青城山",
      "url": "https://www.ccgxk.com/967.html",
      "date": "2026-12-15"
    }
  ],
  "2020": [
    {
      "name": "我不是咕咕鸽",
      "year": "20",
      "title": "Apple 礼品卡邮箱填错了怎么办：不打电话，在 Apple Store App 里找客服重发",
      "url": "https://blog.laoda.de/archives/apple-gift-card-wrong-email-resend",
      "date": "2026-12-15"
    },
    {
      "name": "Z次元",
      "year": "20",
      "title": "无标题",
      "url": "https://blog.ahzoo.cn/diary/",
      "date": "2026-12-15"
    }
  ],
  "2021": [
    {
      "name": "老苏",
      "year": "21",
      "title": "那年的那只三花猫",
      "url": "https://www.laosu.cc/archives/3423.html",
      "date": "2026-12-16"
    },
    {
      "name": "DevNow",
      "year": "21",
      "title": "Product Hunt 热榜 2026-12-15：own.page 2.0、PixVerse V7、DFIRST",
      "url": "https://www.laughingzhu.cn/posts/ph-daily-2026-12-15",
      "date": "2026-12-15"
    }
  ],
  "2023": [
    {
      "name": "鹿泽",
      "year": "23",
      "title": "如何在不增加预算的情况下扩大SEO优化效果？",
      "url": "https://www.bailuze.com/24857.html",
      "date": "2026-12-16"
    }
  ],
  "2026": [
    {
      "name": "Sheep5",
      "year": "26",
      "title": "我对博客和写作的看法",
      "url": "https://sheep5.net/archives/26121521.html",
      "date": "2026-12-15"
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
