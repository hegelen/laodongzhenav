// ==================== latest-articles.js ====================
// 抓取日期:  2026-12-22 23:52:54
// 只抓取最近14天内的文章，共 20 篇
// 目标 20 篇，实际 20 篇

const latestArticlesByYear = {
  "2002": [
    {
      "name": "seth",
      "year": "02",
      "title": "When it breaks…",
      "url": "https://seths.blog/2026/12/when-it-breaks/",
      "date": "2026-12-22"
    }
  ],
  "2004": [
    {
      "name": "小陈故事",
      "year": "04",
      "title": "全员AI之后",
      "url": "https://www.chener.net/archives/allinai/",
      "date": "2026-12-22"
    },
    {
      "name": "TonyBai",
      "year": "04",
      "title": "Go 性能分析迎来新视角：CPU Profile 也要懂 Latency 了！",
      "url": "https://tonybai.com/2026/12/23/go-latency-profiling-runtime-pprof/",
      "date": "2026-12-22"
    }
  ],
  "2005": [
    {
      "name": "ACEVS",
      "year": "05",
      "title": "机箱风扇噪音大了",
      "url": "https://acevs.com/5446/",
      "date": "2026-12-22"
    },
    {
      "name": "云风",
      "year": "05",
      "title": "在 soluna 上的一些工作",
      "url": "https://blog.codingnow.com/2026/12/soluna.html",
      "date": "2026-12-22"
    }
  ],
  "2006": [
    {
      "name": "SEISAMUSE",
      "year": "06",
      "title": "万幸",
      "url": "https://www.seis-jun.xyz/blog/2026-12-23-lucky.html",
      "date": "2026-12-22"
    }
  ],
  "2008": [
    {
      "name": "河马",
      "year": "08",
      "title": "Openresty官方增加了Debian13",
      "url": "https://www.iamhippo.com/2026-12/1985.html",
      "date": "2026-12-22"
    }
  ],
  "2009": [
    {
      "name": "标点符",
      "year": "09",
      "title": "Flask学习之create_app()详解",
      "url": "https://www.biaodianfu.com/flask-create_app/",
      "date": "2026-12-22"
    }
  ],
  "2011": [
    {
      "name": "forecho",
      "year": "11",
      "title": "从 Al Brooks 到 Rose：价格行为剥头皮规则、2 分钟双均线打法与 15 秒实盘拆解",
      "url": "https://blog.forecho.com/al-brooks-rose-scalping-and-2-minute-chart-guide.html",
      "date": "2026-12-22"
    }
  ],
  "2014": [
    {
      "name": "孤斗",
      "year": "14",
      "title": "写在 2027 年新年之前",
      "url": "https://d-d.design/single/20746",
      "date": "2026-12-22"
    }
  ],
  "2015": [
    {
      "name": "WordPress 知识宝库",
      "year": "15",
      "title": "블로그 글을 텔레그램 채널로 알리는 방법과 채널 모음 사이트 활용",
      "url": "https://www.thewordcracker.com/blog/telegram-cchannel-directories-for-blog-promotion/",
      "date": "2026-12-22"
    }
  ],
  "2017": [
    {
      "name": "zj",
      "year": "17",
      "title": "让ai给我写封信",
      "url": "http://www.zjhuiwan.cn/info/20261222/5224442490799366.html",
      "date": "2026-12-22"
    },
    {
      "name": "串串狗小刊",
      "year": "17",
      "title": "Web 出海之聊聊 AI 视频流行词站",
      "url": "https://www.ccgxk.com/codeother/974.html",
      "date": "2026-12-22"
    },
    {
      "name": "碎言",
      "year": "17",
      "title": "最近大家好像都在折腾博客的一些细节",
      "url": "https://suiyan.cc/blog/20261222083059",
      "date": "2026-12-22"
    }
  ],
  "2020": [
    {
      "name": "Z次元",
      "year": "20",
      "title": "推理模型时代，如何写出好提示词",
      "url": "https://blog.ahzoo.cn/p/6504845/",
      "date": "2026-12-22"
    }
  ],
  "2021": [
    {
      "name": "DevNow",
      "year": "21",
      "title": "Product Hunt 热榜 2026-12-22：Take Take Take、Raycast Agents、Koji",
      "url": "https://www.laughingzhu.cn/posts/ph-daily-2026-12-22",
      "date": "2026-12-22"
    }
  ],
  "2023": [
    {
      "name": "湘铭",
      "year": "23",
      "title": "冬至小确幸！",
      "url": "https://xiangming.site/1237.html",
      "date": "2026-12-22"
    },
    {
      "name": "鹿泽",
      "year": "23",
      "title": "初创企业的SEO：首先该做什么（以及该忽略什么）",
      "url": "https://www.bailuze.com/24919.html",
      "date": "2026-12-22"
    },
    {
      "name": "枫林灯语",
      "year": "23",
      "title": "AI 在代替人类来管站、阅读与留言吗？",
      "url": "https://blog.mfwt.top/index.php/archives/1838/",
      "date": "2026-12-22"
    },
    {
      "name": "兔哥",
      "year": "23",
      "title": "iPhone 上 Telegram 和 X 收不到推送通知的原因与解决方法",
      "url": "https://uuzi.net/iphone-telegram-x-push-notifications-fix/",
      "date": "2026-12-22"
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
