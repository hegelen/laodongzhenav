// ==================== latest-articles.js ====================
// 抓取日期:  2026-12-20 22:21:03
// 只抓取最近14天内的文章，共 20 篇
// 目标 20 篇，实际 20 篇

const latestArticlesByYear = {
  "2000": [
    {
      "name": "Luca",
      "year": "00",
      "title": "安全日清单",
      "url": "https://wulujia.com/checklists/security-day/",
      "date": "2026-12-20"
    }
  ],
  "2001": [
    {
      "name": "nc-show",
      "year": "01",
      "title": "写在言泉输入法项目启动一周年",
      "url": "https://nicrosoft.net/blog/2354/",
      "date": "2026-12-20"
    }
  ],
  "2002": [
    {
      "name": "seth",
      "year": "02",
      "title": "And all the things that come with it",
      "url": "https://seths.blog/2026/12/and-all-the-things-that-come-with-it/",
      "date": "2026-12-20"
    }
  ],
  "2004": [
    {
      "name": "TonyBai",
      "year": "04",
      "title": "GitHub 爆火 4 万 Star！ARTEX 这个 Go 项目让 AI 自己做渗透测试",
      "url": "https://tonybai.com/2026/12/20/artex-go-autonomous-ai-penetration-testing/",
      "date": "2026-12-20"
    },
    {
      "name": "kaix.in",
      "year": "04",
      "title": "睡好觉；拉好屎",
      "url": "https://kaix.in/2026/1220/",
      "date": "2026-12-20"
    },
    {
      "name": "我的天",
      "year": "04",
      "title": "即将别了，智谷",
      "url": "https://www.xlanda.net/posts/22700",
      "date": "2026-12-20"
    }
  ],
  "2005": [
    {
      "name": "ACEVS",
      "year": "05",
      "title": "脱单网络游戏相关",
      "url": "https://acevs.com/5442/",
      "date": "2026-12-20"
    }
  ],
  "2006": [
    {
      "name": "SEISAMUSE",
      "year": "06",
      "title": "风骚律师s03e08",
      "url": "https://www.seis-jun.xyz/blog/2026-12-20-better-call-saul-s03e08.html",
      "date": "2026-12-20"
    }
  ],
  "2008": [
    {
      "name": "有氧呼吸",
      "year": "08",
      "title": "域名又涨价了",
      "url": "https://www.oxy.one/2026/12/blog-post.html",
      "date": "2026-12-20"
    }
  ],
  "2014": [
    {
      "name": "孤斗",
      "year": "14",
      "title": "九点之前，拯救世界",
      "url": "https://d-d.design/single/20739",
      "date": "2026-12-20"
    }
  ],
  "2015": [
    {
      "name": "WordPress 知识宝库",
      "year": "15",
      "title": "PHP 보안 패치 총정리: 워드프레스 지금 확인할 것",
      "url": "https://www.thewordcracker.com/basic/php-security-update-php2shell-phpaftershell-wordpress/",
      "date": "2026-12-20"
    }
  ],
  "2017": [
    {
      "name": "碎言",
      "year": "17",
      "title": "吐槽《原神》以及回忆那些年的游戏情怀",
      "url": "https://suiyan.cc/blog/20261220173328",
      "date": "2026-12-20"
    },
    {
      "name": "王叨叨",
      "year": "17",
      "title": "祭岳母李氏太君文",
      "url": "https://wangdaodao.com/20261220/1691.html",
      "date": "2026-12-20"
    }
  ],
  "2018": [
    {
      "name": "TendCode",
      "year": "18",
      "title": "AI 大模型周榜 · 2026.12.16–12.22",
      "url": "https://tendcode.com/subject/article/ai-weekly-20261222/",
      "date": "2026-12-20"
    }
  ],
  "2020": [
    {
      "name": "初然忆",
      "year": "20",
      "title": "唯独剩下脚",
      "url": "https://www.imcry.vip/post/2026-12-20-2032/",
      "date": "2026-12-20"
    }
  ],
  "2021": [
    {
      "name": "DevNow",
      "year": "21",
      "title": "Product Hunt 热榜 2026-12-20：polystatus.dev、Botato、Agentrail",
      "url": "https://www.laughingzhu.cn/posts/ph-daily-2026-12-20",
      "date": "2026-12-20"
    },
    {
      "name": "WSH",
      "year": "21",
      "title": "随想录vii",
      "url": "https://www.wsh233.cn/post/随想录vii",
      "date": "2026-12-20"
    }
  ],
  "2023": [
    {
      "name": "湘铭",
      "year": "23",
      "title": "又一次被震惊到了！",
      "url": "https://xiangming.site/1235.html",
      "date": "2026-12-20"
    },
    {
      "name": "枫林灯语",
      "year": "23",
      "title": "又见经典：呼兰河旁的孤影",
      "url": "https://blog.mfwt.top/index.php/archives/1831/",
      "date": "2026-12-20"
    }
  ],
  "2025": [
    {
      "name": "Marcus",
      "year": "25",
      "title": "临近圣诞的周末流水帐",
      "url": "https://immarcus.com/blog/week-before-xmas",
      "date": "2026-12-20"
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
