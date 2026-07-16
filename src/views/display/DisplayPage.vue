<script setup lang="ts">
import { ref, computed } from 'vue'
import { biDataServices, dataViews } from '@/mock/data'
import {
  Plus, Info, Database, BarChart3, Send, LayoutDashboard,
  Eye, Tag, Filter,
} from 'lucide-vue-next'

type TabKey = 'service' | 'view' | 'push' | 'dashboard'
const activeTab = ref<TabKey>('service')
const tabs: { key: TabKey; label: string; icon: typeof Database }[] = [
  { key: 'service', label: 'BI数据服务', icon: Database },
  { key: 'view', label: '数据视图', icon: BarChart3 },
  { key: 'push', label: '推送策略', icon: Send },
  { key: 'dashboard', label: '内置看板', icon: LayoutDashboard },
]

const formatLabel = (f: string) => (f === 'json' ? 'JSON' : 'CSV')
const freqLabel = (f: string) =>
  ({ realtime: '实时', hourly: '每小时', daily: '每日', weekly: '每周' } as Record<string, string>)[f] ?? f
const statusLabel = (s: string) => ({ active: '运行中', inactive: '已停用' } as Record<string, string>)[s] ?? s

// preview state
const previewId = ref<string | null>(null)
const previewCols = computed<string[]>(() => {
  const v = dataViews.find((d) => d.id === previewId.value)
  return v && v.previewData.length ? Object.keys(v.previewData[0]) : []
})

// push strategies derived from biDataServices with faked last push time
const pushStrategies = computed(() =>
  biDataServices.map((s, i) => ({
    id: s.id,
    name: s.name,
    targetSystem: s.targetSystem,
    pushFrequency: freqLabel(s.pushFrequency),
    outputFormat: formatLabel(s.outputFormat),
    status: s.status,
    lastPushAt: ['2026-07-16 08:00:00', '2026-07-16 00:05:00', '2026-07-16 08:00:32', '2026-07-14 09:00:00'][i] ?? '—',
  })),
)

// 内置看板 simulated visuals
const dashboards = [
  {
    id: 'db-warn', title: '预警看板', desc: '全集团考核预警等级分布、趋势与督办进度实时监测',
    bars: [
      { label: '红色预警', value: 3, color: 'bg-warning-red' },
      { label: '橙色预警', value: 3, color: 'bg-warning-orange' },
      { label: '黄色预警', value: 2, color: 'bg-warning-yellow' },
    ],
  },
  {
    id: 'db-progress', title: '指标进度看板', desc: '核心考核指标序时完成率与目标达成进度跟踪',
    bars: [
      { label: '利润总额', value: 120, color: 'bg-green-500' },
      { label: 'EVA', value: 120, color: 'bg-green-500' },
      { label: '研发投入强度', value: 86, color: 'bg-amber-500' },
      { label: '战新产业投资', value: 66, color: 'bg-warning-red' },
    ],
  },
  {
    id: 'db-result', title: '考核结果概览', desc: '年度考核结果等级分布与得分对比分析',
    bars: [
      { label: 'A级', value: 2, color: 'bg-green-500' },
      { label: 'B级', value: 2, color: 'bg-blue-500' },
      { label: 'C级', value: 0, color: 'bg-amber-500' },
      { label: 'D级', value: 0, color: 'bg-warning-red' },
    ],
  },
]
const maxBar = (bars: { value: number }[]) => Math.max(...bars.map((b) => b.value), 1)
</script>

