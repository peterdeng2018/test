import type {
  Organization, Indicator, InterfaceConfig, ProtocolTemplate,
  Warning, Supervision, AssessmentScheme, Target, AssessmentResult,
  ReportTemplate, DataReport, BIDataService, DataView, StrategicGoal,
  FieldMapping, IndicatorVersion
} from '@/types'

// ============ 考核组织 ============
export const organizations: Organization[] = [
  { id: 'org-001', name: '中核集团', level: 1, parentId: null, entityType: 'group', industry: '核能', assetScale: 8500, employeeCount: 120000, managerLevel: '集团总部', status: 'active' },
  { id: 'org-002', name: '中国核能电力股份有限公司', level: 2, parentId: 'org-001', entityType: 'secondary', industry: '核电', assetScale: 4200, employeeCount: 28000, managerLevel: '二级企业', status: 'active' },
  { id: 'org-003', name: '中核建中核燃料元件有限公司', level: 2, parentId: 'org-001', entityType: 'secondary', industry: '核燃料', assetScale: 1800, employeeCount: 8500, managerLevel: '二级企业', status: 'active' },
  { id: 'org-004', name: '中核铀业有限责任公司', level: 2, parentId: 'org-001', entityType: 'secondary', industry: '铀矿采冶', assetScale: 1500, employeeCount: 12000, managerLevel: '二级企业', status: 'active' },
  { id: 'org-005', name: '中核环保有限责任公司', level: 2, parentId: 'org-001', entityType: 'secondary', industry: '核环保', assetScale: 980, employeeCount: 5600, managerLevel: '二级企业', status: 'active' },
  { id: 'org-006', name: '秦山核电有限公司', level: 3, parentId: 'org-002', entityType: 'tertiary', industry: '核电', assetScale: 1600, employeeCount: 8500, managerLevel: '三级企业', status: 'active' },
  { id: 'org-007', name: '江苏核电有限公司', level: 3, parentId: 'org-002', entityType: 'tertiary', industry: '核电', assetScale: 1400, employeeCount: 7200, managerLevel: '三级企业', status: 'active' },
  { id: 'org-008', name: '福清核电有限公司', level: 3, parentId: 'org-002', entityType: 'tertiary', industry: '核电', assetScale: 1200, employeeCount: 6800, managerLevel: '三级企业', status: 'active' },
  { id: 'org-009', name: '中核北方核燃料元件有限公司', level: 3, parentId: 'org-003', entityType: 'tertiary', industry: '核燃料', assetScale: 850, employeeCount: 4200, managerLevel: '三级企业', status: 'active' },
  { id: 'org-010', name: '中核通辽铀业有限责任公司', level: 3, parentId: 'org-004', entityType: 'tertiary', industry: '铀矿采冶', assetScale: 620, employeeCount: 3800, managerLevel: '三级企业', status: 'active' },
]

