import type { GraphNode, GraphLink } from "@/types";

// 关联图谱节点
export const GRAPH_NODES: GraphNode[] = [
  // 品牌资产节点
  { id: "a001", label: "华龙一号", type: "asset", properties: { level: "A1", type: "产品品牌", unit: "中广核工程" } },
  { id: "a003", label: "和睦系统", type: "asset", properties: { level: "A1", type: "技术品牌", unit: "中广核工程" } },
  { id: "a002", label: "核能管家", type: "asset", properties: { level: "A2", type: "服务品牌", unit: "大亚湾" } },
  { id: "a004", label: "中广核风电", type: "asset", properties: { level: "A2", type: "产品品牌", unit: "新能源" } },
  { id: "a005", label: "中广核太阳能", type: "asset", properties: { level: "A2", type: "产品品牌", unit: "新能源" } },
  { id: "a015", label: "小型堆技术", type: "asset", properties: { level: "A2", type: "技术品牌", unit: "研究院" } },
  { id: "a011", label: "核安全文化", type: "asset", properties: { level: "B1", type: "文化品牌", unit: "党群部" } },
  { id: "a023", label: "海上风电整机", type: "asset", properties: { level: "A2", type: "产品品牌", unit: "新能源" } },

  // 组织单位节点
  { id: "u1", label: "中广核工程有限公司", type: "org", properties: { type: "成员公司", level: "二级" } },
  { id: "u2", label: "大亚湾核电运营公司", type: "org", properties: { type: "成员公司", level: "二级" } },
  { id: "u3", label: "中广核新能源控股", type: "org", properties: { type: "成员公司", level: "二级" } },
  { id: "u4", label: "中广核研究院", type: "org", properties: { type: "成员公司", level: "二级" } },
  { id: "u5", label: "集团党群工作部", type: "org", properties: { type: "集团部门", level: "集团" } },

  // 产业领域节点
  { id: "d1", label: "核能发电", type: "domain", properties: { category: "主业" } },
  { id: "d2", label: "新能源", type: "domain", properties: { category: "主业" } },
  { id: "d3", label: "核技术应用", type: "domain", properties: { category: "新兴" } },
  { id: "d4", label: "数字化与智能", type: "domain", properties: { category: "新兴" } },

  // 技术标签节点
  { id: "t1", label: "三代核电", type: "tech", properties: { track: "反应堆" } },
  { id: "t2", label: "DCS仪控", type: "tech", properties: { track: "数字化" } },
  { id: "t3", label: "海上风电", type: "tech", properties: { track: "新能源" } },
  { id: "t4", label: "小型堆", type: "tech", properties: { track: "反应堆" } },
  { id: "t5", label: "智能运维", type: "tech", properties: { track: "数字化" } },

  // 客户群体节点
  { id: "c1", label: "核电运营商", type: "customer", properties: { industry: "能源" } },
  { id: "c2", label: "国家电网", type: "customer", properties: { industry: "电网" } },
  { id: "c3", label: "海外能源业主", type: "customer", properties: { industry: "能源" } },
  { id: "c4", label: "工业企业", type: "customer", properties: { industry: "工业" } },
];

// 关联图谱关系
export const GRAPH_LINKS: GraphLink[] = [
  // 归属关系: 资产 -> 单位
  { source: "a001", target: "u1", type: "归属" },
  { source: "a003", target: "u1", type: "归属" },
  { source: "a002", target: "u2", type: "归属" },
  { source: "a004", target: "u3", type: "归属" },
  { source: "a005", target: "u3", type: "归属" },
  { source: "a015", target: "u4", type: "归属" },
  { source: "a011", target: "u5", type: "归属" },
  { source: "a023", target: "u3", type: "归属" },

  // 归属关系: 资产 -> 领域
  { source: "a001", target: "d1", type: "归属" },
  { source: "a002", target: "d1", type: "归属" },
  { source: "a003", target: "d4", type: "归属" },
  { source: "a004", target: "d2", type: "归属" },
  { source: "a005", target: "d2", type: "归属" },
  { source: "a015", target: "d1", type: "归属" },
  { source: "a011", target: "d1", type: "归属" },
  { source: "a023", target: "d2", type: "归属" },

  // 技术关联
  { source: "a001", target: "t1", type: "技术关联" },
  { source: "a003", target: "t2", type: "技术关联" },
  { source: "a002", target: "t5", type: "技术关联" },
  { source: "a004", target: "t3", type: "技术关联" },
  { source: "a023", target: "t3", type: "技术关联" },
  { source: "a015", target: "t4", type: "技术关联" },
  { source: "a002", target: "t5", type: "技术关联" },

  // 市场协同 (多个资产 -> 共同客户)
  { source: "a001", target: "c1", type: "市场协同" },
  { source: "a002", target: "c1", type: "市场协同" },
  { source: "a001", target: "c3", type: "市场协同" },
  { source: "a003", target: "c3", type: "市场协同" },
  { source: "a004", target: "c2", type: "市场协同" },
  { source: "a005", target: "c2", type: "市场协同" },
  { source: "a023", target: "c2", type: "市场协同" },
  { source: "a004", target: "c4", type: "市场协同" },
  { source: "a005", target: "c4", type: "市场协同" },
];

// 节点类型配置
export const NODE_TYPE_CONFIG = {
  asset: { color: "#1E5AA8", label: "品牌资产", icon: "Package" },
  org: { color: "#00B8A9", label: "组织单位", icon: "Building2" },
  domain: { color: "#7C3AED", label: "产业领域", icon: "Layers" },
  tech: { color: "#F5A623", label: "技术标签", icon: "Cpu" },
  customer: { color: "#DB2777", label: "客户群体", icon: "Users" },
} as const;
