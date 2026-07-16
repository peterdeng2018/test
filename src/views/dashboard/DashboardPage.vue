<script setup lang="ts">
import { computed } from 'vue'
import VChart from 'vue-echarts'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { PieChart, BarChart } from 'echarts/charts'
import { TitleComponent, TooltipComponent, LegendComponent, GridComponent } from 'echarts/components'
import {
  Database, Activity, AlertTriangle, ClipboardList, TrendingUp, TrendingDown, Building2,
} from 'lucide-vue-next'
import { dashboardSummary } from '@/mock/data'

use([CanvasRenderer, PieChart, BarChart, TitleComponent, TooltipComponent, LegendComponent, GridComponent])

const { kpi, warningDistribution, indicatorProgress, warningTrend, orgWarningRank } = dashboardSummary

const kpiCards = computed(() => [
  { label: '考核指标总数', value: kpi.totalIndicators, icon: Database, color: 'primary', trend: 2, trendUp: true, suffix: '项' },
  { label: '线上采集率', value: kpi.onlineCollectionRate, icon: Activity, color: 'green', trend: 0, trendUp: true, suffix: '%' },
  { label: '活跃预警', value: kpi.warningCount, icon: AlertTriangle, color: 'red', trend: 1, trendUp: false, suffix: '条' },
  { label: '待办督办', value: kpi.pendingSupervisions, icon: ClipboardList, color: 'orange', trend: 1, trendUp: false, suffix: '项' },
])

const colorMap: Record<string, string> = {
  primary: 'bg-primary-50 text-primary-600',
  green: 'bg-green-50 text-warning-green',
  red: 'bg-red-50 text-warning-red',
  orange: 'bg-orange-50 text-warning-orange',
}

const progressColor = (progress: number) => {
  if (progress >= 100) return 'bg-warning-green'
  if (progress >= 85) return 'bg-primary-500'
  if (progress >= 70) return 'bg-warning-yellow'
  return 'bg-warning-red'
}

const pieOption = computed(() => ({
  tooltip: { trigger: 'item', formatter: '{b}: {c} 条 ({d}%)' },
  legend: { bottom: 0, left: 'center', icon: 'circle', textStyle: { fontSize: 12, color: '#64748b' } },
  series: [
    {
      type: 'pie',
      radius: ['42%', '70%'],
      center: ['50%', '42%'],
      avoidLabelOverlap: true,
      itemStyle: { borderColor: '#fff', borderWidth: 2 },
      label: { show: true, formatter: '{c}', fontSize: 12, fontWeight: 'bold' },
      data: warningDistribution.map((w) => ({
        name: w.level === 'red' ? '红色预警' : w.level === 'orange' ? '橙色预警' : '黄色预警',
        value: w.count,
        itemStyle: { color: w.color },
      })),
    },
  ],
}))

const barOption = computed(() => ({
  tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
  legend: { bottom: 0, left: 'center', icon: 'circle', textStyle: { fontSize: 12, color: '#64748b' } },
  grid: { left: 30, right: 16, top: 20, bottom: 40 },
  xAxis: {
    type: 'category',
    data: warningTrend.map((t) => t.month),
    axisLine: { lineStyle: { color: '#e2e8f0' } },
    axisLabel: { color: '#64748b', fontSize: 11 },
  },
  yAxis: {
    type: 'value',
    splitLine: { lineStyle: { color: '#f1f5f9' } },
    axisLabel: { color: '#64748b', fontSize: 11 },
  },
  series: [
    { name: '红色', type: 'bar', stack: 'total', data: warningTrend.map((t) => t.red), itemStyle: { color: '#dc2626' }, barWidth: '40%' },
    { name: '橙色', type: 'bar', stack: 'total', data: warningTrend.map((t) => t.orange), itemStyle: { color: '#ea580c' } },
    { name: '黄色', type: 'bar', stack: 'total', data: warningTrend.map((t) => t.yellow), itemStyle: { color: '#ca8a04' } },
  ],
}))

const levelBadge = (level: string) => {
  const map: Record<string, string> = {
    red: 'bg-red-100 text-warning-red',
    orange: 'bg-orange-100 text-warning-orange',
    yellow: 'bg-yellow-100 text-warning-yellow',
  }
  return map[level] || 'bg-slate-100 text-slate-600'
}