// ============ 考核指标（四级树形） ============
export const indicators: Indicator[] = [
  // 一级指标
  { id: 'ind-001', code: 'A000000001', name: '效益指标', definition: '反映企业盈利水平和价值创造能力的综合指标', formula: '', unit: '/', precision: 0, parentId: null, level: 1, attributeType: 'quantitative', dataType: 'absolute', direction: 'positive', timeType: 'period', functionType: 'benefit', orientation: 'quality_benefit', weight: 50, targetValue: null, baselineValue: null, collectionMethod: 'auto', monitorCycle: 'monthly', version: 'v2026.1', status: 'published' },
  { id: 'ind-002', code: 'A000000002', name: '效率指标', definition: '反映企业资源利用效率和运营效能的综合指标', formula: '', unit: '/', precision: 0, parentId: null, level: 1, attributeType: 'quantitative', dataType: 'relative', direction: 'positive', timeType: 'period', functionType: 'efficiency', orientation: 'quality_benefit', weight: 30, targetValue: null, baselineValue: null, collectionMethod: 'auto', monitorCycle: 'monthly', version: 'v2026.1', status: 'published' },
  { id: 'ind-003', code: 'A000000003', name: '科技创新指标', definition: '反映企业自主创新能力和科技成果转化水平', formula: '', unit: '/', precision: 0, parentId: null, level: 1, attributeType: 'quantitative', dataType: 'relative', direction: 'positive', timeType: 'period', functionType: 'task', orientation: 'tech_innovation', weight: 12, targetValue: null, baselineValue: null, collectionMethod: 'semi_auto', monitorCycle: 'quarterly', version: 'v2026.1', status: 'published' },
  { id: 'ind-004', code: 'A000000004', name: '战略任务指标', definition: '反映企业承担国家战略任务和重点工作完成情况', formula: '', unit: '/', precision: 0, parentId: null, level: 1, attributeType: 'qualitative', dataType: 'other', direction: 'other', timeType: 'other', functionType: 'task', orientation: 'industry_control', weight: 8, targetValue: null, baselineValue: null, collectionMethod: 'manual', monitorCycle: 'annual', version: 'v2026.1', status: 'published' },

  // 二级指标 - 效益指标下
  { id: 'ind-011', code: 'A000000011', name: '利润总额', definition: '企业在一定时期内实现的利润总额', formula: '营业利润+营业外收入-营业外支出', unit: '万元', precision: 2, parentId: 'ind-001', level: 2, attributeType: 'quantitative', dataType: 'absolute', direction: 'positive', timeType: 'period', functionType: 'benefit', orientation: 'quality_benefit', weight: 20, targetValue: 850000, baselineValue: 780000, collectionMethod: 'auto', monitorCycle: 'monthly', version: 'v2026.1', status: 'published' },
  { id: 'ind-012', code: 'A000000012', name: '经济增加值(EVA)', definition: '税后净营业利润减去调整后资本×资本成本率', formula: 'EVA = 税后净营业利润 - 调整后资本×资本成本率', unit: '万元', precision: 2, parentId: 'ind-001', level: 2, attributeType: 'quantitative', dataType: 'absolute', direction: 'positive', timeType: 'period', functionType: 'benefit', orientation: 'value_creation', weight: 18, targetValue: 420000, baselineValue: 380000, collectionMethod: 'semi_auto', monitorCycle: 'monthly', version: 'v2026.1', status: 'published' },
  { id: 'ind-013', code: 'A000000013', name: '增加值', definition: '生产经营中新创造的价值', formula: '增加值 = 劳动者报酬 + 生产税净额 + 固定资产折旧 + 营业盈余', unit: '万元', precision: 2, parentId: 'ind-001', level: 2, attributeType: 'quantitative', dataType: 'absolute', direction: 'positive', timeType: 'period', functionType: 'benefit', orientation: 'value_creation', weight: 12, targetValue: 1200000, baselineValue: 1100000, collectionMethod: 'auto', monitorCycle: 'monthly', version: 'v2026.1', status: 'published' },

  // 二级指标 - 效率指标下
  { id: 'ind-021', code: 'A000000021', name: '净资产收益率', definition: '企业净利润与平均净资产的比率', formula: '净资产收益率 = 净利润 / 平均净资产 × 100%', unit: '%', precision: 2, parentId: 'ind-002', level: 2, attributeType: 'quantitative', dataType: 'relative', direction: 'positive', timeType: 'period', functionType: 'efficiency', orientation: 'quality_benefit', weight: 12, targetValue: 8.5, baselineValue: 7.8, collectionMethod: 'auto', monitorCycle: 'monthly', version: 'v2026.1', status: 'published' },
  { id: 'ind-022', code: 'A000000022', name: '研发经费投入强度', definition: '研发经费投入占营业总收入的比例', formula: '研发经费投入强度 = 研发经费投入 / 营业总收入 × 100%', unit: '%', precision: 2, parentId: 'ind-002', level: 2, attributeType: 'quantitative', dataType: 'relative', direction: 'positive', timeType: 'period', functionType: 'efficiency', orientation: 'tech_innovation', weight: 10, targetValue: 3.5, baselineValue: 3.2, collectionMethod: 'auto', monitorCycle: 'monthly', version: 'v2026.1', status: 'published' },
  { id: 'ind-023', code: 'A000000023', name: '全员劳动生产率', definition: '企业增加值与平均从业人数的比值', formula: '全员劳动生产率 = 增加值 / 平均从业人数', unit: '万元/人', precision: 2, parentId: 'ind-002', level: 2, attributeType: 'quantitative', dataType: 'relative', direction: 'positive', timeType: 'period', functionType: 'efficiency', orientation: 'quality_benefit', weight: 8, targetValue: 12.5, baselineValue: 11.8, collectionMethod: 'semi_auto', monitorCycle: 'quarterly', version: 'v2026.1', status: 'published' },

  // 二级指标 - 科技创新指标下
  { id: 'ind-031', code: 'A000000031', name: '战新产业投资额', definition: '企业在战略性新兴产业的投资总额', formula: '直接取值', unit: '万元', precision: 2, parentId: 'ind-003', level: 2, attributeType: 'quantitative', dataType: 'absolute', direction: 'positive', timeType: 'period', functionType: 'task', orientation: 'industry_control', weight: 7, targetValue: 350000, baselineValue: 280000, collectionMethod: 'semi_auto', monitorCycle: 'quarterly', version: 'v2026.1', status: 'published' },
  { id: 'ind-032', code: 'A000000032', name: '首台套重大技术装备', definition: '首台(套)重大技术装备研制任务完成情况', formula: '定性评价', unit: '/', precision: 0, parentId: 'ind-003', level: 2, attributeType: 'qualitative', dataType: 'other', direction: 'other', timeType: 'other', functionType: 'task', orientation: 'tech_innovation', weight: 5, targetValue: null, baselineValue: null, collectionMethod: 'manual', monitorCycle: 'annual', version: 'v2026.1', status: 'published' },

  // 三级指标 - 利润总额下
  { id: 'ind-111', code: 'B001000011', name: '核电业务利润', definition: '核电板块业务利润', formula: '核电业务收入-核电业务成本', unit: '万元', precision: 2, parentId: 'ind-011', level: 3, attributeType: 'quantitative', dataType: 'absolute', direction: 'positive', timeType: 'period', functionType: 'benefit', orientation: 'quality_benefit', weight: 12, targetValue: 520000, baselineValue: 480000, collectionMethod: 'auto', monitorCycle: 'monthly', version: 'v2026.1', status: 'published' },
  { id: 'ind-112', code: 'B001000012', name: '核燃料业务利润', definition: '核燃料板块业务利润', formula: '核燃料业务收入-核燃料业务成本', unit: '万元', precision: 2, parentId: 'ind-011', level: 3, attributeType: 'quantitative', dataType: 'absolute', direction: 'positive', timeType: 'period', functionType: 'benefit', orientation: 'quality_benefit', weight: 8, targetValue: 330000, baselineValue: 300000, collectionMethod: 'auto', monitorCycle: 'monthly', version: 'v2026.1', status: 'published' },

  // 四级指标 - 核电业务利润下
  { id: 'ind-1111', code: 'B001000111', name: '秦山核电利润', definition: '秦山核电有限公司利润总额', formula: '直接取值（财务快报）', unit: '万元', precision: 2, parentId: 'ind-111', level: 4, attributeType: 'quantitative', dataType: 'absolute', direction: 'positive', timeType: 'period', functionType: 'benefit', orientation: 'quality_benefit', weight: 5, targetValue: 180000, baselineValue: 165000, collectionMethod: 'auto', monitorCycle: 'monthly', version: 'v2026.1', status: 'published' },
  { id: 'ind-1112', code: 'B001000112', name: '江苏核电利润', definition: '江苏核电有限公司利润总额', formula: '直接取值（财务快报）', unit: '万元', precision: 2, parentId: 'ind-111', level: 4, attributeType: 'quantitative', dataType: 'absolute', direction: 'positive', timeType: 'period', functionType: 'benefit', orientation: 'quality_benefit', weight: 4, targetValue: 160000, baselineValue: 145000, collectionMethod: 'auto', monitorCycle: 'monthly', version: 'v2026.1', status: 'published' },
  { id: 'ind-1113', code: 'B001000113', name: '福清核电利润', definition: '福清核电有限公司利润总额', formula: '直接取值（财务快报）', unit: '万元', precision: 2, parentId: 'ind-111', level: 4, attributeType: 'quantitative', dataType: 'absolute', direction: 'positive', timeType: 'period', functionType: 'benefit', orientation: 'quality_benefit', weight: 3, targetValue: 180000, baselineValue: 170000, collectionMethod: 'auto', monitorCycle: 'monthly', version: 'v2026.1', status: 'published' },

  // WANO指标
  { id: 'ind-024', code: 'B001000024', name: 'WANO先进值综合指数', definition: '世界核电运营者协会先进值综合指数', formula: '按IMO系统固定算法逻辑运算', unit: '/', precision: 2, parentId: 'ind-002', level: 2, attributeType: 'quantitative', dataType: 'relative', direction: 'negative', timeType: 'point', functionType: 'efficiency', orientation: 'safety_support', weight: 5, targetValue: 1.0, baselineValue: 1.2, collectionMethod: 'auto', monitorCycle: 'monthly', version: 'v2026.1', status: 'published' },

  // 资产负债率
  { id: 'ind-025', code: 'A000000025', name: '资产负债率', definition: '企业负债总额占资产总额的比例', formula: '资产负债率 = 负债总额 / 资产总额 × 100%', unit: '%', precision: 2, parentId: 'ind-002', level: 2, attributeType: 'quantitative', dataType: 'relative', direction: 'negative', timeType: 'point', functionType: 'efficiency', orientation: 'safety_support', weight: 5, targetValue: 65, baselineValue: 68, collectionMethod: 'auto', monitorCycle: 'monthly', version: 'v2026.1', status: 'published' },
]

