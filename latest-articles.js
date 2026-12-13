// ==================== latest-articles.js ====================
// 抓取日期:  2026-12-13 08:03:45
// 只抓取最近14天内的文章，共 20 篇
// 目标 20 篇，实际 20 篇

const latestArticlesByYear = {
  "2000": [
    {
      "name": "Luca",
      "year": "00",
      "title": "多看闲书电影厚积薄发",
      "url": "https://wulujia.com/notes/sp-note-20261213-103134/",
      "date": "2026-12-13"
    }
  ],
  "2002": [
    {
      "name": "seth",
      "year": "02",
      "title": "Dancing with the chicken",
      "url": "https://seths.blog/2026/12/dancing-with-the-chicken/",
      "date": "2026-12-12"
    }
  ],
  "2004": [
    {
      "name": "TonyBai",
      "year": "04",
      "title": "AI 软件工厂长什么样？拆解 Open Factory Spec 和一座 Go 工厂",
      "url": "https://tonybai.com/2026/12/13/ai-software-factory-open-factory-spec-codeaf/",
      "date": "2026-12-12"
    },
    {
      "name": "我的天",
      "year": "04",
      "title": "中年大叔叫你借过一下",
      "url": "https://www.xlanda.net/posts/22685",
      "date": "2026-12-13"
    }
  ],
  "2005": [
    {
      "name": "Gea-Suan Lin",
      "year": "05",
      "title": "關掉 Android TV 一堆垃圾功能的方式：開 adb 然後讓 LLM 進去關",
      "url": "https://blog.gslin.org/archives/2026/12/13/13422/%e9%97%9c%e6%8e%89-android-tv-%e4%b8%80%e5%a0%86%e5%9e%83%e5%9c%be%e5%8a%9f%e8%83%bd%e7%9a%84%e6%96%b9%e5%bc%8f%ef%bc%9a%e9%96%8b-adb-%e7%84%b6%e5%be%8c%e8%ae%93-llm-%e9%80%b2%e5%8e%bb%e9%97%9c/",
      "date": "2026-12-13"
    },
    {
      "name": "王志勇",
      "year": "05",
      "title": "人生讨论(30)：种牙",
      "url": "https://www.auiou.com/pub/2254",
      "date": "2026-12-13"
    }
  ],
  "2006": [
    {
      "name": "土木坛子",
      "year": "06",
      "title": "《超越百岁-长寿的科学与艺术》阅读笔记",
      "url": "https://tumutanzi.com/archives/17668/",
      "date": "2026-12-12"
    },
    {
      "name": "SEISAMUSE",
      "year": "06",
      "title": "风骚律师s03e06",
      "url": "https://www.seis-jun.xyz/blog/2026-12-13-better-call-saul-s03e06.html",
      "date": "2026-12-13"
    }
  ],
  "2007": [
    {
      "name": "朱小呆",
      "year": "07",
      "title": "2027|新年宠粉福利预告",
      "url": "https://zhujay.com/talk/talk_detail.html?id=1307",
      "date": "2026-12-13"
    }
  ],
  "2011": [
    {
      "name": "唐巧",
      "year": "11",
      "title": "生命的选择 - 读《遥远的救世主》",
      "url": "https://blog.devtang.com/2026/12/12/life-choice-distant-savior/",
      "date": "2026-12-12"
    }
  ],
  "2014": [
    {
      "name": "孤斗",
      "year": "14",
      "title": "有些结果不必是目的",
      "url": "https://d-d.design/single/20722",
      "date": "2026-12-13"
    }
  ],
  "2017": [
    {
      "name": "科学空间",
      "year": "17",
      "title": "Any-Gram：迈向任意阶的统计语言模型",
      "url": "https://kexue.fm/archives/12048",
      "date": "2026-12-12"
    },
    {
      "name": "碎言",
      "year": "17",
      "title": "记录一次手动维修显卡的有趣过程。",
      "url": "https://www.suiyan.cc/blog/20261213135316",
      "date": "2026-12-13"
    }
  ],
  "2018": [
    {
      "name": "游钓四方",
      "year": "18",
      "title": "Miniflux Debug Notes",
      "url": "https://blog.lhasa.icu/posts/technology/2026-12-13-miniflux-tombstone/",
      "date": "2026-12-12"
    }
  ],
  "2019": [
    {
      "name": "紫塞",
      "year": "19",
      "title": "十万播放量背后：一条买菜路线里的承德",
      "url": "https://zisai.com/posts/two-routes-to-the-supermarket/",
      "date": "2026-12-13"
    },
    {
      "name": "流情",
      "year": "19",
      "title": "2026年终总结",
      "url": "https://liuqingwushui.top/archives/216/",
      "date": "2026-12-12"
    }
  ],
  "2020": [
    {
      "name": "Battle Le",
      "year": "20",
      "title": "十年五车：我的公路车进阶之路",
      "url": "https://battlele.com/my-five-road-bikes/",
      "date": "2026-12-12"
    }
  ],
  "2021": [
    {
      "name": "DevNow",
      "year": "21",
      "title": "Product Hunt 热榜 2026-12-12：Claude Duet、Altertable.ai、Nico",
      "url": "https://www.laughingzhu.cn/posts/ph-daily-2026-12-12",
      "date": "2026-12-12"
    }
  ],
  "2025": [
    {
      "name": "Marcus",
      "year": "25",
      "title": "2026.12.13 博客阅读周荐 - Upxuu",
      "url": "https://immarcus.com/blog/weekly-20261213",
      "date": "2026-12-13"
    }
  ],
  "2026": [
    {
      "name": "Sheep5",
      "year": "26",
      "title": "周末给姥爷过了生日",
      "url": "https://sheep5.net/archives/26121314.html",
      "date": "2026-12-13"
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
