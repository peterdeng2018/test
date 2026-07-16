<script setup lang="ts">
import { computed } from 'vue'
import { Target, GitBranch, Scale, Activity, TrendingUp, AlertCircle } from 'lucide-vue-next'
import { strategicGoals, indicators } from '@/mock/data'
import type { StrategicGoal } from '@/types'

const indicatorRates: Record<string, number> = {
  '利润总额': 120.0, '经济增加值(EVA)': 120.0, '增加值': 108.5, '研发经费投入强度': 85.7,
  '净资产收益率': 94.1, '战新产业投资额': 65.5, 'WANO先进值综合指数': 87.0, '资产负债率': 96.9, '首台套重大技术装备': 90.0,
}
const indicatorNameMap = computed(() => {
  const m = new Map<string, { name: string; rate: number }>()
  indicators.forEach((ind) => m.set(ind.id, { name: ind.name, rate: indicatorRates[ind.name] ?? 0 }))
  return m
})

const rootGoals = computed(() => strategicGoals.filter((g) => g.parentId === null))
const childrenOf = (id: string) => strategicGoals.filter((g) => g.parentId === id)
const goalIndicators = (g: StrategicGoal) => g.linkedIndicators.map((id) => indicatorNameMap.value.get(id)).filter(Boolean) as { name: string; rate: number }[]

const rateColor = (r: number) => (r >= 90 ? 'bg-green-500' : r >= 75 ? 'bg-primary-500' : r >= 60 ? 'bg-yellow-500' : 'bg-red-500')

const orientationLabels: Record<string, string> = {
  quality_benefit: '质量效益', value_creation: '价值创造', tech_innovation: '科技创新',
  industry_control: '产业控制', safety_support: '安全支撑', other: '其他',
}
const orientationGroups = computed(() => {
  const groups: Record<string, { label: string; count: number; weight: number }> = {}
  indicators.forEach((ind) => {
    const k = ind.orientation
    if (!groups[k]) groups[k] = { label: orientationLabels[k] ?? k, count: 0, weight: 0 }
    groups[k].count += 1
    groups[k].weight += ind.weight
  })
  const total = Object.values(groups).reduce((s, g) => s + g.weight, 0)
  return Object.entries(groups).map(([key, g]) => ({
    key, label: g.label, count: g.count, weight: g.weight,
    percent: total ? +((g.weight / total) * 100).toFixed(1) : 0,
    under: total ? g.weight / total < 0.1 : false,
  })).sort((a, b) => b.weight - a.weight)
})

const avgRate = computed(() => +(strategicGoals.reduce((s, g) => s + g.achievementRate, 0) / strategicGoals.length).toFixed(1))
</script>

