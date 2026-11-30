// ==================== latest-articles.js ====================
// 抓取日期:  2026-11-30 01:20:45
// 只抓取最近14天内的文章，共 20 篇
// 目标 20 篇，实际 20 篇

const latestArticlesByYear = {
  "2000": [
    {
      "name": "Luca",
      "year": "00",
      "title": "今日五分钟",
      "url": "https://wulujia.com/notes/sp-note-20261129-231831/",
      "date": "2026-11-29"
    }
  ],
  "2004": [
    {
      "name": "我的天",
      "year": "04",
      "title": "硬笔乌龙",
      "url": "https://www.xlanda.net/posts/22654",
      "date": "2026-11-30"
    },
    {
      "name": "kaix.in",
      "year": "04",
      "title": "顺时针、逆时针",
      "url": "https://kaix.in/2026/1129/",
      "date": "2026-11-29"
    },
    {
      "name": "TonyBai",
      "year": "04",
      "title": "Go 1.28 新特性前瞻：从语言演进到工程底座，Go 正在迎来哪些变化？",
      "url": "https://tonybai.com/2026/11/30/go-1-28-foresight/",
      "date": "2026-11-29"
    }
  ],
  "2005": [
    {
      "name": "ACEVS",
      "year": "05",
      "title": "帮朋友咸鱼买烤箱",
      "url": "https://acevs.com/5397/",
      "date": "2026-11-29"
    }
  ],
  "2006": [
    {
      "name": "SEISAMUSE",
      "year": "06",
      "title": "若智",
      "url": "https://www.seis-jun.xyz/blog/2026-11-29-retard.html",
      "date": "2026-11-29"
    }
  ],
  "2007": [
    {
      "name": "悠见",
      "year": "07",
      "title": "重新拿起笔，还是一如既往地舒服",
      "url": "https://yufm.com/662567.html",
      "date": "2026-11-29"
    }
  ],
  "2009": [
    {
      "name": "标点符",
      "year": "09",
      "title": "《别让猴子跳回背上》读书笔记",
      "url": "https://www.biaodianfu.com/dont-let-the-monkey-jump-back-onto-your-back/",
      "date": "2026-11-29"
    }
  ],
  "2012": [
    {
      "name": "水拍石",
      "year": "12",
      "title": "近半年六次拉升后都发生了什么",
      "url": "https://www.leitao.cn/11662.html",
      "date": "2026-11-30"
    }
  ],
  "2017": [
    {
      "name": "雨中野游",
      "year": "17",
      "title": "静电会导致鼠标配对失效",
      "url": "https://hqidi.com/230.html",
      "date": "2026-11-29"
    },
    {
      "name": "串串狗小刊",
      "year": "17",
      "title": "厉害！AI技术把1GB的维基百科无损压缩到105兆！",
      "url": "https://www.ccgxk.com/emlog_dev/952.html",
      "date": "2026-11-29"
    }
  ],
  "2018": [
    {
      "name": "黑桃三",
      "year": "18",
      "title": "第一次出门：北窗",
      "url": "https://heitaosan.com/article/246",
      "date": "2026-11-30"
    }
  ],
  "2019": [
    {
      "name": "飞蚊话",
      "year": "19",
      "title": "巴士驾驶员老玩家，骂骂咧咧评价欧卡2客运 DLC",
      "url": "https://www.bwsl.wang/talk/190.html",
      "date": "2026-11-29"
    }
  ],
  "2020": [
    {
      "name": "无妄当自持",
      "year": "20",
      "title": "给 Fedora 笔记本编译一个贴合硬件的定制内核：Clang + ThinLTO + Secure Boot 全记录",
      "url": "https://www.insidentally.com/articles/000053/",
      "date": "2026-11-29"
    }
  ],
  "2021": [
    {
      "name": "DevNow",
      "year": "21",
      "title": "Product Hunt 热榜 2026-11-29：overads.io、RetainIQ、GrayPass",
      "url": "https://www.laughingzhu.cn/posts/ph-daily-2026-11-29",
      "date": "2026-11-29"
    },
    {
      "name": "WSH",
      "year": "21",
      "title": "午潮山上等日落",
      "url": "https://www.wsh233.cn/post/wu-chao-shan-shang-deng-ri-luo",
      "date": "2026-11-29"
    },
    {
      "name": "老苏",
      "year": "21",
      "title": "尿亚硝酸盐（NIT）阳性是尿路感染的筛查提示，不是确诊依据",
      "url": "https://www.laosu.net/archives/3225.html",
      "date": "2026-11-29"
    }
  ],
  "2023": [
    {
      "name": "liseezn",
      "year": "23",
      "title": "在 1Panel 跑 Keycloak：一键部署、Compose 编排与 HTTPS 踩坑记录",
      "url": "https://blog.liseezn.top/1062.html/",
      "date": "2026-11-29"
    },
    {
      "name": "鹿泽",
      "year": "23",
      "title": "什么是SEO？B2B外贸的全站SEO优化新时代",
      "url": "https://www.bailuze.com/24729.html",
      "date": "2026-11-30"
    },
    {
      "name": "Siwei Li",
      "year": "23",
      "title": "哈苏 XCD 35-100E 镜头下坠的解决办法",
      "url": "https://siwei.li/hasselblad-xcd-35-100e-lens-creep-fix/",
      "date": "2026-11-29"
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
