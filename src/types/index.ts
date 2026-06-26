// 品牌资产相关类型定义

// 资产状态机
export type AssetStatus =
  | "在库正常"
  | "变更中"
  | "调拨中"
  | "盘点中"
  | "已退出";

// 品牌类型
export type BrandType = "产品品牌" | "服务品牌" | "技术品牌" | "文化品牌";

// 评级等级
export type AssetLevel = "A1" | "A2" | "B1" | "B2" | "C";

// 品牌资产
export interface Asset {
  id: string;
  code: string; // 资产编号
  name: string; // 品牌名称
  type: BrandType; // 品牌类型
  level: AssetLevel; // 评级
  unit: string; // 归属单位
  unitType: "集团部门" | "成员公司";
  domain: string; // 产业领域
  status: AssetStatus;
  category: string; // 产品/服务分类
  intro: string; // 简介
  coreCompetency: string; // 核心竞争力
  marketScope: string[]; // 市场范围
  targetCustomers: string; // 目标客户群体
  avgSales: number; // 年平均销售额(万元)
  externalSalesRatio: number; // 集团外部销售占比%
  avgProfit: number; // 年平均利润(万元)
  registerDate: string; // 注册日期
  validDate: string; // 有效期
  highestHonor: string; // 最高荣誉级别
  brandLogo?: string; // 专属品牌标识
  portfolioIds: string[]; // 关联组合
  region: string; // 主要市场区域(省份)
  techTags: string[]; // 技术标签
  createdAt: string;
  updatedAt: string;
}

// 培育申请单节点
export type CultivationNode =
  | "创建申请"
  | "信息补充"
  | "等级确认"
  | "单位审核"
  | "集团审核"
  | "确认入库";

export type CultivationStatus = "进行中" | "已完成" | "已驳回" | "草稿";

// 培育申请单
export interface Cultivation {
  id: string;
  applyNo: string; // 申请单号
  assetName: string; // 标的名称
  category: string; // 类别
  unit: string; // 归属单位
  contact: string; // 标的对接人
  domain: string; // 所属集团领域
  currentNode: number; // 当前节点 1-6
  status: CultivationStatus;
  autoLevel: AssetLevel; // 自动评级
  finalLevel?: AssetLevel; // 最终评级
  isAppeal: boolean; // 是否申诉
  appealLevel?: AssetLevel; // 申诉目标评级
  appealReason?: string; // 申诉说明
  // 基本信息标签页
  researchTime?: string;
  trialTime?: string;
  expectedSalesTime?: string;
  salesTime?: string;
  intro?: string;
  coreCompetency?: string;
  // 战略与市场
  strategicFit?: boolean;
  partyApproved?: boolean;
  marketScope?: string[];
  targetCustomers?: string;
  avgSales?: number;
  externalSalesRatio?: number;
  avgProfit?: number;
  highestHonor?: string;
  // 品牌化
  brandType?: BrandType;
  brandName?: string;
  trademarkStatus?: "已注册" | "注册中" | "待注册";
  trademarkDate?: string;
  trademarkValidDate?: string;
  brandBuilding?: string[];
  // 审批记录
  approvals: ApprovalRecord[];
  attachments: Attachment[];
  createdAt: string;
  assetId?: string; // 入库后关联的资产ID
}

// 审批记录
export interface ApprovalRecord {
  node: CultivationNode;
  approver: string;
  approverRole: string;
  result: "通过" | "驳回" | "补充意见" | "待审批";
  opinion: string;
  time: string;
}

// 附件
export interface Attachment {
  id: string;
  name: string;
  type: "doc" | "pdf" | "pptx" | "xlsx" | "img";
  size: string;
  uploadTime: string;
}

// 品牌组合
export interface Portfolio {
  id: string;
  name: string; // 组合名称
  domain: string; // 所属领域
  positioning: string; // 组合定位
  owner: string; // 管理责任人
  scope: "集团级" | "公司级"; // 管理范围
  unit: string; // 创建单位
  assetIds: string[]; // 包含资产
  status: "启用" | "停用";
  createdAt: string;
  description: string;
}

// 变更类型
export type ChangeType = "基础信息变更" | "品牌属性变更" | "评级调整";
export type ChangeStatus = "审批中" | "已通过" | "已驳回";

