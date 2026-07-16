import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    component: () => import('@/components/layout/MainLayout.vue'),
    children: [
      { path: '', name: 'dashboard', component: () => import('@/views/dashboard/DashboardPage.vue'), meta: { title: '仪表盘' } },
      { path: 'organization', name: 'organization', component: () => import('@/views/organization/OrganizationPage.vue'), meta: { title: '考核组织管理' } },
      { path: 'indicators', name: 'indicators', component: () => import('@/views/indicators/IndicatorsPage.vue'), meta: { title: '考核指标库' } },
      { path: 'scheme', name: 'scheme', component: () => import('@/views/scheme/SchemePage.vue'), meta: { title: '考核方案管理' } },
      { path: 'target', name: 'target', component: () => import('@/views/target/TargetPage.vue'), meta: { title: '目标值管理' } },
      { path: 'evaluation', name: 'evaluation', component: () => import('@/views/evaluation/EvaluationPage.vue'), meta: { title: '考核评价管理' } },
      { path: 'result', name: 'result', component: () => import('@/views/result/ResultPage.vue'), meta: { title: '考核结果管理' } },
      { path: 'warning', name: 'warning', component: () => import('@/views/warning/WarningPage.vue'), meta: { title: '预警监测' } },
      { path: 'supervision', name: 'supervision', component: () => import('@/views/supervision/SupervisionPage.vue'), meta: { title: '风险督办' } },
      { path: 'report', name: 'report', component: () => import('@/views/report/ReportPage.vue'), meta: { title: '分析报告' } },
      { path: 'analysis', name: 'analysis', component: () => import('@/views/analysis/AnalysisPage.vue'), meta: { title: '分析监测场景' } },
      { path: 'reporting', name: 'reporting', component: () => import('@/views/reporting/ReportingPage.vue'), meta: { title: '数据上报' } },
      { path: 'interface', name: 'interface', component: () => import('@/views/interface/InterfacePage.vue'), meta: { title: '接口管理' } },
      { path: 'display', name: 'display', component: () => import('@/views/display/DisplayPage.vue'), meta: { title: '数据展示' } },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
