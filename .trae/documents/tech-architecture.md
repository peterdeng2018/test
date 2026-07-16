## 1. 架构设计

```mermaid
graph TB
    subgraph "展示层"
        A["PC Web端<br/>Vue3 + Tailwind"]
    end
    
    subgraph "应用层"
        B["路由管理<br/>Vue Router"]
        C["状态管理<br/>Pinia Store"]
        D["Mock数据服务<br/>模拟后端API"]
    end
    
    subgraph "组件层"
        E["通用组件库<br/>表格/表单/树/图表"]
        F["业务组件库<br/>指标树/配置向导/预警看板"]
        G["布局组件<br/>侧边栏/顶部栏/面包屑"]
    end
    
    subgraph "数据层"
        H["Mock数据<br/>指标/组织/方案/预警/接口配置"]
        I["本地存储<br/>localStorage配置持久化"]
    end
```

本系统为纯前端原型应用，使用 Mock 数据模拟后端 API 响应，所有 13 个功能模块的增删改查操作均在前端完成，配置数据通过 localStorage 持久化。

## 2. 技术选型

| 层级 | 技术 | 说明 |
|------|------|------|
| 前端框架 | Vue 3 + TypeScript | 组合式API，类型安全 |
| 构建工具 | Vite | 快速HMR，ESM构建 |
| 路由 | Vue Router 4 | 嵌套路由，支持13个模块 |
| 状态管理 | Pinia | 轻量级，TypeScript友好 |
| 样式 | Tailwind CSS 3 | 原子化CSS，快速开发 |
| 图表 | ECharts | 预警看板、趋势图、分布图 |
| 图标 | lucide-vue-next | 统一图标风格 |
| 数据 | Mock JSON + localStorage | 模拟后端API，配置持久化 |

## 3. 路由定义

| 路由路径 | 页面名称 | 说明 |
|----------|----------|------|
| / | 仪表盘首页 | KPI概览、预警概览、待办事项 |
| /organization | 考核组织管理 | 组织树、单位属性、变更管理 |
| /indicators | 考核指标库 | 指标树、元数据、版本、模板 |
| /scheme | 考核方案管理 | 方案模板、一企一策、审批 |
| /target | 目标值管理 | 测算、分档、责任书、调整 |
| /evaluation | 考核评价管理 | 评分引擎、规则配置、加减分 |
| /result | 考核结果管理 | 等级评定、关联应用、归档 |
| /warning | 指标进度预警监测 | 规则引擎、预警看板、穿透查询 |
| /supervision | 风险督办闭环 | 督办事项、整改跟踪 |
| /report | 自助式分析报告 | 模板管理、报告生成、编辑导出 |
| /analysis | 分析监测场景 | 战略分解、传导效能 |
| /reporting | 数据上报 | 标准模型、质量检查、加密上报 |
| /interface | 接口管理 | 协议模板、接口配置、公式引擎、数据映射 |
| /display | 数据展示 | BI接口、数据视图、推送策略、内置看板 |

## 4. 项目结构

```
src/
├── components/           # 通用组件
│   ├── layout/           # 布局组件（Sidebar, Header, Breadcrumb）
│   ├── common/           # 通用组件（DataTable, SearchForm, StatusTag等）
│   └── charts/           # 图表组件（ECharts封装）
├── views/                # 页面视图
│   ├── dashboard/        # 仪表盘
│   ├── organization/     # 考核组织管理
│   ├── indicators/       # 考核指标库
│   ├── scheme/           # 考核方案管理
│   ├── target/           # 目标值管理
│   ├── evaluation/       # 考核评价管理
│   ├── result/           # 考核结果管理
│   ├── warning/          # 预警监测
│   ├── supervision/      # 风险督办
│   ├── report/           # 分析报告
│   ├── analysis/         # 分析监测场景
│   ├── reporting/        # 数据上报
│   ├── interface/        # 接口管理
│   └── display/          # 数据展示
├── stores/               # Pinia状态管理
│   ├── indicator.ts      # 指标库状态
│   ├── organization.ts   # 组织管理状态
│   ├── interface.ts      # 接口配置状态
│   └── warning.ts        # 预警状态
├── mock/                 # Mock数据
│   ├── indicators.ts     # 指标Mock数据
│   ├── organizations.ts  # 组织Mock数据
│   ├── interface-configs.ts # 接口配置Mock数据
│   ├── warning-data.ts   # 预警Mock数据
│   └── ...               # 其他模块Mock数据
├── composables/          # 组合式函数
│   ├── useTable.ts       # 表格通用逻辑
│   ├── useModal.ts       # 弹窗通用逻辑
│   └── useConfig.ts      # 配置持久化逻辑
├── router/               # 路由配置
│   └── index.ts
├── types/                # TypeScript类型定义
│   └── index.ts
├── utils/                # 工具函数
│   └── format.ts         # 格式化工具
├── App.vue               # 根组件
└── main.ts               # 入口文件
```

## 5. 数据模型

### 5.1 核心数据模型

```mermaid
erDiagram
    Organization ||--o{ Organization : "parent-child"
    Indicator ||--o{ Indicator : "parent-child"
    Indicator ||--o{ IndicatorVersion : "has-versions"
    Indicator ||--o{ InterfaceConfig : "data-source"
    Scheme ||--{ SchemeIndicator : "contains"
    SchemeIndicator }o--|| Indicator : "references"
    Target ||--|| Scheme : "belongs-to"
    Warning }o--|| Indicator : "monitors"
    Warning }o--|| Organization : "belongs-to"
    Supervision }o--|| Warning : "triggered-by"
    
    Organization {
        string id
        string name
        int level
        string parentId
        string entityType
        string industry
        float assetScale
    }
    
    Indicator {
        string id
        string code
        string name
        string definition
        string formula
        string unit
        int precision
        string parentId
        int level
        string attributeType
        string dataType
        string direction
        string timeType
        string functionType
        string orientation
        float weight
        float targetValue
        float baselineValue
    }
    
    InterfaceConfig {
        string id
        string name
        string protocolType
        string connectionUrl
        string authType
        json requestParams
        json responseMapping
        string formula
        string cronExpression
        string status
    }
    
    Warning {
        string id
        string indicatorId
        string orgId
        string warningType
        string level
        float completionRate
        float targetValue
        float actualValue
        datetime triggerTime
        string status
    }
```

### 5.2 Mock数据策略

所有 Mock 数据以 TypeScript 模块形式定义，模拟真实央企考核场景：

- **组织数据**：模拟一个央企集团（如"中核集团"），下设3-4个二级企业，每个二级企业下设2-3个三级企业
- **指标数据**：覆盖国资委六项核心考核指标（利润总额、EVA、增加值、研发经费投入强度、WANO先进值、战新产业投资额）及扩展指标，按四级树形组织
- **接口配置**：模拟6-8个典型接口配置（MRS数据库直连、IMO REST API等）
- **预警数据**：模拟不同等级、不同类型的预警记录20-30条
- **考核方案**：模拟2-3个企业的差异化考核方案