<template>
  <div class="space-y-5">
    <!-- 1. 战略目标分解 -->
    <div class="bg-white rounded-lg shadow-card p-5">
      <div class="flex items-center gap-2 mb-4">
        <Target :size="18" class="text-primary-600" />
        <h3 class="text-lg font-semibold text-slate-800">战略目标分解</h3>
        <span class="text-xs text-slate-400">集团目标 → 板块目标</span>
      </div>
      <div class="space-y-3">
        <div v-for="goal in rootGoals" :key="goal.id" class="border border-slate-200 rounded-lg p-4">
          <div class="flex items-start justify-between gap-4">
            <div class="flex-1 min-w-0">
              <div class="flex items-center gap-2">
                <span class="px-2 py-0.5 rounded text-xs font-medium bg-primary-100 text-primary-700">集团目标</span>
                <h4 class="text-sm font-semibold text-slate-800">{{ goal.name }}</h4>
              </div>
              <p class="text-xs text-slate-500 mt-1">{{ goal.description }}</p>
              <div class="flex flex-wrap gap-1.5 mt-2">
                <span v-for="ind in goalIndicators(goal)" :key="ind.name" class="px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-xs">{{ ind.name }}</span>
              </div>
            </div>
            <div class="w-40 shrink-0">
              <div class="flex items-center justify-between mb-1"><span class="text-xs text-slate-400">达成率</span><span class="text-sm font-semibold text-slate-700">{{ goal.achievementRate }}%</span></div>
              <div class="h-2 bg-slate-100 rounded-full overflow-hidden"><div class="h-full rounded-full" :class="rateColor(goal.achievementRate)" :style="{ width: Math.min(goal.achievementRate, 100) + '%' }"></div></div>
            </div>
          </div>
          <div v-if="childrenOf(goal.id).length" class="mt-3 ml-4 pl-4 border-l-2 border-primary-100 space-y-2">
            <div v-for="child in childrenOf(goal.id)" :key="child.id" class="bg-slate-50 rounded-lg p-3">
              <div class="flex items-start justify-between gap-3">
                <div class="flex-1 min-w-0">
                  <div class="flex items-center gap-2">
                    <span class="px-2 py-0.5 rounded text-xs font-medium bg-purple-100 text-purple-700">板块目标</span>
                    <span class="text-sm font-medium text-slate-700">{{ child.name }}</span>
                  </div>
                  <p class="text-xs text-slate-500 mt-1">{{ child.description }}</p>
                  <div class="flex flex-wrap gap-1.5 mt-1.5">
                    <span v-for="ind in goalIndicators(child)" :key="ind.name" class="px-2 py-0.5 rounded bg-white text-slate-600 text-xs border border-slate-200">{{ ind.name }}</span>
                  </div>
                </div>
                <div class="w-32 shrink-0">
                  <div class="flex items-center justify-between mb-1"><span class="text-xs text-slate-400">达成率</span><span class="text-xs font-semibold text-slate-700">{{ child.achievementRate }}%</span></div>
                  <div class="h-1.5 bg-slate-200 rounded-full overflow-hidden"><div class="h-full rounded-full" :class="rateColor(child.achievementRate)" :style="{ width: Math.min(child.achievementRate, 100) + '%' }"></div></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <!-- 2. 指标承载度分析 -->
      <div class="bg-white rounded-lg shadow-card p-5">
        <div class="flex items-center gap-2 mb-4">
          <GitBranch :size="18" class="text-primary-600" />
          <h3 class="text-lg font-semibold text-slate-800">指标承载度分析</h3>
        </div>
        <div class="space-y-4">
          <div v-for="goal in strategicGoals" :key="goal.id">
            <div class="flex items-center justify-between mb-2">
              <span class="text-sm font-medium text-slate-700 truncate">{{ goal.name }}</span>
              <span class="text-xs text-slate-400 shrink-0">目标达成 {{ goal.achievementRate }}%</span>
            </div>
            <div class="space-y-1.5">
              <div v-for="ind in goalIndicators(goal)" :key="ind.name" class="flex items-center gap-2">
                <span class="text-xs text-slate-500 w-28 shrink-0 truncate" :title="ind.name">{{ ind.name }}</span>
                <div class="flex-1 h-4 bg-slate-100 rounded-full overflow-hidden">
                  <div class="h-full rounded-full flex items-center justify-end pr-1.5" :class="rateColor(ind.rate)" :style="{ width: Math.min(ind.rate, 100) + '%' }">
                    <span class="text-[10px] text-white font-medium">{{ ind.rate }}%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 3. 考核导向一致性 -->
      <div class="bg-white rounded-lg shadow-card p-5">
        <div class="flex items-center gap-2 mb-4">
          <Scale :size="18" class="text-primary-600" />
          <h3 class="text-lg font-semibold text-slate-800">考核导向一致性</h3>
        </div>
        <table class="w-full text-sm">
          <thead class="text-xs text-slate-500">
            <tr class="border-b border-slate-100">
              <th class="text-left py-2 font-medium">考核导向</th>
              <th class="text-center py-2 font-medium">指标数</th>
              <th class="text-center py-2 font-medium">权重合计</th>
              <th class="text-left py-2 font-medium pl-4">权重分布</th>
              <th class="text-center py-2 font-medium">占比</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-50">
            <tr v-for="g in orientationGroups" :key="g.key" class="hover:bg-slate-50">
              <td class="py-2.5">
                <span class="text-slate-700 font-medium">{{ g.label }}</span>
                <span v-if="g.under" class="ml-1.5 inline-flex items-center gap-0.5 text-xs text-red-500"><AlertCircle :size="12" />不足</span>
              </td>
              <td class="text-center text-slate-600">{{ g.count }}</td>
              <td class="text-center text-slate-600">{{ g.weight }}</td>
              <td class="pl-4"><div class="h-2 bg-slate-100 rounded-full overflow-hidden w-full max-w-[120px]"><div class="h-full rounded-full" :class="g.under ? 'bg-red-400' : 'bg-primary-500'" :style="{ width: g.percent + '%' }"></div></div></td>
              <td class="text-center text-slate-600">{{ g.percent }}%</td>
            </tr>
          </tbody>
        </table>
        <div v-if="orientationGroups.some((g) => g.under)" class="mt-3 p-2.5 rounded-lg bg-red-50 border border-red-100 text-xs text-red-600 flex items-start gap-1.5">
          <AlertCircle :size="14" class="shrink-0 mt-0.5" />
          <span>检测到「{{ orientationGroups.filter((g) => g.under).map((g) => g.label).join('、') }}」导向权重占比偏低，建议优化指标结构，强化考核导向一致性。</span>
        </div>
      </div>
    </div>

    <!-- 4. 传导效能评价 -->
    <div class="bg-white rounded-lg shadow-card p-5">
      <div class="flex items-center gap-2 mb-4">
        <Activity :size="18" class="text-primary-600" />
        <h3 class="text-lg font-semibold text-slate-800">传导效能评价</h3>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <div class="flex items-center gap-3 mb-3 p-3 rounded-lg bg-primary-50">
            <TrendingUp :size="22" class="text-primary-600" />
            <div>
              <p class="text-xs text-slate-500">战略目标平均达成率</p>
              <p class="text-2xl font-bold text-primary-700">{{ avgRate }}%</p>
            </div>
          </div>
          <div class="space-y-2">
            <div v-for="goal in strategicGoals" :key="goal.id" class="flex items-center gap-2">
              <span class="text-xs text-slate-500 w-40 shrink-0 truncate" :title="goal.name">{{ goal.name }}</span>
              <div class="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden"><div class="h-full rounded-full" :class="rateColor(goal.achievementRate)" :style="{ width: Math.min(goal.achievementRate, 100) + '%' }"></div></div>
              <span class="text-xs text-slate-600 w-12 text-right">{{ goal.achievementRate }}%</span>
            </div>
          </div>
        </div>
        <div class="bg-slate-50 rounded-lg p-4 flex flex-col justify-center">
          <p class="text-sm font-medium text-slate-700 mb-2">相关性分析说明</p>
          <p class="text-xs text-slate-500 leading-relaxed">通过对战略目标达成率与承载指标完成率进行相关性分析，评估考核体系从"战略目标 → 考核指标 → 企业执行"的传导效能。</p>
          <div class="mt-3 grid grid-cols-2 gap-2 text-xs">
            <div class="bg-white rounded p-2 border border-slate-200"><p class="text-slate-400">传导一致性</p><p class="text-sm font-semibold text-green-600">良好</p></div>
            <div class="bg-white rounded p-2 border border-slate-200"><p class="text-slate-400">相关系数</p><p class="text-sm font-semibold text-slate-700">0.82</p></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