const levelLabel = (level: string) => ({ red: '红色', orange: '橙色', yellow: '黄色' } as Record<string, string>)[level] || level
</script>

<template>
  <div class="space-y-5">
    <!-- KPI cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <div v-for="card in kpiCards" :key="card.label" class="bg-white rounded-lg shadow-card p-5">
        <div class="flex items-start justify-between">
          <div>
            <p class="text-xs text-slate-500">{{ card.label }}</p>
            <div class="mt-2 flex items-baseline gap-1">
              <span class="text-2xl font-semibold text-slate-800">{{ card.value }}</span>
              <span class="text-xs text-slate-400">{{ card.suffix }}</span>
            </div>
          </div>
          <div :class="['w-10 h-10 rounded-lg flex items-center justify-center', colorMap[card.color]]">
            <component :is="card.icon" :size="20" />
          </div>
        </div>
        <div class="mt-3 flex items-center gap-1 text-xs">
          <component :is="card.trendUp ? TrendingUp : TrendingDown" :size="14" :class="card.trendUp ? 'text-warning-green' : 'text-warning-red'" />
          <span :class="card.trendUp ? 'text-warning-green' : 'text-warning-red'">{{ card.trend }}</span>
          <span class="text-slate-400">较上月</span>
        </div>
      </div>
    </div>

    <!-- Charts row -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div class="bg-white rounded-lg shadow-card p-5">
        <h3 class="text-lg font-semibold text-slate-800 mb-2">预警分布</h3>
        <v-chart :option="pieOption" style="height: 280px" autoresize />
      </div>
      <div class="bg-white rounded-lg shadow-card p-5">
        <h3 class="text-lg font-semibold text-slate-800 mb-2">预警趋势</h3>
        <v-chart :option="barOption" style="height: 280px" autoresize />
      </div>
    </div>

    <!-- Indicator progress ranking -->
    <div class="bg-white rounded-lg shadow-card p-5">
      <div class="flex items-center justify-between mb-3">
        <h3 class="text-lg font-semibold text-slate-800">指标进度排行榜</h3>
        <span class="text-xs text-slate-400">共 {{ indicatorProgress.length }} 项指标</span>
      </div>
      <table class="w-full text-sm">
        <thead>
          <tr class="text-xs text-slate-500">
            <th class="text-left font-medium py-2 px-2">指标名称</th>
            <th class="text-left font-medium py-2 px-2 w-64">完成进度</th>
            <th class="text-right font-medium py-2 px-2">目标值</th>
            <th class="text-right font-medium py-2 px-2">实际值</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in indicatorProgress" :key="item.name" class="border-b border-slate-100">
            <td class="py-2.5 px-2 text-slate-700">{{ item.name }}</td>
            <td class="py-2.5 px-2">
              <div class="flex items-center gap-2">
                <div class="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div :class="['h-full rounded-full transition-all', progressColor(item.progress)]" :style="{ width: Math.min(item.progress, 100) + '%' }" />
                </div>
                <span class="text-xs text-slate-600 w-12 text-right">{{ item.progress.toFixed(1) }}%</span>
              </div>
            </td>
            <td class="py-2.5 px-2 text-right text-slate-600">{{ item.target.toLocaleString() }}</td>
            <td class="py-2.5 px-2 text-right font-medium text-slate-800">{{ item.actual.toLocaleString() }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Org warning rank -->
    <div class="bg-white rounded-lg shadow-card p-5">
      <h3 class="text-lg font-semibold text-slate-800 mb-3">企业预警排行</h3>
      <div class="space-y-2">
        <div v-for="(item, idx) in orgWarningRank" :key="item.orgName" class="flex items-center justify-between py-2.5 px-3 rounded-lg hover:bg-slate-50">
          <div class="flex items-center gap-3">
            <span :class="['w-6 h-6 flex items-center justify-center rounded-full text-xs font-semibold', idx < 3 ? 'bg-warning-red text-white' : 'bg-slate-100 text-slate-500']">{{ idx + 1 }}</span>
            <Building2 :size="16" class="text-slate-400" />
            <span class="text-sm text-slate-700">{{ item.orgName }}</span>
          </div>
          <div class="flex items-center gap-3">
            <span class="text-sm text-slate-600">{{ item.warningCount }} 条预警</span>
            <span :class="['px-2 py-0.5 rounded-full text-xs font-medium', levelBadge(item.maxLevel)]">{{ levelLabel(item.maxLevel) }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