// ============ 指标版本 ============
export const indicatorVersions: IndicatorVersion[] = [
  { id: 'ver-001', indicatorId: 'ind-011', version: 'v2026.1', changeDescription: '年度目标值从80万调整至85万', changedBy: '张明', changedAt: '2026-01-15 10:30:00', snapshot: { targetValue: 850000, weight: 20 } },
  { id: 'ver-002', indicatorId: 'ind-011', version: 'v2025.1', changeDescription: '初始版本发布', changedBy: '李华', changedAt: '2025-01-10 09:00:00', snapshot: { targetValue: 800000, weight: 18 } },
  { id: 'ver-003', indicatorId: 'ind-022', version: 'v2026.1', changeDescription: '研发经费投入强度目标值提升至3.5%', changedBy: '王芳', changedAt: '2026-01-15 11:20:00', snapshot: { targetValue: 3.5, weight: 10 } },
  { id: 'ver-004', indicatorId: 'ind-022', version: 'v2025.1', changeDescription: '初始版本发布', changedBy: '王芳', changedAt: '2025-01-10 09:00:00', snapshot: { targetValue: 3.2, weight: 8 } },
]

// ============ 协议模板 ============
export const protocolTemplates: ProtocolTemplate[] = [
  { id: 'pt-001', name: 'JDBC数据库通用查询模板', protocolType: 'jdbc', description: '通过JDBC协议直连数据库查询数据，适用于MRS、财务库等内部数据库', connectionTemplate: 'jdbc:dm://{host}:{port}/{database}', authTemplate: '用户名/密码认证', requestTemplate: 'SELECT {fields} FROM {table} WHERE {conditions}', responseTemplate: 'ResultSet → JSON映射' },
  { id: 'pt-002', name: 'HTTP REST API通用请求模板', protocolType: 'http', description: '通过HTTP REST API获取数据，适用于IMO、数据中台等API接口', connectionTemplate: 'https://{host}:{port}/{api_path}', authTemplate: 'Bearer Token / API Key', requestTemplate: 'GET/POST {endpoint}?{params}', responseTemplate: 'JSON Response → 字段映射' },
]

