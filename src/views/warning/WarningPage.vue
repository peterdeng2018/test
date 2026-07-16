<script setup lang="ts">
import { ref, computed } from 'vue'
import VChart from 'vue-echarts'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { PieChart } from 'echarts/charts'
import { TooltipComponent, LegendComponent, GridComponent, TitleComponent } from 'echarts/components'
import { AlertTriangle, Search, ShieldAlert } from 'lucide-vue-next'
import { warnings } from '@/mock/data'

use([CanvasRenderer, PieChart, TooltipComponent, LegendComponent, GridComponent, TitleComponent])

const warningTypeLabels: Record<string, string> = {
  progress: '进度偏差', yoy: '同比下降', target: '低于同业对标', abnormal: '异常波动', trend: '趋势恶化',
}
const statusLabels: Record<string, string> = { active: '预警中', processing: '处理中', resolved: '已解除' }

const levelFilter = ref('all')
const statusFilter = ref('all')
const orgFilter = ref('all')
const keyword = ref('')

const orgOptions = computed(() => Array.from(new Set(warnings.map((w) => w.orgName))))
const redCount = computed(() => warnings.filter((w) => w.level === 'red').length)
const orangeCount = computed(() => warnings.filter((w) => w.level === 'orange').length)
const yellowCount = computed(() => warnings.filter((w) => w.level === 'yellow').length)

const filtered = computed(() => warnings.filter((w) => {
  if (levelFilter.value !== 'all' && w.level !== levelFilter.value) return false
  if (statusFilter.value !== 'all' && w.status !== statusFilter.value) return false
  if (orgFilter.value !== 'all' && w.orgName !== orgFilter.value) return false
  if (keyword.value && !`${w.indicatorName}${w.orgName}`.includes(keyword.value)) return false
  return true
}))

const pieOption = computed(() => ({
  tooltip: { trigger: 'item', formatter: '{b}: {c} ({d}%)' },
  legend: { bottom: 0, textStyle: { fontSize: 12 } },
  series: [{
    type: 'pie', radius: ['45%', '70%'], avoidLabelOverlap: true,
    label: { show: true, formatter: '{b}\n{c}', fontSize: 12 },
    data: [
      { value: redCount.value, name: '红色预警', itemStyle: { color: '#dc2626' } },
      { value: orangeCount.value, name: '橙色预警', itemStyle: { color: '#ea580c' } },
      { value: yellowCount.value, name: '黄色预警', itemStyle: { color: '#ca8a04' } },
    ],
  }],
}))

const levelBadge = (lvl: string) => ({
  red: 'bg-red-100 text-red-700', orange: 'bg-orange-100 text-orange-700', yellow: 'bg-yellow-100 text-yellow-700',
} as Record<string, string>)[lvl] || 'bg-slate-100 text-slate-700'

const statusBadge = (s: string) => ({
  active: 'bg-red-100 text-red-700', processing: 'bg-yellow-100 text-yellow-700', resolved: 'bg-green-100 text-green-700',
} as Record<string, string>)[s] || 'bg-slate-100 text-slate-700'

const barColor = (lvl: string) => ({ red: 'bg-red-500', orange: 'bg-orange-500', yellow: 'bg-yellow-500' } as Record<string, string>)[lvl] || 'bg-slate-400'

const fmt = (n: number) => n.toLocaleString('zh-CN')

const rules = [
  { name: '落后序时进度', desc: '完成率低于序时进度要求' },
  { name: '同比下降', desc: '指标值较去年同期明显下降' },
  { name: '低于同业对标', desc: '低于同行业对标平均值' },
  { name: '低于预警阈值', desc: '指标值低于设定预警阈值' },
]
const levels = [
  { name: '重度预警', desc: '触发4条规则', cls: 'bg-red-50 border-red-200 text-red-700' },
  { name: '中度预警', desc: '触发3条规则', cls: 'bg-orange-50 border-orange-200 text-orange-700' },
  { name: '轻度预警', desc: '触发2条规则', cls: 'bg-yellow-50 border-yellow-200 text-yellow-700' },
]
</script>

