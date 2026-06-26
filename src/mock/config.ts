import type { RatingRule, AssetLevel, BrandType } from "@/types";

// 字典数据
export const DICT = {
  // 集团部门 + 成员公司
  units: [
    { name: "集团党群工作部", type: "集团部门" as const },
    { name: "集团科技管理部", type: "集团部门" as const },
    { name: "集团战略规划部", type: "集团部门" as const },
    { name: "大亚湾核电运营公司", type: "成员公司" as const },
    { name: "中广核工程有限公司", type: "成员公司" as const },
    { name: "中广核研究院有限公司", type: "成员公司" as const },
    { name: "中广核新能源控股有限公司", type: "成员公司" as const },
    { name: "中广核核技术应用有限公司", type: "成员公司" as const },
    { name: "中广核铀业有限公司", type: "成员公司" as const },
    { name: "中广核环保有限公司", type: "成员公司" as const },
  ],
  // 产业领域
  domains: [
    "核能发电",
    "核燃料循环",
    "核技术应用",
    "新能源",
    "数字化与智能",
    "环保与水务",
    "工程建设",
    "科技研发",
  ],
  // 品牌类型
  brandTypes: ["产品品牌", "服务品牌", "技术品牌", "文化品牌"] as BrandType[],
  // 产品/服务分类
  categories: [
    "清洁能源",
    "核能装备",
    "同位素制品",
    "辐射加工",
    "电子加速器",
    "智能装备",
    "运维服务",
    "工程建设服务",
    "技术服务",
    "咨询服务",
    "数字化平台",
    "安全文化",
  ],
  // 市场范围
  marketScopes: ["华南", "华东", "华北", "华中", "西南", "西北", "东北", "全国", "东南亚", "欧洲", "一带一路"],
  // 品牌建设情况
  brandBuilding: ["品牌视觉体系", "品牌传播推广", "品牌管理体系", "品牌价值评估", "品牌保护机制"],
  // 最高荣誉级别
  honors: ["国家级", "省部级", "集团级", "行业级", "公司级"],
  // 省份
  provinces: ["广东", "北京", "上海", "江苏", "浙江", "福建", "山东", "四川", "湖北", "广西", "辽宁", "新疆"],
};

// 评级等级
export const LEVELS: AssetLevel[] = ["A1", "A2", "B1", "B2", "C"];

// 评级等级配置（颜色、描述）
export const LEVEL_CONFIG: Record<AssetLevel, { color: string; bg: string; desc: string }> = {
  A1: { color: "#DC2626", bg: "bg-red-50 text-red-700 border-red-200", desc: "战略核心品牌" },
  A2: { color: "#EA580C", bg: "bg-orange-50 text-orange-700 border-orange-200", desc: "战略重要品牌" },
  B1: { color: "#F5A623", bg: "bg-amber-50 text-amber-700 border-amber-200", desc: "重点培育品牌" },
  B2: { color: "#CA8A04", bg: "bg-yellow-50 text-yellow-700 border-yellow-200", desc: "潜力培育品牌" },
  C: { color: "#3B82F6", bg: "bg-blue-50 text-blue-700 border-blue-200", desc: "基础品牌" },
};

// 品牌类型配置
export const TYPE_CONFIG: Record<BrandType, { color: string; bg: string; icon: string }> = {
  产品品牌: { color: "#1E5AA8", bg: "bg-brand-mist text-brand-tech", icon: "Package" },
  服务品牌: { color: "#00B8A9", bg: "bg-teal-50 text-teal-700", icon: "Handshake" },
  技术品牌: { color: "#7C3AED", bg: "bg-violet-50 text-violet-700", icon: "Cpu" },
  文化品牌: { color: "#DB2777", bg: "bg-pink-50 text-pink-700", icon: "Heart" },
};