// ============ 接口配置 ============
export const interfaceConfigs: InterfaceConfig[] = [
  {
    id: 'if-001', name: 'MRS-利润总额采集', protocolType: 'jdbc',
    connectionUrl: 'jdbc:dm://10.12.8.55:5236/mrs_db', authType: 'basic',
    authParams: { username: 'mrs_reader', password: '******' },
    requestParams: { table: 'financial_report', condition: 'report_type=快报 AND row_num=20 AND year=2026', fields: 'org_code,period,value' },
    responseMapping: [
      { sourceField: 'value', targetIndicator: '利润总额', transformRule: '直接取值', unitConversion: '1', nullHandling: 'error', defaultValue: '' },
      { sourceField: 'org_code', targetIndicator: '组织编码', transformRule: '编码映射', unitConversion: '1', nullHandling: 'skip', defaultValue: '' },
    ],
    formula: '直接取值（财务快报第20行）', cronExpression: '0 0 8 * * ?', retryStrategy: { maxRetries: 3, interval: 300 },
    alertRule: '采集失败连续3次发送告警', status: 'active', lastRunAt: '2026-07-16 08:00:12', lastRunStatus: 'success',
    linkedIndicators: ['ind-011']
  },
  {
    id: 'if-002', name: 'MRS-增加值采集', protocolType: 'jdbc',
    connectionUrl: 'jdbc:dm://10.12.8.55:5236/mrs_db', authType: 'basic',
    authParams: { username: 'mrs_reader', password: '******' },
    requestParams: { table: 'financial_report', condition: 'report_type=快报 AND row_num=63 AND year=2026', fields: 'org_code,period,value' },
    responseMapping: [
      { sourceField: 'value', targetIndicator: '增加值', transformRule: '直接取值', unitConversion: '1', nullHandling: 'error', defaultValue: '' },
    ],
    formula: '直接取值（财务快报第63行）', cronExpression: '0 0 8 * * ?', retryStrategy: { maxRetries: 3, interval: 300 },
    alertRule: '采集失败连续3次发送告警', status: 'active', lastRunAt: '2026-07-16 08:00:15', lastRunStatus: 'success',
    linkedIndicators: ['ind-013']
  },
  {
    id: 'if-003', name: 'MRS-研发经费投入强度采集', protocolType: 'jdbc',
    connectionUrl: 'jdbc:dm://10.12.8.55:5236/mrs_db', authType: 'basic',
    authParams: { username: 'mrs_reader', password: '******' },
    requestParams: { table: 'analysis_indicator', condition: 'row_num=40 AND year=2026', fields: 'org_code,period,value' },
    responseMapping: [
      { sourceField: 'value', targetIndicator: '研发经费投入强度', transformRule: '直接取值', unitConversion: '1', nullHandling: 'error', defaultValue: '' },
    ],
    formula: '直接取值（分析指标表第40行）', cronExpression: '0 0 8 * * ?', retryStrategy: { maxRetries: 3, interval: 300 },
    alertRule: '采集失败连续3次发送告警', status: 'active', lastRunAt: '2026-07-16 08:00:18', lastRunStatus: 'success',
    linkedIndicators: ['ind-022']
  },
  {
    id: 'if-004', name: 'IMO-WANO先进值采集', protocolType: 'http',
    connectionUrl: 'https://imo.cnnc.com.cn/api/v1/wano/index', authType: 'token',
    authParams: { token: 'imo_token_xxxx', headerName: 'Authorization' },
    requestParams: { method: 'GET', endpoint: '/wano/advanced', params: 'year=2026&org=cnnc', fields: 'plant_code,index_value,period' },
    responseMapping: [
      { sourceField: 'index_value', targetIndicator: 'WANO先进值综合指数', transformRule: '按IMO算法运算', unitConversion: '1', nullHandling: 'default', defaultValue: '1.5' },
      { sourceField: 'plant_code', targetIndicator: '机组编码', transformRule: '编码映射', unitConversion: '1', nullHandling: 'skip', defaultValue: '' },
    ],
    formula: '按IMO系统固定算法逻辑运算', cronExpression: '0 0 6 * * ?', retryStrategy: { maxRetries: 5, interval: 600 },
    alertRule: '采集失败立即告警', status: 'active', lastRunAt: '2026-07-16 06:00:05', lastRunStatus: 'success',
    linkedIndicators: ['ind-024']
  },
  {
    id: 'if-005', name: 'MRS-EVA基础数据采集', protocolType: 'jdbc',
    connectionUrl: 'jdbc:dm://10.12.8.55:5236/mrs_db', authType: 'basic',
    authParams: { username: 'mrs_reader', password: '******' },
    requestParams: { table: 'eva_base_data', condition: 'year=2026', fields: 'org_code,net_operating_profit,capital_adjusted,capital_cost_rate' },
    responseMapping: [
      { sourceField: 'net_operating_profit', targetIndicator: '税后净营业利润', transformRule: '直接取值', unitConversion: '1', nullHandling: 'error', defaultValue: '' },
      { sourceField: 'capital_adjusted', targetIndicator: '调整后资本', transformRule: '直接取值', unitConversion: '1', nullHandling: 'error', defaultValue: '' },
      { sourceField: 'capital_cost_rate', targetIndicator: '资本成本率', transformRule: '直接取值', unitConversion: '1', nullHandling: 'default', defaultValue: '5.5' },
    ],
    formula: 'EVA = 税后净营业利润 - 调整后资本 × 资本成本率', cronExpression: '0 30 8 * * ?', retryStrategy: { maxRetries: 3, interval: 300 },
    alertRule: '采集失败连续3次发送告警', status: 'active', lastRunAt: '2026-07-16 08:30:10', lastRunStatus: 'success',
    linkedIndicators: ['ind-012']
  },
  {
    id: 'if-006', name: '数据中台-战新产业投资采集', protocolType: 'http',
    connectionUrl: 'https://dataplatform.cnnc.com.cn/api/v1/investment', authType: 'oauth2',
    authParams: { clientId: 'assess_sys', clientSecret: '******', tokenUrl: 'https://dataplatform.cnnc.com.cn/oauth/token' },
    requestParams: { method: 'GET', endpoint: '/investment/strategic', params: 'year=2026&type=战新产业', fields: 'org_code,amount,period' },
    responseMapping: [
      { sourceField: 'amount', targetIndicator: '战新产业投资额', transformRule: '直接取值', unitConversion: '10000', nullHandling: 'default', defaultValue: '0' },
    ],
    formula: '直接取值（单位换算：元→万元）', cronExpression: '0 0 9 * * ?', retryStrategy: { maxRetries: 5, interval: 600 },
    alertRule: '采集失败连续3次发送告警', status: 'inactive', lastRunAt: '2026-07-15 09:00:08', lastRunStatus: 'failed',
    linkedIndicators: ['ind-031']
  },
]