// 变更申请
export interface ChangeRequest {
  id: string;
  applyNo: string;
  assetId: string;
  assetName: string;
  type: ChangeType;
  reason: string;
  changes: ChangeField[];
  applicant: string;
  applicantUnit: string;
  status: ChangeStatus;
  currentNode: string;
  approvals: { approver: string; role: string; result: string; opinion: string; time: string }[];
  createdAt: string;
}

export interface ChangeField {
  field: string;
  label: string;
  oldValue: string;
  newValue: string;
}

// 调拨申请
export type TransferStatus = "调出方审核" | "调入方审核" | "集团复核" | "已完成" | "已驳回";

export interface TransferRequest {
  id: string;
  applyNo: string;
  assetId: string;
  assetName: string;
  assetCode: string;
  fromUnit: string;
  toUnit: string;
  reason: string;
  effectiveDate: string;
  needGroupReview: boolean; // 是否需集团复核(跨二级单位)
  status: TransferStatus;
  approvals: { step: string; approver: string; role: string; result: string; opinion: string; time: string }[];
  createdAt: string;
}

// 退出申请
export type ExitReason = "到期退出" | "主动退出" | "资质失效" | "盘点异常";
export type ExitStatus = "审批中" | "已通过" | "已驳回";

export interface ExitRequest {
  id: string;
  applyNo: string;
  assetId: string;
  assetName: string;
  assetCode: string;
  assetLevel: AssetLevel;
  reason: ExitReason;
  reasonDetail: string;
  exitDate: string;
  needLeaderApprove: boolean; // A级以上需分管领导
  status: ExitStatus;
  approvals: { approver: string; role: string; result: string; opinion: string; time: string }[];
  createdAt: string;
}

// 盘点
export type InventoryType = "全盘" | "抽盘";
export type InventoryCycle = "年度" | "半年度" | "季度";
export type InventoryStatus = "待开始" | "盘点中" | "差异处理" | "已完成";

export interface InventoryPlan {
  id: string;
  planNo: string;
  name: string;
  type: InventoryType;
  cycle: InventoryCycle;
  scope: string; // 盘点范围描述
  scopeType: "全集团" | "指定单位" | "指定领域" | "指定组合";
  deadline: string;
  owner: string;
  status: InventoryStatus;
  totalAssets: number;
  checkedAssets: number;
  matchCount: number; // 账实相符
  diffCount: number; // 信息差异
  lossCount: number; // 盘亏
  createdAt: string;
}

export interface InventoryItem {
  id: string;
  planId: string;
  assetId: string;
  assetName: string;
  assetCode: string;
  unit: string;
  result: "账实相符" | "信息差异" | "盘亏" | "待核对";
  diffDesc?: string;
  checker: string;
  checkTime: string;
}

// 系统配置 - 评级规则
export interface RatingRule {
  id: string;
  version: string;
  effectiveDate: string;
  status: "生效中" | "已停用";
  dimensions: RatingDimension[];
  matrix: RatingMatrixCell[];
}

export interface RatingDimension {
  key: string;
  name: string;
  options: { label: string; value: string }[];
}

export interface RatingMatrixCell {
  dim1Value: string;
  dim2Value: string;
  level: AssetLevel;
}

// 看板指标
export interface DashboardKPI {
  totalAssets: number;
  activeAssets: number;
  exitedAssets: number;
  newThisYear: number;
  conversionRate: number;
  avgApprovalDays: number;
  cultivationCount: number;
  yearlyCompleteRate: number;
}

// 热力地图数据
export interface HeatmapProvince {
  name: string;
  code: string;
  assetCount: number;
  highGradeCount: number; // A级数量
  marketCoverage: number; // 市场覆盖度
  topAssets: string[]; // 代表资产
  cities?: { name: string; count: number }[];
}

// 关联图谱
export interface GraphNode {
  id: string;
  label: string;
  type: "asset" | "org" | "domain" | "tech" | "customer";
  properties: Record<string, string>;
}

export interface GraphLink {
  source: string;
  target: string;
  type: "归属" | "组合" | "技术关联" | "市场协同";
}
