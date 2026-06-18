/**
 * 城市数据库
 * 新增城市仅需按格式补充即可，筛选逻辑自动适配
 */
const CITY_DATA = [
  {
    id: "001",
    name: "重庆",
    country: "中国",
    region: "西南",
    international: false,
    tags: ["美食探店", "城市人文", "网红打卡"],
    budget_level: "经济",
    recommend_days: 3,
    best_season: "春秋季",
    description: "3D魔幻山城，火锅与夜景并存的宝藏城市",
    attractions: [
      { name: "洪崖洞", ticket: "免费", duration: "2小时", tip: "建议晚上前往，灯光夜景最佳" },
      { name: "解放碑", ticket: "免费", duration: "1小时", tip: "市中心地标，周边商圈密集" },
      { name: "磁器口古镇", ticket: "免费", duration: "2小时", tip: "古街小吃众多，陈麻花必买" },
      { name: "李子坝轻轨站", ticket: "免费", duration: "30分钟", tip: "轻轨穿楼而过，网红打卡点" }
    ],
    foods: [
      { name: "重庆火锅", price: "人均80元", area: "解放碑、观音桥" },
      { name: "小面", price: "10-15元", area: "街头巷尾均可" },
      { name: "酸辣粉", price: "10-15元", area: "磁器口、解放碑" },
      { name: "烤脑花", price: "15-25元", area: "夜市摊位" }
    ],
    budget: { low: 600, high: 900, breakdown: { hotel: "100-150元/晚", food: "80-120元/天", traffic: "30-50元/天", ticket: "50-100元" } },
    itinerary: [
      { day: 1, plan: "解放碑 → 八一好吃街 → 洪崖洞夜景" },
      { day: 2, plan: "磁器口古镇 → 李子坝轻轨 → 南山一棵树观景台" },
      { day: 3, plan: "观音桥商圈 → 体验防空洞火锅 → 返程" }
    ]
  },
  {
    id: "002",
    name: "成都",
    country: "中国",
    region: "西南",
    international: false,
    tags: ["美食探店", "城市人文", "古镇慢生活"],
    budget_level: "经济",
    recommend_days: 3,
    best_season: "春秋两季",
    description: "天府之国，一座来了就不想走的城市",
    attractions: [
      { name: "大熊猫繁育研究基地", ticket: "55元", duration: "3小时", tip: "建议早上前往，熊猫更活跃" },
      { name: "宽窄巷子", ticket: "免费", duration: "2小时", tip: "体验老成都生活，喝茶看戏" },
      { name: "锦里古街", ticket: "免费", duration: "2小时", tip: "夜景更美，小吃丰富" },
      { name: "武侯祠", ticket: "50元", duration: "1.5小时", tip: "三国文化圣地" }
    ],
    foods: [
      { name: "串串香", price: "人均60元", area: "建设路、玉林" },
      { name: "担担面", price: "12-18元", area: "春熙路附近" },
      { name: "兔头", price: "15-20元/个", area: "双流老妈兔头" },
      { name: "钵钵鸡", price: "人均40元", area: "太古里附近" },
      { name: "甜水面", price: "8-12元", area: "文殊院附近" }
    ],
    budget: { low: 550, high: 850, breakdown: { hotel: "100-150元/晚", food: "70-100元/天", traffic: "20-40元/天", ticket: "60-120元" } },
    itinerary: [
      { day: 1, plan: "宽窄巷子 → 人民公园喝茶 → 锦里夜景" },
      { day: 2, plan: "大熊猫基地 → 建设路小吃 → 九眼桥酒吧街" },
      { day: 3, plan: "武侯祠 → 春熙路太古里 → 返程" }
    ]
  },
  {
    id: "003",
    name: "西安",
    country: "中国",
    region: "西北",
    international: false,
    tags: ["城市人文", "美食探店", "网红打卡"],
    budget_level: "经济",
    recommend_days: 3,
    best_season: "春秋两季",
    description: "十三朝古都，穿越千年的历史盛宴",
    attractions: [
      { name: "秦始皇兵马俑", ticket: "120元", duration: "3小时", tip: "建议请讲解，不然只是看泥人" },
      { name: "西安城墙", ticket: "54元", duration: "2小时", tip: "租自行车骑行一圈约2小时" },
      { name: "大唐不夜城", ticket: "免费", duration: "2小时", tip: "夜景绝美，不倒翁小姐姐必看" },
      { name: "回民街", ticket: "免费", duration: "2小时", tip: "美食集中，但注意辨别正宗店铺" }
    ],
    foods: [
      { name: "肉夹馍", price: "10-15元", area: "回民街、永兴坊" },
      { name: "羊肉泡馍", price: "30-45元", area: "老孙家、老米家" },
      { name: "biangbiang面", price: "15-25元", area: "永兴坊" },
      { name: "凉皮", price: "8-12元", area: "街头巷尾" }
    ],
    budget: { low: 600, high: 1000, breakdown: { hotel: "120-180元/晚", food: "60-100元/天", traffic: "30-50元/天", ticket: "150-250元" } },
    itinerary: [
      { day: 1, plan: "回民街 → 钟鼓楼 → 大唐不夜城" },
      { day: 2, plan: "秦始皇兵马俑 → 华清宫 → 长恨歌演出" },
      { day: 3, plan: "西安城墙骑行 → 永兴坊 → 碑林博物馆" }
    ]
  },
  {
    id: "004",
    name: "长沙",
    country: "中国",
    region: "华中",
    international: false,
    tags: ["美食探店", "网红打卡", "城市人文"],
    budget_level: "穷游",
    recommend_days: 2,
    best_season: "春秋季",
    description: "网红城市C位，茶颜悦色与臭豆腐的故乡",
    attractions: [
      { name: "橘子洲头", ticket: "免费", duration: "2小时", tip: "毛主席青年雕像必打卡" },
      { name: "岳麓山", ticket: "免费", duration: "3小时", tip: "爱晚亭秋天最美" },
      { name: "太平老街", ticket: "免费", duration: "1.5小时", tip: "古街+小吃+文创" },
      { name: "IFS国金中心", ticket: "免费", duration: "1小时", tip: "楼顶KAWS雕塑打卡" }
    ],
    foods: [
      { name: "臭豆腐", price: "10-15元", area: "黑色经典、文和友" },
      { name: "茶颜悦色", price: "12-18元", area: "五一广场商圈密集" },
      { name: "小龙虾", price: "人均80元", area: "文和友、虾小龙" },
      { name: "糖油粑粑", price: "5-8元", area: "街头小摊" },
      { name: "米粉", price: "8-12元", area: "街边早餐店" }
    ],
    budget: { low: 400, high: 700, breakdown: { hotel: "80-130元/晚", food: "60-90元/天", traffic: "15-30元/天", ticket: "0-50元" } },
    itinerary: [
      { day: 1, plan: "太平老街 → 橘子洲头 → 文和友 → IFS打卡" },
      { day: 2, plan: "岳麓山 → 岳麓书院 → 坡子街美食 → 返程" }
    ]
  },
  {
    id: "005",
    name: "大理",
    country: "中国",
    region: "西南",
    international: false,
    tags: ["自然风光", "古镇慢生活", "海滨度假"],
    budget_level: "舒适",
    recommend_days: 4,
    best_season: "3-5月",
    description: "风花雪月的浪漫古城，苍山洱海间的诗与远方",
    attractions: [
      { name: "洱海", ticket: "免费", duration: "半天", tip: "环海骑行是最佳体验方式" },
      { name: "大理古城", ticket: "免费", duration: "3小时", tip: "人民路最热闹，洋人街有情调" },
      { name: "苍山", ticket: "索道80-300元", duration: "半天", tip: "坐索道俯瞰洱海全景" },
      { name: "双廊古镇", ticket: "免费", duration: "2小时", tip: "洱海最佳观景点" }
    ],
    foods: [
      { name: "饵丝", price: "10-15元", area: "古城内" },
      { name: "乳扇", price: "5-10元", area: "古城街头" },
      { name: "白族土八碗", price: "人均50元", area: "喜洲古镇" },
      { name: "烤乳扇", price: "5-8元", area: "古城、双廊" }
    ],
    budget: { low: 800, high: 1500, breakdown: { hotel: "150-300元/晚", food: "60-100元/天", traffic: "50-80元/天", ticket: "80-300元" } },
    itinerary: [
      { day: 1, plan: "大理古城闲逛 → 人民路 → 苍山索道" },
      { day: 2, plan: "环洱海骑行 → 双廊古镇 → 海舌公园" },
      { day: 3, plan: "喜洲古镇 → 白族扎染体验 → 才村码头日落" },
      { day: 4, plan: "崇圣寺三塔 → 古城采购伴手礼 → 返程" }
    ]
  },
  {
    id: "006",
    name: "厦门",
    country: "中国",
    region: "华东",
    international: false,
    tags: ["海滨度假", "城市人文", "网红打卡"],
    budget_level: "舒适",
    recommend_days: 3,
    best_season: "春秋两季",
    description: "文艺清新的海上花园，鼓浪屿的琴声与海风",
    attractions: [
      { name: "鼓浪屿", ticket: "船票35元", duration: "半天", tip: "提前网上订票，旺季限流" },
      { name: "厦门大学", ticket: "免费", duration: "2小时", tip: "芙蓉隧道涂鸦墙必看" },
      { name: "曾厝垵", ticket: "免费", duration: "2小时", tip: "文艺渔村，小吃聚集" },
      { name: "南普陀寺", ticket: "免费", duration: "1.5小时", tip: "千年古刹，素饼出名" }
    ],
    foods: [
      { name: "沙茶面", price: "15-25元", area: "乌糖、四里" },
      { name: "海蛎煎", price: "15-20元", area: "中山路、曾厝垵" },
      { name: "土笋冻", price: "10-15元", area: "中山路" },
      { name: "姜母鸭", price: "人均50元", area: "老字号店铺" },
      { name: "花生汤", price: "5-10元", area: "黄则和" }
    ],
    budget: { low: 700, high: 1200, breakdown: { hotel: "150-250元/晚", food: "70-100元/天", traffic: "20-40元/天", ticket: "50-100元" } },
    itinerary: [
      { day: 1, plan: "中山路 → 南普陀寺 → 厦门大学 → 曾厝垵" },
      { day: 2, plan: "鼓浪屿一日游（日光岩、菽庄花园、皓月园）" },
      { day: 3, plan: "环岛路骑行 → 胡里山炮台 → 沙坡尾 → 返程" }
    ]
  },
  {
    id: "007",
    name: "杭州",
    country: "中国",
    region: "华东",
    international: false,
    tags: ["自然风光", "城市人文", "古镇慢生活"],
    budget_level: "舒适",
    recommend_days: 3,
    best_season: "春季（3-5月）",
    description: "上有天堂下有苏杭，西湖烟雨中的诗意之城",
    attractions: [
      { name: "西湖", ticket: "免费", duration: "半天", tip: "断桥残雪、雷峰塔、三潭印月" },
      { name: "灵隐寺", ticket: "75元", duration: "2小时", tip: "飞来峰石刻值得细看" },
      { name: "千岛湖", ticket: "150元", duration: "1天", tip: "适合一日游，湖光山色" },
      { name: "宋城", ticket: "290元", duration: "半天", tip: "《宋城千古情》演出震撼" }
    ],
    foods: [
      { name: "西湖醋鱼", price: "人均80元", area: "楼外楼、知味观" },
      { name: "东坡肉", price: "人均60元", area: "楼外楼" },
      { name: "龙井虾仁", price: "人均80元", area: "龙井路一带" },
      { name: "葱包桧", price: "5-8元", area: "河坊街" },
      { name: "片儿川", price: "12-18元", area: "奎元馆" }
    ],
    budget: { low: 800, high: 1400, breakdown: { hotel: "150-280元/晚", food: "80-120元/天", traffic: "30-50元/天", ticket: "100-300元" } },
    itinerary: [
      { day: 1, plan: "西湖环湖 → 断桥 → 雷峰塔 → 河坊街" },
      { day: 2, plan: "灵隐寺 → 龙井茶园 → 宋城千古情" },
      { day: 3, plan: "千岛湖一日游 或 西溪湿地 → 返程" }
    ]
  },
  {
    id: "008",
    name: "三亚",
    country: "中国",
    region: "华南",
    international: false,
    tags: ["海滨度假", "自然风光", "网红打卡"],
    budget_level: "轻奢",
    recommend_days: 4,
    best_season: "10-次年3月",
    description: "中国马尔代夫，椰风海韵的热带天堂",
    attractions: [
      { name: "亚龙湾", ticket: "免费", duration: "半天", tip: "水质最好的海湾，沙滩细白" },
      { name: "蜈支洲岛", ticket: "168元", duration: "1天", tip: "潜水圣地，海水能见度极高" },
      { name: "天涯海角", ticket: "68元", duration: "2小时", tip: "标志性景点，拍照打卡" },
      { name: "南山寺", ticket: "129元", duration: "半天", tip: "108米海上观音像" }
    ],
    foods: [
      { name: "文昌鸡", price: "人均60元", area: "第一市场" },
      { name: "和乐蟹", price: "人均100元", area: "第一市场加工" },
      { name: "清补凉", price: "10-15元", area: "街头小摊" },
      { name: "抱罗粉", price: "10-15元", area: "三亚湾一带" }
    ],
    budget: { low: 2000, high: 4000, breakdown: { hotel: "300-800元/晚", food: "100-200元/天", traffic: "50-100元/天", ticket: "200-400元" } },
    itinerary: [
      { day: 1, plan: "三亚湾 → 椰梦长廊 → 第一市场海鲜" },
      { day: 2, plan: "蜈支洲岛一日游（潜水、水上项目）" },
      { day: 3, plan: "亚龙湾热带天堂森林公园 → 亚龙湾沙滩" },
      { day: 4, plan: "南山寺 → 天涯海角 → 返程" }
    ]
  },
  {
    id: "009",
    name: "北京",
    country: "中国",
    region: "华北",
    international: false,
    tags: ["城市人文", "美食探店", "网红打卡"],
    budget_level: "舒适",
    recommend_days: 4,
    best_season: "秋季（9-11月）",
    description: "六百年紫禁城，三千年燕京魂",
    attractions: [
      { name: "故宫", ticket: "60元", duration: "半天", tip: "提前10天预约，周一闭馆" },
      { name: "长城（八达岭）", ticket: "40元", duration: "半天", tip: "建议坐缆车上，步行下" },
      { name: "天坛", ticket: "15元", duration: "2小时", tip: "回音壁和祈年殿必看" },
      { name: "颐和园", ticket: "30元", duration: "半天", tip: "昆明湖日落绝美" },
      { name: "南锣鼓巷", ticket: "免费", duration: "1.5小时", tip: "文艺胡同，小吃丰富" }
    ],
    foods: [
      { name: "北京烤鸭", price: "人均120元", area: "全聚德、大董、四季民福" },
      { name: "炸酱面", price: "15-25元", area: "海碗居、老北京炸酱面" },
      { name: "卤煮火烧", price: "25-35元", area: "北新桥、小肠陈" },
      { name: "豆汁焦圈", price: "8-12元", area: "护国寺小吃" },
      { name: "铜锅涮肉", price: "人均80元", area: "聚宝源、南门涮肉" }
    ],
    budget: { low: 900, high: 1600, breakdown: { hotel: "180-350元/晚", food: "80-130元/天", traffic: "30-60元/天", ticket: "100-200元" } },
    itinerary: [
      { day: 1, plan: "天安门 → 故宫 → 景山公园俯瞰全景 → 南锣鼓巷" },
      { day: 2, plan: "八达岭长城一日游" },
      { day: 3, plan: "颐和园 → 圆明园 → 五道口/中关村" },
      { day: 4, plan: "天坛 → 前门大街 → 王府井 → 返程" }
    ]
  },
  {
    id: "010",
    name: "上海",
    country: "中国",
    region: "华东",
    international: false,
    tags: ["城市人文", "美食探店", "网红打卡"],
    budget_level: "舒适",
    recommend_days: 3,
    best_season: "春秋两季",
    description: "魔都上海，东方巴黎的摩登与复古交响",
    attractions: [
      { name: "外滩", ticket: "免费", duration: "1.5小时", tip: "夜景必看，万国建筑博览群" },
      { name: "东方明珠", ticket: "199元", duration: "2小时", tip: "俯瞰黄浦江两岸" },
      { name: "豫园", ticket: "40元", duration: "1.5小时", tip: "江南古典园林" },
      { name: "田子坊", ticket: "免费", duration: "1.5小时", tip: "文艺创意街区" },
      { name: "迪士尼", ticket: "475元", duration: "1天", tip: "工作日人少，热门项目早排" }
    ],
    foods: [
      { name: "生煎包", price: "10-15元", area: "小杨生煎、大壶春" },
      { name: "小笼包", price: "15-25元", area: "南翔馒头店" },
      { name: "蟹壳黄", price: "5-8元", area: "老字号糕点店" },
      { name: "葱油拌面", price: "12-18元", area: "老上海面馆" },
      { name: "排骨年糕", price: "15-25元", area: "鲜得来" }
    ],
    budget: { low: 900, high: 1800, breakdown: { hotel: "200-400元/晚", food: "80-130元/天", traffic: "30-60元/天", ticket: "100-500元" } },
    itinerary: [
      { day: 1, plan: "外滩 → 南京路步行街 → 豫园 → 城隍庙" },
      { day: 2, plan: "田子坊 → 新天地 → 武康路 → 陆家嘴夜景" },
      { day: 3, plan: "迪士尼一日游 或 朱家角古镇 → 返程" }
    ]
  },
  {
    id: "011",
    name: "丽江",
    country: "中国",
    region: "西南",
    international: false,
    tags: ["古镇慢生活", "自然风光", "网红打卡"],
    budget_level: "舒适",
    recommend_days: 4,
    best_season: "4-5月、9-10月",
    description: "雪山下的古城，柔软时光里的纳西风情",
    attractions: [
      { name: "丽江古城", ticket: "免费", duration: "半天", tip: "四方街、木府、大水车" },
      { name: "玉龙雪山", ticket: "100元+索道", duration: "1天", tip: "索道提前抢票，备好氧气瓶" },
      { name: "蓝月谷", ticket: "含在雪山票内", duration: "1.5小时", tip: "蓝绿色湖水，超出片" },
      { name: "束河古镇", ticket: "免费", duration: "2小时", tip: "比大研古城安静" }
    ],
    foods: [
      { name: "腊排骨火锅", price: "人均50元", area: "古城内" },
      { name: "鸡豆凉粉", price: "8-12元", area: "古城街头" },
      { name: "纳西烤鱼", price: "人均40元", area: "束河古镇" },
      { name: "鲜花饼", price: "3-5元/个", area: "古城伴手礼" }
    ],
    budget: { low: 900, high: 1600, breakdown: { hotel: "150-300元/晚", food: "60-100元/天", traffic: "50-100元/天", ticket: "200-400元" } },
    itinerary: [
      { day: 1, plan: "丽江古城闲逛 → 木府 → 四方街夜景" },
      { day: 2, plan: "玉龙雪山 → 蓝月谷 → 印象丽江" },
      { day: 3, plan: "束河古镇 → 拉市海骑马 → 茶马古道" },
      { day: 4, plan: "黑龙潭 → 古城采购 → 返程" }
    ]
  },
  {
    id: "012",
    name: "青岛",
    country: "中国",
    region: "华东",
    international: false,
    tags: ["海滨度假", "美食探店", "城市人文"],
    budget_level: "经济",
    recommend_days: 3,
    best_season: "夏季（6-9月）",
    description: "红瓦绿树碧海蓝天，啤酒与海风的夏日之城",
    attractions: [
      { name: "栈桥", ticket: "免费", duration: "1小时", tip: "青岛地标，回澜阁远眺" },
      { name: "八大关", ticket: "免费", duration: "2小时", tip: "万国建筑群，秋天枫叶最美" },
      { name: "崂山", ticket: "90元", duration: "半天", tip: "海上第一名山" },
      { name: "金沙滩", ticket: "免费", duration: "半天", tip: "沙质最好的海滩" }
    ],
    foods: [
      { name: "海鲜大餐", price: "人均80-150元", area: "营口路市场加工" },
      { name: "青岛啤酒", price: "5-15元", area: "街头散啤、青岛啤酒博物馆" },
      { name: "鲅鱼水饺", price: "人均30元", area: "船歌鱼水饺" },
      { name: "烤鱿鱼", price: "10-15元", area: "台东夜市" }
    ],
    budget: { low: 500, high: 900, breakdown: { hotel: "100-200元/晚", food: "60-100元/天", traffic: "20-40元/天", ticket: "50-100元" } },
    itinerary: [
      { day: 1, plan: "栈桥 → 天主教堂 → 劈柴院 → 台东夜市" },
      { day: 2, plan: "八大关 → 五四广场 → 奥帆中心 → 啤酒博物馆" },
      { day: 3, plan: "崂山一日游 或 金沙滩 → 返程" }
    ]
  },
  {
    id: "013",
    name: "苏州",
    country: "中国",
    region: "华东",
    international: false,
    tags: ["古镇慢生活", "城市人文", "自然风光"],
    budget_level: "舒适",
    recommend_days: 3,
    best_season: "春秋两季",
    description: "上有天堂下有苏杭，园林之城的江南韵味",
    attractions: [
      { name: "拙政园", ticket: "70元", duration: "2小时", tip: "中国四大名园之首" },
      { name: "平江路", ticket: "免费", duration: "2小时", tip: "沿河古街，文艺小店" },
      { name: "虎丘", ticket: "60元", duration: "1.5小时", tip: "吴中第一名胜" },
      { name: "同里古镇", ticket: "100元", duration: "半天", tip: "原汁原味的水乡古镇" }
    ],
    foods: [
      { name: "苏式汤面", price: "15-25元", area: "同得兴、裕兴记" },
      { name: "松鼠鳜鱼", price: "人均80元", area: "松鹤楼" },
      { name: "蟹黄汤包", price: "15-25元", area: "平江路" },
      { name: "鸡头米甜汤", price: "10-15元", area: "秋季限定" }
    ],
    budget: { low: 700, high: 1200, breakdown: { hotel: "150-250元/晚", food: "70-110元/天", traffic: "20-40元/天", ticket: "100-200元" } },
    itinerary: [
      { day: 1, plan: "拙政园 → 苏州博物馆 → 平江路" },
      { day: 2, plan: "虎丘 → 山塘街 → 金鸡湖夜景" },
      { day: 3, plan: "同里古镇一日游 → 返程" }
    ]
  },
  {
    id: "014",
    name: "武汉",
    country: "中国",
    region: "华中",
    international: false,
    tags: ["美食探店", "城市人文", "网红打卡"],
    budget_level: "穷游",
    recommend_days: 3,
    best_season: "春季（3-4月樱花季）",
    description: "过早之都，樱花与热干面的江城烟火气",
    attractions: [
      { name: "黄鹤楼", ticket: "70元", duration: "1.5小时", tip: "天下江山第一楼" },
      { name: "东湖樱花园", ticket: "60元", duration: "2小时", tip: "3-4月樱花季限定" },
      { name: "户部巷", ticket: "免费", duration: "1.5小时", tip: "过早一条街" },
      { name: "长江大桥", ticket: "免费", duration: "1小时", tip: "步行过桥看两岸风光" }
    ],
    foods: [
      { name: "热干面", price: "5-8元", area: "蔡林记、街头早餐摊" },
      { name: "豆皮", price: "5-8元", area: "老通城" },
      { name: "鸭脖", price: "15-25元", area: "周黑鸭、精武路" },
      { name: "排骨藕汤", price: "人均40元", area: "各类湖北菜馆" },
      { name: "糊汤粉", price: "8-12元", area: "户部巷" }
    ],
    budget: { low: 400, high: 700, breakdown: { hotel: "80-150元/晚", food: "50-80元/天", traffic: "15-30元/天", ticket: "50-100元" } },
    itinerary: [
      { day: 1, plan: "户部巷过早 → 黄鹤楼 → 长江大桥 → 昙华林" },
      { day: 2, plan: "东湖樱花园 → 湖北省博物馆 → 楚河汉街" },
      { day: 3, plan: "武汉大学 → 光谷广场 → 江汉路步行街 → 返程" }
    ]
  },
  {
    id: "015",
    name: "桂林",
    country: "中国",
    region: "华南",
    international: false,
    tags: ["自然风光", "古镇慢生活", "网红打卡"],
    budget_level: "经济",
    recommend_days: 3,
    best_season: "4-10月",
    description: "桂林山水甲天下，漓江竹筏上的水墨画卷",
    attractions: [
      { name: "漓江竹筏", ticket: "约200元", duration: "半天", tip: "杨堤-兴坪段最美" },
      { name: "阳朔西街", ticket: "免费", duration: "2小时", tip: "夜晚最热闹" },
      { name: "象鼻山", ticket: "55元", duration: "1小时", tip: "桂林市徽" },
      { name: "龙脊梯田", ticket: "80元", duration: "1天", tip: "5-6月灌水期、9-10月金秋最美" }
    ],
    foods: [
      { name: "桂林米粉", price: "5-10元", area: "崇善米粉、日头火" },
      { name: "啤酒鱼", price: "人均50元", area: "阳朔西街" },
      { name: "荔浦芋扣肉", price: "人均40元", area: "桂林市区" },
      { name: "油茶", price: "5-10元", area: "恭城油茶" }
    ],
    budget: { low: 500, high: 900, breakdown: { hotel: "80-180元/晚", food: "50-80元/天", traffic: "30-60元/天", ticket: "150-300元" } },
    itinerary: [
      { day: 1, plan: "象鼻山 → 两江四湖 → 步行街" },
      { day: 2, plan: "漓江竹筏 → 兴坪古镇（20元人民币背景）→ 阳朔西街" },
      { day: 3, plan: "遇龙河漂流 → 十里画廊 → 返程" }
    ]
  },
  // 国外城市
  {
    id: "101",
    name: "东京",
    country: "日本",
    region: "东亚",
    international: true,
    tags: ["城市人文", "美食探店", "网红打卡"],
    budget_level: "轻奢",
    recommend_days: 5,
    best_season: "春季（3-4月樱花）、秋季（11月红叶）",
    description: "传统与未来交织的超级都市，二次元与烟火气并存",
    attractions: [
      { name: "浅草寺", ticket: "免费", duration: "2小时", tip: "雷门大灯笼是标志" },
      { name: "涩谷十字路口", ticket: "免费", duration: "30分钟", tip: "世界最繁忙路口" },
      { name: "新宿歌舞伎町", ticket: "免费", duration: "1小时", tip: "感受东京夜生活" },
      { name: "秋叶原", ticket: "免费", duration: "2小时", tip: "二次元圣地" },
      { name: "东京塔/晴空塔", ticket: "约100元", duration: "1.5小时", tip: "俯瞰东京全景" }
    ],
    foods: [
      { name: "寿司", price: "人均200元", area: "筑地市场、银座" },
      { name: "拉面", price: "人均50元", area: "一兰拉面、一风堂" },
      { name: "天妇罗", price: "人均100元", area: "浅草附近" },
      { name: "和牛烤肉", price: "人均300元", area: "新宿、涩谷" }
    ],
    budget: { low: 5000, high: 10000, breakdown: { hotel: "400-800元/晚", food: "200-400元/天", traffic: "50-100元/天", ticket: "100-300元" } },
    itinerary: [
      { day: 1, plan: "浅草寺 → 晴空塔 → 秋叶原 → 新宿" },
      { day: 2, plan: "涩谷 → 原宿竹下通 → 表参道 → 六本木夜景" },
      { day: 3, plan: "东京迪士尼 或 台场" },
      { day: 4, plan: "筑地市场 → 银座 → 皇居 → 东京塔" },
      { day: 5, plan: "自由活动 → 返程" }
    ]
  },
  {
    id: "102",
    name: "曼谷",
    country: "泰国",
    region: "东南亚",
    international: true,
    tags: ["美食探店", "城市人文", "网红打卡"],
    budget_level: "经济",
    recommend_days: 4,
    best_season: "11-次年2月",
    description: "微笑之都，寺庙与夜市交织的热带活力之城",
    attractions: [
      { name: "大皇宫", ticket: "约100元", duration: "2小时", tip: "着装要求严格，不能露肩露膝" },
      { name: "卧佛寺", ticket: "约40元", duration: "1.5小时", tip: "最大卧佛，泰式按摩发源地" },
      { name: "考山路", ticket: "免费", duration: "2小时", tip: "背包客天堂，夜生活丰富" },
      { name: "恰图恰周末市场", ticket: "免费", duration: "半天", tip: "全球最大周末市场" }
    ],
    foods: [
      { name: "冬阴功汤", price: "人均30元", area: "各大餐厅" },
      { name: "泰式炒河粉", price: "10-15元", area: "街头小摊" },
      { name: "芒果糯米饭", price: "10-15元", area: "街头、市场" },
      { name: "泰式奶茶", price: "5-8元", area: "随处可见" },
      { name: "海鲜烧烤", price: "人均60元", area: "拉差达夜市" }
    ],
    budget: { low: 2000, high: 4000, breakdown: { hotel: "100-300元/晚", food: "60-120元/天", traffic: "20-50元/天", ticket: "100-200元" } },
    itinerary: [
      { day: 1, plan: "大皇宫 → 卧佛寺 → 湄南河游船 → 考山路" },
      { day: 2, plan: "恰图恰市场 → 暹罗商圈 → 拉差达夜市" },
      { day: 3, plan: "丹嫩沙多水上市场 → 铁道市场 → Jodd Fairs夜市" },
      { day: 4, plan: "四面佛 → 免税店购物 → 返程" }
    ]
  },
  {
    id: "103",
    name: "首尔",
    country: "韩国",
    region: "东亚",
    international: true,
    tags: ["美食探店", "城市人文", "网红打卡"],
    budget_level: "舒适",
    recommend_days: 4,
    best_season: "春秋两季",
    description: "韩流之都，从宫殿到韩屋村的古今交融",
    attractions: [
      { name: "景福宫", ticket: "约20元", duration: "2小时", tip: "穿韩服免门票" },
      { name: "北村韩屋村", ticket: "免费", duration: "1.5小时", tip: "传统韩屋建筑群" },
      { name: "明洞", ticket: "免费", duration: "2小时", tip: "购物圣地" },
      { name: "南山首尔塔", ticket: "约60元", duration: "1.5小时", tip: "挂同心锁的浪漫地标" }
    ],
    foods: [
      { name: "韩式烤肉", price: "人均100元", area: "弘大、新村" },
      { name: "部队火锅", price: "人均50元", area: "明洞附近" },
      { name: "炸鸡啤酒", price: "人均60元", area: "到处都有" },
      { name: "参鸡汤", price: "人均80元", area: "土俗村" },
      { name: "街头小吃", price: "5-15元", area: "明洞、广藏市场" }
    ],
    budget: { low: 3000, high: 6000, breakdown: { hotel: "200-400元/晚", food: "100-200元/天", traffic: "30-60元/天", ticket: "50-150元" } },
    itinerary: [
      { day: 1, plan: "景福宫 → 北村韩屋村 → 三清洞 → 仁寺洞" },
      { day: 2, plan: "明洞购物 → 南山首尔塔 → 南大门市场" },
      { day: 3, plan: "弘大 → 延南洞 → 汗蒸幕体验" },
      { day: 4, plan: "广藏市场 → 东大门 → 返程" }
    ]
  },
  {
    id: "104",
    name: "清迈",
    country: "泰国",
    region: "东南亚",
    international: true,
    tags: ["古镇慢生活", "自然风光", "美食探店"],
    budget_level: "穷游",
    recommend_days: 4,
    best_season: "11-次年2月",
    description: "泰北玫瑰，古城寺庙间的慢时光",
    attractions: [
      { name: "素贴山双龙寺", ticket: "免费", duration: "2小时", tip: "俯瞰清迈全景" },
      { name: "清迈古城", ticket: "免费", duration: "半天", tip: "寺庙众多，步行即可" },
      { name: "周日夜市", ticket: "免费", duration: "2小时", tip: "清迈最大最热闹的夜市" },
      { name: "丛林飞跃", ticket: "约200元", duration: "半天", tip: "刺激的丛林体验" }
    ],
    foods: [
      { name: "咖喱面", price: "10-15元", area: "古城内" },
      { name: "芒果糯米饭", price: "8-12元", area: "夜市" },
      { name: "泰北烤肠", price: "5-10元", area: "夜市" },
      { name: "海南鸡饭", price: "10-15元", area: "古城" }
    ],
    budget: { low: 1500, high: 3000, breakdown: { hotel: "60-150元/晚", food: "40-80元/天", traffic: "15-30元/天", ticket: "50-200元" } },
    itinerary: [
      { day: 1, plan: "清迈古城寺庙群 → 塔佩门 → 周六夜市" },
      { day: 2, plan: "素贴山双龙寺 → 蒲屏皇宫 → 宁曼路" },
      { day: 3, plan: "丛林飞跃 → 清迈夜间动物园" },
      { day: 4, plan: "大象保护营 → 周日夜市 → 返程" }
    ]
  },
  {
    id: "105",
    name: "巴黎",
    country: "法国",
    region: "欧洲",
    international: true,
    tags: ["城市人文", "美食探店", "网红打卡"],
    budget_level: "轻奢",
    recommend_days: 5,
    best_season: "春季（4-6月）、秋季（9-10月）",
    description: "浪漫之都，塞纳河畔的永恒优雅",
    attractions: [
      { name: "埃菲尔铁塔", ticket: "约170元", duration: "2小时", tip: "日落时分最美" },
      { name: "卢浮宫", ticket: "约120元", duration: "半天", tip: "蒙娜丽莎、断臂维纳斯必看" },
      { name: "凯旋门", ticket: "约80元", duration: "1小时", tip: "登顶俯瞰香榭丽舍" },
      { name: "凡尔赛宫", ticket: "约150元", duration: "半天", tip: "建议单独一天前往" }
    ],
    foods: [
      { name: "法式可丽饼", price: "30-50元", area: "街头小摊" },
      { name: "法式蜗牛", price: "人均150元", area: "拉丁区" },
      { name: "马卡龙", price: "15-25元/个", area: "Ladurée、Pierre Hermé" },
      { name: "法棍三明治", price: "30-50元", area: "街头面包店" }
    ],
    budget: { low: 8000, high: 15000, breakdown: { hotel: "600-1200元/晚", food: "200-400元/天", traffic: "50-100元/天", ticket: "300-600元" } },
    itinerary: [
      { day: 1, plan: "埃菲尔铁塔 → 塞纳河游船 → 特罗卡德罗广场" },
      { day: 2, plan: "卢浮宫 → 杜乐丽花园 → 协和广场 → 香榭丽舍" },
      { day: 3, plan: "凯旋门 → 蒙马特高地 → 圣心大教堂" },
      { day: 4, plan: "凡尔赛宫一日游" },
      { day: 5, plan: "奥赛博物馆 → 左岸咖啡 → 购物 → 返程" }
    ]
  },
  {
    id: "106",
    name: "巴厘岛",
    country: "印度尼西亚",
    region: "东南亚",
    international: true,
    tags: ["海滨度假", "自然风光", "古镇慢生活"],
    budget_level: "舒适",
    recommend_days: 5,
    best_season: "4-10月（旱季）",
    description: "神仙岛屿，梯田与海神庙的热带乌托邦",
    attractions: [
      { name: "海神庙", ticket: "约30元", duration: "2小时", tip: "日落时分最壮观" },
      { name: "乌布稻田", ticket: "免费", duration: "2小时", tip: "德格拉朗梯田最美" },
      { name: "库塔海滩", ticket: "免费", duration: "半天", tip: "冲浪胜地" },
      { name: "圣泉寺", ticket: "约15元", duration: "1.5小时", tip: "净化心灵的圣泉" }
    ],
    foods: [
      { name: "脏鸭餐", price: "人均60元", area: "乌布" },
      { name: "沙爹烤肉", price: "人均30元", area: "各地" },
      { name: "印尼炒饭", price: "人均20元", area: "各地" },
      { name: "猪扒饭", price: "人均40元", area: "库塔、水明漾" }
    ],
    budget: { low: 3000, high: 6000, breakdown: { hotel: "200-500元/晚", food: "80-150元/天", traffic: "50-100元/天", ticket: "50-150元" } },
    itinerary: [
      { day: 1, plan: "库塔海滩 → 水明漾 → 金巴兰日落" },
      { day: 2, plan: "乌布皇宫 → 猴林 → 德格拉朗梯田" },
      { day: 3, plan: "圣泉寺 → 象窟 → 乌布市场" },
      { day: 4, plan: "海神庙 → 悬崖秋千 → SPA体验" },
      { day: 5, plan: "蓝梦岛一日游 → 返程" }
    ]
  },
  {
    id: "107",
    name: "悉尼",
    country: "澳大利亚",
    region: "大洋洲",
    international: true,
    tags: ["城市人文", "海滨度假", "自然风光"],
    budget_level: "轻奢",
    recommend_days: 5,
    best_season: "10-次年4月（南半球夏季）",
    description: "南半球的海港明珠，阳光与海浪的澳式生活",
    attractions: [
      { name: "悉尼歌剧院", ticket: "约200元", duration: "2小时", tip: "入内参观需预约" },
      { name: "海港大桥", ticket: "攀登约1000元", duration: "2小时", tip: "不攀登也可步行过桥" },
      { name: "邦迪海滩", ticket: "免费", duration: "半天", tip: "悉尼最著名海滩" },
      { name: "蓝山国家公园", ticket: "免费", duration: "1天", tip: "三姐妹峰、缆车体验" }
    ],
    foods: [
      { name: "生蚝", price: "人均100元", area: "鱼市场" },
      { name: "肉派", price: "15-25元", area: "各地面包店" },
      { name: "澳洲牛排", price: "人均200元", area: "环形码头附近" },
      { name: "Flat White咖啡", price: "20-30元", area: "各咖啡店" }
    ],
    budget: { low: 8000, high: 15000, breakdown: { hotel: "500-1000元/晚", food: "200-350元/天", traffic: "50-100元/天", ticket: "200-500元" } },
    itinerary: [
      { day: 1, plan: "悉尼歌剧院 → 海港大桥 → 环形码头 → 达令港" },
      { day: 2, plan: "邦迪海滩 → 海崖步道 → 岩石区" },
      { day: 3, plan: "蓝山国家公园一日游" },
      { day: 4, plan: "悉尼鱼市场 → 市中心购物 → 植物园" },
      { day: 5, plan: "塔龙加动物园 → 曼利海滩 → 返程" }
    ]
  },
  {
    id: "108",
    name: "纽约",
    country: "美国",
    region: "北美",
    international: true,
    tags: ["城市人文", "美食探店", "网红打卡"],
    budget_level: "轻奢",
    recommend_days: 5,
    best_season: "春季（4-6月）、秋季（9-11月）",
    description: "不夜城，世界的十字路口",
    attractions: [
      { name: "自由女神像", ticket: "约150元", duration: "半天", tip: "提前预约渡轮" },
      { name: "时代广场", ticket: "免费", duration: "1小时", tip: "跨年夜最震撼" },
      { name: "中央公园", ticket: "免费", duration: "2小时", tip: "四季皆美" },
      { name: "帝国大厦", ticket: "约250元", duration: "1.5小时", tip: "夜景最佳" },
      { name: "大都会博物馆", ticket: "约150元", duration: "半天", tip: "世界四大博物馆之一" }
    ],
    foods: [
      { name: "纽约披萨", price: "20-30元/片", area: "Joe's Pizza" },
      { name: "贝果", price: "20-35元", area: "Russ & Daughters" },
      { name: "芝士蛋糕", price: "40-60元", area: "Junior's" },
      { name: "牛排", price: "人均300元", area: "Peter Luger" }
    ],
    budget: { low: 10000, high: 20000, breakdown: { hotel: "800-1500元/晚", food: "250-500元/天", traffic: "50-100元/天", ticket: "300-600元" } },
    itinerary: [
      { day: 1, plan: "自由女神 → 华尔街 → 911纪念馆 → 布鲁克林大桥" },
      { day: 2, plan: "中央公园 → 大都会博物馆 → 第五大道" },
      { day: 3, plan: "帝国大厦 → 时代广场 → 百老汇" },
      { day: 4, plan: "SoHo → 唐人街 → 小意大利 → 高线公园" },
      { day: 5, plan: "第五大道购物 → 洛克菲勒中心 → 返程" }
    ]
  }
];

