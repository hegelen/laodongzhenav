// ==================== latest-articles.js ====================
// 抓取日期:  2026-12-03 20:10:16
// 只抓取最近14天内的文章，共 20 篇
// 目标 20 篇，实际 20 篇

const latestArticlesByYear = {
  "2002": [
    {
      "name": "seth",
      "year": "02",
      "title": "What does it want?",
      "url": "https://seths.blog/2026/12/what-does-it-want-2/",
      "date": "2026-12-03"
    }
  ],
  "2004": [
    {
      "name": "我的天",
      "year": "04",
      "title": "234字和400字",
      "url": "https://www.xlanda.net/posts/22661",
      "date": "2026-12-03"
    },
    {
      "name": "TonyBai",
      "year": "04",
      "title": "AI 写代码时代，编程语言大洗牌！TypeScript 称王，Rust 狂飙，Java 暴跌，Go 稳吗？",
      "url": "https://tonybai.com/2026/12/03/ai-era-language-shakeup-typescript-rust-java-go-2026/",
      "date": "2026-12-02"
    }
  ],
  "2005": [
    {
      "name": "ACEVS",
      "year": "05",
      "title": "gta6一些观后感",
      "url": "https://acevs.com/5405/",
      "date": "2026-12-03"
    },
    {
      "name": "Gea-Suan Lin",
      "year": "05",
      "title": "Amazon EBS 推出 gp3a 與 io2a 類型的空間",
      "url": "https://blog.gslin.org/archives/2026/12/03/13409/amazon-ebs-%e6%8e%a8%e5%87%ba-gp3a-%e8%88%87-io2a-%e9%a1%9e%e5%9e%8b%e7%9a%84%e7%a9%ba%e9%96%93/",
      "date": "2026-12-03"
    }
  ],
  "2006": [
    {
      "name": "SEISAMUSE",
      "year": "06",
      "title": "酒水免费",
      "url": "https://www.seis-jun.xyz/blog/2026-12-03-free-drinks.html",
      "date": "2026-12-02"
    }
  ],
  "2011": [
    {
      "name": "forecho",
      "year": "11",
      "title": "为什么看对了方向还是亏钱：从 MAE 止损数据、两次出局原则到挂单即忘",
      "url": "https://blog.forecho.com/why-you-still-cant-make-money-even-if-you-read-the-market-right.html",
      "date": "2026-12-03"
    }
  ],
  "2015": [
    {
      "name": "WordPress 知识宝库",
      "year": "15",
      "title": "클라우드웨이즈 AI Website Builder 사용하여  워드프레스 블로그, 랜딩 페이지 만들기",
      "url": "https://www.thewordcracker.com/basic/cloudways-ai-website-builder-guide/",
      "date": "2026-12-03"
    }
  ],
  "2017": [
    {
      "name": "串串狗小刊",
      "year": "17",
      "title": "硬件即软件，未来采矿业是最终赢家！",
      "url": "https://www.ccgxk.com/codeother/955.html",
      "date": "2026-12-03"
    }
  ],
  "2019": [
    {
      "name": "So!azy",
      "year": "19",
      "title": "没有洗手间的饭店",
      "url": "https://blog.solazy.me/20261203/",
      "date": "2026-12-03"
    },
    {
      "name": "流情",
      "year": "19",
      "title": "关于找工作近况",
      "url": "https://liuqingwushui.top/archives/214/",
      "date": "2026-12-03"
    }
  ],
  "2020": [
    {
      "name": "我不是咕咕鸽",
      "year": "20",
      "title": "把一堆邮箱收进自己的服务器！十分钟搭建一个带 AI 的自托管邮箱——DaMail｜好玩儿的Docker项目",
      "url": "https://blog.laoda.de/archives/docker-compose-install-damail",
      "date": "2026-12-03"
    },
    {
      "name": "孙振超",
      "year": "20",
      "title": "鼠标连点.ps1",
      "url": "https://www.aqzx.com/blog/post/52.html",
      "date": "2026-12-03"
    },
    {
      "name": "初然忆",
      "year": "20",
      "title": "第二本驾驶证",
      "url": "https://www.imcry.vip/post/2026-12-3-1907/",
      "date": "2026-12-03"
    }
  ],
  "2021": [
    {
      "name": "WSH",
      "year": "21",
      "title": "今天是十二月三日，周四",
      "url": "https://www.wsh233.cn/post/jin-tian-shi-shi-er-yue-san-ri-zhou-si",
      "date": "2026-12-03"
    },
    {
      "name": "DevNow",
      "year": "21",
      "title": "Product Hunt 热榜 2026-12-03：Wellows 2.0、Thrivea、readywhen",
      "url": "https://www.laughingzhu.cn/posts/ph-daily-2026-12-03",
      "date": "2026-12-03"
    }
  ],
  "2023": [
    {
      "name": "枫林灯语",
      "year": "23",
      "title": "无用命途：名不副实小商品，电视节目BGM",
      "url": "https://blog.mfwt.top/index.php/archives/1755/",
      "date": "2026-12-03"
    },
    {
      "name": "兔哥",
      "year": "23",
      "title": "付费 Emby 怎么选：我的主力是 UHDNow，附主流服务对比",
      "url": "https://uuzi.net/paid-emby-buying-guide-uhdnow-review/",
      "date": "2026-12-03"
    }
  ],
  "2025": [
    {
      "name": "Marcus",
      "year": "25",
      "title": "节日列车",
      "url": "https://www.immarcus.com/blog/holiday-train",
      "date": "2026-12-03"
    }
  ],
  "2026": [
    {
      "name": "Sheep5",
      "year": "26",
      "title": "效率更高的写作方式：为什么我建议你使用语音输入写文章？",
      "url": "https://sheep5.net/archives/26120315-1.html",
      "date": "2026-12-03"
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