// ============ 预警数据 ============
export const warnings: Warning[] = [
  { id: 'warn-001', indicatorId: 'ind-011', indicatorName: '利润总额', orgId: 'org-004', orgName: '中核铀业有限责任公司', warningType: 'progress', level: 'red', completionRate: 45.2, targetValue: 120000, actualValue: 54240, sequentialTarget: 60000, triggerTime: '2026-07-15 08:05:00', status: 'active', description: '利润总额序时目标完成率仅45.2%，远低于100%序时进度' },
  { id: 'warn-002', indicatorId: 'ind-011', indicatorName: '利润总额', orgId: 'org-004', orgName: '中核铀业有限责任公司', warningType: 'yoy', level: 'red', completionRate: 45.2, targetValue: 120000, actualValue: 54240, sequentialTarget: 60000, triggerTime: '2026-07-15 08:05:00', status: 'active', description: '利润总额较去年同期下降18.5%' },
  { id: 'warn-003', indicatorId: 'ind-022', indicatorName: '研发经费投入强度', orgId: 'org-005', orgName: '中核环保有限责任公司', warningType: 'progress', level: 'orange', completionRate: 62.8, targetValue: 3.5, actualValue: 2.2, sequentialTarget: 1.75, triggerTime: '2026-07-15 08:10:00', status: 'active', description: '研发经费投入强度完成率62.8%，低于序时进度' },
  { id: 'warn-004', indicatorId: 'ind-013', indicatorName: '增加值', orgId: 'org-003', orgName: '中核建中核燃料元件有限公司', warningType: 'progress', level: 'orange', completionRate: 68.5, targetValue: 350000, actualValue: 239750, sequentialTarget: 175000, triggerTime: '2026-07-15 08:12:00', status: 'active', description: '增加值序时目标完成率68.5%' },
  { id: 'warn-005', indicatorId: 'ind-024', indicatorName: 'WANO先进值综合指数', orgId: 'org-008', orgName: '福清核电有限公司', warningType: 'abnormal', level: 'yellow', completionRate: 85.0, targetValue: 1.0, actualValue: 1.15, sequentialTarget: 1.0, triggerTime: '2026-07-14 06:15:00', status: 'processing', description: 'WANO指数略有波动，接近预警阈值' },
  { id: 'warn-006', indicatorId: 'ind-021', indicatorName: '净资产收益率', orgId: 'org-005', orgName: '中核环保有限责任公司', warningType: 'trend', level: 'yellow', completionRate: 88.2, targetValue: 8.5, actualValue: 7.5, sequentialTarget: 4.25, triggerTime: '2026-07-14 08:20:00', status: 'processing', description: '净资产收益率连续3个月下降趋势' },
  { id: 'warn-007', indicatorId: 'ind-031', indicatorName: '战新产业投资额', orgId: 'org-004', orgName: '中核铀业有限责任公司', warningType: 'target', level: 'red', completionRate: 30.1, targetValue: 50000, actualValue: 15050, sequentialTarget: 25000, triggerTime: '2026-07-15 09:05:00', status: 'active', description: '战新产业投资额仅完成序时目标的30.1%' },
  { id: 'warn-008', indicatorId: 'ind-025', indicatorName: '资产负债率', orgId: 'org-003', orgName: '中核建中核燃料元件有限公司', warningType: 'abnormal', level: 'yellow', completionRate: 95.5, targetValue: 65, actualValue: 67.2, sequentialTarget: 65, triggerTime: '2026-07-14 08:30:00', status: 'resolved', description: '资产负债率略有超标，已下达整改要求' },
  { id: 'warn-009', indicatorId: 'ind-011', indicatorName: '利润总额', orgId: 'org-005', orgName: '中核环保有限责任公司', warningType: 'progress', level: 'orange', completionRate: 72.3, targetValue: 95000, actualValue: 68685, sequentialTarget: 47500, triggerTime: '2026-07-15 08:05:00', status: 'active', description: '利润总额序时完成率72.3%' },
  { id: 'warn-010', indicatorId: 'ind-022', indicatorName: '研发经费投入强度', orgId: 'org-004', orgName: '中核铀业有限责任公司', warningType: 'yoy', level: 'yellow', completionRate: 78.5, targetValue: 3.0, actualValue: 2.355, sequentialTarget: 1.5, triggerTime: '2026-07-15 08:10:00', status: 'active', description: '研发经费投入强度较去年同期下降8.2%' },
]

// ============ 督办事项 ============
export const supervisions: Supervision[] = [
  { id: 'sup-001', warningId: 'warn-001', indicatorName: '利润总额', orgName: '中核铀业有限责任公司', supervisor: '张明（集团考核办）', description: '利润总额序时完成率严重偏低，要求制定专项提升方案，分析利润下滑原因，提出改进措施', deadline: '2026-08-15', status: 'processing', createdAt: '2026-07-15 10:00:00', progressRecords: [
    { id: 'pr-001', content: '已召开专题分析会，初步定位铀价下行和产量调整为主要原因', submitter: '中核铀业-王刚', submittedAt: '2026-07-16 14:30:00' },
  ]},
  { id: 'sup-002', warningId: 'warn-007', indicatorName: '战新产业投资额', orgName: '中核铀业有限责任公司', supervisor: '李华（集团考核办）', description: '战新产业投资严重滞后，要求加快项目审批和资金拨付进度', deadline: '2026-08-30', status: 'pending', createdAt: '2026-07-15 10:30:00', progressRecords: [] },
  { id: 'sup-003', warningId: 'warn-008', indicatorName: '资产负债率', orgName: '中核建中核燃料元件有限公司', supervisor: '王芳（集团考核办）', description: '资产负债率超标，要求优化债务结构，压降有息负债规模', deadline: '2026-09-01', status: 'completed', createdAt: '2026-07-14 11:00:00', progressRecords: [
    { id: 'pr-002', content: '已制定债务优化方案，计划Q3压降有息负债2亿元', submitter: '中核建中-刘伟', submittedAt: '2026-07-15 09:00:00' },
    { id: 'pr-003', content: '已完成首批1.2亿元有息负债置换，资产负债率降至66.8%', submitter: '中核建中-刘伟', submittedAt: '2026-07-16 16:00:00' },
  ]},
]