/**
 * 预算等级映射
 */
const BUDGET_MAP = {
  "穷游": { min: 0, max: 500, label: "穷游", sub: "人均500以内/3天" },
  "经济": { min: 500, max: 1000, label: "经济", sub: "人均500-1000/3天" },
  "舒适": { min: 1000, max: 2000, label: "舒适", sub: "人均1000-2000/3天" },
  "轻奢": { min: 2000, max: Infinity, label: "轻奢", sub: "人均2000以上/3天" }
};

/**
 * 区域列表
 */
const REGIONS = {
  domestic: [
    { key: "all", label: "全部" },
    { key: "华东", label: "华东" },
    { key: "华南", label: "华南" },
    { key: "华中", label: "华中" },
    { key: "华北", label: "华北" },
    { key: "西南", label: "西南" },
    { key: "西北", label: "西北" },
    { key: "东北", label: "东北" }
  ],
  international: [
    { key: "all", label: "全部" },
    { key: "东南亚", label: "东南亚" },
    { key: "东亚", label: "东亚" },
    { key: "欧洲", label: "欧洲" },
    { key: "大洋洲", label: "大洋洲" },
    { key: "北美", label: "北美" }
  ]
};

const TAG_OPTIONS = ["自然风光", "城市人文", "美食探店", "海滨度假", "古镇慢生活", "网红打卡"];
const DAYS_OPTIONS = [
  { key: "short", label: "1-2天", min: 1, max: 2 },
  { key: "medium", label: "3-4天", min: 3, max: 4 },
  { key: "long", label: "5天+", min: 5, max: 99 }
];
