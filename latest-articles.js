// ==================== latest-articles.js ====================
// 抓取日期:  2026-12-07 01:10:14
// 只抓取最近14天内的文章，共 20 篇
// 目标 20 篇，实际 20 篇

const latestArticlesByYear = {
  "2004": [
    {
      "name": "TonyBai",
      "year": "04",
      "title": "AI 已敲响警钟：密码学的下一场迁移已经开始！",
      "url": "https://tonybai.com/2026/12/07/pqc-101-in-golang/",
      "date": "2026-12-06"
    },
    {
      "name": "delphij",
      "year": "04",
      "title": "DNSSEC签名密钥轮转：P-384迁移记录",
      "url": "https://blog.delphij.net/posts/2026/12/dnssec-p384/",
      "date": "2026-12-06"
    }
  ],
  "2005": [
    {
      "name": "佐仔志",
      "year": "05",
      "title": "佐仔志博客迁移与主题修改折腾记",
      "url": "https://www.jinbo123.com/8326.html",
      "date": "2026-12-06"
    },
    {
      "name": "ACEVS",
      "year": "05",
      "title": "碎片2026年12月6日",
      "url": "https://acevs.com/5411/",
      "date": "2026-12-06"
    }
  ],
  "2006": [
    {
      "name": "SEISAMUSE",
      "year": "06",
      "title": "傻人傻福",
      "url": "https://www.seis-jun.xyz/blog/2026-12-07-God-Blesses-Fools.html",
      "date": "2026-12-06"
    }
  ],
  "2007": [
    {
      "name": "悠见",
      "year": "07",
      "title": "不用心是不可能写好的",
      "url": "https://yufm.com/662579.html",
      "date": "2026-12-06"
    }
  ],
  "2009": [
    {
      "name": "老刘",
      "year": "09",
      "title": "读《看透本质》",
      "url": "https://www.iliu.org/posts/essence-book/",
      "date": "2026-12-06"
    }
  ],
  "2013": [
    {
      "name": "林羽凡",
      "year": "13",
      "title": "体验“豆包办公”、“果办”、“百度搭子”连接MCP",
      "url": "https://www.linyufan.com/post/6165",
      "date": "2026-12-06"
    }
  ],
  "2017": [
    {
      "name": "碎言",
      "year": "17",
      "title": "用AI生成的代码，自己不测试一下吗？",
      "url": "https://www.suiyan.cc/blog/20261206202449",
      "date": "2026-12-06"
    }
  ],
  "2018": [
    {
      "name": "运维咖啡吧",
      "year": "18",
      "title": "向云端｜西南自驾16 - 曲靖",
      "url": "https://blog.ops-coffee.com/r/2026-southwest-road-trip-16-qujing.html",
      "date": "2026-12-06"
    }
  ],
  "2019": [
    {
      "name": "凌飞",
      "year": "19",
      "title": "理想国",
      "url": "https://www.llingfei.com/707.html",
      "date": "2026-12-06"
    }
  ],
  "2020": [
    {
      "name": "yihong0618",
      "year": "20",
      "title": "About Me",
      "url": "https://blog.yihong0618.me/posts/issue-282/",
      "date": "2026-12-06"
    },
    {
      "name": "Battle Le",
      "year": "20",
      "title": "Apple Watch Ultra 4",
      "url": "https://battlele.com/apple-watch-ultra-4/",
      "date": "2026-12-20"
    },
    {
      "name": "不凡",
      "year": "20",
      "title": "上半身和手臂十几处红肿痒得难受，以为是猫身上的跳蚤叮咬的",
      "url": "https://www.bufanz.com/202612061310.html",
      "date": "2026-12-06"
    }
  ],
  "2021": [
    {
      "name": "Dayu",
      "year": "21",
      "title": "Plaud Note Pro 上手体验（配合 Voicenotes 使用的工作流）",
      "url": "https://anotherdayu.com/plaud-note-pro/",
      "date": "2026-12-06"
    }
  ],
  "2023": [
    {
      "name": "按钮与磁带",
      "year": "23",
      "title": "40 questions to ask yourself every year",
      "url": "https://jefftay.com/blog-posts/40-questions-2026",
      "date": "2026-12-07"
    },
    {
      "name": "本源归一",
      "year": "23",
      "title": "十一个月，我去哪儿了",
      "url": "https://ww-fs.com/archives/116.html",
      "date": "2026-12-06"
    },
    {
      "name": "宗宗酱",
      "year": "23",
      "title": "收到了blogsclub博客俱乐部的兑换礼品啦！",
      "url": "https://ygz.ink/archives/5981.html",
      "date": "2026-12-06"
    }
  ],
  "2024": [
    {
      "name": "刘郎阁",
      "year": "24",
      "title": "iOS27+无需电脑和证书安装第三方iPA软件",
      "url": "https://liuz.cn/2029",
      "date": "2026-12-06"
    },
    {
      "name": "ImQi1",
      "year": "24",
      "title": "两月居家，和同学合作开发一款教学软件",
      "url": "https://imqi1.com/content/note/1026",
      "date": "2026-12-06"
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
