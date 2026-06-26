import type { HeatmapProvince } from "@/types";

// 全国省份品牌资产分布数据
export const HEATMAP_DATA: HeatmapProvince[] = [
  {
    name: "广东",
    code: "GD",
    assetCount: 9,
    highGradeCount: 4,
    marketCoverage: 95,
    topAssets: ["华龙一号", "和睦系统", "核能管家", "核电工程建设服务"],
    cities: [
      { name: "深圳", count: 5 },
      { name: "广州", count: 2 },
      { name: "阳江", count: 1 },
      { name: "台山", count: 1 },
    ],
  },
  {
    name: "北京",
    code: "BJ",
    assetCount: 6,
    highGradeCount: 2,
    marketCoverage: 80,
    topAssets: ["核安全文化", "小型堆技术", "中广核工匠精神"],
    cities: [{ name: "北京", count: 6 }],
  },
  {
    name: "四川",
    code: "SC",
    assetCount: 5,
    highGradeCount: 2,
    marketCoverage: 70,
    topAssets: ["钴-60放射源", "核级锆材", "放射性药物", "核燃料循环服务"],
    cities: [
      { name: "成都", count: 3 },
      { name: "宜宾", count: 2 },
    ],
  },
  {
    name: "江苏",
    code: "JS",
    assetCount: 4,
    highGradeCount: 1,
    marketCoverage: 65,
    topAssets: ["电子加速器", "采埃孚辐照", "辐射监测设备"],
    cities: [
      { name: "苏州", count: 2 },
      { name: "南京", count: 1 },
      { name: "连云港", count: 1 },
    ],
  },
  {
    name: "福建",
    code: "FJ",
    assetCount: 4,
    highGradeCount: 2,
    marketCoverage: 60,
    topAssets: ["海上风电整机", "中广核储能"],
    cities: [
      { name: "福州", count: 2 },
      { name: "宁德", count: 1 },
      { name: "漳州", count: 1 },
    ],
  },
  {
    name: "新疆",
    code: "XJ",
    assetCount: 3,
    highGradeCount: 1,
    marketCoverage: 55,
    topAssets: ["中广核风电", "中广核氢能"],
    cities: [
      { name: "乌鲁木齐", count: 1 },
      { name: "哈密", count: 1 },
      { name: "达坂城", count: 1 },
    ],
  },
  {
    name: "山东",
    code: "SD",
    assetCount: 3,
    highGradeCount: 1,
    marketCoverage: 50,
    topAssets: ["核能供热"],
    cities: [
      { name: "青岛", count: 1 },
      { name: "海阳", count: 1 },
      { name: "荣成", count: 1 },
    ],
  },
  {
    name: "浙江",
    code: "ZJ",
    assetCount: 2,
    highGradeCount: 0,
    marketCoverage: 45,
    topAssets: ["中广核燃气发电(已退出)"],
    cities: [{ name: "杭州", count: 1 }, { name: "温州", count: 1 }],
  },
  {
    name: "上海",
    code: "SH",
    assetCount: 2,
    highGradeCount: 0,
    marketCoverage: 50,
    topAssets: ["核级阀门"],
    cities: [{ name: "上海", count: 2 }],
  },
  {
    name: "湖北",
    code: "HB",
    assetCount: 2,
    highGradeCount: 0,
    marketCoverage: 40,
    topAssets: ["智慧水务平台"],
    cities: [{ name: "武汉", count: 2 }],
  },
  {
    name: "广西",
    code: "GX",
    assetCount: 1,
    highGradeCount: 0,
    marketCoverage: 35,
    topAssets: ["中广核防城港核电"],
    cities: [{ name: "防城港", count: 1 }],
  },
  {
    name: "辽宁",
    code: "LN",
    assetCount: 1,
    highGradeCount: 0,
    marketCoverage: 30,
    topAssets: ["红沿河核电"],
    cities: [{ name: "大连", count: 1 }],
  },
];

// 热力视图类型
export type HeatmapView = "数量" | "等级" | "市场覆盖";

// 热力色阶
export const HEAT_COLORS = [
  "#EAF2FB",
  "#BFDBFE",
  "#7DD3FC",
  "#3B82F6",
  "#1E5AA8",
  "#0A2540",
];