// ============ 考核方案 ============
export const assessmentSchemes: AssessmentScheme[] = [
  { id: 'sch-001', name: '中核铀业2026年度考核方案', orgId: 'org-004', orgName: '中核铀业有限责任公司', year: 2026, cycle: 'annual', status: 'approved',
    indicators: [
      { indicatorId: 'ind-011', indicatorName: '利润总额', weight: 25, targetValue: 120000, scoringRule: '线性评分' },
      { indicatorId: 'ind-012', indicatorName: '经济增加值(EVA)', weight: 20, targetValue: 60000, scoringRule: '分段评分' },
      { indicatorId: 'ind-013', indicatorName: '增加值', weight: 15, targetValue: 350000, scoringRule: '线性评分' },
      { indicatorId: 'ind-022', indicatorName: '研发经费投入强度', weight: 12, targetValue: 3.0, scoringRule: '档位评分' },
      { indicatorId: 'ind-021', indicatorName: '净资产收益率', weight: 10, targetValue: 7.5, scoringRule: '线性评分' },
      { indicatorId: 'ind-031', indicatorName: '战新产业投资额', weight: 10, targetValue: 50000, scoringRule: '线性评分' },
      { indicatorId: 'ind-025', indicatorName: '资产负债率', weight: 8, targetValue: 68, scoringRule: '逆向评分' },
    ],
    performanceCoefficient: 1.05, functionCoefficient: 1.0, createdBy: '张明', createdAt: '2026-01-20 10:00:00' },
  { id: 'sch-002', name: '中核环保2026年度考核方案', orgId: 'org-005', orgName: '中核环保有限责任公司', year: 2026, cycle: 'annual', status: 'approved',
    indicators: [
      { indicatorId: 'ind-011', indicatorName: '利润总额', weight: 20, targetValue: 95000, scoringRule: '线性评分' },
      { indicatorId: 'ind-012', indicatorName: '经济增加值(EVA)', weight: 15, targetValue: 45000, scoringRule: '分段评分' },
      { indicatorId: 'ind-022', indicatorName: '研发经费投入强度', weight: 15, targetValue: 3.5, scoringRule: '档位评分' },
      { indicatorId: 'ind-021', indicatorName: '净资产收益率', weight: 12, targetValue: 8.5, scoringRule: '线性评分' },
      { indicatorId: 'ind-023', indicatorName: '全员劳动生产率', weight: 10, targetValue: 15.0, scoringRule: '线性评分' },
      { indicatorId: 'ind-025', indicatorName: '资产负债率', weight: 10, targetValue: 65, scoringRule: '逆向评分' },
      { indicatorId: 'ind-032', indicatorName: '首台套重大技术装备', weight: 8, targetValue: 0, scoringRule: '定性评价' },
      { indicatorId: 'ind-024', indicatorName: 'WANO先进值综合指数', weight: 10, targetValue: 1.0, scoringRule: '逆向评分' },
    ],
    performanceCoefficient: 1.0, functionCoefficient: 1.02, createdBy: '李华', createdAt: '2026-01-22 14:00:00' },
  { id: 'sch-003', name: '中国核能电力2026年度考核方案', orgId: 'org-002', orgName: '中国核能电力股份有限公司', year: 2026, cycle: 'annual', status: 'pending',
    indicators: [
      { indicatorId: 'ind-011', indicatorName: '利润总额', weight: 30, targetValue: 520000, scoringRule: '线性评分' },
      { indicatorId: 'ind-012', indicatorName: '经济增加值(EVA)', weight: 22, targetValue: 280000, scoringRule: '分段评分' },
      { indicatorId: 'ind-022', indicatorName: '研发经费投入强度', weight: 10, targetValue: 3.8, scoringRule: '档位评分' },
      { indicatorId: 'ind-021', indicatorName: '净资产收益率', weight: 15, targetValue: 9.0, scoringRule: '线性评分' },
      { indicatorId: 'ind-024', indicatorName: 'WANO先进值综合指数', weight: 15, targetValue: 1.0, scoringRule: '逆向评分' },
      { indicatorId: 'ind-025', indicatorName: '资产负债率', weight: 8, targetValue: 62, scoringRule: '逆向评分' },
    ],
    performanceCoefficient: 1.08, functionCoefficient: 1.0, createdBy: '王芳', createdAt: '2026-02-01 09:30:00' },
]

// ============ 目标值 ============
export const targets: Target[] = [
  { id: 'tgt-001', orgId: 'org-004', orgName: '中核铀业有限责任公司', indicatorId: 'ind-011', indicatorName: '利润总额', year: 2026, floorValue: 100000, basicValue: 120000, challengeValue: 140000, currentValue: 54240, status: 'approved', adjustmentHistory: [] },
  { id: 'tgt-002', orgId: 'org-004', orgName: '中核铀业有限责任公司', indicatorId: 'ind-022', indicatorName: '研发经费投入强度', year: 2026, floorValue: 2.5, basicValue: 3.0, challengeValue: 3.5, currentValue: 2.355, status: 'approved', adjustmentHistory: [] },
  { id: 'tgt-003', orgId: 'org-005', orgName: '中核环保有限责任公司', indicatorId: 'ind-011', indicatorName: '利润总额', year: 2026, floorValue: 80000, basicValue: 95000, challengeValue: 110000, currentValue: 68685, status: 'approved', adjustmentHistory: [] },
  { id: 'tgt-004', orgId: 'org-005', orgName: '中核环保有限责任公司', indicatorId: 'ind-022', indicatorName: '研发经费投入强度', year: 2026, floorValue: 3.0, basicValue: 3.5, challengeValue: 4.0, currentValue: 2.2, status: 'adjusted', adjustmentHistory: [
    { id: 'adj-001', originalValue: 4.0, adjustedValue: 3.5, reason: '因研发项目调整，目标值合理下调', adjustedBy: '张明', adjustedAt: '2026-03-15 10:00:00' },
  ]},
  { id: 'tgt-005', orgId: 'org-002', orgName: '中国核能电力股份有限公司', indicatorId: 'ind-011', indicatorName: '利润总额', year: 2026, floorValue: 450000, basicValue: 520000, challengeValue: 580000, currentValue: 312000, status: 'approved', adjustmentHistory: [] },
]

// ============ 考核结果 ============
export const assessmentResults: AssessmentResult[] = [
  { id: 'res-001', orgId: 'org-002', orgName: '中国核能电力股份有限公司', year: 2025, cycle: 'annual', totalScore: 92.5, grade: 'A',
    indicatorScores: [
      { indicatorName: '利润总额', score: 95, weight: 30 },
      { indicatorName: '经济增加值(EVA)', score: 90, weight: 22 },
      { indicatorName: '研发经费投入强度', score: 88, weight: 10 },
      { indicatorName: '净资产收益率', score: 94, weight: 15 },
      { indicatorName: 'WANO先进值综合指数', score: 96, weight: 15 },
      { indicatorName: '资产负债率', score: 85, weight: 8 },
    ],
    bonusPoints: 2.5, penaltyPoints: 0, status: 'finalized', createdAt: '2026-02-15 10:00:00' },
  { id: 'res-002', orgId: 'org-003', orgName: '中核建中核燃料元件有限公司', year: 2025, cycle: 'annual', totalScore: 85.3, grade: 'B',
    indicatorScores: [
      { indicatorName: '利润总额', score: 82, weight: 25 },
      { indicatorName: '经济增加值(EVA)', score: 86, weight: 20 },
      { indicatorName: '增加值', score: 88, weight: 15 },
      { indicatorName: '研发经费投入强度', score: 84, weight: 12 },
      { indicatorName: '净资产收益率', score: 87, weight: 10 },
      { indicatorName: '战新产业投资额', score: 80, weight: 10 },
      { indicatorName: '资产负债率', score: 85, weight: 8 },
    ],
    bonusPoints: 1.0, penaltyPoints: 1.5, status: 'finalized', createdAt: '2026-02-15 11:00:00' },
  { id: 'res-003', orgId: 'org-004', orgName: '中核铀业有限责任公司', year: 2025, cycle: 'annual', totalScore: 78.6, grade: 'B',
    indicatorScores: [
      { indicatorName: '利润总额', score: 72, weight: 25 },
      { indicatorName: '经济增加值(EVA)', score: 78, weight: 20 },
      { indicatorName: '增加值', score: 82, weight: 15 },
      { indicatorName: '研发经费投入强度', score: 80, weight: 12 },
      { indicatorName: '净资产收益率', score: 76, weight: 10 },
      { indicatorName: '战新产业投资额', score: 75, weight: 10 },
      { indicatorName: '资产负债率', score: 88, weight: 8 },
    ],
    bonusPoints: 0, penaltyPoints: 2.0, status: 'finalized', createdAt: '2026-02-15 12:00:00' },
  { id: 'res-004', orgId: 'org-005', orgName: '中核环保有限责任公司', year: 2025, cycle: 'annual', totalScore: 88.2, grade: 'A',
    indicatorScores: [
      { indicatorName: '利润总额', score: 86, weight: 20 },
      { indicatorName: '经济增加值(EVA)', score: 85, weight: 15 },
      { indicatorName: '研发经费投入强度', score: 92, weight: 15 },
      { indicatorName: '净资产收益率', score: 90, weight: 12 },
      { indicatorName: '全员劳动生产率', score: 88, weight: 10 },
      { indicatorName: '资产负债率', score: 87, weight: 10 },
      { indicatorName: '首台套重大技术装备', score: 95, weight: 8 },
      { indicatorName: 'WANO先进值综合指数', score: 90, weight: 10 },
    ],
    bonusPoints: 3.0, penaltyPoints: 0, status: 'finalized', createdAt: '2026-02-15 13:00:00' },
]

