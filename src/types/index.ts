// 考核组织
export interface Organization {
  id: string
  name: string
  level: number
  parentId: string | null
  entityType: 'group' | 'secondary' | 'tertiary' | 'quaternary'
  industry: string
  assetScale: number
  employeeCount: number
  managerLevel: string
  status: 'active' | 'merged' | 'revoked'
}

// 考核指标
export interface Indicator {
  id: string
  code: string
  name: string
  definition: string
  formula: string
  unit: string
  precision: number
  parentId: string | null
  level: 1 | 2 | 3 | 4
  attributeType: 'quantitative' | 'qualitative'
  dataType: 'absolute' | 'relative' | 'other'
  direction: 'positive' | 'negative' | 'other'
  timeType: 'period' | 'point' | 'other'
  functionType: 'efficiency' | 'benefit' | 'scale' | 'task' | 'other'
  orientation: 'quality_benefit' | 'value_creation' | 'tech_innovation' | 'industry_control' | 'safety_support' | 'other'
  weight: number
  targetValue: number | null
  baselineValue: number | null
  collectionMethod: 'auto' | 'semi_auto' | 'manual'
  monitorCycle: 'monthly' | 'quarterly' | 'annual' | 'none'
  version: string
  status: 'draft' | 'published' | 'archived'
  children?: Indicator[]
}

// 指标版本
export interface IndicatorVersion {
  id: string
  indicatorId: string
  version: string
  changeDescription: string
  changedBy: string
  changedAt: string
  snapshot: Partial<Indicator>
}

// 接口配置
export interface InterfaceConfig {
  id: string
  name: string
  protocolType: 'jdbc' | 'http'
  connectionUrl: string
  authType: 'none' | 'basic' | 'token' | 'oauth2'
  authParams: Record<string, string>
  requestParams: Record<string, string>
  responseMapping: FieldMapping[]
  formula: string
  cronExpression: string
  retryStrategy: { maxRetries: number; interval: number }
  alertRule: string
  status: 'active' | 'inactive' | 'error'
  lastRunAt: string
  lastRunStatus: 'success' | 'failed' | 'running'
  linkedIndicators: string[]
}

// 字段映射
export interface FieldMapping {
  sourceField: string
  targetIndicator: string
  transformRule: string
  unitConversion: string
  nullHandling: 'skip' | 'default' | 'error'
  defaultValue: string
}

// 协议模板
export interface ProtocolTemplate {
  id: string
  name: string
  protocolType: 'jdbc' | 'http'
  description: string
  connectionTemplate: string
  authTemplate: string
  requestTemplate: string
  responseTemplate: string
}

// 考核方案
export interface AssessmentScheme {
  id: string
  name: string
  orgId: string
  orgName: string
  year: number
  cycle: 'annual' | 'tenure'
  status: 'draft' | 'pending' | 'approved' | 'rejected'
  indicators: SchemeIndicator[]
  performanceCoefficient: number
  functionCoefficient: number
  createdBy: string
  createdAt: string
}

export interface SchemeIndicator {
  indicatorId: string
  indicatorName: string
  weight: number
  targetValue: number
  scoringRule: string
}

// 目标值
export interface Target {
  id: string
  orgId: string
  orgName: string
  indicatorId: string
  indicatorName: string
  year: number
  floorValue: number
  basicValue: number
  challengeValue: number
  currentValue: number
  status: 'draft' | 'approved' | 'adjusted'
  adjustmentHistory: TargetAdjustment[]
}

export interface TargetAdjustment {
  id: string
  originalValue: number
  adjustedValue: number
  reason: string
  adjustedBy: string
  adjustedAt: string
}

// 预警
export interface Warning {
  id: string
  indicatorId: string
  indicatorName: string
  orgId: string
  orgName: string
  warningType: 'progress' | 'target' | 'trend' | 'yoy' | 'abnormal'
  level: 'red' | 'orange' | 'yellow' | 'none'
  completionRate: number
  targetValue: number
  actualValue: number
  sequentialTarget: number
  triggerTime: string
  status: 'active' | 'processing' | 'resolved'
  description: string
}

// 督办事项
export interface Supervision {
  id: string
  warningId: string
  indicatorName: string
  orgName: string
  supervisor: string
  description: string
  deadline: string
  status: 'pending' | 'processing' | 'completed' | 'closed'
  progressRecords: ProgressRecord[]
  createdAt: string
}

export interface ProgressRecord {
  id: string
  content: string
  submitter: string
  submittedAt: string
}

// 考核结果
export interface AssessmentResult {
  id: string
  orgId: string
  orgName: string
  year: number
  cycle: 'annual' | 'tenure'
  totalScore: number
  grade: 'A' | 'B' | 'C' | 'D'
  indicatorScores: { indicatorName: string; score: number; weight: number }[]
  bonusPoints: number
  penaltyPoints: number
  status: 'draft' | 'notified' | 'appealed' | 'finalized'
  createdAt: string
}

// 报告模板
export interface ReportTemplate {
  id: string
  name: string
  type: 'annual' | 'tenure' | 'monthly' | 'benchmark' | 'risk'
  description: string
  sections: string[]
  status: 'active' | 'inactive'
}

// 数据上报
export interface DataReport {
  id: string
  orgId: string
  orgName: string
  period: string
  dataType: 'indicator' | 'scheme' | 'target' | 'result'
  status: 'generating' | 'checking' | 'pending_review' | 'approved' | 'submitted'
  qualityScore: number
  qualityIssues: string[]
  submittedAt: string | null
  createdAt: string
}

// BI数据服务
export interface BIDataService {
  id: string
  name: string
  description: string
  dataScope: string
  outputFormat: 'json' | 'csv'
  pushFrequency: 'realtime' | 'hourly' | 'daily' | 'weekly'
  targetSystem: string
  apiUrl: string
  status: 'active' | 'inactive'
  dimensions: string[]
  measures: string[]
}

// 数据视图
export interface DataView {
  id: string
  name: string
  description: string
  dimensions: string[]
  measures: string[]
  filters: { field: string; operator: string; value: string }[]
  aggregation: string
  previewData: Record<string, any>[]
}

// 战略目标
export interface StrategicGoal {
  id: string
  name: string
  description: string
  level: 'group' | 'sector' | 'enterprise'
  parentId: string | null
  linkedIndicators: string[]
  achievementRate: number
}

// 通用分页参数
export interface PageParams {
  page: number
  pageSize: number
  keyword?: string
}

// 通用分页结果
export interface PageResult<T> {
  list: T[]
  total: number
  page: number
  pageSize: number
}
