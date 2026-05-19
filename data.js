// 中国历史朝代数据 - 增强版
const chineseHistoryData = {
  // 历史时期
  eras: [
    {
      id: "ancient",
      name: "上古时期",
      startYear: "约公元前2070年",
      endYear: "公元前1046年",
      description: "中华文明的曙光，三皇五帝与夏商的传说时代",
      icon: "🏛️",
      color: "#8B4513"
    },
    {
      id: "zhou",
      name: "两周时期",
      startYear: "公元前1046年",
      endYear: "公元前256年",
      description: "礼乐文明，周朝八百年江山",
      icon: "🏺",
      color: "#6B8E23"
    },
    {
      id: "spring_autumn",
      name: "春秋战国",
      startYear: "公元前770年",
      endYear: "公元前221年",
      description: "百家争鸣，群雄逐鹿",
      icon: "⚔️",
      color: "#CD5C5C"
    },
    {
      id: "qin",
      name: "秦朝",
      startYear: "公元前221年",
      endYear: "公元前206年",
      description: "天下一统，秦砖汉瓦",
      icon: "🛡️",
      color: "#2F2F2F"
    },
    {
      id: "han",
      name: "汉朝",
      startYear: "公元前206年",
      endYear: "公元220年",
      description: "汉武盛世，丝绸之路",
      icon: "👑",
      color: "#B8860B"
    },
    {
      id: "three_kingdoms",
      name: "三国两晋",
      startYear: "公元220年",
      endYear: "公元420年",
      description: "三分天下，风流人物",
      icon: "🎋",
      color: "#708090"
    },
    {
      id: "nanbei",
      name: "南北朝",
      startYear: "公元420年",
      endYear: "公元589年",
      description: "乱世分裂，文化交融",
      icon: "🌿",
      color: "#6B8E23"
    },
    {
      id: "sui_tang",
      name: "隋唐时期",
      startYear: "公元581年",
      endYear: "公元907年",
      description: "盛世华章，万国来朝",
      icon: "🌸",
      color: "#C41E3A"
    },
    {
      id: "wudai",
      name: "五代十国",
      startYear: "公元907年",
      endYear: "公元960年",
      description: "五代更迭，十国割据",
      icon: "🎭",
      color: "#8B8682"
    },
    {
      id: "song",
      name: "宋朝",
      startYear: "公元960年",
      endYear: "公元1279年",
      description: "经济繁荣，科技发达",
      icon: "🏮",
      color: "#4682B4"
    },
    {
      id: "yuan",
      name: "元朝",
      startYear: "公元1271年",
      endYear: "公元1368年",
      description: "疆域辽阔，马背天下",
      icon: "🐎",
      color: "#4169E1"
    },
    {
      id: "ming",
      name: "明朝",
      startYear: "公元1368年",
      endYear: "公元1644年",
      description: "郑和下西洋，明风远播",
      icon: "🏯",
      color: "#B22222"
    },
    {
      id: "qing",
      name: "清朝",
      startYear: "公元1636年",
      endYear: "公元1912年",
      description: "康乾盛世，落日余晖",
      icon: "🐉",
      color: "#FFD700"
    }
  ],

  // 朝代详情 - 增强版
  dynasties: [
    // ===== 上古时期 =====
    {
      id: "xia",
      name: "夏朝",
      era: "ancient",
      startYear: "约公元前2070年",
      endYear: "约公元前1600年",
      duration: "约470年",
      capital: "阳城（今河南登封）→ 斟鄩（今河南偃师）",
      founder: "大禹",
      lastRuler: "夏桀",
      famousEmperors: ["大禹", "启", "太康", "少康", "夏桀"],
      majorEvents: [
        { year: "约公元前2070年", event: "大禹治水成功，被禅让为部落联盟首领，建立夏朝", type: "founding" },
        { year: "约公元前2070年", event: "大禹传位于启，结束禅让制，开启世袭制", type: "political" },
        { year: "约公元前1980年", event: "太康继位后沉迷享乐，东夷族后羿趁机夺取政权", type: "rebellion" },
        { year: "约公元前1879年", event: "少康中兴，恢复夏朝统治，史称'少康中兴'", type: "revival" },
        { year: "约公元前1600年", event: "商族首领汤率军伐夏，夏桀兵败，夏朝灭亡", type: "fall" }
      ],
      achievements: ["建立中国第一个世袭制王朝", "创制青铜器", "制定夏历", "大禹治水传说"],
      culture: ["夏历（农历雏形）", "青铜器铸造", "六博棋"],
      funFact: "大禹是中国古代著名的治水英雄，他采用'疏导'的方法成功治理了洪水，三过家门而不入的故事流传千古！据说大禹为了治水，三次路过家门都没进去看看妻子孩子。",
      idiom: "三过家门而不入——形容公而忘私的奉献精神",
      image: "temple"
    },
    {
      id: "shang",
      name: "商朝",
      era: "ancient",
      startYear: "约公元前1600年",
      endYear: "公元前1046年",
      duration: "约554年",
      capital: "亳（今河南商丘）→ 殷（今河南安阳）",
      founder: "商汤",
      lastRuler: "商纣王帝辛",
      famousEmperors: ["商汤", "盘庚", "武丁", "帝辛（纣）"],
      majorEvents: [
        { year: "约公元前1600年", event: "商汤率军伐夏，在鸣条（今河南封丘）击败夏桀，商朝建立", type: "founding" },
        { year: "约公元前1300年", event: "盘庚迁都于殷，商朝政治稳定，进入鼎盛期", type: "political" },
        { year: "约公元前1250年", event: "武丁在位，商朝达到顶峰，武丁妇好率军征战四方", type: "peak" },
        { year: "约公元前1200年", event: "铸造司母戊鼎，重达875公斤，是世界上最大的青铜器", type: "culture" },
        { year: "公元前1046年", event: "周武王姬发在牧野（今河南新乡）大败商军，纣王自焚，商朝灭亡", type: "fall" }
      ],
      achievements: ["甲骨文成熟", "青铜器工艺高峰", "天文历法", "成熟的文字系统"],
      culture: ["甲骨文", "青铜器（后母戊鼎）", "天文历法", "祭祀文化"],
      famousFigures: [
        { name: "妇好", desc: "商王武丁的王后，中国历史记载第一位女将军，曾率军征伐羌方、土方等" },
        { name: "伊尹", desc: "商朝开国功臣，辅佐商汤和四代君主，被尊为'元圣'" }
      ],
      funFact: "商朝人非常迷信，他们用龟甲和兽骨占卜，并在上面刻字记录——这就是世界上已知最早的成熟文字'甲骨文'！考古学家在河南安阳发现了约15万片甲骨，上面记载了大量商朝的政治、经济、文化信息。",
      idiom: "助纣为虐——比喻帮助坏人做坏事。纣王是商朝末代君主，以残暴著称",
      image: "ancient"
    },

    // ===== 两周时期 =====
    {
      id: "western_zhou",
      name: "西周",
      era: "zhou",
      startYear: "公元前1046年",
      endYear: "公元前771年",
      duration: "约275年",
      capital: "镐京（今陕西西安）",
      founder: "周武王姬发",
      lastRuler: "周幽王姬宫湦",
      famousEmperors: ["周武王", "周成王", "周康王", "周厉王", "周幽王"],
      majorEvents: [
        { year: "公元前1046年", event: "周武王伐纣，在牧野大败商军，建立周朝", type: "founding" },
        { year: "公元前1042年", event: "周公旦辅政，制礼作乐，建立宗法制度", type: "political" },
        { year: "公元前841年", event: "国人暴动，周厉王出逃，召公、周公执政，史称'共和行政'", type: "rebellion" },
        { year: "公元前771年", event: "犬戎攻破镐京，周幽王被杀，西周灭亡", type: "fall" }
      ],
      achievements: ["礼乐制度", "分封制", "宗法制", "井田制"],
      culture: ["诗经（部分）", "礼乐制度", "青铜器铭文"],
      funFact: "西周制定了'礼乐制度'，用音乐和礼仪来维护社会秩序。周天子用'九鼎'象征天下九州，这是中国古代非常重要的政治符号！当时有句话叫'问鼎中原'，意思是询问九鼎的情况，后来演变成争夺天下的意思。",
      idiom: "问鼎中原——比喻有野心夺取天下",
      image: "ancient_temple"
    },
    {
      id: "eastern_zhou",
      name: "东周（春秋）",
      era: "spring_autumn",
      startYear: "公元前770年",
      endYear: "公元前476年",
      duration: "约294年",
      capital: "洛邑（今河南洛阳）",
      founder: "周平王姬宜臼",
      lastRuler: "周敬王姬丐",
      majorEvents: [
        { year: "公元前770年", event: "周平王东迁洛邑，东周开始", type: "founding" },
        { year: "公元前685年", event: "齐桓公任用管仲为相，进行改革，成为春秋首霸", type: "hegemon" },
        { year: "公元前632年", event: "晋文公重耳称霸，城濮之战大败楚国", type: "hegemon" },
        { year: "公元前606年", event: "楚庄王伐陆浑之戎，陈兵周郊，问九鼎轻重", type: "hegemon" },
        { year: "公元前494年", event: "吴王夫差大败越王勾践，勾践卧薪尝胆", type: "war" },
        { year: "公元前473年", event: "越王勾践灭吴，迁都琅琊，成为春秋最后一位霸主", type: "hegemon" }
      ],
      achievements: ["春秋五霸", "诸子百家兴起", "铁器使用", "牛耕推广"],
      culture: ["诗经", "《春秋》", "诸子百家思想萌芽"],
      funFact: "春秋时期有五个强大的诸侯国轮流称霸，被称为'春秋五霸'：齐桓公、晋文公、楚庄王、吴王夫差、越王勾践。其中齐桓公最早称霸，有'九合诸侯，一匡天下'的美名！",
      idiom: "卧薪尝胆——形容人刻苦自励、发愤图强。越王勾践被吴国打败后，睡柴草、舔苦胆，十年后终于灭吴报仇",
      image: "warriors"
    },
    {
      id: "warring_states",
      name: "战国",
      era: "spring_autumn",
      startYear: "公元前475年",
      endYear: "公元前221年",
      duration: "约254年",
      capital: "七国各自定都",
      majorEvents: [
        { year: "公元前475年", event: "战国时期开始，七雄并立：齐、楚、燕、韩、赵、魏、秦", type: "era_start" },
        { year: "公元前356年", event: "商鞅在秦国变法，奖励耕战，秦国开始崛起", type: "reform" },
        { year: "公元前341年", event: "马陵之战，孙膑用减灶计大败魏军", type: "war" },
        { year: "公元前318年", event: "苏秦合纵六国，联手抗秦", type: "diplomacy" },
        { year: "公元前260年", event: "长平之战，秦国大败赵国，坑杀赵军四十万", type: "war" },
        { year: "公元前257年", event: "毛遂自荐，说服楚王合纵抗秦", type: "diplomacy" },
        { year: "公元前247年", event: "秦王政即位，开始统一六国的进程", type: "political" },
        { year: "公元前221年", event: "秦始皇灭齐，统一六国，建立秦朝", type: "unification" }
      ],
      achievements: ["商鞅变法", "都江堰水利工程", "诸子百家成熟", "铁器普及"],
      culture: ["《孙子兵法》", "《道德经》", "《庄子》", "《孟子》"],
      philosophers: [
        { name: "孔子", school: "儒家", desc: "开创儒家学派，主张'仁'和'礼'" },
        { name: "老子", school: "道家", desc: "道家学派创始人，著《道德经》" },
        { name: "墨子", school: "墨家", desc: "主张兼爱、非攻，开发了军事防御技术" },
        { name: "孟子", school: "儒家", desc: "提出'民为贵，社稷次之，君为轻'" },
        { name: "庄子", school: "道家", desc: "追求精神自由，著《逍遥游》" },
        { name: "荀子", school: "儒家", desc: "提出'性恶论'，强调礼法并用" },
        { name: "韩非子", school: "法家", desc: "集法家思想之大成，主张法治" }
      ],
      funFact: "战国时期有个著名的'纸上谈兵'故事：赵国将军赵括从小读兵书，谈起兵法头头是道，但在长平之战中只会照搬兵书，结果大败，四十万赵军被坑杀。这个故事告诉我们，理论要和实践结合！",
      idiom: "纸上谈兵——形容空谈理论，不切实际。主角是赵括",
      image: "warriors"
    },

    // ===== 秦朝 =====
    {
      id: "qin",
      name: "秦朝",
      era: "qin",
      startYear: "公元前221年",
      endYear: "公元前206年",
      duration: "约15年",
      capital: "咸阳（今陕西咸阳）",
      founder: "秦始皇嬴政",
      lastRuler: "秦王子婴",
      famousEmperors: ["秦始皇嬴政", "秦二世胡亥"],
      majorEvents: [
        { year: "公元前247年", event: "嬴政继位为秦王", type: "political" },
        { year: "公元前238年", event: "嬴政亲政，平定嫪毐叛乱", type: "political" },
        { year: "公元前230年", event: "秦灭韩，开始统一六国", type: "war" },
        { year: "公元前228年", event: "秦灭赵", type: "war" },
        { year: "公元前225年", event: "秦灭魏", type: "war" },
        { year: "公元前223年", event: "秦灭楚", type: "war" },
        { year: "公元前222年", event: "秦灭燕、代", type: "war" },
        { year: "公元前221年", event: "秦灭齐，统一六国，秦始皇建立中国第一个大一统王朝", type: "unification" },
        { year: "公元前220年", event: "统一度量衡、货币、文字（小篆）", type: "reform" },
        { year: "公元前215年", event: "蒙恬率军北击匈奴，收复河套地区", type: "war" },
        { year: "公元前214年", event: "修筑万里长城，连接秦、赵、燕旧长城", type: "construction" },
        { year: "公元前213年", event: "焚书坑儒，加强思想控制", type: "political" },
        { year: "公元前210年", event: "秦始皇病逝于沙丘，享年49岁", type: "death" },
        { year: "公元前209年", event: "陈胜、吴广在大泽乡起义，'王侯将相，宁有种乎'", type: "rebellion" },
        { year: "公元前207年", event: "巨鹿之战，项羽大败秦军", type: "war" },
        { year: "公元前206年", event: "刘邦攻入咸阳，秦朝灭亡", type: "fall" }
      ],
      achievements: ["统一六国", "统一文字货币度量衡", "修筑长城", "灵渠", "郡县制"],
      culture: ["小篆", "隶书萌芽", "秦陵兵马俑", "秦直道"],
      famousFigures: [
        { name: "李斯", desc: "秦朝丞相，辅助秦始皇统一六国，统一文字小篆" },
        { name: "蒙恬", desc: "秦朝名将，北击匈奴，修筑长城，开发西北" },
        { name: "赵高", desc: "秦朝宦官，指鹿为马的典故主角" }
      ],
      funFact: "秦始皇兵马俑被誉为'世界第八大奇迹'！1974年被陕西农民打井时发现。数千个真人大小的陶俑排列成军阵，每个俑的表情、姿态、发型都不相同，甚至鞋底的纹路都有区别！据说每个陶俑都是按照真实士兵的样子制作的。",
      idiom: "指鹿为马——比喻故意颠倒黑白，混淆是非。宦官赵高为了测试大臣们的态度，献给秦二世一只鹿说是马",
      image: "terracotta"
    },

    // ===== 汉朝 =====
    {
      id: "western_han",
      name: "西汉",
      era: "han",
      startYear: "公元前202年",
      endYear: "公元8年",
      duration: "约210年",
      capital: "长安（今陕西西安）",
      founder: "汉高祖刘邦",
      lastRuler: "孺子婴",
      famousEmperors: ["汉高祖刘邦", "汉文帝刘恒", "汉景帝刘启", "汉武帝刘彻", "汉宣帝刘询"],
      majorEvents: [
        { year: "公元前206年", event: "刘邦被项羽封为汉王，占据巴蜀汉中", type: "political" },
        { year: "公元前202年", event: "刘邦在垓下之战大败项羽，建立汉朝", type: "founding" },
        { year: "公元前200年", event: "白登之围，刘邦被匈奴围困七天七夜", type: "war" },
        { year: "公元前196年", event: "刘邦杀韩信、彭越、英布等异姓王", type: "political" },
        { year: "公元前180年", event: "吕后去世，周勃、陈平平定诸吕之乱", type: "political" },
        { year: "公元前157年", event: "汉景帝时期，七国之乱被平定", type: "war" },
        { year: "公元前141年", event: "汉武帝即位，开创汉武盛世", type: "political" },
        { year: "公元前138年", event: "张骞第一次出使西域，开辟丝绸之路", type: "diplomacy" },
        { year: "公元前134年", event: "汉武帝采纳董仲舒建议，'罢黜百家，独尊儒术'", type: "cultural" },
        { year: "公元前119年", event: "卫青、霍去病北击匈奴，取得决定性胜利", type: "war" },
        { year: "公元前60年", event: "设置西域都护府，新疆正式纳入中国版图", type: "political" },
        { year: "公元8年", event: "王莽篡位，建立新朝，西汉灭亡", type: "fall" }
      ],
      achievements: ["丝绸之路", "独尊儒术", "推恩令", "盐铁官营", "货币改革"],
      culture: ["汉赋", "史记", "《汉书》", "张衡地动仪"],
      famousFigures: [
        { name: "张骞", desc: "丝绸之路开拓者，出使西域13年，带回葡萄、石榴等物种" },
        { name: "卫青", desc: "汉武帝时期名将，七击匈奴，收复河套" },
        { name: "霍去病", desc: "天才少年将军，'匈奴未灭，无以家为'的名言" },
        { name: "司马迁", desc: "《史记》作者，'史家之绝唱，无韵之离骚'" },
        { name: "苏武", desc: "出使匈奴，被扣留19年，北海牧羊不失气节" }
      ],
      funFact: "汉朝人自称'汉族'，说的是'汉语'，穿的服装叫'汉服'！张骞出使西域开辟的丝绸之路，让中国的丝绸、茶叶、瓷器走向世界，也把葡萄、石榴、胡萝卜等好东西带回了中国。著名探险家玄奘取经走的就是这条路哦！",
      idiom: "鸿雁传书——比喻书信往来。源于苏武被扣匈奴后，雁足传书的故事",
      image: "silkroad"
    },
    {
      id: "eastern_han",
      name: "东汉",
      era: "han",
      startYear: "公元25年",
      endYear: "公元220年",
      duration: "约195年",
      capital: "洛阳",
      founder: "汉光武帝刘秀",
      lastRuler: "汉献帝刘协",
      famousEmperors: ["汉光武帝刘秀", "汉明帝刘庄", "汉章帝刘炟", "汉桓帝", "汉灵帝"],
      majorEvents: [
        { year: "公元25年", event: "刘秀在河北鄗城称帝，建立东汉", type: "founding" },
        { year: "公元36年", event: "刘秀统一全国，光武中兴", type: "political" },
        { year: "公元64年", event: "汉明帝遣使者赴西域求佛，佛教开始在中国传播", type: "cultural" },
        { year: "公元73年", event: "班超出使西域，恢复东汉对西域的控制", type: "diplomacy" },
        { year: "公元89年", event: "窦宪大破北匈奴，勒石燕然山", type: "war" },
        { year: "公元105年", event: "蔡伦改进造纸术，纸张开始普及", type: "technology" },
        { year: "公元132年", event: "张衡发明地动仪，世界上第一台地震仪器", type: "technology" },
        { year: "公元166年", event: "大秦（罗马）使臣首次来华", type: "diplomacy" },
        { year: "公元184年", event: "黄巾起义爆发，天下大乱", type: "rebellion" },
        { year: "公元189年", event: "董卓进京，东汉名存实亡", type: "political" },
        { year: "公元200年", event: "官渡之战，曹操大败袁绍", type: "war" },
        { year: "公元208年", event: "赤壁之战，孙权、刘备联军大败曹操", type: "war" },
        { year: "公元220年", event: "曹丕称帝，东汉灭亡，三国时代开始", type: "fall" }
      ],
      achievements: ["光武中兴", "班超出使西域", "蔡伦造纸", "张衡地动仪", "佛教传入"],
      culture: ["《说文解字》", "佛教传入", "画像砖", "汉隶书法"],
      famousFigures: [
        { name: "刘秀", desc: "东汉开国皇帝，被称为'位面之子'，以少胜多建立东汉" },
        { name: "班超", desc: "投笔从戎，出使西域，恢复东汉对西域的控制'" },
        { name: "蔡伦", desc: "改进造纸术，被尊为'纸圣'" },
        { name: "张衡", desc: "发明地动仪和浑天仪，是伟大的科学家" },
        { name: "华佗", desc: "神医，发明麻沸散，创编五禽戏" }
      ],
      funFact: "东汉末年有个'官渡之战'，曹操以少胜多打败了袁绍。当时曹操只有两万人，袁绍有十万大军！曹操在袁绍军营里发现了许多部下写给袁绍的信件，按理说这是通敌的证据，但曹操当众烧掉了，说'当绍之强，孤亦不能自保，况他人乎'。这份胸襟真是了不起！",
      idiom: "投笔从戎——比喻放弃文职投身军旅。班超年轻时替官府抄书，后投笔感叹'大丈夫无他志略，犹当效傅介子、张骞立功异域'",
      image: "silkroad"
    },

    // ===== 三国两晋 =====
    {
      id: "three_kingdoms",
      name: "三国时期",
      era: "three_kingdoms",
      startYear: "公元220年",
      endYear: "公元280年",
      duration: "约60年",
      capital: "魏：洛阳 / 蜀：成都 / 吴：建业（今南京）",
      majorEvents: [
        { year: "公元220年", event: "曹丕逼迫汉献帝禅让，建立曹魏，东汉结束", type: "founding" },
        { year: "公元221年", event: "刘备在成都称帝，建立蜀汉", type: "founding" },
        { year: "公元222年", event: "夷陵之战，刘备被陆逊击败，蜀汉元气大伤", type: "war" },
        { year: "公元229年", event: "孙权称帝，建立东吴", type: "founding" },
        { year: "公元228年", event: "诸葛亮第一次北伐，失街亭，斩马谡", type: "war" },
        { year: "公元231年", event: "诸葛亮发明木牛流马运送军粮", type: "technology" },
        { year: "公元234年", event: "诸葛亮病逝五丈原，享年54岁", type: "death" },
        { year: "公元249年", event: "司马懿发动高平陵之变，控制曹魏大权", type: "political" },
        { year: "公元263年", event: "曹魏灭蜀汉，刘禅投降", type: "war" },
        { year: "公元265年", event: "司马炎建立西晋，曹魏灭亡", type: "founding" },
        { year: "公元280年", event: "西晋灭东吴，三国时代结束", type: "unification" }
      ],
      achievements: ["蜀汉诸葛亮北伐", "曹魏九品中正制", "东吴开发江南"],
      culture: ["建安文学", "竹林七贤", "书法艺术"],
      famousFigures: [
        { name: "曹操", desc: "魏武帝，'治世之能臣，乱世之奸雄'，也是著名诗人" },
        { name: "刘备", desc: "蜀汉昭烈帝，以仁德著称，三顾茅庐请诸葛亮" },
        { name: "孙权", desc: "东吴大帝，'生子当如孙仲谋'" },
        { name: "诸葛亮", desc: "蜀汉丞相，足智多谋，鞠躬尽瘁死而后已" },
        { name: "关羽", desc: "武圣，忠义代表'，千里走单骑'" },
        { name: "周瑜", desc: "东吴名将，赤壁之战主帅哥'，曲有误，周郎顾'" }
      ],
      funFact: "《三国演义》说诸葛亮'草船借箭'是向曹操'借'了十万支箭，但历史上这是孙权干的！还有'温酒斩华雄'，历史上是孙坚杀的华雄。真实的诸葛亮是个出色的政治家和发明家，他发明了木牛流马运送军粮，还创造了'诸葛连弩'！",
      idiom: "三顾茅庐——比喻真诚地一再邀请。刘备三次去请诸葛亮出山",
      image: "warriors"
    },
    {
      id: "western_jin",
      name: "西晋",
      era: "three_kingdoms",
      startYear: "公元265年",
      endYear: "公元316年",
      duration: "约51年",
      capital: "洛阳",
      founder: "晋武帝司马炎",
      lastRuler: "晋愍帝司马邺",
      majorEvents: [
        { year: "公元265年", event: "司马炎逼迫魏元帝禅让，建立西晋", type: "founding" },
        { year: "公元280年", event: "西晋灭东吴，统一全国", type: "unification" },
        { year: "公元290年", event: "晋武帝去世，八王之乱开始", type: "political" },
        { year: "公元291年", event: "贾南风专权，八王之乱持续16年", type: "political" },
        { year: "公元311年", event: "永嘉之乱，匈奴攻破洛阳，杀死太子司马邺", type: "war" },
        { year: "公元316年", event: "刘曜攻破长安，俘虏晋愍帝，西晋灭亡", type: "fall" }
      ],
      funFact: "西晋有个'何不食肉糜'的典故。有一年发生饥荒，百姓没有粮食吃，只能吃草根、观音土。晋惠帝听说后问：'他们没有米饭吃，为什么不喝肉粥呢？'这个人人都知道的笑话，说明了当政者的无知！",
      idiom: "洛阳纸贵——形容著作有价值，流传很广。左思写出《三都赋》后，洛阳人争相抄写，导致纸张价格上涨",
      image: "classical"
    },
    {
      id: "eastern_jin",
      name: "东晋",
      era: "three_kingdoms",
      startYear: "公元317年",
      endYear: "公元420年",
      duration: "约103年",
      capital: "建康（今南京）",
      founder: "晋元帝司马睿",
      majorEvents: [
        { year: "公元317年", event: "司马睿在建康称帝，建立东晋，'衣冠南渡'", type: "founding" },
        { year: "公元383年", event: "淝水之战，东晋以少胜多大败前秦", type: "war" },
        { year: "公元399年", event: "孙恩起义，东晋统治动摇", type: "rebellion" },
        { year: "公元420年", event: "刘裕代晋称帝，建立刘宋，东晋灭亡", type: "fall" }
      ],
      achievements: ["淝水之战以少胜多", "书法艺术高峰", "玄学兴起"],
      culture: ["王羲之《兰亭序》", "陶渊明田园诗", "《桃花源记》"],
      famousFigures: [
        { name: "王羲之", desc: "书圣，《兰亭序》被称为'天下第一行书'" },
        { name: "陶渊明", desc: "田园诗派创始人，'采菊东篱下，悠然见南山'" },
        { name: "谢安", desc: "淝水之战的总指挥，'东山再起'的典故" }
      ],
      funFact: "东晋书法家王羲之的《兰亭序》被称为'天下第一行书'！传说王羲之在微醉时写下这篇序文，后来再写都达不到这个水平了。现在我们看到的是唐代冯承素的摹本，真迹据说被唐太宗带进了昭陵。",
      idiom: "东山再起——比喻失势后重新恢复地位。谢安隐居东山多年，后被重新启用指挥淝水之战",
      image: "classical"
    },

    // ===== 南北朝 =====
    {
      id: "nanbei",
      name: "南北朝",
      era: "nanbei",
      startYear: "公元420年",
      endYear: "公元589年",
      duration: "约169年",
      capital: "南北对峙",
      majorEvents: [
        { year: "公元420年", event: "刘裕代晋称帝，建立刘宋，南朝开始", type: "founding" },
        { year: "公元439年", event: "北魏统一北方，北朝开始", type: "unification" },
        { year: "公元479年", event: "萧道成代宋称帝，建立南齐", type: "political" },
        { year: "公元502年", event: "萧衍代齐称帝，建立梁朝", type: "political" },
        { year: "公元534年", event: "北魏分裂为东魏和西魏", type: "political" },
        { year: "公元550年", event: "高洋代东魏称帝，建立北齐", type: "political" },
        { year: "公元557年", event: "宇文觉代西魏称帝，建立北周", type: "political" },
        { year: "公元577年", event: "北周灭北齐，统一北方", type: "unification" },
        { year: "公元581年", event: "杨坚代北周称帝，建立隋朝", type: "founding" },
        { year: "公元589年", event: "隋灭陈，南北朝结束", type: "unification" }
      ],
      achievements: ["佛教广泛传播", "北方民族融合", "均田制", "科举制度萌芽"],
      culture: ["云冈石窟", "龙门石窟", "《文心雕龙》", "《神灭论》"],
      famousFigures: [
        { name: "祖冲之", desc: "南北朝科学家，将圆周率精确到小数点后7位" },
        { name: "范缜", desc: "著《神灭论》，反对佛教迷信" },
        { name: "刘勰", desc: "文学理论家，著《文心雕龙》" },
        { name: "谢灵运", desc: "山水诗派创始人，'天下才有一石，曹子建独占八斗'" }
      ],
      funFact: "南北朝时期有个'木兰从军'的故事！花木兰女扮男装替父从军，在军营里十二年都没被发现是女儿身。不过这个故事最早记载在《木兰辞》里，主人公到底是不是真实存在的，历史学家还在争论呢！",
      idiom: "草木皆兵——形容人在极度惊恐时，一点小事就感到害怕。前秦苻坚在淝水之战前夕，看到东晋军队整齐就说'这是劲敌'",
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
      famousEmperors: ["隋文帝杨坚", "隋炀帝杨广"],
      majorEvents: [
        { year: "公元581年", event: "杨坚代北周称帝，建立隋朝", type: "founding" },
        { year: "公元587年", event: "隋灭后梁", type: "war" },
        { year: "公元589年", event: "隋灭陈，统一中国，结束三百多年分裂", type: "unification" },
        { year: "公元593年", event: "隋炀帝下令修建仁寿宫", type: "construction" },
        { year: "公元605年", event: "隋炀帝迁都洛阳，开凿大运河", type: "construction" },
        { year: "公元605年", event: "隋炀帝建造龙舟，开始巡游江都", type: "political" },
        { year: "公元611年", event: "隋炀帝一征高句丽，起义爆发", type: "war" },
        { year: "公元613年", event: "隋炀帝三征高句丽，国内动荡", type: "war" },
        { year: "公元618年", event: "宇文化及在江都弑杀隋炀帝，隋朝灭亡", type: "fall" }
      ],
      achievements: ["统一中国", "开凿大运河", "创立科举制", "营建东都洛阳"],
      culture: ["赵州桥", "雕版印刷术发明", "隋炀帝开凿运河"],
      famousFigures: [
        { name: "杨坚", desc: "隋朝开国皇帝，统一分裂三百年的中国" },
        { name: "杨广", desc: "隋炀帝，修建大运河，但过度使用民力导致亡国" },
        { name: "高颎", desc: "隋朝重臣，辅佐文帝统一天下" }
      ],
      funFact: "隋炀帝虽然被后世批评，但他修建的大运河却是一项伟大的工程！这条运河全长约1800公里，连接了黄河和长江，至今仍在使用。唐代诗人皮日休写道：'尽道隋亡为此河，至今千里赖通波。'承认这条河的功绩！",
      idiom: "罄竹难书——形容罪行多到写不完。隋炀帝的罪行多得把竹子都写光了也写不完",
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
      famousEmperors: ["唐高祖李渊", "唐太宗李世民", "唐高宗李治", "武则天", "唐玄宗李隆基", "唐宣宗李忱"],
      majorEvents: [
        { year: "公元617年", event: "李渊在太原起兵，攻入长安", type: "founding" },
        { year: "公元618年", event: "李渊称帝，建立唐朝", type: "founding" },
        { year: "公元626年", event: "玄武门之变，秦王李世民杀死太子李建成，登基为帝", type: "political" },
        { year: "公元627年", event: "唐太宗开创'贞观之治'", type: "political" },
        { year: "公元640年", event: "文成公主入藏，与吐蕃松赞干布和亲", type: "diplomacy" },
        { year: "公元645年", event: "玄奘西行取经归来", type: "cultural" },
        { year: "公元649年", event: "唐太宗去世，高宗李治即位", type: "political" },
        { year: "公元690年", event: "武则天称帝，成为中国历史上唯一的女皇帝", type: "political" },
        { year: "公元705年", event: "神龙政变，武则天退位，唐中宗复位", type: "political" },
        { year: "公元712年", event: "唐玄宗李隆基即位，开创'开元盛世'", type: "political" },
        { year: "公元755年", event: "安史之乱爆发，安禄山在范阳起兵", type: "rebellion" },
        { year: "公元756年", event: "马嵬坡之变，杨贵妃被逼死", type: "political" },
        { year: "公元763年", event: "安史之乱结束，唐朝由盛转衰", type: "war" },
        { year: "公元875年", event: "黄巢起义爆发", type: "rebellion" },
        { year: "公元907年", event: "朱温逼迫唐哀帝禅位，唐朝灭亡", type: "fall" }
      ],
      achievements: ["贞观之治", "开元盛世", "科举制度完善", "均田制", "丝绸之路繁荣"],
      culture: ["唐诗", "佛教宗派创立", "书法艺术", "绘画艺术", "音乐舞蹈"],
      famousFigures: [
        { name: "李世民", desc: "唐太宗，开创贞观之治，被尊称'天可汗'" },
        { name: "武则天", desc: "中国历史上唯一的女皇帝，知人善任" },
        { name: "玄奘", desc: "西行取经，历时17年，著《大唐西域记》" },
        { name: "李白", desc: "诗仙，'君不见黄河之水天上来'" },
        { name: "杜甫", desc: "诗圣，'朱门酒肉臭，路有冻死骨'" },
        { name: "白居易", desc: "诗王，作品通俗易懂，'离离原上草'" },
        { name: "颜真卿", desc: "楷书大家，创立颜体" },
        { name: "孙思邈", desc: "药王，著《千金方》" }
      ],
      funFact: "唐朝是中国历史上最开放、最国际化的朝代！长安城人口超过百万，来自世界各地的商人、留学生和使者汇聚于此。唐诗是中国文学的瑰宝，据说李白小时候看到一位老太太把铁杵磨成针，悟出了'只要功夫深，铁杵磨成针'的道理！",
      idiom: "开元盛世——比喻繁荣兴盛的时代。唐玄宗开元年间，中国成为世界上最强大的国家",
      image: "palace"
    },

    // ===== 五代十国 =====
    {
      id: "wudai",
      name: "五代十国",
      era: "wudai",
      startYear: "公元907年",
      endYear: "公元960年",
      duration: "约53年",
      majorEvents: [
        { year: "公元907年", event: "朱温建立后梁，唐朝灭亡，五代开始", type: "founding" },
        { year: "公元923年", event: "李存勖建立后唐，灭后梁", type: "founding" },
        { year: "公元936年", event: "石敬瑭建立后晋，引契丹灭后唐", type: "founding" },
        { year: "公元947年", event: "刘知远建立后汉", type: "founding" },
        { year: "公元951年", event: "郭威建立后周", type: "founding" },
        { year: "公元954年", event: "柴荣继位后周皇帝，进行改革", type: "political" },
        { year: "公元960年", event: "陈桥兵变，赵匡胤建立宋朝，五代结束", type: "founding" }
      ],
      funFact: "五代十国有个'儿皇帝'石敬瑭，为了当皇帝把燕云十六州（今北京、天津、河北、山西北部）送给了契丹，还认契丹皇帝当'父皇帝'，自己当'儿皇帝'，这事被后人骂了一千多年！",
      idiom: "黄袍加身——比喻被拥立为帝。赵匡胤在陈桥驿被士兵拥立，黄袍加身当了皇帝",
      image: "horse"
    },

    // ===== 宋朝 =====
    {
      id: "northern_song",
      name: "北宋",
      era: "song",
      startYear: "公元960年",
      endYear: "公元1127年",
      duration: "约167年",
      capital: "东京开封（今河南开封）",
      founder: "宋太祖赵匡胤",
      lastRuler: "宋钦宗赵桓",
      famousEmperors: ["宋太祖赵匡胤", "宋太宗赵光义", "宋真宗赵恒", "宋仁宗赵祯", "宋神宗赵顼", "宋徽宗赵佶"],
      majorEvents: [
        { year: "公元960年", event: "陈桥兵变，赵匡胤黄袍加身，建立宋朝", type: "founding" },
        { year: "公元960年", event: "杯酒释兵权，赵匡胤解除武将兵权", type: "political" },
        { year: "公元976年", event: "赵匡胤去世，其弟赵光义继位（疑点重重）", type: "political" },
        { year: "公元997年", event: "宋真宗与辽签订澶渊之盟", type: "diplomacy" },
        { year: "公元1004年", event: "辽宋澶渊之战，签订和平条约", type: "war" },
        { year: "公元1069年", event: "王安石变法开始", type: "reform" },
        { year: "公元1086年", event: "司马光废除新法，史称'元祐更化'", type: "political" },
        { year: "公元1100年", event: "宋徽宗即位，书画艺术达到高峰", type: "political" },
        { year: "公元1115年", event: "完颜阿骨打建立金朝", type: "political" },
        { year: "公元1120年", event: "宋金联合灭辽，史称'海上之盟'", type: "diplomacy" },
        { year: "公元1125年", event: "金灭辽后南侵北宋", type: "war" },
        { year: "公元1127年", event: "靖康之变，金军攻破开封，俘虏徽钦二帝，北宋灭亡", type: "fall" }
      ],
      achievements: ["活字印刷术", "指南针", "火药武器广泛应用", "儒家理学形成", "文人画兴起"],
      culture: ["宋词", "文人画", "瓷器（五大名窑）", "《清明上河图》", "《资治通鉴》"],
      famousFigures: [
        { name: "赵匡胤", desc: "宋太祖，建立宋朝，'黄袍加身''杯酒释兵权'" },
        { name: "王安石", desc: "改革家，进行变法试图富国强兵" },
        { name: "司马光", desc: "史学家，著《资治通鉴》" },
        { name: "苏轼", desc: "文豪，诗词书画无一不精，'大江东去'" },
        { name: "沈括", desc: "科学家，著《梦溪笔谈》，被誉为'中国科学史上的坐标'" },
        { name: "毕昇", desc: "发明活字印刷术" }
      ],
      funFact: "宋朝虽然军事上较弱，但经济和文化超级发达！北宋的GDP曾占当时世界的60%以上！《清明上河图》描绘了北宋首都开封的繁华景象，图中可以看到虹桥上人来人往，酒楼茶肆林立，还有一家'赵太丞家'的医馆呢！",
      idiom: "杯酒释兵权——比喻用温和手段解除将领兵权。赵匡胤请将领们喝酒，然后说要他们交出兵权以保富贵",
      image: "traditional"
    },
    {
      id: "southern_song",
      name: "南宋",
      era: "song",
      startYear: "公元1127年",
      endYear: "公元1279年",
      duration: "约152年",
      capital: "临安（今浙江杭州）",
      founder: "宋高宗赵构",
      lastRuler: "宋末帝赵昺",
      majorEvents: [
        { year: "公元1127年", event: "赵构在应天府称帝，建立南宋", type: "founding" },
        { year: "公元1129年", event: "金军南下，赵构逃到临安", type: "war" },
        { year: "公元1130年", event: "韩世忠在黄天荡大败金军", type: "war" },
        { year: "公元1140年", event: "岳飞北伐，郾城大捷", type: "war" },
        { year: "公元1141年", event: "宋金签订绍兴和议，岳飞被秦桧以'莫须有'罪名杀害", type: "political" },
        { year: "公元1164年", event: "宋孝宗北伐，符离之溃", type: "war" },
        { year: "公元1206年", event: "韩侂胄北伐，失败", type: "war" },
        { year: "公元1234年", event: "宋蒙联合灭金", type: "war" },
        { year: "公元1259年", event: "钓鱼城之战，蒙古大汗蒙哥战死", type: "war" },
        { year: "公元1274年", event: "贾似道专权，宋度宗去世", type: "political" },
        { year: "公元1276年", event: "元军攻破临安，宋恭帝投降", type: "fall" },
        { year: "公元1279年", event: "崖山海战，陆秀夫背少帝投海，南宋灭亡", type: "fall" }
      ],
      achievements: ["经济重心南移完成", "海外贸易发达", "理学成熟", "文人画高峰"],
      culture: ["宋词", "朱熹理学", "永乐大典编纂（部分）"],
      famousFigures: [
        { name: "岳飞", desc: "抗金名将，'精忠报国'，郾城大捷，被秦桧害死" },
        { name: "文天祥", desc: "抗元名臣，'人生自古谁无死，留取丹心照汗青'" },
        { name: "陆游", desc: "爱国诗人，'王师北定中原日，家祭无忘告乃翁'" },
        { name: "辛弃疾", desc: "豪放派词人，'醉里挑灯看剑'" },
        { name: "朱熹", desc: "理学家，集理学之大成" }
      ],
      funFact: "南宋末年有个'崖山海战'，宋军全军覆没。宰相陆秀夫背着年仅8岁的小皇帝跳海殉国，据说随行十多万军民也相继投海殉国。文天祥被俘后写了《正气歌》，'人生自古谁无死，留取丹心照汗青'成为千古名句！",
      idiom: "精忠报国——形容非常忠诚地报效国家。岳飞母亲在他背上刺了这四个字",
      image: "traditional"
    },

    // ===== 元朝 =====
    {
      id: "yuan",
      name: "元朝",
      era: "yuan",
      startYear: "公元1271年",
      endYear: "公元1368年",
      duration: "约97年",
      capital: "大都（今北京）",
      founder: "元世祖忽必烈",
      lastRuler: "元顺帝妥懽帖睦尔",
      famousEmperors: ["元世祖忽必烈", "元成宗铁穆耳", "元武宗海山", "元仁宗爱育黎拔力八达"],
      majorEvents: [
        { year: "公元1206年", event: "铁木真统一蒙古各部，被尊为'成吉思汗'", type: "founding" },
        { year: "公元1215年", event: "蒙古攻破金朝中都（今北京）", type: "war" },
        { year: "公元1234年", event: "蒙古联合南宋灭金", type: "war" },
        { year: "公元1253年", event: "忽必烈灭大理", type: "war" },
        { year: "公元1271年", event: "忽必烈建立元朝", type: "founding" },
        { year: "公元1274年", event: "元军第一次东征日本（文永之役）", type: "war" },
        { year: "公元1279年", event: "崖山海战，元灭南宋，统一全中国", type: "unification" },
        { year: "公元1294年", event: "马可·波罗抵达中国，游历17年", type: "cultural" },
        { year: "公元1295年", event: "元成宗时期，与伊尔汗国合作编纂《史集》", type: "cultural" },
        { year: "公元1325年", event: "元泰定帝时期，农民起义不断", type: "rebellion" },
        { year: "公元1351年", event: "红巾军起义，刘福通等人起兵反元", type: "rebellion" },
        { year: "公元1368年", event: "朱元璋建立明朝，元顺帝北逃，元朝结束", type: "fall" }
      ],
      achievements: ["疆域最大", "行省制度", "元曲繁荣", "对外交流频繁"],
      culture: ["元杂剧", "赵孟頫书法", "黄道婆纺织术"],
      famousFigures: [
        { name: "成吉思汗", desc: "蒙古帝国创立者，'一代天骄'" },
        { name: "忽必烈", desc: "元朝开国皇帝，'思大有为于天下'" },
        { name: "关汉卿", desc: "元曲四大家之首，《窦娥冤》作者" },
        { name: "马可·波罗", desc: "意大利旅行家，《马可·波罗游记》让欧洲了解中国" },
        { name: "赵孟頫", desc: "书法大家，楷书、行书冠绝一时" }
      ],
      funFact: "元朝是中国历史上疆域最大的朝代！版图从东海一直延伸到多瑙河。元朝还创造了新的戏剧形式——元杂剧，关汉卿的《窦娥冤》、王实甫的《西厢记》、白朴的《梧桐雨》都是经典之作！马可·波罗在中国住了17年，回去后写的书让欧洲人羡慕不已！",
      idiom: "一代天骄——称誉英雄豪杰。毛泽东词中'成吉思汗，只识弯弓射大雕'",
      image: "horse"
    },

    // ===== 明朝 =====
    {
      id: "ming",
      name: "明朝",
      era: "ming",
      startYear: "公元1368年",
      endYear: "公元1644年",
      duration: "约276年",
      capital: "应天府（今南京）→ 顺天府（今北京）",
      founder: "明太祖朱元璋",
      lastRuler: "崇祯帝朱由检",
      famousEmperors: ["明太祖朱元璋", "明成祖朱棣", "明仁宗朱高炽", "明宣宗朱瞻基", "明英宗朱祁镇", "万历帝朱翊钧"],
      majorEvents: [
        { year: "公元1351年", event: "红巾军起义爆发，朱元璋加入郭子兴部下", type: "rebellion" },
        { year: "公元1368年", event: "朱元璋称帝，建立明朝，定都南京", type: "founding" },
        { year: "公元1380年", event: "胡惟庸案，朱元璋废除丞相制度", type: "political" },
        { year: "公元1399年", event: "靖难之役，燕王朱棣起兵", type: "war" },
        { year: "公元1402年", event: "朱棣攻入南京，夺取皇位", type: "war" },
        { year: "公元1405年", event: "郑和第一次下西洋", type: "diplomacy" },
        { year: "公元1420年", event: "朱棣迁都北京，建造紫禁城", type: "construction" },
        { year: "公元1449年", event: "土木堡之变，明英宗被瓦剌俘虏", type: "war" },
        { year: "公元1457年", event: "于谦北京保卫战，击退瓦剌", type: "war" },
        { year: "公元1498年", event: "葡萄牙人达·伽马到达印度", type: "diplomacy" },
        { year: "公元1521年", event: "葡萄牙人入侵广东，明朝开始抗葡斗争", type: "war" },
        { year: "公元1571年", event: "戚继光平定东南沿海倭寇", type: "war" },
        { year: "公元1592年", event: "万历援朝战争，抗击丰臣秀吉入侵", type: "war" },
        { year: "公元1620年", event: "万历帝去世，明朝开始走向衰落", type: "political" },
        { year: "公元1628年", event: "崇祯帝即位，起义不断", type: "political" },
        { year: "公元1644年", event: "李自成攻入北京，崇祯帝自缢，明朝灭亡", type: "fall" }
      ],
      achievements: ["郑和下西洋", "永乐大典", "戚继光抗倭", "李时珍《本草纲目》", "徐光启引进西方科学"],
      culture: ["《永乐大典》", "《本草纲目》", "《天工开物》", "四大名著（《西游记》《水浒传》《三国演义》《红楼梦》）"],
      famousFigures: [
        { name: "朱元璋", desc: "明朝开国皇帝，从乞丐到皇帝的传奇" },
        { name: "朱棣", desc: "明成祖，迁都北京，建造紫禁城，郑和下西洋" },
        { name: "郑和", desc: "七下西洋，比哥伦布早近90年" },
        { name: "于谦", desc: "北京保卫战英雄，'粉骨碎身浑不怕，要留清白在人间'" },
        { name: "戚继光", desc: "抗倭名将，戚家军名震天下" },
        { name: "李时珍", desc: "药圣，著《本草纲目》，被达尔文引用" },
        { name: "徐霞客", desc: "旅行家，《徐霞客游记》是地理学巨著" },
        { name: "郑成功", desc: "收复台湾，赶走荷兰殖民者" }
      ],
      funFact: "郑和下西洋比哥伦布发现美洲早了近90年！郑和的船队有上百艘船，最大的宝船长约150米，比哥伦布的圣玛利亚号大了几十倍！不过郑和的船队是和平友好的，而哥伦布则开启了殖民时代。明朝的《永乐大典》是世界上最大的百科全书，收录了七八千种古籍！",
      idiom: "挟天子以令诸侯——比喻借领导的名义发号施令。不过朱元璋把这个制度用到了极致，彻底废除了丞相",
      image: "pagoda"
    },

    // ===== 清朝 =====
    {
      id: "qing",
      name: "清朝",
      era: "qing",
      startYear: "公元1636年",
      endYear: "公元1912年",
      duration: "约276年",
      capital: "北京",
      founder: "清太宗皇太极（正式称帝）",
      lastRuler: "宣统帝溥仪",
      famousEmperors: ["努尔哈赤", "皇太极", "顺治帝福临", "康熙帝玄烨", "雍正帝胤禛", "乾隆帝弘历", "嘉庆帝颙琰"],
      majorEvents: [
        { year: "公元1616年", event: "努尔哈赤建立后金，统一女真各部", type: "founding" },
        { year: "公元1626年", event: "宁远之战，袁崇焕击败努尔哈赤", type: "war" },
        { year: "公元1627年", event: "皇太极继位，改名金国为清", type: "political" },
        { year: "公元1636年", event: "皇太极正式称帝，建立清朝", type: "founding" },
        { year: "公元1644年", event: "李自成攻入北京，清军入关，定都北京", type: "war" },
        { year: "公元1645年", event: "清军南下，攻占南京", type: "war" },
        { year: "公元1662年", event: "郑成功收复台湾", type: "war" },
        { year: "公元1681年", event: "康熙平定三藩之乱", type: "war" },
        { year: "公元1683年", event: "清朝统一台湾", type: "war" },
        { year: "公元1689年", event: "康熙帝签订《尼布楚条约》，划定东北边界", type: "diplomacy" },
        { year: "公元1696年", event: "康熙帝亲征噶尔丹，平定准噶尔叛乱", type: "war" },
        { year: "公元1722年", event: "康熙帝去世，雍正帝继位，开始摊丁入亩改革", type: "political" },
        { year: "公元1735年", event: "雍正帝去世，乾隆帝继位", type: "political" },
        { year: "公元1759年", event: "乾隆时期疆域达到极盛，约1316万平方公里", type: "political" },
        { year: "公元1796年", event: "白莲教起义爆发", type: "rebellion" },
        { year: "公元1840年", event: "鸦片战争爆发，中国开始近代史", type: "war" },
        { year: "公元1850年", event: "太平天国起义爆发", type: "rebellion" },
        { year: "公元1856年", event: "第二次鸦片战争爆发", type: "war" },
        { year: "公元1860年", event: "英法联军火烧圆明园", type: "war" },
        { year: "公元1894年", event: "甲午中日战争爆发", type: "war" },
        { year: "公元1898年", event: "戊戌变法失败", type: "political" },
        { year: "公元1900年", event: "八国联军侵华", type: "war" },
        { year: "公元1911年", event: "辛亥革命爆发", type: "rebellion" },
        { year: "公元1912年", event: "溥仪退位，清朝灭亡，中华民国成立", type: "fall" }
      ],
      achievements: ["康乾盛世", "疆域奠定", "《四库全书》", "推广玉米、番薯种植", "人口大增"],
      culture: ["《红楼梦》", "《四库全书》", "京剧形成", "考据学", "桐城派散文"],
      famousFigures: [
        { name: "康熙帝", desc: "在位61年，开创康乾盛世，被称为'千古一帝'" },
        { name: "雍正帝", desc: "勤政著称，每天只睡4小时，摊丁入亩、火耗归公" },
        { name: "乾隆帝", desc: "在位60年，'十全武功'，也是诗人，写了四万多首诗" },
        { name: "曹雪芹", desc: "《红楼梦》作者，'字字看来皆是血，十年辛苦不寻常'" },
        { name: "蒲松龄", desc: "《聊斋志异》作者，'写鬼写妖高人一等'" },
        { name: "林则徐", desc: "虎门销烟，'苟利国家生死以，岂因祸福避趋之'" }
      ],
      funFact: "清朝的康乾盛世持续了约134年，是封建社会最后一个盛世！不过清朝后期因为闭关锁国，逐渐落后于西方。乾隆皇帝自称'十全武功'，但其实很多战争是劳民伤财的。他还有个爱好就是写诗，虽然写了四万多首，但几乎没有一首出名的！",
      idiom: "闭关锁国——比喻封闭自己，不与外界交流。清朝长期实行海禁政策，1757年只留广州一口通商，导致中国逐渐落后于世界潮流",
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
    { name: "康熙帝", dynasty: "清", role: "清朝第四位皇帝", highlight: "在位61年，开创康乾盛世" },
    { name: "孔子", dynasty: "春秋", role: "儒家学派创始人", highlight: "开创私学，有教无类" },
    { name: "老子", dynasty: "春秋", role: "道家学派创始人", highlight: "著《道德经》" },
    { name: "诸葛亮", dynasty: "三国", role: "蜀汉丞相", highlight: "鞠躬尽瘁，死而后已" },
    { name: "岳飞", dynasty: "宋", role: "抗金名将", highlight: "精忠报国，郾城大捷" }
  ],

  // 历史典故与成语
  idioms: [
    { idiom: "纸上谈兵", dynasty: "战国", story: "赵括熟读兵书，但在长平之战中只会照搬兵书，结果大败，四十万赵军被坑杀。" },
    { idiom: "指鹿为马", dynasty: "秦", story: "赵高为了测试大臣们，献给秦二世一只鹿说是马，有人说是鹿，有人说是马。" },
    { idiom: "破釜沉舟", dynasty: "秦", story: "项羽在巨鹿之战中命令士兵砸破锅，沉掉船，表示不留退路，必死之心。" },
    { idiom: "四面楚歌", dynasty: "秦", story: "项羽被围困在垓下，听到四面八方都是楚国的歌声，军心大乱。" },
    { idiom: "十面埋伏", dynasty: "秦", story: "韩信在垓下设下十面埋伏，围困项羽军队。" },
    { idiom: "约法三章", dynasty: "汉", story: "刘邦进入咸阳后，与百姓约定三条法令：杀人者死，伤人及盗抵罪。" },
    { idiom: "胯下之辱", dynasty: "汉", story: "韩信年轻时曾从屠夫的胯下爬过，后来成为大将军。" },
    { idiom: "塞翁失马", dynasty: "汉", story: "边塞老翁的马跑到了胡地，后来却带着胡马回来了，比喻祸福相依。" },
    { idiom: "三顾茅庐", dynasty: "三国", story: "刘备三次去请诸葛亮出山，最终感动诸葛亮。" },
    { idiom: "草船借箭", dynasty: "三国", story: "孙权（不是诸葛亮）利用大雾天气，从曹操那里'借'来了十万支箭。" },
    { idiom: "望梅止渴", dynasty: "三国", story: "曹操行军时士兵口渴，他说前面有梅林，士兵想到酸梅就流口水解了渴。" },
    { idiom: "刮目相看", dynasty: "三国", story: "吕蒙在孙权劝学后进步很大，鲁肃说：'士别三日，当刮目相待。'" },
    { idiom: "东山再起", dynasty: "晋", story: "谢安隐居东山多年，后被重新启用，指挥淝水之战打败前秦。" },
    { idiom: "入木三分", dynasty: "晋", story: "王羲之在木板上写字，工匠刻字时发现墨迹渗入木头三分深。" },
    { idiom: "洛阳纸贵", dynasty: "晋", story: "左思写出《三都赋》后，洛阳人争相抄写，导致纸张价格上涨。" },
    { idiom: "投笔从戎", dynasty: "汉", story: "班超年轻时替官府抄书，后感叹'大丈夫无他志略'，投笔参军。" },
    { idiom: "卧薪尝胆", dynasty: "春秋", story: "越王勾践被吴国打败后，睡柴草、舔苦胆，十年后灭吴报仇。" },
    { idiom: "退避三舍", dynasty: "春秋", story: "晋文公对楚国退让九十里，后来在城濮之战大败楚军。" },
    { idiom: "完璧归赵", dynasty: "战国", story: "蔺相如带着和氏璧出使秦国，最终完好无损地带回赵国。" },
    { idiom: "负荆请罪", dynasty: "战国", story: "廉颇对蔺相如不服气，蔺相如以国家为重，廉颇最终背荆条向他请罪。" }
  ],

  // 历史之最
  funFacts: [
    "中国是世界上唯一一个文明没有中断的文明古国",
    "甲骨文是世界上已知最古老的成熟文字系统之一",
    "秦始皇陵兵马俑被称为'世界第八大奇迹'，共有8000多个陶俑",
    "大运河是世界上最长的人工运河，全长约1800公里",
    "明朝的郑和下西洋比哥伦布发现美洲早近90年",
    "清朝康乾盛世持续了约134年，人口从1亿增长到4亿",
    "北京故宫是世界上现存规模最大、保存最完整的木质结构古建筑群",
    "唐朝长安城人口超过百万，是当时世界上最大的城市",
    "北宋GDP曾占当时世界的60%以上",
    "元朝疆域最大，从东海一直延伸到多瑙河边",
    "《永乐大典》收录了七八千种古籍，是世界上最大的百科全书",
    "《红楼梦》被认为是中国古典小说的巅峰之作，书中涉及的人物有400多人"
  ],

  // 科技发明
  inventions: [
    { name: "四大发明", items: ["指南针", "火药", "造纸术", "活字印刷术"] },
    { name: "天文历法", items: ["夏历", "太初历", "大明历", "授时历", "时宪历"] },
    { name: "医学成就", items: ["《黄帝内经》", "《伤寒杂病论》", "《本草纲目》", "《千金方》"] },
    { name: "建筑奇迹", items: ["长城", "故宫", "都江堰", "赵州桥", "大运河"] },
    { name: "科学巨著", items: ["《九章算术》", "《梦溪笔谈》", "《天工开物》", "《农政全书》"] }
  ],

  // 历史地图上的著名战役
  battles: [
    { name: "涿鹿之战", year: "约公元前2600年", dynasty: "传说时代", parties: ["黄帝部落", "蚩尤部落"], result: "黄帝胜，建立华夏联盟", location: "涿鹿（今河北涿鹿）" },
    { name: "鸣条之战", year: "约公元前1600年", dynasty: "夏商之际", parties: ["商汤", "夏桀"], result: "商灭夏", location: "鸣条（今河南封丘）" },
    { name: "牧野之战", year: "公元前1046年", dynasty: "商周之际", parties: ["周武王", "商纣王"], result: "周灭商", location: "牧野（今河南新乡）" },
    { name: "城濮之战", year: "公元前632年", dynasty: "春秋", parties: ["晋文公", "楚成王"], result: "晋胜，晋文公称霸", location: "城濮（今山东鄄城）" },
    { name: "桂陵之战", year: "公元前354年", dynasty: "战国", parties: ["齐国孙膑", "魏国庞涓"], result: "齐胜，围魏救赵", location: "桂陵（今河南长垣）" },
    { name: "马陵之战", year: "公元前341年", dynasty: "战国", parties: ["齐国孙膑", "魏国庞涓"], result: "齐胜，庞涓自杀", location: "马陵（今山东郯城）" },
    { name: "长平之战", year: "公元前260年", dynasty: "战国", parties: ["秦国白起", "赵国赵括"], result: "秦胜，坑杀赵军四十万", location: "长平（今山西高平）" },
    { name: "巨鹿之战", year: "公元前207年", dynasty: "秦末", parties: ["项羽", "秦军章邯"], result: "项羽胜，歼灭秦军主力", location: "巨鹿（今河北平乡）" },
    { name: "垓下之战", year: "公元前202年", dynasty: "秦末汉初", parties: ["刘邦项羽", "项羽"], result: "汉胜，项羽乌江自刎", location: "垓下（今安徽灵璧）" },
    { name: "官渡之战", year: "公元200年", dynasty: "东汉末", parties: ["曹操", "袁绍"], result: "曹操以少胜多，统一北方", location: "官渡（今河南中牟）" },
    { name: "赤壁之战", year: "公元208年", dynasty: "三国", parties: ["曹操", "孙权刘备"], result: "孙刘联军胜，三国鼎立", location: "赤壁（今湖北赤壁）" },
    { name: "夷陵之战", year: "公元222年", dynasty: "三国", parties: ["刘备", "陆逊"], result: "吴胜，蜀汉元气大伤", location: "夷陵（今湖北宜昌）" },
    { name: "淝水之战", year: "公元383年", dynasty: "东晋", parties: ["东晋谢安", "前秦苻坚"], result: "东晋以少胜多，苻坚大败", location: "淝水（今安徽寿县）" },
    { name: "黄天荡之战", year: "公元1130年", dynasty: "南宋", parties: ["韩世忠", "金兀术"], result: "韩世忠截击金军", location: "黄天荡（今江苏镇江）" },
    { name: "郾城之战", year: "公元1140年", dynasty: "南宋", parties: ["岳飞", "金兀术"], result: "岳飞大捷，收复失地", location: "郾城（今河南郾城）" },
    { name: "崖山海战", year: "公元1279年", dynasty: "南宋", parties: ["元军", "南宋"], result: "元灭南宋，陆秀夫背帝投海", location: "崖山（今广东新会）" },
    { name: "靖难之役", year: "公元1399-1402年", dynasty: "明朝", parties: ["朱棣", "建文帝"], result: "朱棣胜，迁都北京", location: "河北、山东等地" },
    { name: "郑成功收台", year: "公元1661-1662年", dynasty: "明末清初", parties: ["郑成功", "荷兰殖民者"], result: "收复台湾", location: "台湾（热兰遮城）" },
    { name: "雅克萨之战", year: "公元1685-1688年", dynasty: "清朝", parties: ["清军", "沙俄"], result: "签订《尼布楚条约》", location: "雅克萨（今俄罗斯阿尔巴津）" }
  ]
};

// 导出数据
if (typeof module !== 'undefined' && module.exports) {
  module.exports = chineseHistoryData;
}
