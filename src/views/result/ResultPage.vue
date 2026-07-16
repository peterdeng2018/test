<script setup lang="ts">
import { ref, computed } from 'vue'
import { Search, Bell, Archive, FileDown } from 'lucide-vue-next'
import { assessmentResults } from '@/mock/data'
import type { AssessmentResult } from '@/types'

const yearFilter = ref<string>('all')
const gradeFilter = ref<string>('all')
const searchQuery = ref('')
const selectedResultId = ref<string | null>(null)

const yearOptions = computed(() => {
  const set = new Set(assessmentResults.map((r) => r.year))
  return Array.from(set).sort((a, b) => b - a)
})

const filteredResults = computed(() =>
  assessmentResults.filter((r) => {
    if (yearFilter.value !== 'all' && r.year !== Number(yearFilter.value)) return false
    if (gradeFilter.value !== 'all' && r.grade !== gradeFilter.value) return false
    if (searchQuery.value && !r.orgName.toLowerCase().includes(searchQuery.value.toLowerCase())) return false
    return true
  })
)

const selectedResult = computed(
  () => assessmentResults.find((r) => r.id === selectedResultId.value) ?? null
)

const gradeMeta: Record<string, { label: string; badge: string; bg: string; bar: string }> = {
  A: { label: 'A 级', badge: 'bg-green-100 text-green-700', bg: 'bg-green-50 border-green-200', bar: 'bg-green-500' },
  B: { label: 'B 级', badge: 'bg-blue-100 text-blue-700', bg: 'bg-blue-50 border-blue-200', bar: 'bg-blue-500' },
  C: { label: 'C 级', badge: 'bg-yellow-100 text-yellow-700', bg: 'bg-yellow-50 border-yellow-200', bar: 'bg-yellow-500' },
  D: { label: 'D 级', badge: 'bg-red-100 text-red-700', bg: 'bg-red-50 border-red-200', bar: 'bg-red-500' },
}

const statusMap: Record<string, { label: string; class: string }> = {
  draft: { label: '草稿', class: 'bg-slate-100 text-slate-600' },
  notified: { label: '已通知', class: 'bg-blue-100 text-blue-700' },
  appealed: { label: '申诉中', class: 'bg-yellow-100 text-yellow-700' },
  finalized: { label: '已归档', class: 'bg-green-100 text-green-700' },
}

const cycleMap: Record<string, string> = { annual: '年度', tenure: '任期' }

const gradeCounts = computed(() => {
  const counts: Record<string, number> = { A: 0, B: 0, C: 0, D: 0 }
  filteredResults.value.forEach((r) => { counts[r.grade]++ })
  return counts
})

const maxGradeCount = computed(() =>
  Math.max(1, ...Object.values(gradeCounts.value))
)

function selectResult(id: string) {
  selectedResultId.value = selectedResultId.value === id ? null : id
}

const indicatorRows = computed(() => {
  if (!selectedResult.value) return []
  return selectedResult.value.indicatorScores.map((s) => ({
    ...s,
    weighted: +((s.score * s.weight) / 100).toFixed(2),
  }))
})

const weightedSum = computed(() =>
  +indicatorRows.value.reduce((sum, r) => sum + r.weighted, 0).toFixed(2)
)

const coefficient = computed(() => {
  if (!selectedResult.value || !weightedSum.value) return 0
  const r = selectedResult.value
  return +((r.totalScore - r.bonusPoints + r.penaltyPoints) / weightedSum.value).toFixed(3)
})
</script>

