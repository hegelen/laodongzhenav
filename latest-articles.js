// ==================== latest-articles.js ====================
// 抓取日期:  2026-12-22 01:23:23
// 只抓取最近14天内的文章，共 20 篇
// 目标 20 篇，实际 20 篇

const latestArticlesByYear = {
  "2000": [
    {
      "name": "Luca",
      "year": "00",
      "title": "再读人月神话的别样收获",
      "url": "https://wulujia.com/notes/sp-note-20261221-095740/",
      "date": "2026-12-21"
    }
  ],
  "2004": [
    {
      "name": "我的天",
      "year": "04",
      "title": "讨厌穿裙子",
      "url": "https://www.xlanda.net/posts/22705",
      "date": "2026-12-22"
    },
    {
      "name": "TonyBai",
      "year": "04",
      "title": "Go 1.28 终于出手了！困扰开发者 8 年的 GOCACHE 问题要解决了",
      "url": "https://tonybai.com/2026/12/22/go-128-build-cache-auto-trim/",
      "date": "2026-12-21"
    }
  ],
  "2005": [
    {
      "name": "ACEVS",
      "year": "05",
      "title": "加密货币和银行密码哪个简单",
      "url": "https://acevs.com/5444/",
      "date": "2026-12-21"
    },
    {
      "name": "佐仔志",
      "year": "05",
      "title": "2026 年度购物“清”单：18 件数码装备真实复盘，哪些封神，哪些劝退？",
      "url": "https://www.jinbo123.com/8353.html",
      "date": "2026-12-21"
    },
    {
      "name": "Gea-Suan Lin",
      "year": "05",
      "title": "DNSimple 從 HCP Terraform  搬到自己維護的 OpenTofu 的選擇",
      "url": "https://blog.gslin.org/archives/2026/12/22/13433/dnsimple-%e5%be%9e-hcp-terraform-%e6%90%ac%e5%88%b0%e8%87%aa%e5%b7%b1%e7%b6%ad%e8%ad%b7%e7%9a%84-opentofu-%e7%9a%84%e9%81%b8%e6%93%87/",
      "date": "2026-12-21"
    }
  ],
  "2006": [
    {
      "name": "SEISAMUSE",
      "year": "06",
      "title": "起床",
      "url": "https://www.seis-jun.xyz/blog/2026-12-22-getting-up.html",
      "date": "2026-12-21"
    }
  ],
  "2007": [
    {
      "name": "joyqi",
      "year": "07",
      "title": "程序员已经是个历史名词",
      "url": "https://joyqi.com/ai/programmer-is-history-now.html",
      "date": "2026-12-21"
    }
  ],
  "2009": [
    {
      "name": "张鑫旭",
      "year": "09",
      "title": "Observer家族新成员之CPU压力监测PressureObserver",
      "url": "https://www.zhangxinxu.com/wordpress/2026/12/cpu-pressure-observer/",
      "date": "2026-12-21"
    }
  ],
  "2013": [
    {
      "name": "小z",
      "year": "13",
      "title": "2027年 Codex 怎么充值？微信、支付宝订阅 Plus 和 Pro 看这篇就够了",
      "url": "https://blog.xiaoz.org/archives/23848",
      "date": "2026-12-21"
    },
    {
      "name": "林羽凡",
      "year": "13",
      "title": "我开发的LinyufanMarkdownEditorTs已完美支持各种数学公式 、物理公式、化学公式，以及自定义的公式",
      "url": "https://www.linyufan.com/post/6179",
      "date": "2026-12-21"
    }
  ],
  "2016": [
    {
      "name": "幻影",
      "year": "16",
      "title": "[年终]34 篇，380 条评论：我的 2026 年",
      "url": "https://blog.52hyjs.com/post-1301.html",
      "date": "2026-12-21"
    }
  ],
  "2019": [
    {
      "name": "jdeal",
      "year": "19",
      "title": "26年度存档：那些半途而废的有趣计划",
      "url": "https://www.jdeal.cn/575.html",
      "date": "2026-12-21"
    },
    {
      "name": "Zeruns",
      "year": "19",
      "title": "雨云上线AI大模型平台了！价格低至官网2.5折，支持DeepSeek、GLM、Kimi、Qwen等模型",
      "url": "https://blog.zeruns.com/archives/979.html",
      "date": "2026-12-21"
    },
    {
      "name": "So!azy",
      "year": "19",
      "title": "Deadline 是第一生产力",
      "url": "https://blog.solazy.me/20261221/",
      "date": "2026-12-21"
    }
  ],
  "2021": [
    {
      "name": "老苏",
      "year": "21",
      "title": "尤里的复仇，做成了 Mac 原生安装包",
      "url": "https://www.laosu.cc/archives/3440.html",
      "date": "2026-12-21"
    },
    {
      "name": "DevNow",
      "year": "21",
      "title": "Product Hunt 热榜 2026-12-21：ZizkaDB、Morgen MCP、Aureum",
      "url": "https://www.laughingzhu.cn/posts/ph-daily-2026-12-21",
      "date": "2026-12-21"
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
      "title": "SEO需要多长时间？了解影响排名、流量增长的因素，以及何时可以期待真正的成果？",
      "url": "https://www.bailuze.com/24916.html",
      "date": "2026-12-22"
    }
  ],
  "2024": [
    {
      "name": "倾城于你",
      "year": "24",
      "title": "Reims-Go：Windows 平台支持 GPU 加速的 macOS 虚拟机客户端",
      "url": "https://qninq.cn/archives/reims-go.html",
      "date": "2026-12-21"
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
