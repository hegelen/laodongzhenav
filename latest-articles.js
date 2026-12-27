// ==================== latest-articles.js ====================
// 抓取日期:  2026-12-27 22:58:59
// 只抓取最近14天内的文章，共 20 篇
// 目标 20 篇，实际 20 篇

const latestArticlesByYear = {
  "2000": [
    {
      "name": "Luca",
      "year": "00",
      "title": "每日阅读催生电子书工具",
      "url": "https://wulujia.com/notes/sp-note-20261227-160651/",
      "date": "2026-12-27"
    }
  ],
  "2002": [
    {
      "name": "seth",
      "year": "02",
      "title": "No secret code",
      "url": "https://seths.blog/2026/12/no-secret-code/",
      "date": "2026-12-27"
    }
  ],
  "2004": [
    {
      "name": "TonyBai",
      "year": "04",
      "title": "Go 1.28 编译提速 20%？我拿真实项目测了一下",
      "url": "https://tonybai.com/2026/12/28/go-1-28-early-export-build-benchmark/",
      "date": "2026-12-27"
    }
  ],
  "2005": [
    {
      "name": "云风",
      "year": "05",
      "title": "数学直觉",
      "url": "https://blog.codingnow.com/2026/12/intuitive_feel_for_math.html",
      "date": "2026-12-27"
    },
    {
      "name": "Gea-Suan Lin",
      "year": "05",
      "title": "抓滑鼠軌跡擋 bot 的偵測方式",
      "url": "https://blog.gslin.org/archives/2026/12/28/13439/%e6%8a%93%e6%bb%91%e9%bc%a0%e8%bb%8c%e8%b7%a1%e6%93%8b-bot-%e7%9a%84%e5%81%b5%e6%b8%ac%e6%96%b9%e5%bc%8f/",
      "date": "2026-12-27"
    },
    {
      "name": "王志勇",
      "year": "05",
      "title": "更新提示：《25年前的网页树树/Webshu的前身》新增",
      "url": "https://www.auiou.com/pub/10042",
      "date": "2026-12-27"
    },
    {
      "name": "ACEVS",
      "year": "05",
      "title": "流放之路2简单攻略",
      "url": "https://acevs.com/5457/",
      "date": "2026-12-27"
    }
  ],
  "2006": [
    {
      "name": "SEISAMUSE",
      "year": "06",
      "title": "现在怎么从IRIS下载地震数据？",
      "url": "https://www.seis-jun.xyz/blog/2026-12-27-download-data-from-iris.html",
      "date": "2026-12-27"
    }
  ],
  "2007": [
    {
      "name": "悠见",
      "year": "07",
      "title": "写字打卡",
      "url": "https://yufm.com/662608.html",
      "date": "2026-12-27"
    }
  ],
  "2013": [
    {
      "name": "林羽凡",
      "year": "13",
      "title": "林羽凡笔记“灵动岛”功能这次真的是最后一个版本了，增加了水滴融合效果",
      "url": "https://www.linyufan.com/post/6184",
      "date": "2026-12-27"
    },
    {
      "name": "WEB骇客",
      "year": "13",
      "title": "亚马逊用AI把Java重写成Rust，资源占用最高砍90%",
      "url": "https://www.webhek.com/post/amazon-uses-ai-to-rewrite-java-in-rust-and-cut-resource-usage/",
      "date": "2026-12-27"
    }
  ],
  "2016": [
    {
      "name": "太隐",
      "year": "16",
      "title": "2026 年度总结：三十而立 与 y = x³",
      "url": "https://wangyurui.com/posts/2026nian-du-zong-jie-san-shi-er-li-yu-y-x3-fc3a485c",
      "date": "2026-12-27"
    }
  ],
  "2017": [
    {
      "name": "碎言",
      "year": "17",
      "title": "差生玩具多",
      "url": "https://suiyan.cc/blog/20261227212230",
      "date": "2026-12-27"
    }
  ],
  "2018": [
    {
      "name": "guanngxu",
      "year": "18",
      "title": "自动控制入门：从烧开一壶水说起",
      "url": "https://www.guanngxu.com/c7Ql5hin9u/",
      "date": "2026-12-27"
    }
  ],
  "2019": [
    {
      "name": "Zeruns",
      "year": "19",
      "title": "【开源】Discourse 场景化人机验证插件（discourse-captcha-guard），注册 / 登录 / 发帖 / 私信分别加验证码",
      "url": "https://blog.zeruns.com/archives/983.html",
      "date": "2026-12-27"
    },
    {
      "name": "紫塞",
      "year": "19",
      "title": "从291秒到4.5秒，我只给紫塞加了几行代码",
      "url": "https://zisai.com/posts/hugo-from-291-seconds-to-4-5/",
      "date": "2026-12-27"
    },
    {
      "name": "So!azy",
      "year": "19",
      "title": "不邀功的洗车店",
      "url": "https://blog.solazy.me/20261227/",
      "date": "2026-12-27"
    }
  ],
  "2021": [
    {
      "name": "辣条",
      "year": "21",
      "title": "这一年过的还是挺快的，都快2027了",
      "url": "https://www.latiao.org/2316.html",
      "date": "2026-12-27"
    }
  ],
  "2024": [
    {
      "name": "倾城于你",
      "year": "24",
      "title": "SolidCraft：能让 AI 直接建模的开源参数化 CAD",
      "url": "https://qninq.cn/archives/solidcraft-open-source-cad.html",
      "date": "2026-12-27"
    }
  ],
  "2025": [
    {
      "name": "Marcus",
      "year": "25",
      "title": "断更做软件",
      "url": "https://immarcus.com/blog/blog-hiatus-writing-software",
      "date": "2026-12-27"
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
