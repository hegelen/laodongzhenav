// ==================== latest-articles.js ====================
// 抓取日期:  2026-12-14 08:36:16
// 只抓取最近14天内的文章，共 20 篇
// 目标 20 篇，实际 20 篇

const latestArticlesByYear = {
  "2004": [
    {
      "name": "TonyBai",
      "year": "04",
      "title": "23ms 启动 Linux：Go 进程里跑起了一个内核",
      "url": "https://tonybai.com/2026/12/14/go-linux-run-linux-kernel-inside-go/",
      "date": "2026-12-13"
    },
    {
      "name": "竹炉山房",
      "year": "04",
      "title": "主题Richmond",
      "url": "https://synyan.cn/t/64663",
      "date": "2026-12-13"
    },
    {
      "name": "我的天",
      "year": "04",
      "title": "小学时初识陈小春",
      "url": "https://www.xlanda.net/posts/22687",
      "date": "2026-12-14"
    },
    {
      "name": "小陈故事",
      "year": "04",
      "title": "拜拜，甜甜圈。",
      "url": "https://www.chener.net/archives/hyperglycemia/",
      "date": "2026-12-13"
    }
  ],
  "2005": [
    {
      "name": "Gea-Suan Lin",
      "year": "05",
      "title": "對 Dropbear 的 timing attack，造成 private key 的 information leaking",
      "url": "https://blog.gslin.org/archives/2026/12/14/13423/%e5%b0%8d-dropbear-%e7%9a%84-timing-attack%ef%bc%8c%e9%80%a0%e6%88%90-private-key-%e7%9a%84-information-leaking/",
      "date": "2026-12-14"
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
      "name": "SEISAMUSE",
      "year": "06",
      "title": "致辞",
      "url": "https://www.seis-jun.xyz/blog/2026-12-14-eulogy.html",
      "date": "2026-12-13"
    }
  ],
  "2010": [
    {
      "name": "老谢",
      "year": "10",
      "title": "一年总得更新一篇吧之 2026",
      "url": "https://www.xj123.info/8439.html",
      "date": "2026-12-13"
    }
  ],
  "2013": [
    {
      "name": "小z",
      "year": "13",
      "title": "ImgURL 图床客户端 2.x 发布：一次可上传数千张图片，还支持 AI 接入",
      "url": "https://blog.xiaoz.org/archives/23837",
      "date": "2026-12-14"
    }
  ],
  "2014": [
    {
      "name": "孤斗",
      "year": "14",
      "title": "命运惯性 III",
      "url": "https://d-d.design/single/20725",
      "date": "2026-12-13"
    }
  ],
  "2015": [
    {
      "name": "WordPress 知识宝库",
      "year": "15",
      "title": "케미클라우드 PHP 8.5 지원, 워드프레스 속도와 보안에 도움이 될까?",
      "url": "https://www.thewordcracker.com/basic/chemicloud-php-8-5-wordpress-performance-security/",
      "date": "2026-12-14"
    }
  ],
  "2020": [
    {
      "name": "Battle Le",
      "year": "20",
      "title": "迟到两年的跨年碎片：2025 元旦上海小记",
      "url": "https://battlele.com/2025-new-year-shanghai-trip/",
      "date": "2026-12-13"
    }
  ],
  "2021": [
    {
      "name": "DevNow",
      "year": "21",
      "title": "Product Hunt 热榜 2026-12-13：Weaver、GPT-6.3 Astra、Tabifai",
      "url": "https://www.laughingzhu.cn/posts/ph-daily-2026-12-13",
      "date": "2026-12-13"
    },
    {
      "name": "Robes",
      "year": "21",
      "title": "又一款Typecho主题Slowpage",
      "url": "https://robes.xin/1284.html",
      "date": "2026-12-13"
    }
  ],
  "2023": [
    {
      "name": "鹿泽",
      "year": "23",
      "title": "如何自己做网站的SEO优化？一篇实用性很高的完整指南",
      "url": "https://www.bailuze.com/24828.html",
      "date": "2026-12-14"
    },
    {
      "name": "枫林灯语",
      "year": "23",
      "title": "生活碎碎念：大城小梦",
      "url": "https://blog.mfwt.top/index.php/archives/1779/",
      "date": "2026-12-14"
    },
    {
      "name": "兔哥",
      "year": "23",
      "title": "RackNerd 优惠套餐汇总：官方常规特价 KVM VPS 推荐（持续更新）",
      "url": "https://uuzi.net/racknerd-specials/",
      "date": "2026-12-14"
    }
  ],
  "2024": [
    {
      "name": "姓王者",
      "year": "24",
      "title": "用终端查东北大学教务：NEU-JW CLI",
      "url": "https://xingwangzhe.fun/posts/neu-jw-cli/",
      "date": "2026-12-14"
    }
  ],
  "2025": [
    {
      "name": "左手平凡",
      "year": "25",
      "title": "springboot 新建项目",
      "url": "https://blog.perass.com/archives/895.html",
      "date": "2026-12-13"
    },
    {
      "name": "Marcus",
      "year": "25",
      "title": "懒与惰",
      "url": "https://immarcus.com/blog/lazy-and-inert",
      "date": "2026-12-14"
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
