// ==================== latest-articles.js ====================
// 抓取日期:  2027-01-01 00:11:19
// 只抓取最近14天内的文章，共 20 篇
// 目标 20 篇，实际 20 篇

const latestArticlesByYear = {
  "2001": [
    {
      "name": "nc-show",
      "year": "01",
      "title": "2026 人生第四个本命年",
      "url": "https://nicrosoft.net/blog/2356/",
      "date": "2026-12-31"
    }
  ],
  "2004": [
    {
      "name": "TonyBai",
      "year": "04",
      "title": "2027 年第一门编程语言：半小时学会 Blood",
      "url": "https://tonybai.com/2027/01/01/half-hour-to-learn-blood/",
      "date": "2026-12-31"
    },
    {
      "name": "Jake",
      "year": "04",
      "title": "一年又一年——2027，创业已半年",
      "url": "https://jaketao.com/year-after-year-2027",
      "date": "2026-12-31"
    }
  ],
  "2005": [
    {
      "name": "ACEVS",
      "year": "05",
      "title": "碎片2026年12月31日",
      "url": "https://acevs.com/5468/",
      "date": "2026-12-31"
    },
    {
      "name": "王志勇",
      "year": "05",
      "title": "关于蔚县的正确读音",
      "url": "https://www.auiou.com/pub/2262",
      "date": "2026-12-31"
    }
  ],
  "2006": [
    {
      "name": "bang",
      "year": "06",
      "title": "密码保护：2026",
      "url": "https://blog.cnbang.net/living/4293/",
      "date": "2026-12-31"
    },
    {
      "name": "bang",
      "year": "06",
      "title": "密码保护：2026",
      "url": "https://blog.cnbang.net/living/4293/",
      "date": "2026-12-31"
    },
    {
      "name": "bang",
      "year": "06",
      "title": "密码保护：2026",
      "url": "https://blog.cnbang.net/living/4293/",
      "date": "2026-12-31"
    }
  ],
  "2007": [
    {
      "name": "朱小呆",
      "year": "07",
      "title": "新年快乐！元旦好彩头已送达，互动榜三强也来报到",
      "url": "https://zhujay.com/talk/talk_detail.html?id=1317",
      "date": "2026-12-31"
    }
  ],
  "2008": [
    {
      "name": "杜郎俊赏",
      "year": "08",
      "title": "2027 新年快乐",
      "url": "https://dujun.io/happy-new-year-2027.html",
      "date": "2026-12-31"
    }
  ],
  "2009": [
    {
      "name": "欧雷流",
      "year": "09",
      "title": "我的「人生集团公司」要「倒闭」了",
      "url": "https://ourai.ws/posts/i-will-die-if-i-no-longer-have-a-sustainable-income/",
      "date": "2026-12-31"
    }
  ],
  "2012": [
    {
      "name": "贱志",
      "year": "12",
      "title": "请回答 2026",
      "url": "https://fatesinger.com/106538",
      "date": "2026-12-31"
    }
  ],
  "2017": [
    {
      "name": "科学空间",
      "year": "17",
      "title": "谈谈Any-Gram的重构和拓展",
      "url": "https://kexue.fm/archives/12054",
      "date": "2026-12-31"
    }
  ],
  "2018": [
    {
      "name": "guanngxu",
      "year": "18",
      "title": "图解峰值电流模式同步 BUCK 环路补偿",
      "url": "https://www.guanngxu.com/MsgTTtch1y/",
      "date": "2026-12-31"
    }
  ],
  "2019": [
    {
      "name": "Allen Hua",
      "year": "19",
      "title": "写在 2026 的尾巴，2027 见",
      "url": "https://hellodk.cn/post/1232",
      "date": "2026-12-31"
    }
  ],
  "2020": [
    {
      "name": "呆哥",
      "year": "20",
      "title": "一封写给你的年终来信",
      "url": "https://www.bing.you/thread-67573.htm",
      "date": "2026-12-31"
    }
  ],
  "2021": [
    {
      "name": "Robes",
      "year": "21",
      "title": "关于robes主题不再提供下载的原因",
      "url": "https://robes.xin/1291.html",
      "date": "2026-12-31"
    }
  ],
  "2023": [
    {
      "name": "liseezn",
      "year": "23",
      "title": "博客挂了一天：容器里能打开，宿主机却全超时",
      "url": "https://blog.liseezn.top/1464.html/",
      "date": "2026-12-31"
    }
  ],
  "2024": [
    {
      "name": "姓王者",
      "year": "24",
      "title": "秋风过长廊，疏灯照薄霜——2026 年终总结",
      "url": "https://xingwangzhe.fun/posts/fybh2026/",
      "date": "2026-12-31"
    }
  ],
  "2025": [
    {
      "name": "Marcus",
      "year": "25",
      "title": "2027 新年立志",
      "url": "https://immarcus.com/blog/new-years-resolution-2027",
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
