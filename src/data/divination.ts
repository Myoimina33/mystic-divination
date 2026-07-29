import {
  Compass,
  Star,
  Sparkles,
  Moon,
  Binary,
  Flower2,
  Hash,
  BookOpen,
  Users,
  CalendarDays,
  Sun,
  TrendingUp,
  Heart,
  Brain,
} from "lucide-react";

export interface DivinationType {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  icon: typeof Compass;
  category: "eastern" | "western" | "featured";
  color: string;
  bgColor: string;
  path: string;
  available: boolean;
  tag?: string;
}

export const divinationTypes: DivinationType[] = [
  // 东方体系
  {
    id: "bazi",
    name: "八字命理",
    nameEn: "BaZi",
    description: "四柱八字排盘，分析命理格局、五行强弱、大运流年",
    icon: Compass,
    category: "eastern",
    color: "#C62828",
    bgColor: "from-red-900/30 to-amber-900/30",
    path: "/bazi",
    available: true,
    tag: "核心",
  },
  {
    id: "ziwei",
    name: "紫微斗数",
    nameEn: "ZiWei",
    description: "12宫位+14主星，三方四正，运限精析",
    icon: Star,
    category: "eastern",
    color: "#6A1B9A",
    bgColor: "from-purple-900/30 to-indigo-900/30",
    path: "/ziwei",
    available: true,
    tag: "核心",
  },
  {
    id: "liuyao",
    name: "六爻占卜",
    nameEn: "LiuYao",
    description: "硬币起卦，六爻纳甲，断事吉凶",
    icon: Binary,
    category: "eastern",
    color: "#1B5E20",
    bgColor: "from-green-900/30 to-teal-900/30",
    path: "/liuyao",
    available: false,
  },
  {
    id: "meihua",
    name: "梅花易数",
    nameEn: "MeiHua",
    description: "年月日时起卦，体用生克，万物类象",
    icon: Flower2,
    category: "eastern",
    color: "#BF360C",
    bgColor: "from-orange-900/30 to-amber-900/30",
    path: "/meihua",
    available: false,
  },
  {
    id: "qimen",
    name: "奇门遁甲",
    nameEn: "QiMen",
    description: "九宫八门，时空盘局，策略预测",
    icon: Hash,
    category: "eastern",
    color: "#004D40",
    bgColor: "from-teal-900/30 to-cyan-900/30",
    path: "/qimen",
    available: false,
  },
  {
    id: "jiemeng",
    name: "周公解梦",
    nameEn: "Dream",
    description: "梦境解析，探索潜意识，吉凶预示",
    icon: Moon,
    category: "eastern",
    color: "#1A237E",
    bgColor: "from-indigo-900/30 to-blue-900/30",
    path: "/jiemeng",
    available: false,
  },

  // 西方体系
  {
    id: "tarot",
    name: "塔罗占卜",
    nameEn: "Tarot",
    description: "9种牌阵，78张完整牌面，正逆位解读",
    icon: Sparkles,
    category: "western",
    color: "#880E4F",
    bgColor: "from-pink-900/30 to-rose-900/30",
    path: "/tarot",
    available: true,
    tag: "热门",
  },
  {
    id: "horoscope",
    name: "星座运势",
    nameEn: "Horoscope",
    description: "12星座每日/周/月运势，星象分析",
    icon: Sun,
    category: "western",
    color: "#E65100",
    bgColor: "from-orange-900/30 to-yellow-900/30",
    path: "/horoscope",
    available: true,
    tag: "热门",
  },
  {
    id: "astrology",
    name: "西方占星",
    nameEn: "Astrology",
    description: "本命盘/合盘/行运，12宫位相位分析",
    icon: Star,
    category: "western",
    color: "#0D47A1",
    bgColor: "from-blue-900/30 to-sky-900/30",
    path: "/astrology",
    available: false,
  },

  // 特色功能
  {
    id: "kline",
    name: "人生K线",
    nameEn: "K-Line",
    description: "基于八字命理的百年人生运势量化K线图",
    icon: TrendingUp,
    category: "featured",
    color: "#B71C1C",
    bgColor: "from-red-900/40 to-orange-900/40",
    path: "/kline",
    available: false,
    tag: "创新",
  },
  {
    id: "heming",
    name: "合盘配对",
    nameEn: "Synastry",
    description: "情侣/商业/亲子关系匹配，多角度分析",
    icon: Heart,
    category: "featured",
    color: "#AD1457",
    bgColor: "from-pink-900/30 to-red-900/30",
    path: "/heming",
    available: false,
  },
  {
    id: "mbti",
    name: "MBTI × 命理",
    nameEn: "MBTI",
    description: "性格测试交叉分析，八字+星座综合解读",
    icon: Brain,
    category: "featured",
    color: "#283593",
    bgColor: "from-indigo-900/30 to-violet-900/30",
    path: "/mbti",
    available: false,
  },
  {
    id: "almanac",
    name: "每日黄历",
    nameEn: "Almanac",
    description: "今日宜忌、吉时方位、二十八星宿",
    icon: BookOpen,
    category: "featured",
    color: "#4A148C",
    bgColor: "from-purple-900/30 to-pink-900/30",
    path: "/almanac",
    available: false,
  },
  {
    id: "daily",
    name: "运势中心",
    nameEn: "Daily",
    description: "个人运势仪表盘，每日/月/年运势一览",
    icon: CalendarDays,
    category: "featured",
    color: "#01579B",
    bgColor: "from-blue-900/30 to-indigo-900/30",
    path: "/daily",
    available: false,
  },
];

export function getAvailableDivinations() {
  return divinationTypes.filter((d) => d.available);
}

export function getByCategory(category: DivinationType["category"]) {
  return divinationTypes.filter((d) => d.category === category);
}