// ============ 报告模板 ============
export const reportTemplates: ReportTemplate[] = [
  { id: 'rt-001', name: '年度考核执行情况报告', type: 'annual', description: '全面反映年度考核工作执行情况、主要成效和问题分析', sections: ['考核工作概述', '指标完成情况', '考核结果分析', '问题与改进建议'], status: 'active' },
  { id: 'rt-002', name: '任期考核综合分析报告', type: 'tenure', description: '任期三年考核综合分析与评价报告', sections: ['任期概述', '任期指标达成', '发展趋势分析', '综合评价'], status: 'active' },
  { id: 'rt-003', name: '月度考核进度简报', type: 'monthly', description: '月度考核指标执行进度情况通报', sections: ['本月概况', '指标进度', '预警情况', '重点关注'], status: 'active' },
  { id: 'rt-004', name: '行业对标分析报告', type: 'benchmark', description: '与同行业企业考核指标对标分析', sections: ['对标概况', '指标对比', '差距分析', '提升建议'], status: 'active' },
  { id: 'rt-005', name: '风险预警专题报告', type: 'risk', description: '考核预警风险专项分析报告', sections: ['预警概况', '风险分析', '督办情况', '整改建议'], status: 'active' },
]

// ============ 数据上报 ============
export const dataReports: DataReport[] = [
  { id: 'dr-001', orgId: 'org-001', orgName: '中核集团', period: '2026年7月', dataType: 'indicator', status: 'submitted', qualityScore: 98.5, qualityIssues: [], submittedAt: '2026-07-10 14:00:00', createdAt: '2026-07-08 09:00:00' },
  { id: 'dr-002', orgId: 'org-002', orgName: '中国核能电力股份有限公司', period: '2026年7月', dataType: 'indicator', status: 'approved', qualityScore: 99.2, qualityIssues: [], submittedAt: null, createdAt: '2026-07-09 10:00:00' },
  { id: 'dr-003', orgId: 'org-004', orgName: '中核铀业有限责任公司', period: '2026年7月', dataType: 'indicator', status: 'checking', qualityScore: 0, qualityIssues: ['利润总额数据缺失6月数据', '研发经费投入强度精度不一致'], submittedAt: null, createdAt: '2026-07-10 08:00:00' },
  { id: 'dr-004', orgId: 'org-005', orgName: '中核环保有限责任公司', period: '2026年7月', dataType: 'indicator', status: 'pending_review', qualityScore: 96.8, qualityIssues: ['WANO指数数据延迟1天'], submittedAt: null, createdAt: '2026-07-10 09:00:00' },
  { id: 'dr-005', orgId: 'org-003', orgName: '中核建中核燃料元件有限公司', period: '2026年7月', dataType: 'indicator', status: 'generating', qualityScore: 0, qualityIssues: [], submittedAt: null, createdAt: '2026-07-10 10:00:00' },
]

// ============ BI数据服务 ============
export const biDataServices: BIDataService[] = [
  { id: 'bi-001', name: '考核指标实时数据服务', description: '提供全集团考核指标的实时完成值、序时进度、预警等级数据', dataScope: '全集团考核指标', outputFormat: 'json', pushFrequency: 'hourly', targetSystem: '帆软FineBI', apiUrl: '/api/v1/bi/indicators/realtime', status: 'active', dimensions: ['企业', '指标', '年份', '月份'], measures: ['完成值', '目标值', '序时目标', '完成率', '预警等级'] },
  { id: 'bi-002', name: '考核结果汇总数据服务', description: '提供年度考核结果、评分明细、等级分布数据', dataScope: '年度考核结果', outputFormat: 'json', pushFrequency: 'daily', targetSystem: '帆软FineBI', apiUrl: '/api/v1/bi/results/summary', status: 'active', dimensions: ['企业', '年份', '考核周期', '等级'], measures: ['综合得分', '指标得分', '加分', '扣分'] },
  { id: 'bi-003', name: '预警监测数据服务', description: '提供全集团预警分布、趋势、处理进度数据', dataScope: '全集团预警数据', outputFormat: 'json', pushFrequency: 'realtime', targetSystem: '永洪BI', apiUrl: '/api/v1/bi/warnings/overview', status: 'active', dimensions: ['企业', '指标', '预警类型', '预警等级', '时间'], measures: ['预警数量', '完成率', '偏差值'] },
  { id: 'bi-004', name: '行业对标数据服务', description: '提供行业对标分析数据', dataScope: '行业对标数据', outputFormat: 'csv', pushFrequency: 'weekly', targetSystem: 'Power BI', apiUrl: '/api/v1/bi/benchmark/export', status: 'inactive', dimensions: ['企业', '指标', '行业', '时间'], measures: ['企业值', '行业均值', '行业优秀值', '偏离度'] },
]

