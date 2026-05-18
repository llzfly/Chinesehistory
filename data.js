// 中国历史朝代数据
const chineseHistoryData = {
  // 上古时期
  eras: [
    {
      id: "ancient",
      name: "上古时期",
      startYear: "约公元前2070年",
      endYear: "公元前771年",
      description: "中华文明的曙光",
      icon: "🏛️"
    },
    {
      id: "spring_autumn",
      name: "春秋战国",
      startYear: "公元前770年",
      endYear: "公元前221年",
      description: "百家争鸣，群雄逐鹿",
      icon: "⚔️"
    },
    {
      id: "qin_han",
      name: "秦汉时期",
      startYear: "公元前221年",
      endYear: "公元220年",
      description: "大一统王朝的建立",
      icon: "👑"
    },
    {
      id: "wei_jin",
      name: "魏晋南北朝",
      startYear: "公元220年",
      endYear: "公元589年",
      description: "乱世中的文化交融",
      icon: "🎋"
    },
    {
      id: "sui_tang",
      name: "隋唐时期",
      startYear: "公元581年",
      endYear: "公元907年",
      description: "盛世华章，万国来朝",
      icon: "🌸"
    },
    {
      id: "song_yuan",
      name: "宋元时期",
      startYear: "公元960年",
      endYear: "公元1368年",
      description: "经济繁荣，文化辉煌",
      icon: "🏮"
    },
    {
      id: "ming_qing",
      name: "明清时期",
      startYear: "公元1368年",
      endYear: "公元1912年",
      description: "封建王朝的最后辉煌",
      icon: "🏯"
    }
  ],

  // 朝代详情
  dynasties: [
    // ===== 上古时期 =====
    {
      id: "xia",
      name: "夏朝",
      era: "ancient",
      startYear: "约公元前2070年",
      endYear: "约公元前1600年",
      duration: "约470年",
      capital: "阳城（今河南登封）",
      founder: "大禹",
      lastRuler: "夏桀",
      majorEvents: [
        { year: "约公元前2070年", event: "大禹建立夏朝，中国进入奴隶社会" },
        { year: "公元前1830年", event: "太康失国，后羿代夏" },
        { year: "约公元前1600年", event: "商汤灭夏，夏朝灭亡" }
      ],
      funFact: "大禹是中国古代著名的治水英雄，他采用'疏导'的方法成功治理了洪水，三过家门而不入的故事流传千古！",
      image: "temple"
    },
    {
      id: "shang",
      name: "商朝",
      era: "ancient",
      startYear: "约公元前1600年",
      endYear: "公元前1046年",
      duration: "约554年",
      capital: "亳→殷（今河南安阳）",
      founder: "商汤",
      lastRuler: "商纣王",
      majorEvents: [
        { year: "约公元前1600年", event: "商汤灭夏，建立商朝" },
        { year: "公元前1300年", event: "盘庚迁殷，商朝稳定发展" },
        { year: "公元前1250年", event: "武丁在位，商朝鼎盛时期" },
        { year: "公元前1046年", event: "周武王伐纣，商朝灭亡" }
      ],
      funFact: "商朝人非常迷信，他们用龟甲和兽骨占卜，并在上面刻字记录——这就是世界上已知最早的成熟文字'甲骨文'！",
      image: "ancient"
    },
    {
      id: "zhou",
      name: "周朝",
      era: "ancient",
      startYear: "公元前1046年",
      endYear: "公元前771年",
      duration: "约275年",
      capital: "镐京（今陕西西安）",
      founder: "周武王",
      lastRuler: "周幽王",
      majorEvents: [
        { year: "公元前1046年", event: "周武王灭商，建立周朝" },
        { year: "公元前841年", event: "国人暴动，周厉王被逐，开启'共和行政'" },
        { year: "公元前771年", event: "犬戎攻破镐京，周幽王被杀，西周灭亡" }
      ],
      funFact: "西周制定了'礼乐制度'，用音乐和礼仪来维护社会秩序。周天子用'九鼎'象征天下九州，这是中国古代非常重要的政治符号！",
      image: "ancient_temple"
    },

    // ===== 春秋战国 =====
    {
      id: "eastern_zhou",
      name: "东周（春秋战国）",
      era: "spring_autumn",
      startYear: "公元前770年",
      endYear: "公元前221年",
      duration: "约549年",
      capital: "洛邑（今河南洛阳）",
      founder: "周平王",
      lastRuler: "周赧王",
      majorEvents: [
        { year: "公元前770年", event: "周平王东迁洛邑，东周开始" },
        { year: "公元前770-476年", event: "春秋时期：齐桓公、晋文公等五霸相继称霸" },
        { year: "公元前475-221年", event: "战国时期：七雄争霸，战火纷飞" },
        { year: "公元前356年", event: "商鞅变法，秦国开始崛起" },
        { year: "公元前260年", event: "长平之战，秦国大败赵国" },
        { year: "公元前221年", event: "秦始皇灭六国，统一中国" }
      ],
      funFact: "春秋战国是'诸子百家'的时代！儒家、道家、法家、墨家等学派争鸣。孔子周游列国传播儒学，老子骑青牛出函谷关留下《道德经》，这些思想至今仍影响着中国人！",
      image: "warriors"
    },

    // ===== 秦汉时期 =====
    {
      id: "qin",
      name: "秦朝",
      era: "qin_han",
      startYear: "公元前221年",
      endYear: "公元前206年",
      duration: "约15年",
      capital: "咸阳（今陕西咸阳）",
      founder: "秦始皇",
      lastRuler: "秦三世（子婴）",
      majorEvents: [
        { year: "公元前221年", event: "秦始皇灭六国，建立中国第一个大一统王朝" },
        { year: "公元前220年", event: "统一度量衡、货币、文字" },
        { year: "公元前215年", event: "蒙恬北击匈奴，修筑万里长城" },
        { year: "公元前213年", event: "焚书坑儒，加强思想控制" },
        { year: "公元前210年", event: "秦始皇病逝于沙丘" },
        { year: "公元前209年", event: "陈胜吴广起义，天下大乱" }
      ],
      funFact: "秦始皇兵马俑被誉为'世界第八大奇迹'！数千个真人大小的陶俑排列成军阵，每个俑的表情、姿态、发型都不相同，展现了秦朝的强大国力。",
      image: "terracotta"
    },
    {
      id: "han",
      name: "汉朝",
      era: "qin_han",
      startYear: "公元前202年",
      endYear: "公元220年",
      duration: "约422年",
      capital: "长安（今陕西西安）→ 洛阳",
      founder: "汉高祖刘邦",
      lastRuler: "汉献帝刘协",
      majorEvents: [
        { year: "公元前202年", event: "刘邦建立汉朝，史称西汉" },
        { year: "公元前141年", event: "汉武帝即位，开创汉武盛世" },
        { year: "公元前138年", event: "张骞出使西域，开辟丝绸之路" },
        { year: "公元8年", event: "王莽篡位，建立新朝（短暂）" },
        { year: "公元25年", event: "刘秀建立东汉，定都洛阳" },
        { year: "公元184年", event: "黄巾起义动摇东汉统治" }
      ],
      funFact: "汉朝人自称'汉族'，说的是'汉语'，穿的服装叫'汉服'！张骞出使西域开辟的丝绸之路，让中国的丝绸、茶叶、瓷器走向世界，也把葡萄、石榴等好东西带回了中国。",
      image: "silkroad"
    },

    // ===== 魏晋南北朝 =====
    {
      id: "three_kingdoms",
      name: "三国时期",
      era: "wei_jin",
      startYear: "公元220年",
      endYear: "公元280年",
      duration: "约60年",
      capital: "魏：洛阳 / 蜀：成都 / 吴：建业（今南京）",
      founder: "曹丕（魏）/ 刘备（蜀）/ 孙权（吴）",
      lastRuler: "司马炎灭吴",
      majorEvents: [
        { year: "公元220年", event: "曹丕称帝，建立曹魏，东汉结束" },
        { year: "公元221年", event: "刘备在成都称帝，建立蜀汉" },
        { year: "公元229年", event: "孙权称帝，建立东吴" },
        { year: "公元263年", event: "曹魏灭蜀汉" },
        { year: "公元280年", event: "西晋灭东吴，三国时代结束" }
      ],
      funFact: "《三国演义》让诸葛亮、关羽、曹操成为中国家喻户晓的人物！但小说和历史不完全一样。真实的诸葛亮是个出色的政治家和发明家（发明木牛流马），关羽被后人尊为'关圣帝君'！",
      image: "warriors"
    },
    {
      id: "jin",
      name: "两晋南北朝",
      era: "wei_jin",
      startYear: "公元265年",
      endYear: "公元589年",
      duration: "约324年",
      capital: "洛阳 → 建康（今南京）",
      founder: "司马炎（西晋）/ 司马睿（东晋）",
      lastRuler: "陈后主（南朝陈）",
      majorEvents: [
        { year: "公元265年", event: "司马炎建立西晋" },
        { year: "公元280年", event: "西晋灭吴，统一中国" },
        { year: "公元311年", event: "永嘉之乱，匈奴攻破洛阳" },
        { year: "公元317年", event: "司马睿建立东晋，衣冠南渡" },
        { year: "公元420年", event: "刘裕建立刘宋，南朝开始" },
        { year: "公元534年", event: "北魏分裂为东魏、西魏" }
      ],
      funFact: "这个时期虽然战乱频繁，但文化却很繁荣！书圣王羲之的《兰亭序》被称为'天下第一行书'，陶渊明开创了田园诗派，顾恺之的绘画影响了后世几千年。",
      image: "classical"
    },

    // ===== 隋唐时期 =====
    {
      id: "sui",
      name: "隋朝",
      era: "sui_tang",
      startYear: "公元581年",
      endYear: "公元618年",
      duration: "约37年",
      capital: "大兴（今陕西西安）",
      founder: "隋文帝杨坚",
      lastRuler: "隋炀帝杨广",
      majorEvents: [
        { year: "公元581年", event: "杨坚建立隋朝，北周灭亡" },
        { year: "公元589年", event: "隋灭陈，统一中国，结束南北朝" },
        { year: "公元605年", event: "隋炀帝开凿大运河" },
        { year: "公元611年", event: "隋炀帝三征高句丽失败" },
        { year: "公元618年", event: "隋炀帝被杀，隋朝灭亡" }
      ],
      funFact: "隋炀帝虽然被后世批评，但他修建的大运河却是一项伟大的工程！这条运河全长约1800公里，连接了黄河和长江，至今仍在使用，是世界上最长的人工运河！",
      image: "canal"
    },
    {
      id: "tang",
      name: "唐朝",
      era: "sui_tang",
      startYear: "公元618年",
      endYear: "公元907年",
      duration: "约289年",
      capital: "长安（今陕西西安）",
      founder: "唐高祖李渊",
      lastRuler: "唐哀帝李柷",
      majorEvents: [
        { year: "公元618年", event: "李渊建立唐朝" },
        { year: "公元626年", event: "玄武门之变，李世民即位，是为唐太宗" },
        { year: "公元627年", event: "贞观之治开启唐朝盛世" },
        { year: "公元640年", event: "文成公主入藏，唐蕃联姻" },
        { year: "公元712年", event: "唐玄宗开元盛世，中国古代最繁荣时期" },
        { year: "公元755年", event: "安史之乱爆发，唐朝由盛转衰" },
        { year: "公元875年", event: "黄巢起义，动摇唐朝统治" },
        { year: "公元907年", event: "朱温称帝，唐朝灭亡" }
      ],
      funFact: "唐朝是中国历史上最开放、最国际化的朝代！长安城里住着来自世界各地的商人、留学生和使者。唐诗是中国文学的瑰宝，李白、杜甫、白居易的诗作流传千古，至今人们还能背诵'床前明月光'！",
      image: "palace"
    },

    // ===== 宋元时期 =====
    {
      id: "song",
      name: "宋朝",
      era: "song_yuan",
      startYear: "公元960年",
      endYear: "公元1279年",
      duration: "约319年",
      capital: "东京开封（今河南开封）→ 临安（今浙江杭州）",
      founder: "宋太祖赵匡胤",
      lastRuler: "宋末帝赵昺",
      majorEvents: [
        { year: "公元960年", event: "赵匡胤陈桥兵变，建立宋朝" },
        { year: "公元960-1127年", event: "北宋时期，经济文化高度繁荣" },
        { year: "公元1069年", event: "王安石变法（熙宁变法）" },
        { year: "公元1127年", event: "靖康之变，金军攻破开封，北宋灭亡" },
        { year: "公元1127年", event: "赵构建立南宋，定都临安" },
        { year: "公元1279年", event: "崖山海战，宋朝灭亡" }
      ],
      funFact: "宋朝虽然军事上较弱，但经济和文化超级发达！北宋的GDP曾占当时世界的60%以上！活字印刷、指南针、火药武器都在宋朝得到广泛应用。《清明上河图》描绘了北宋首都开封的繁华景象。",
      image: "traditional"
    },
    {
      id: "yuan",
      name: "元朝",
      era: "song_yuan",
      startYear: "公元1271年",
      endYear: "公元1368年",
      duration: "约97年",
      capital: "大都（今北京）",
      founder: "元世祖忽必烈",
      lastRuler: "元顺帝妥懽帖睦尔",
      majorEvents: [
        { year: "公元1206年", event: "成吉思汗统一蒙古，建立蒙古帝国" },
        { year: "公元1271年", event: "忽必烈建立元朝" },
        { year: "公元1279年", event: "元灭南宋，统一全中国" },
        { year: "公元1294年", event: "马可·波罗来到中国，见证元朝繁华" },
        { year: "公元1351年", event: "红巾军起义，元朝统治动摇" },
        { year: "公元1368年", event: "朱元璋建立明朝，元朝退出中原" }
      ],
      funFact: "元朝是中国历史上疆域最大的朝代！版图从东海一直延伸到多瑙河！元朝还创造了新的戏剧形式——元杂剧，关汉卿的《窦娥冤》、王实甫的《西厢记》都是经典之作。",
      image: "horse"
    },

    // ===== 明清时期 =====
    {
      id: "ming",
      name: "明朝",
      era: "ming_qing",
      startYear: "公元1368年",
      endYear: "公元1644年",
      duration: "约276年",
      capital: "应天府（今南京）→ 顺天府（今北京）",
      founder: "明太祖朱元璋",
      lastRuler: "崇祯帝朱由检",
      majorEvents: [
        { year: "公元1368年", event: "朱元璋建立明朝，定都南京" },
        { year: "公元1399年", event: "靖难之役，燕王朱棣攻入南京" },
        { year: "公元1405年", event: "郑和下西洋，开始七次伟大航行" },
        { year: "公元1420年", event: "朱棣迁都北京，建造紫禁城" },
        { year: "公元1449年", event: "土木堡之变，明英宗被瓦剌俘虏" },
        { year: "公元1592年", event: "万历援朝战争，抗击日本丰臣秀吉" },
        { year: "公元1644年", event: "李自成攻入北京，崇祯帝自缢，明朝灭亡" }
      ],
      funFact: "郑和下西洋比哥伦布发现美洲早了近90年！郑和的船队有上百艘船，最大的宝船比哥伦布的圣玛利亚号大了几十倍。明朝的《永乐大典》是世界上最大的百科全书，可惜后来大部分都失传了。",
      image: "pagoda"
    },
    {
      id: "qing",
      name: "清朝",
      era: "ming_qing",
      startYear: "公元1636年",
      endYear: "公元1912年",
      duration: "约276年",
      capital: "北京",
      founder: "清太宗皇太极（正式称帝）",
      lastRuler: "宣统帝溥仪",
      majorEvents: [
        { year: "公元1616年", event: "努尔哈赤建立后金，努尔哈赤建国" },
        { year: "公元1636年", event: "皇太极改国号为'清'" },
        { year: "公元1644年", event: "清军入关，定都北京，开始统治中国" },
        { year: "公元1662年", event: "郑成功收复台湾" },
        { year: "公元1689年", event: "康熙帝签订《尼布楚条约》" },
        { year: "公元1792年", event: "乾隆帝在位期间清朝达到鼎盛（康乾盛世）" },
        { year: "公元1840年", event: "鸦片战争爆发，中国开始近代史" },
        { year: "公元1912年", event: "辛亥革命，清朝灭亡，中华民国成立" }
      ],
      funFact: "清朝的康乾盛世持续了约134年，雍正皇帝每天只睡4个小时，工作非常勤奋！乾隆皇帝是个'文艺青年'，他写了4万多首诗，还下令编纂了《四库全书》。但清朝后期由于闭关锁国，逐渐落后于西方列强。",
      image: "imperial"
    }
  ],

  // 重要历史人物
  notableFigures: [
    { name: "秦始皇", dynasty: "秦", role: "中国第一个皇帝", highlight: "统一六国，修筑长城" },
    { name: "汉武帝", dynasty: "汉", role: "西汉第七位皇帝", highlight: "开通丝绸之路，独尊儒术" },
    { name: "唐太宗", dynasty: "唐", role: "唐朝第二位皇帝", highlight: "开创贞观之治" },
    { name: "武则天", dynasty: "唐", role: "中国唯一女皇帝", highlight: "知人善任，重视科举" },
    { name: "宋太祖", dynasty: "宋", role: "宋朝开国皇帝", highlight: "陈桥兵变，黄袍加身" },
    { name: "成吉思汗", dynasty: "元", role: "蒙古帝国创立者", highlight: "统一蒙古，征服欧亚" },
    { name: "朱元璋", dynasty: "明", role: "明朝开国皇帝", highlight: "乞丐逆袭，建立明朝" },
    { name: "康熙帝", dynasty: "清", role: "清朝第四位皇帝", highlight: "在位61年，开创康乾盛世" }
  ],

  // 历史之最
  funFacts: [
    "中国是世界上唯一一个文明没有中断的文明古国",
    "甲骨文是世界上已知最古老的成熟文字系统之一",
    "秦始皇陵兵马俑被称为'世界第八大奇迹'",
    "大运河是世界上最长的人工运河",
    "明朝的郑和下西洋比哥伦布发现美洲早近90年",
    "清朝康乾盛世持续了约134年",
    "北京故宫是世界上现存规模最大、保存最完整的木质结构古建筑群"
  ]
};

// 导出数据
if (typeof module !== 'undefined' && module.exports) {
  module.exports = chineseHistoryData;
}