<template>
  <div class="space-y-4">
    <!-- Key design message -->
    <div class="flex items-start gap-3 bg-primary-50 border border-primary-200 rounded-lg p-4">
      <Info :size="18" class="text-primary-600 shrink-0 mt-0.5" />
      <p class="text-sm text-primary-800 leading-relaxed">
        <span class="font-semibold">系统管数据、BI做展示。</span>通过标准化RESTful API接口将考核数据推送给BI工具，系统专注数据管理和计算，可视化能力交给专业BI工具。
      </p>
    </div>

    <!-- Tabs -->
    <div class="bg-white rounded-lg shadow-card">
      <div class="flex border-b border-slate-100">
        <button
          v-for="t in tabs"
          :key="t.key"
          @click="activeTab = t.key"
          :class="[
            'flex items-center gap-2 px-5 py-3 text-sm font-medium border-b-2 transition-colors',
            activeTab === t.key ? 'border-primary-600 text-primary-600' : 'border-transparent text-slate-500 hover:text-slate-700',
          ]"
        >
          <component :is="t.icon" :size="16" /> {{ t.label }}
        </button>
      </div>

      <!-- BI数据服务 -->
      <div v-if="activeTab === 'service'" class="p-5">
        <div class="flex justify-end mb-3">
          <button class="flex items-center gap-1 px-3 py-1.5 text-sm bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors">
            <Plus :size="14" /> 新增数据服务
          </button>
        </div>
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div v-for="s in biDataServices" :key="s.id" class="border border-slate-200 rounded-lg p-4 hover:shadow-card-hover transition-shadow">
            <div class="flex items-start justify-between mb-2">
              <div>
                <h4 class="text-sm font-semibold text-slate-800">{{ s.name }}</h4>
                <p class="text-xs text-slate-500 mt-0.5">{{ s.description }}</p>
              </div>
              <span :class="['px-2 py-0.5 text-xs rounded-full font-medium shrink-0', s.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500']">{{ statusLabel(s.status) }}</span>
            </div>
            <div class="text-xs text-slate-600 mb-2"><span class="text-slate-400">数据范围：</span>{{ s.dataScope }} <span class="text-slate-400 ml-2">目标系统：</span>{{ s.targetSystem }}</div>
            <div class="flex items-center gap-1.5 mb-2 flex-wrap">
              <span :class="['px-1.5 py-0.5 text-xs rounded font-medium', s.outputFormat === 'json' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700']">{{ formatLabel(s.outputFormat) }}</span>
              <span class="px-1.5 py-0.5 text-xs rounded font-medium bg-purple-100 text-purple-700">{{ freqLabel(s.pushFrequency) }}</span>
            </div>
            <div class="mb-2"><code class="font-mono text-xs text-slate-700 bg-slate-50 px-2 py-1 rounded block break-all">{{ s.apiUrl }}</code></div>
            <div class="space-y-1.5 text-xs">
              <div class="flex items-start gap-1.5"><Tag :size="12" class="text-slate-400 mt-0.5 shrink-0" /><span class="text-slate-400 shrink-0">维度：</span><div class="flex flex-wrap gap-1">
                <span v-for="d in s.dimensions" :key="d" class="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">{{ d }}</span>
              </div></div>
              <div class="flex items-start gap-1.5"><Tag :size="12" class="text-slate-400 mt-0.5 shrink-0" /><span class="text-slate-400 shrink-0">度量：</span><div class="flex flex-wrap gap-1">
                <span v-for="m in s.measures" :key="m" class="px-1.5 py-0.5 rounded bg-primary-50 text-primary-700">{{ m }}</span>
              </div></div>
            </div>
          </div>
        </div>
      </div>

      <!-- 数据视图 -->
      <div v-else-if="activeTab === 'view'" class="p-5 space-y-4">
        <div class="flex justify-end">
          <button class="flex items-center gap-1 px-3 py-1.5 text-sm bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors">
            <Plus :size="14" /> 新增数据视图
          </button>
        </div>
        <div v-for="v in dataViews" :key="v.id" class="border border-slate-200 rounded-lg p-4">
          <div class="flex items-start justify-between mb-2">
            <div>
              <h4 class="text-sm font-semibold text-slate-800">{{ v.name }}</h4>
              <p class="text-xs text-slate-500 mt-0.5">{{ v.description }}</p>
            </div>
            <button @click="previewId = previewId === v.id ? null : v.id" :class="['flex items-center gap-1 px-2.5 py-1 text-xs rounded-md border transition-colors', previewId === v.id ? 'border-primary-400 bg-primary-50 text-primary-600' : 'border-slate-200 text-slate-600 hover:bg-slate-50']">
              <Eye :size="13" /> {{ previewId === v.id ? '收起数据' : '预览数据' }}
            </button>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs mb-2">
            <div class="flex items-start gap-1.5"><Tag :size="12" class="text-slate-400 mt-0.5 shrink-0" /><span class="text-slate-400 shrink-0">维度：</span><div class="flex flex-wrap gap-1">
              <span v-for="d in v.dimensions" :key="d" class="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">{{ d }}</span>
            </div></div>
            <div class="flex items-start gap-1.5"><Tag :size="12" class="text-slate-400 mt-0.5 shrink-0" /><span class="text-slate-400 shrink-0">度量：</span><div class="flex flex-wrap gap-1">
              <span v-for="m in v.measures" :key="m" class="px-1.5 py-0.5 rounded bg-primary-50 text-primary-700">{{ m }}</span>
            </div></div>
          </div>
          <div class="flex items-center gap-3 text-xs text-slate-600">
            <span class="flex items-center gap-1"><Filter :size="12" class="text-slate-400" />筛选：<span v-for="f in v.filters" :key="f.field" class="ml-1">{{ f.field }} {{ f.operator }} {{ f.value }}</span></span>
            <span class="text-slate-400">|</span>
            <span>聚合方式：<span class="font-medium text-slate-700">{{ v.aggregation }}</span></span>
          </div>
          <div v-if="previewId === v.id" class="mt-3 overflow-x-auto border border-slate-100 rounded-md">
            <table class="w-full text-xs">
              <thead><tr class="bg-slate-50 text-slate-500 text-left">
                <th v-for="c in previewCols" :key="c" class="py-2 px-3 font-medium whitespace-nowrap">{{ c }}</th>
              </tr></thead>
              <tbody>
                <tr v-for="(row, i) in v.previewData" :key="i" class="border-t border-slate-50">
                  <td v-for="c in previewCols" :key="c" class="py-1.5 px-3 text-slate-700 whitespace-nowrap">{{ row[c] }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- 推送策略 -->
      <div v-else-if="activeTab === 'push'" class="p-5">
        <div class="flex justify-end mb-3">
          <button class="flex items-center gap-1 px-3 py-1.5 text-sm bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors">
            <Plus :size="14" /> 配置推送策略
          </button>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-sm border-b border-slate-100">
            <thead><tr class="text-slate-400 text-left text-xs">
              <th class="py-2 px-3 font-medium">服务名称</th><th class="py-2 px-3 font-medium">目标系统</th><th class="py-2 px-3 font-medium">推送频率</th><th class="py-2 px-3 font-medium">输出格式</th><th class="py-2 px-3 font-medium">状态</th><th class="py-2 px-3 font-medium">最后推送时间</th>
            </tr></thead>
            <tbody>
              <tr v-for="p in pushStrategies" :key="p.id" class="border-b border-slate-50 hover:bg-slate-50">
                <td class="py-2.5 px-3 text-slate-700 font-medium">{{ p.name }}</td>
                <td class="py-2.5 px-3 text-slate-600">{{ p.targetSystem }}</td>
                <td class="py-2.5 px-3"><span class="px-1.5 py-0.5 text-xs rounded bg-purple-100 text-purple-700">{{ p.pushFrequency }}</span></td>
                <td class="py-2.5 px-3"><span :class="['px-1.5 py-0.5 text-xs rounded font-medium', p.outputFormat === 'JSON' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700']">{{ p.outputFormat }}</span></td>
                <td class="py-2.5 px-3"><span :class="['px-1.5 py-0.5 text-xs rounded font-medium', p.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500']">{{ statusLabel(p.status) }}</span></td>
                <td class="py-2.5 px-3 text-slate-500 text-xs">{{ p.lastPushAt }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- 内置看板 -->
      <div v-else class="p-5">
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div v-for="d in dashboards" :key="d.id" class="border border-slate-200 rounded-lg p-4 hover:shadow-card-hover transition-shadow">
            <div class="flex items-center gap-2 mb-1"><LayoutDashboard :size="16" class="text-primary-600" /><h4 class="text-sm font-semibold text-slate-800">{{ d.title }}</h4></div>
            <p class="text-xs text-slate-500 mb-3 leading-relaxed min-h-[32px]">{{ d.desc }}</p>
            <!-- visual preview -->
            <div class="space-y-2 mb-4">
              <div v-for="b in d.bars" :key="b.label" class="flex items-center gap-2">
                <span class="text-xs text-slate-500 w-20 shrink-0 truncate">{{ b.label }}</span>
                <div class="flex-1 bg-slate-100 rounded-full h-4 overflow-hidden">
                  <div :class="[b.color, 'h-full rounded-full transition-all']" :style="{ width: (b.value / maxBar(d.bars) * 100) + '%' }"></div>
                </div>
                <span class="text-xs text-slate-600 w-8 text-right shrink-0">{{ b.value }}</span>
              </div>
            </div>
            <button class="w-full flex items-center justify-center gap-1 px-3 py-1.5 text-xs bg-primary-50 text-primary-600 rounded-md hover:bg-primary-100 transition-colors">
              <Eye :size="13" /> 查看看板
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