// ============ 数据视图 ============
export const dataViews: DataView[] = [
  { id: 'dv-001', name: '指标进度总览视图', description: '按企业和指标维度展示序时完成进度', dimensions: ['企业名称', '指标名称', '月份'], measures: ['目标值', '完成值', '序时目标', '完成率'], filters: [{ field: '年份', operator: '=', value: '2026' }], aggregation: 'SUM', previewData: [
    { 企业名称: '中核集团', 指标名称: '利润总额', 目标值: 850000, 完成值: 510000, 序时目标: 425000, 完成率: 120.0 },
    { 企业名称: '中核集团', 指标名称: 'EVA', 目标值: 420000, 完成值: 252000, 序时目标: 210000, 完成率: 120.0 },
    { 企业名称: '中核铀业', 指标名称: '利润总额', 目标值: 120000, 完成值: 54240, 序时目标: 60000, 完成率: 90.4 },
    { 企业名称: '中核环保', 指标名称: '利润总额', 目标值: 95000, 完成值: 68685, 序时目标: 47500, 完成率: 144.6 },
  ]},
  { id: 'dv-002', name: '预警分布视图', description: '按等级和类型展示预警分布情况', dimensions: ['预警等级', '预警类型', '企业名称'], measures: ['预警数量', '平均完成率'], filters: [{ field: '状态', operator: '=', value: 'active' }], aggregation: 'COUNT', previewData: [
    { 预警等级: '红色', 预警数量: 3, 平均完成率: 38.4 },
    { 预警等级: '橙色', 预警数量: 3, 平均完成率: 67.9 },
    { 预警等级: '黄色', 预警数量: 3, 平均完成率: 84.5 },
  ]},
  { id: 'dv-003', name: '考核结果分布视图', description: '按等级展示考核结果分布', dimensions: ['考核等级', '企业名称', '年份'], measures: ['综合得分', '企业数量'], filters: [{ field: '年份', operator: '=', value: '2025' }], aggregation: 'AVG', previewData: [
    { 考核等级: 'A', 企业数量: 2, 平均得分: 90.35 },
    { 考核等级: 'B', 企业数量: 2, 平均得分: 81.95 },
    { 考核等级: 'C', 企业数量: 0, 平均得分: 0 },
    { 考核等级: 'D', 企业数量: 0, 平均得分: 0 },
  ]},
]

// ============ 战略目标 ============
export const strategicGoals: StrategicGoal[] = [
  { id: 'sg-001', name: '建设世界一流核能企业', description: '到2027年建成具有全球竞争力的世界一流核能企业集团', level: 'group', parentId: null, linkedIndicators: ['ind-011', 'ind-012', 'ind-024'], achievementRate: 78.5 },
  { id: 'sg-002', name: '提升核电运营效率', description: '核电板块运营效率达到国际先进水平', level: 'sector', parentId: 'sg-001', linkedIndicators: ['ind-024', 'ind-021'], achievementRate: 85.2 },
  { id: 'sg-003', name: '增强科技创新能力', description: '加强关键核心技术攻关，提升自主创新能力', level: 'group', parentId: null, linkedIndicators: ['ind-022', 'ind-031', 'ind-032'], achievementRate: 72.3 },
  { id: 'sg-004', name: '优化资本结构', description: '优化资产负债结构，提升资本回报水平', level: 'sector', parentId: 'sg-001', linkedIndicators: ['ind-025', 'ind-021'], achievementRate: 88.0 },
  { id: 'sg-005', name: '培育战新产业', description: '加快战略性新兴产业布局和投资', level: 'group', parentId: null, linkedIndicators: ['ind-031'], achievementRate: 65.5 },
]

// ============ 仪表盘汇总数据 ============
export const dashboardSummary = {
  kpi: {
    totalIndicators: 18,
    onlineCollectionRate: 100,
    warningCount: 8,
    pendingSupervisions: 2,
  },
  warningDistribution: [
    { level: 'red', count: 3, color: '#dc2626' },
    { level: 'orange', count: 3, color: '#ea580c' },
    { level: 'yellow', count: 2, color: '#ca8a04' },
  ],
  indicatorProgress: [
    { name: '利润总额', progress: 120.0, target: 850000, actual: 510000, status: 'good' },
    { name: 'EVA', progress: 120.0, target: 420000, actual: 252000, status: 'good' },
    { name: '增加值', progress: 108.5, target: 1200000, actual: 726000, status: 'good' },
    { name: '研发经费投入强度', progress: 85.7, target: 3.5, actual: 3.0, status: 'warning' },
    { name: '净资产收益率', progress: 94.1, target: 8.5, actual: 8.0, status: 'normal' },
    { name: '战新产业投资额', progress: 65.5, target: 350000, actual: 229250, status: 'danger' },
    { name: 'WANO先进值综合指数', progress: 87.0, target: 1.0, actual: 1.15, status: 'warning' },
    { name: '资产负债率', progress: 96.9, target: 65, actual: 66.2, status: 'normal' },
  ],
  warningTrend: [
    { month: '1月', red: 1, orange: 2, yellow: 3 },
    { month: '2月', red: 2, orange: 1, yellow: 2 },
    { month: '3月', red: 1, orange: 3, yellow: 4 },
    { month: '4月', red: 2, orange: 2, yellow: 3 },
    { month: '5月', red: 3, orange: 2, yellow: 2 },
    { month: '6月', red: 2, orange: 3, yellow: 3 },
    { month: '7月', red: 3, orange: 3, yellow: 2 },
  ],
  orgWarningRank: [
    { orgName: '中核铀业有限责任公司', warningCount: 3, maxLevel: 'red' },
    { orgName: '中核环保有限责任公司', warningCount: 2, maxLevel: 'orange' },
    { orgName: '中核建中核燃料元件有限公司', warningCount: 2, maxLevel: 'yellow' },
    { orgName: '福清核电有限公司', warningCount: 1, maxLevel: 'yellow' },
  ],
}