<template>
  <div class="space-y-4">
    <!-- Toolbar -->
    <div class="bg-white rounded-lg shadow-card p-5">
      <div class="flex flex-wrap items-center gap-3">
        <select v-model="yearFilter" class="px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-primary-400">
          <option value="all">全部年份</option>
          <option v-for="y in yearOptions" :key="y" :value="y">{{ y }}年</option>
        </select>
        <select v-model="gradeFilter" class="px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-primary-400">
          <option value="all">全部等级</option>
          <option value="A">A 级</option>
          <option value="B">B 级</option>
          <option value="C">C 级</option>
          <option value="D">D 级</option>
        </select>
        <div class="relative flex-1 min-w-[200px] max-w-xs ml-auto">
          <Search :size="16" class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            v-model="searchQuery"
            type="text"
            placeholder="搜索组织名称"
            class="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-primary-400"
          />
        </div>
      </div>
    </div>

    <!-- Summary cards -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
      <div
        v-for="g in ['A','B','C','D']"
        :key="g"
        :class="['rounded-lg border p-4 flex items-center justify-between', gradeMeta[g].bg]"
      >
        <div>
          <div class="text-xs text-slate-500">{{ gradeMeta[g].label }}</div>
          <div class="text-2xl font-bold text-slate-800 mt-1">{{ gradeCounts[g] }}</div>
        </div>
        <span :class="['w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold', gradeMeta[g].badge]">
          {{ g }}
        </span>
      </div>
    </div>

    <!-- Results table -->
    <div class="bg-white rounded-lg shadow-card p-5">
      <table class="w-full text-sm">
        <thead>
          <tr class="text-xs text-slate-500 font-medium">
            <th class="text-left py-2">组织名称</th>
            <th class="text-center py-2">年份</th>
            <th class="text-center py-2">周期</th>
            <th class="text-right py-2">综合得分</th>
            <th class="text-center py-2">等级</th>
            <th class="text-right py-2">奖励加分</th>
            <th class="text-right py-2">考核扣分</th>
            <th class="text-center py-2">状态</th>
            <th class="text-left py-2">创建时间</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="r in filteredResults"
            :key="r.id"
            @click="selectResult(r.id)"
            :class="[
              'border-b border-slate-100 cursor-pointer transition-colors',
              selectedResultId === r.id ? 'bg-primary-50/50' : 'hover:bg-slate-50'
            ]"
          >
            <td class="py-2.5 text-slate-700 font-medium">{{ r.orgName }}</td>
            <td class="py-2.5 text-center text-slate-600">{{ r.year }}</td>
            <td class="py-2.5 text-center text-slate-600">{{ cycleMap[r.cycle] }}</td>
            <td class="py-2.5 text-right font-semibold text-slate-800">{{ r.totalScore.toFixed(1) }}</td>
            <td class="py-2.5 text-center">
              <span :class="['inline-block w-7 h-7 leading-7 rounded-full text-xs font-bold', gradeMeta[r.grade].badge]">{{ r.grade }}</span>
            </td>
            <td class="py-2.5 text-right text-green-600">+{{ r.bonusPoints }}</td>
            <td class="py-2.5 text-right text-red-600">-{{ r.penaltyPoints }}</td>
            <td class="py-2.5 text-center">
              <span :class="['inline-block px-2 py-0.5 text-xs rounded-full', statusMap[r.status].class]">
                {{ statusMap[r.status].label }}
              </span>
            </td>
            <td class="py-2.5 text-slate-500 text-xs">{{ r.createdAt }}</td>
          </tr>
          <tr v-if="!filteredResults.length">
            <td colspan="9" class="py-10 text-center text-sm text-slate-400">暂无匹配的考核结果</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Grade distribution -->
    <div class="bg-white rounded-lg shadow-card p-5">
      <h3 class="text-sm font-semibold text-slate-800 mb-4">等级分布</h3>
      <div class="space-y-3">
        <div v-for="g in ['A','B','C','D']" :key="g" class="flex items-center gap-3">
          <span :class="['w-8 text-xs font-medium', g === 'A' ? 'text-green-600' : g === 'B' ? 'text-blue-600' : g === 'C' ? 'text-yellow-600' : 'text-red-600']">{{ g }} 级</span>
          <div class="flex-1 h-6 bg-slate-50 rounded overflow-hidden">
            <div
              :class="['h-full rounded transition-all flex items-center justify-end pr-2', gradeMeta[g].bar]"
              :style="{ width: (gradeCounts[g] / maxGradeCount * 100) + '%' }"
            >
              <span v-if="gradeCounts[g]" class="text-xs text-white font-medium">{{ gradeCounts[g] }}</span>
            </div>
          </div>
          <span class="text-xs text-slate-500 w-12 text-right">{{ (gradeCounts[g] / (filteredResults.length || 1) * 100).toFixed(0) }}%</span>
        </div>
      </div>
    </div>

    <!-- Detail panel -->
    <div v-if="selectedResult" class="bg-white rounded-lg shadow-card p-5 space-y-5">
      <div class="flex items-center justify-between border-b border-slate-100 pb-3">
        <div>
          <h3 class="text-lg font-semibold text-slate-800">{{ selectedResult.orgName }}</h3>
          <div class="text-xs text-slate-500 mt-0.5">{{ selectedResult.year }}年 · {{ cycleMap[selectedResult.cycle] }}考核</div>
        </div>
        <div class="flex items-center gap-2">
          <span :class="['inline-block w-9 h-9 leading-9 rounded-full text-sm font-bold text-center', gradeMeta[selectedResult.grade].badge]">{{ selectedResult.grade }}</span>
          <span class="text-2xl font-bold text-primary-700">{{ selectedResult.totalScore.toFixed(1) }}</span>
        </div>
      </div>

      <!-- Indicator scores breakdown -->
      <div>
        <div class="text-xs text-slate-500 font-medium mb-2">指标得分明细</div>
        <table class="w-full text-sm">
          <thead>
            <tr class="text-xs text-slate-500 font-medium">
              <th class="text-left py-2">指标名称</th>
              <th class="text-right py-2">指标得分</th>
              <th class="text-right py-2">权重</th>
              <th class="text-right py-2">加权得分</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(row, i) in indicatorRows" :key="i" class="border-b border-slate-100">
              <td class="py-2.5 text-slate-700">{{ row.indicatorName }}</td>
              <td class="py-2.5 text-right text-slate-700">{{ row.score }}</td>
              <td class="py-2.5 text-right text-slate-600">{{ row.weight }}%</td>
              <td class="py-2.5 text-right text-primary-700 font-medium">{{ row.weighted }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Score calculation -->
      <div class="bg-slate-50 rounded-lg p-4">
        <div class="text-xs text-slate-500 font-medium mb-3">综合得分计算</div>
        <div class="text-sm text-slate-700 font-medium mb-3 tracking-wide">
          综合得分 = Σ(指标得分 × 权重) × 考核系数 + 奖励加分 - 考核扣分
        </div>
        <div class="grid grid-cols-2 md:grid-cols-5 gap-3 text-center">
          <div class="bg-white rounded p-2">
            <div class="text-xs text-slate-500">加权合计</div>
            <div class="text-base font-semibold text-slate-800 mt-1">{{ weightedSum }}</div>
          </div>
          <div class="bg-white rounded p-2">
            <div class="text-xs text-slate-500">考核系数</div>
            <div class="text-base font-semibold text-slate-800 mt-1">{{ coefficient }}</div>
          </div>
          <div class="bg-white rounded p-2">
            <div class="text-xs text-slate-500">奖励加分</div>
            <div class="text-base font-semibold text-green-600 mt-1">+{{ selectedResult.bonusPoints }}</div>
          </div>
          <div class="bg-white rounded p-2">
            <div class="text-xs text-slate-500">考核扣分</div>
            <div class="text-base font-semibold text-red-600 mt-1">-{{ selectedResult.penaltyPoints }}</div>
          </div>
          <div class="bg-primary-50 rounded p-2">
            <div class="text-xs text-primary-600">综合得分</div>
            <div class="text-base font-bold text-primary-700 mt-1">{{ selectedResult.totalScore.toFixed(1) }}</div>
          </div>
        </div>
      </div>

      <!-- Action buttons -->
      <div class="flex items-center justify-end gap-2 pt-1">
        <button class="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-50">
          <Bell :size="14" /> 结果通知
        </button>
        <button class="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-50">
          <Archive :size="14" /> 结果归档
        </button>
        <button class="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm bg-primary-600 text-white rounded-lg hover:bg-primary-700">
          <FileDown :size="14" /> 导出报告
        </button>
      </div>
    </div>
  </div>
</template>
