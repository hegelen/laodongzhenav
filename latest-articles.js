// ==================== latest-articles.js ====================
// 抓取日期:  2026-12-05 01:43:08
// 只抓取最近14天内的文章，共 20 篇
// 目标 20 篇，实际 20 篇

const latestArticlesByYear = {
  "2003": [
    {
      "name": "王通",
      "year": "03",
      "title": "王通：一招喝茶的秘法，一杯下去浑身通透",
      "url": "https://www.ufoer.com/post/14830.html",
      "date": "2026-12-04"
    }
  ],
  "2004": [
    {
      "name": "TonyBai",
      "year": "04",
      "title": "Next.js 16.5 引入 Go：全栈框架开始拥抱原生语言！",
      "url": "https://tonybai.com/2026/12/05/nextjs-16-5-native-go-support/",
      "date": "2026-12-04"
    },
    {
      "name": "我的天",
      "year": "04",
      "title": "握笔姿势",
      "url": "https://www.xlanda.net/posts/22665",
      "date": "2026-12-05"
    },
    {
      "name": "竹炉山房",
      "year": "04",
      "title": "增添了哭泣、流汗、裂开、机智、你懂表情",
      "url": "https://synyan.cn/t/64454",
      "date": "2026-12-04"
    }
  ],
  "2005": [
    {
      "name": "王志勇",
      "year": "05",
      "title": "《九月九日忆山东兄弟》的押韵之处(很惊人)",
      "url": "https://www.auiou.com/pub/2251",
      "date": "2026-12-04"
    }
  ],
  "2006": [
    {
      "name": "SEISAMUSE",
      "year": "06",
      "title": "林酸",
      "url": "https://www.seis-jun.xyz/blog/2026-12-05-Lin-Sour.html",
      "date": "2026-12-04"
    }
  ],
  "2010": [
    {
      "name": "Jeray",
      "year": "10",
      "title": "镜头如故，老友依旧，卢村水库闲逛记",
      "url": "https://hi.jeray.wang/L/232.html",
      "date": "2026-12-04"
    }
  ],
  "2015": [
    {
      "name": "WordPress 知识宝库",
      "year": "15",
      "title": "워드프레스 로그인 페이지 접속 시 Forbidden 오류가 발생하는 경우 해결 방법",
      "url": "https://www.thewordcracker.com/intermediate/wordpress-login-forbidden-error-fix/",
      "date": "2026-12-04"
    },
    {
      "name": "胡东东",
      "year": "15",
      "title": "iOS崩溃日志查看",
      "url": "https://hudd.cn/ios/1439.html",
      "date": "2026-12-04"
    }
  ],
  "2017": [
    {
      "name": "碎言",
      "year": "17",
      "title": "用本地大模型实现博客垃圾评论检测接口",
      "url": "https://www.suiyan.cc/blog/20261204212029",
      "date": "2026-12-04"
    }
  ],
  "2019": [
    {
      "name": "紫塞",
      "year": "19",
      "title": "“一地三区”发展战略，宽广如何重塑承德零售？",
      "url": "https://zisai.com/posts/chengde-entrepreneurs-roundtable-2026/",
      "date": "2026-12-04"
    }
  ],
  "2020": [
    {
      "name": "HEMING",
      "year": "20",
      "title": "MoonVM Taiwan HiNet Dynamic Residential VPS",
      "url": "https://heming.org/3375.html",
      "date": "2026-12-04"
    }
  ],
  "2021": [
    {
      "name": "DevNow",
      "year": "21",
      "title": "Product Hunt 热榜 2026-12-04：hiCreator、Rook for Agent Assurance、CreateOS Sandbox OSS",
      "url": "https://www.laughingzhu.cn/posts/ph-daily-2026-12-04",
      "date": "2026-12-04"
    },
    {
      "name": "WSH",
      "year": "21",
      "title": "还没到站吗",
      "url": "https://www.wsh233.cn/post/还没到站吗",
      "date": "2026-12-05"
    },
    {
      "name": "yveji",
      "year": "21",
      "title": "工业克苏鲁的注脚之一：电解铝",
      "url": "https://www.yveji.com/Scenery/electrolytic-aluminium.html",
      "date": "2026-12-04"
    }
  ],
  "2023": [
    {
      "name": "鹿泽",
      "year": "23",
      "title": "WordPress blocksy主题访客代码",
      "url": "https://www.bailuze.com/26833.html",
      "date": "2026-12-05"
    },
    {
      "name": "小野",
      "year": "23",
      "title": "给博客加了一个音乐播放器",
      "url": "https://lb5.net/286.html",
      "date": "2026-12-04"
    },
    {
      "name": "湘铭",
      "year": "23",
      "title": "平时习惯用 7ZIP 的朋友，抽空看一眼自己的版本。",
      "url": "https://xiangming.site/1173.html",
      "date": "2026-12-04"
    }
  ],
  "2024": [
    {
      "name": "姓王者",
      "year": "24",
      "title": "校园里下了一场没留住的雪",
      "url": "https://xingwangzhe.fun/posts/campus-december-snow-20261203/",
      "date": "2026-12-04"
    }
  ],
  "2026": [
    {
      "name": "Sheep5",
      "year": "26",
      "title": "想写一本关于我的自传",
      "url": "https://sheep5.net/archives/26120413.html",
      "date": "2026-12-04"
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
