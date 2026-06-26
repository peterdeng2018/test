import type { DashboardKPI } from "@/types";

// 看板KPI
export const DASHBOARD_KPI: DashboardKPI = {
  totalAssets: 32,
  activeAssets: 30,
  exitedAssets: 2,
  newThisYear: 7,
  conversionRate: 78.5,
  avgApprovalDays: 12.3,
  cultivationCount: 18,
  yearlyCompleteRate: 65.2,
};

// 等级分布
export const LEVEL_DISTRIBUTION = [
  { name: "A1", value: 3, color: "#DC2626" },
  { name: "A2", value: 6, color: "#EA580C" },
  { name: "B1", value: 9, color: "#F5A623" },
  { name: "B2", value: 7, color: "#CA8A04" },
  { name: "C", value: 5, color: "#3B82F6" },
];

// 品牌类型分布
export const TYPE_DISTRIBUTION = [
  { name: "产品品牌", value: 12, color: "#1E5AA8" },
  { name: "服务品牌", value: 8, color: "#00B8A9" },
  { name: "技术品牌", value: 9, color: "#7C3AED" },
  { name: "文化品牌", value: 3, color: "#DB2777" },
];

// 单位分布 TOP10
export const UNIT_DISTRIBUTION = [
  { name: "中广核新能源控股有限公司", value: 8 },
  { name: "中广核工程有限公司", value: 6 },
  { name: "中广核核技术应用有限公司", value: 6 },
  { name: "中广核研究院有限公司", value: 4 },
  { name: "大亚湾核电运营公司", value: 3 },
  { name: "中广核铀业有限公司", value: 3 },
  { name: "中广核环保有限公司", value: 2 },
  { name: "集团党群工作部", value: 3 },
];

// 领域分布
export const DOMAIN_DISTRIBUTION = [
  { name: "核能发电", value: 11 },
  { name: "新能源", value: 8 },
  { name: "核技术应用", value: 6 },
  { name: "核燃料循环", value: 3 },
  { name: "数字化与智能", value: 3 },
  { name: "环保与水务", value: 2 },
  { name: "工程建设", value: 2 },
  { name: "科技研发", value: 1 },
];

// 近12个月趋势
export const MONTHLY_TREND = [
  { month: "2025-07", newAdd: 2, exit: 0, levelChange: 1 },
  { month: "2025-08", newAdd: 1, exit: 0, levelChange: 0 },
  { month: "2025-09", newAdd: 3, exit: 1, levelChange: 1 },
  { month: "2025-10", newAdd: 2, exit: 0, levelChange: 0 },
  { month: "2025-11", newAdd: 1, exit: 0, levelChange: 2 },
  { month: "2025-12", newAdd: 4, exit: 0, levelChange: 1 },
  { month: "2026-01", newAdd: 2, exit: 1, levelChange: 0 },
  { month: "2026-02", newAdd: 3, exit: 0, levelChange: 1 },
  { month: "2026-03", newAdd: 5, exit: 0, levelChange: 2 },
  { month: "2026-04", newAdd: 2, exit: 0, levelChange: 1 },
  { month: "2026-05", newAdd: 4, exit: 0, levelChange: 1 },
  { month: "2026-06", newAdd: 3, exit: 1, levelChange: 2 },
];

// 盘点运营指标
export const INVENTORY_KPI = {
  yearlyCompleteRate: 73.3,
  matchRate: 90.9,
  diffResolveRate: 66.7,
};

// 培育效率
export const CULTIVATION_STATS = {
  total: 18,
  completed: 14,
  inProgress: 3,
  rejected: 1,
  avgDays: 12.3,
  conversionRate: 77.8,
};
