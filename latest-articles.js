// ==================== latest-articles.js ====================
// 抓取日期:  2026-12-24 23:31:03
// 只抓取最近14天内的文章，共 20 篇
// 目标 20 篇，实际 20 篇

const latestArticlesByYear = {
  "2000": [
    {
      "name": "Luca",
      "year": "00",
      "title": "知识星球桌面版成创作者工作台",
      "url": "https://wulujia.com/notes/sp-note-20261224-191549/",
      "date": "2026-12-24"
    }
  ],
  "2003": [
    {
      "name": "王通",
      "year": "03",
      "title": "王通：公众号付费文章赚钱的5个实战步骤",
      "url": "https://www.ufoer.com/post/14922.html",
      "date": "2026-12-24"
    }
  ],
  "2004": [
    {
      "name": "TonyBai",
      "year": "04",
      "title": "46 项变化！给 Go 语言圣经补上十年进化史",
      "url": "https://tonybai.com/2026/12/25/the-gpl-46-modern-go-changes/",
      "date": "2026-12-24"
    }
  ],
  "2005": [
    {
      "name": "Gea-Suan Lin",
      "year": "05",
      "title": "ARM 版本的 Hackintosh",
      "url": "https://blog.gslin.org/archives/2026/12/25/13435/arm-%e7%89%88%e6%9c%ac%e7%9a%84-hackintosh/",
      "date": "2026-12-24"
    },
    {
      "name": "破袜子",
      "year": "05",
      "title": "VPS服务商的运维刺客",
      "url": "https://pewae.com/2026/12/a-novice-operations-engineers-experience-with-a-vps-provider.html",
      "date": "2026-12-24"
    },
    {
      "name": "ACEVS",
      "year": "05",
      "title": "这个母亲伟大，三个高学历女儿渺小",
      "url": "https://acevs.com/5451/",
      "date": "2026-12-24"
    }
  ],
  "2006": [
    {
      "name": "SEISAMUSE",
      "year": "06",
      "title": "昨天",
      "url": "https://www.seis-jun.xyz/blog/2026-12-25-yesterday.html",
      "date": "2026-12-24"
    }
  ],
  "2007": [
    {
      "name": "悠见",
      "year": "07",
      "title": "有些暴躁，控制不住自己的脾气",
      "url": "https://yufm.com/662604.html",
      "date": "2026-12-24"
    }
  ],
  "2012": [
    {
      "name": "郭晓力",
      "year": "12",
      "title": "昨天和团队一起去听了 Next Token 年终录制 -20261224",
      "url": "https://guoxiaoli.com/post/685.html",
      "date": "2026-12-24"
    }
  ],
  "2015": [
    {
      "name": "WordPress 知识宝库",
      "year": "15",
      "title": "워드프레스 '다른 업데이트가 현재 진행중입니다' 오류 해결 방법",
      "url": "https://www.thewordcracker.com/intermediate/wordpress-another-update-is-currently-in-progress-fix/",
      "date": "2026-12-24"
    }
  ],
  "2017": [
    {
      "name": "串串狗小刊",
      "year": "17",
      "title": "Web 出海之只搞 Adsense 也能出成就！",
      "url": "https://www.ccgxk.com/codeother/977.html",
      "date": "2026-12-24"
    },
    {
      "name": "碎言",
      "year": "17",
      "title": "给访客地理位置、浏览器、系统等信息设置一个选择的开关",
      "url": "https://suiyan.cc/blog/20261224195030",
      "date": "2026-12-24"
    },
    {
      "name": "zj",
      "year": "17",
      "title": "日子缓缓，碎碎记录",
      "url": "http://www.zjhuiwan.cn/info/20261224/5224482516980016.html",
      "date": "2026-12-24"
    },
    {
      "name": "秋风于渭水",
      "year": "17",
      "title": "AHK 脚本管理器（AHKScriptManager）：把托盘里那一排“H”收起来",
      "url": "https://www.tjsky.net/best-software/2392",
      "date": "2026-12-24"
    }
  ],
  "2018": [
    {
      "name": "TendCode",
      "year": "18",
      "title": "我开发了 PromptManager：单二进制自托管 AI 提示词平台",
      "url": "https://tendcode.com/subject/article/promptmanager-selfhosted-ai-prompt-mcp/",
      "date": "2026-12-24"
    }
  ],
  "2020": [
    {
      "name": "資工小廢物 - JN",
      "year": "20",
      "title": "善與惡",
      "url": "https://blog.giveanornot.com/good-and-evil/",
      "date": "2026-12-24"
    },
    {
      "name": "HEMING",
      "year": "20",
      "title": "TCScloud S1-SEEDNET-300M DYN",
      "url": "https://heming.org/3564.html",
      "date": "2026-12-24"
    }
  ],
  "2023": [
    {
      "name": "兔哥",
      "year": "23",
      "title": "UHDNow 2026 双旦特惠开启：全场 9 折，限时限量上线 2TB 一次性年付套餐",
      "url": "https://uuzi.net/uhdnow-holiday-sale/",
      "date": "2026-12-24"
    },
    {
      "name": "鹿泽",
      "year": "23",
      "title": "企业SEO：关键支柱、核心挑战与实战策略",
      "url": "https://www.bailuze.com/24922.html",
      "date": "2026-12-24"
    }
  ],
  "2025": [
    {
      "name": "Marcus",
      "year": "25",
      "title": "又坐圣诞节日车厢",
      "url": "https://immarcus.com/blog/holiday-train-again",
      "date": "2026-12-24"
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