// 资产状态配置
export const STATUS_CONFIG: Record<string, { color: string; bg: string }> = {
  在库正常: { color: "#059669", bg: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  变更中: { color: "#F5A623", bg: "bg-amber-50 text-amber-700 border-amber-200" },
  调拨中: { color: "#7C3AED", bg: "bg-violet-50 text-violet-700 border-violet-200" },
  盘点中: { color: "#1E5AA8", bg: "bg-blue-50 text-blue-700 border-blue-200" },
  已退出: { color: "#64748B", bg: "bg-slate-100 text-slate-600 border-slate-200" },
};

// 评级规则矩阵 - 维度1: 品牌类型, 维度2: 年平均销售额档位
export const RATING_RULE: RatingRule = {
  id: "rule-v2.3",
  version: "v2.3",
  effectiveDate: "2025-01-01",
  status: "生效中",
  dimensions: [
    {
      key: "brandType",
      name: "品牌类型",
      options: [
        { label: "产品品牌", value: "产品品牌" },
        { label: "服务品牌", value: "服务品牌" },
        { label: "技术品牌", value: "技术品牌" },
        { label: "文化品牌", value: "文化品牌" },
      ],
    },
    {
      key: "avgSales",
      name: "年平均销售额",
      options: [
        { label: "亿级(≥10000万)", value: "亿级" },
        { label: "千万级(1000-10000万)", value: "千万级" },
        { label: "百万级(100-1000万)", value: "百万级" },
        { label: "百万级以下(<100万)", value: "小额" },
      ],
    },
  ],
  matrix: [
    // 产品品牌
    { dim1Value: "产品品牌", dim2Value: "亿级", level: "A1" },
    { dim1Value: "产品品牌", dim2Value: "千万级", level: "A2" },
    { dim1Value: "产品品牌", dim2Value: "百万级", level: "B1" },
    { dim1Value: "产品品牌", dim2Value: "小额", level: "C" },
    // 服务品牌
    { dim1Value: "服务品牌", dim2Value: "亿级", level: "A1" },
    { dim1Value: "服务品牌", dim2Value: "千万级", level: "B1" },
    { dim1Value: "服务品牌", dim2Value: "百万级", level: "B2" },
    { dim1Value: "服务品牌", dim2Value: "小额", level: "C" },
    // 技术品牌
    { dim1Value: "技术品牌", dim2Value: "亿级", level: "A2" },
    { dim1Value: "技术品牌", dim2Value: "千万级", level: "B1" },
    { dim1Value: "技术品牌", dim2Value: "百万级", level: "B2" },
    { dim1Value: "技术品牌", dim2Value: "小额", level: "C" },
    // 文化品牌
    { dim1Value: "文化品牌", dim2Value: "亿级", level: "B1" },
    { dim1Value: "文化品牌", dim2Value: "千万级", level: "B2" },
    { dim1Value: "文化品牌", dim2Value: "百万级", level: "C" },
    { dim1Value: "文化品牌", dim2Value: "小额", level: "C" },
  ],
};

// 编码规则
export const CODING_RULE = {
  prefix: "CGN",
  segments: [
    { name: "集团代码", value: "CGN", length: 3, desc: "中广核集团固定代码" },
    { name: "品牌类型码", value: "{P/S/T/C}", length: 1, desc: "产品P/服务S/技术T/文化C" },
    { name: "年份", value: "{YYYY}", length: 4, desc: "入库年份" },
    { name: "流水号", value: "{NNNN}", length: 4, desc: "年度内顺序号" },
  ],
  example: "CGN-P-2025-0001",
};

// 证书模板
export const CERTIFICATE_TEMPLATE = {
  title: "中广核集团品牌资产认定证书",
  issuingAuthority: "中国广核集团有限公司",
  fields: [
    "品牌评价等级",
    "资产编号",
    "公司名称",
    "类别",
    "产业领域",
    "简介",
    "核心竞争力",
    "目前市场范围",
    "年平均销售额",
    "注册日期",
    "有效期",
  ],
};
