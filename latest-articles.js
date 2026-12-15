// ==================== latest-articles.js ====================
// 抓取日期:  2026-12-15 14:43:28
// 只抓取最近14天内的文章，共 20 篇
// 目标 20 篇，实际 20 篇

const latestArticlesByYear = {
  "2003": [
    {
      "name": "王通",
      "year": "03",
      "title": "王通：六种思维方法，让你快速开悟",
      "url": "https://www.ufoer.com/post/14849.html",
      "date": "2026-12-15"
    },
    {
      "name": "愆伏",
      "year": "03",
      "title": "我们说 AI 错了，到底是什么意思？",
      "url": "https://www.tortorse.com/archives/what-do-we-mean-when-ai-is-wrong/",
      "date": "2026-12-14"
    }
  ],
  "2004": [
    {
      "name": "TonyBai",
      "year": "04",
      "title": "Rust 为什么把标准库拆成 core、alloc、std 三层？",
      "url": "https://tonybai.com/2026/12/15/rust-reference-std-layering-core-alloc-std/",
      "date": "2026-12-14"
    },
    {
      "name": "我的天",
      "year": "04",
      "title": "家里的VCD机",
      "url": "https://www.xlanda.net/posts/22689",
      "date": "2026-12-15"
    }
  ],
  "2005": [
    {
      "name": "Gea-Suan Lin",
      "year": "05",
      "title": "看起來不少人在推 Ed448 (如果 PQC 暫時不是個方向時)",
      "url": "https://blog.gslin.org/archives/2026/12/15/13424/%e7%9c%8b%e8%b5%b7%e4%be%86%e4%b8%8d%e5%b0%91%e4%ba%ba%e5%9c%a8%e6%8e%a8-ed448-%e5%a6%82%e6%9e%9c-pqc-%e6%9a%ab%e6%99%82%e4%b8%8d%e6%98%af%e5%80%8b%e6%96%b9%e5%90%91%e6%99%82/",
      "date": "2026-12-14"
    },
    {
      "name": "王志勇",
      "year": "05",
      "title": "更新提示：《真玄学心得(27)：真正的智能》新增",
      "url": "https://www.auiou.com/pub/10038",
      "date": "2026-12-15"
    }
  ],
  "2006": [
    {
      "name": "SEISAMUSE",
      "year": "06",
      "title": "AI八股文",
      "url": "https://www.seis-jun.xyz/blog/2026-12-15-AI-bagu.html",
      "date": "2026-12-15"
    }
  ],
  "2009": [
    {
      "name": "老刘",
      "year": "09",
      "title": "一场没有落下来的大雪",
      "url": "https://www.iliu.org/posts/snow-that-did-not-fall/",
      "date": "2026-12-15"
    }
  ],
  "2013": [
    {
      "name": "林羽凡",
      "year": "13",
      "title": "经过几轮审核，我的小艺智能体“林羽凡笔记”终于审核通过了",
      "url": "https://www.linyufan.com/post/6173",
      "date": "2026-12-15"
    }
  ],
  "2014": [
    {
      "name": "缙哥哥",
      "year": "14",
      "title": "自制一款无广告的中国象棋，附安卓 apk 安装包",
      "url": "https://www.dujin.org/23916.html",
      "date": "2026-12-15"
    }
  ],
  "2017": [
    {
      "name": "串串狗小刊",
      "year": "17",
      "title": "Web出海之安全防火墙与雷池WAF",
      "url": "https://www.ccgxk.com/966.html",
      "date": "2026-12-15"
    },
    {
      "name": "碎言",
      "year": "17",
      "title": "《白夜行》小说中性行为的一些疑问",
      "url": "https://www.suiyan.cc/blog/20261215190429",
      "date": "2026-12-15"
    }
  ],
  "2019": [
    {
      "name": "So!azy",
      "year": "19",
      "title": "不承认，不代表不存在",
      "url": "https://blog.solazy.me/20261214/",
      "date": "2026-12-14"
    },
    {
      "name": "吴诗涛",
      "year": "19",
      "title": "技术和商业",
      "url": "https://shitao5.org/posts/tech-and-business/",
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
    }
  ],
  "2021": [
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
      "name": "兔哥",
      "year": "23",
      "title": "香港 Club SIM 过期还能用吗？实测 15 港币内地漫游流量与香港原生 IP 体验",
      "url": "https://uuzi.net/club-sim-expired-sms-roaming-review/",
      "date": "2026-12-15"
    },
    {
      "name": "鹿泽",
      "year": "23",
      "title": "SpyFu：如何利用此工具进行SEO和PPC中的竞争分析？",
      "url": "https://www.bailuze.com/24360.html",
      "date": "2026-12-15"
    }
  ],
  "2025": [
    {
      "name": "Marcus",
      "year": "25",
      "title": "再见了，电梯操作员",
      "url": "https://immarcus.com/blog/bye-elevator-operator",
      "date": "2026-12-15"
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