<template>
  <div class="space-y-5">
    <!-- KPI -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div class="rounded-lg shadow-card p-5 border-l-4 border-red-500 bg-gradient-to-br from-red-50 to-white">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-xs text-slate-500">红色预警</p>
            <p class="text-3xl font-bold text-red-600 mt-1">{{ redCount }}</p>
            <p class="text-xs text-red-500 mt-1">重度风险，需立即处置</p>
          </div>
          <div class="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center"><AlertTriangle :size="22" class="text-red-600" /></div>
        </div>
      </div>
      <div class="rounded-lg shadow-card p-5 border-l-4 border-orange-500 bg-gradient-to-br from-orange-50 to-white">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-xs text-slate-500">橙色预警</p>
            <p class="text-3xl font-bold text-orange-600 mt-1">{{ orangeCount }}</p>
            <p class="text-xs text-orange-500 mt-1">中度风险，需重点关注</p>
          </div>
          <div class="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center"><AlertTriangle :size="22" class="text-orange-600" /></div>
        </div>
      </div>
      <div class="rounded-lg shadow-card p-5 border-l-4 border-yellow-500 bg-gradient-to-br from-yellow-50 to-white">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-xs text-slate-500">黄色预警</p>
            <p class="text-3xl font-bold text-yellow-600 mt-1">{{ yellowCount }}</p>
            <p class="text-xs text-yellow-600 mt-1">轻度风险，需持续跟踪</p>
          </div>
          <div class="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center"><AlertTriangle :size="22" class="text-yellow-600" /></div>
        </div>
      </div>
    </div>

    <!-- Rules + Chart -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div class="bg-white rounded-lg shadow-card p-5">
        <div class="flex items-center gap-2 mb-3">
          <ShieldAlert :size="18" class="text-primary-600" />
          <h3 class="text-lg font-semibold text-slate-800">预警规则说明</h3>
        </div>
        <div class="grid grid-cols-2 gap-3 mb-4">
          <div v-for="r in rules" :key="r.name" class="border border-slate-200 rounded-lg p-3">
            <p class="text-sm font-medium text-slate-700">{{ r.name }}</p>
            <p class="text-xs text-slate-500 mt-1">{{ r.desc }}</p>
          </div>
        </div>
        <p class="text-xs text-slate-500 mb-2">三级预警体系</p>
        <div class="grid grid-cols-3 gap-3">
          <div v-for="l in levels" :key="l.name" class="border rounded-lg p-3 text-center" :class="l.cls">
            <p class="text-sm font-semibold">{{ l.name }}</p>
            <p class="text-xs mt-1 opacity-80">{{ l.desc }}</p>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-lg shadow-card p-5">
        <h3 class="text-lg font-semibold text-slate-800 mb-3">预警看板</h3>
        <v-chart :option="pieOption" autoresize style="height: 300px" />
      </div>
    </div>

    <!-- Filters -->
    <div class="bg-white rounded-lg shadow-card p-4">
      <div class="flex flex-wrap items-center gap-3">
        <div class="flex items-center gap-2">
          <span class="text-xs text-slate-500">等级</span>
          <select v-model="levelFilter" class="text-sm border border-slate-200 rounded-lg px-2 py-1.5 focus:outline-none focus:border-primary-400">
            <option value="all">全部</option>
            <option value="red">红色</option>
            <option value="orange">橙色</option>
            <option value="yellow">黄色</option>
          </select>
        </div>
        <div class="flex items-center gap-2">
          <span class="text-xs text-slate-500">状态</span>
          <select v-model="statusFilter" class="text-sm border border-slate-200 rounded-lg px-2 py-1.5 focus:outline-none focus:border-primary-400">
            <option value="all">全部</option>
            <option value="active">预警中</option>
            <option value="processing">处理中</option>
            <option value="resolved">已解除</option>
          </select>
        </div>
        <div class="flex items-center gap-2">
          <span class="text-xs text-slate-500">企业</span>
          <select v-model="orgFilter" class="text-sm border border-slate-200 rounded-lg px-2 py-1.5 focus:outline-none focus:border-primary-400 max-w-[200px]">
            <option value="all">全部</option>
            <option v-for="o in orgOptions" :key="o" :value="o">{{ o }}</option>
          </select>
        </div>
        <div class="relative flex-1 min-w-[180px]">
          <Search :size="16" class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input v-model="keyword" placeholder="搜索指标/企业名称" class="w-full pl-9 pr-3 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-primary-400" />
        </div>
        <span class="text-xs text-slate-400">共 {{ filtered.length }} 条</span>
      </div>
    </div>

    <!-- Table -->
    <div class="bg-white rounded-lg shadow-card overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead class="bg-slate-50 text-xs text-slate-500">
            <tr>
              <th class="text-left px-4 py-3 font-medium">指标名称</th>
              <th class="text-left px-4 py-3 font-medium">企业名称</th>
              <th class="text-left px-4 py-3 font-medium">预警类型</th>
              <th class="text-left px-4 py-3 font-medium">预警等级</th>
              <th class="text-left px-4 py-3 font-medium">完成率</th>
              <th class="text-right px-4 py-3 font-medium">目标值</th>
              <th class="text-right px-4 py-3 font-medium">实际值</th>
              <th class="text-right px-4 py-3 font-medium">序时目标</th>
              <th class="text-left px-4 py-3 font-medium">触发时间</th>
              <th class="text-left px-4 py-3 font-medium">状态</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            <tr v-for="w in filtered" :key="w.id" class="hover:bg-slate-50">
              <td class="px-4 py-3 text-slate-700 font-medium">{{ w.indicatorName }}</td>
              <td class="px-4 py-3 text-slate-600">{{ w.orgName }}</td>
              <td class="px-4 py-3"><span class="inline-block px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-xs">{{ warningTypeLabels[w.warningType] }}</span></td>
              <td class="px-4 py-3"><span class="inline-block px-2 py-0.5 rounded text-xs font-medium" :class="levelBadge(w.level)">{{ w.level === 'red' ? '红色' : w.level === 'orange' ? '橙色' : '黄色' }}</span></td>
              <td class="px-4 py-3">
                <div class="flex items-center gap-2">
                  <div class="w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div class="h-full rounded-full" :class="barColor(w.level)" :style="{ width: Math.min(w.completionRate, 100) + '%' }"></div>
                  </div>
                  <span class="text-xs text-slate-600 w-10">{{ w.completionRate }}%</span>
                </div>
              </td>
              <td class="px-4 py-3 text-right text-slate-600">{{ fmt(w.targetValue) }}</td>
              <td class="px-4 py-3 text-right text-slate-600">{{ fmt(w.actualValue) }}</td>
              <td class="px-4 py-3 text-right text-slate-600">{{ fmt(w.sequentialTarget) }}</td>
              <td class="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">{{ w.triggerTime }}</td>
              <td class="px-4 py-3"><span class="inline-block px-2 py-0.5 rounded text-xs font-medium" :class="statusBadge(w.status)">{{ statusLabels[w.status] }}</span></td>
            </tr>
            <tr v-if="filtered.length === 0">
              <td colspan="10" class="px-4 py-8 text-center text-sm text-slate-400">暂无预警数据</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
