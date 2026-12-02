// ==================== latest-articles.js ====================
// 抓取日期:  2026-12-02 15:42:20
// 只抓取最近14天内的文章，共 20 篇
// 目标 20 篇，实际 20 篇

const latestArticlesByYear = {
  "2004": [
    {
      "name": "我的天",
      "year": "04",
      "title": "吃",
      "url": "https://www.xlanda.net/posts/22658",
      "date": "2026-12-02"
    },
    {
      "name": "竹炉山房",
      "year": "04",
      "title": "瞎操作",
      "url": "https://synyan.cn/t/64446",
      "date": "2026-12-02"
    },
    {
      "name": "TonyBai",
      "year": "04",
      "title": "Go 也有 LLVM 编译器了！Marmot：更小、更快，还有 Rust 风格的错误提示",
      "url": "https://tonybai.com/2026/12/02/marmot-go-compiler-mlir-llvm/",
      "date": "2026-12-01"
    }
  ],
  "2005": [
    {
      "name": "Lenciel",
      "year": "05",
      "title": "断崖(1)",
      "url": "https://lenciel.com/2026/12/the-cliff-1/",
      "date": "2026-12-01"
    },
    {
      "name": "Gea-Suan Lin",
      "year": "05",
      "title": "Amazon 也加入 LLM 戰局了",
      "url": "https://blog.gslin.org/archives/2026/12/02/13403/amazon-%e4%b9%9f%e5%8a%a0%e5%85%a5-llm-%e6%88%b0%e5%b1%80%e4%ba%86/",
      "date": "2026-12-01"
    },
    {
      "name": "ACEVS",
      "year": "05",
      "title": "碎片2026年12月2日",
      "url": "https://acevs.com/5403/",
      "date": "2026-12-02"
    }
  ],
  "2006": [
    {
      "name": "SEISAMUSE",
      "year": "06",
      "title": "算不出明天",
      "url": "https://www.seis-jun.xyz/blog/2026-12-02-tomorrow-cannot-be-foretold.html",
      "date": "2026-12-01"
    }
  ],
  "2013": [
    {
      "name": "林羽凡",
      "year": "13",
      "title": "“林羽凡笔记”在小艺开放平台中接入“云A2A模式”",
      "url": "https://www.linyufan.com/post/6161",
      "date": "2026-12-02"
    }
  ],
  "2015": [
    {
      "name": "WordPress 知识宝库",
      "year": "15",
      "title": "대규모 공격으로 인한 티스토리 해외 접속 차단",
      "url": "https://www.thewordcracker.com/blog/tistory-overseas-access-block/",
      "date": "2026-12-02"
    }
  ],
  "2018": [
    {
      "name": "黑桃三",
      "year": "18",
      "title": "我的白天从收到消息开始",
      "url": "https://heitaosan.com/article/248",
      "date": "2026-12-02"
    }
  ],
  "2021": [
    {
      "name": "WSH",
      "year": "21",
      "title": "随想录V",
      "url": "https://www.wsh233.cn/post/随想录v",
      "date": "2026-12-01"
    },
    {
      "name": "DevNow",
      "year": "21",
      "title": "Product Hunt 热榜 2026-12-02：Obvious、One、RELAI Agent Eval Loop",
      "url": "https://www.laughingzhu.cn/posts/ph-daily-2026-12-02",
      "date": "2026-12-02"
    },
    {
      "name": "老苏",
      "year": "21",
      "title": "内镜下贲门关不严，按 Hill 分四级",
      "url": "https://www.laosu.net/archives/3238.html",
      "date": "2026-12-02"
    }
  ],
  "2023": [
    {
      "name": "湘铭",
      "year": "23",
      "title": "换域名了",
      "url": "https://xiangming.site/1210.html",
      "date": "2026-12-02"
    },
    {
      "name": "小野",
      "year": "23",
      "title": "微软Rewards积分兑换盒马礼品卡",
      "url": "https://lb5.net/285.html",
      "date": "2026-12-01"
    },
    {
      "name": "鹿泽",
      "year": "23",
      "title": "SEO与内容营销策略：推动流量、潜在客户与增长的完整指南",
      "url": "https://www.bailuze.com/24768.html",
      "date": "2026-12-02"
    },
    {
      "name": "按钮与磁带",
      "year": "23",
      "title": "白天不懂夜的黑色星期五",
      "url": "https://jefftay.com/inescapable-system",
      "date": "2026-12-02"
    }
  ],
  "2024": [
    {
      "name": "姓王者",
      "year": "24",
      "title": "我开发了一款在永昌堡守夜的割草游戏《守望 · 永昌》",
      "url": "https://xingwangzhe.fun/posts/watch-yongchang-osgj/",
      "date": "2026-12-02"
    }
  ],
  "2025": [
    {
      "name": "Marcus",
      "year": "25",
      "title": "坐牢 17 天",
      "url": "https://www.immarcus.com/blog/seventeen-days-in-jail",
      "date": "2026-12-02"
    }
  ],
  "2026": [
    {
      "name": "Sheep5",
      "year": "26",
      "title": "记录今日运动打卡",
      "url": "https://sheep5.net/archives/26120211.html",
      "date": "2026-12-02"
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
