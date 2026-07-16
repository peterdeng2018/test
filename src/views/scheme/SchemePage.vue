<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  Plus, Search, Building2, CheckCircle2, XCircle, FileText, Calendar,
} from 'lucide-vue-next'
import { assessmentSchemes } from '@/mock/data'
import type { AssessmentScheme } from '@/types'

const yearFilter = ref(2026)
const statusFilter = ref<string>('all')
const searchQuery = ref('')
const selectedSchemeId = ref<string | null>(null)

const statusOptions = [
  { value: 'all', label: '全部状态' },
  { value: 'draft', label: '草稿' },
  { value: 'pending', label: '待审批' },
  { value: 'approved', label: '已审批' },
  { value: 'rejected', label: '已驳回' },
]

const filteredSchemes = computed(() =>
  assessmentSchemes.filter((s) => {
    if (s.year !== yearFilter.value) return false
    if (statusFilter.value !== 'all' && s.status !== statusFilter.value) return false
    if (searchQuery.value) {
      const q = searchQuery.value.toLowerCase()
      if (!s.name.toLowerCase().includes(q) && !s.orgName.toLowerCase().includes(q)) return false
    }
    return true
  })
)

const selectedScheme = computed(
  () => assessmentSchemes.find((s) => s.id === selectedSchemeId.value) ?? null
)

const statusMap: Record<string, { label: string; class: string }> = {
  draft: { label: '草稿', class: 'bg-slate-100 text-slate-600' },
  pending: { label: '待审批', class: 'bg-yellow-100 text-yellow-700' },
  approved: { label: '已审批', class: 'bg-green-100 text-green-700' },
  rejected: { label: '已驳回', class: 'bg-red-100 text-red-700' },
}

const cycleMap: Record<string, string> = { annual: '年度', tenure: '任期' }

const scoringRuleClass: Record<string, string> = {
  线性评分: 'bg-blue-100 text-blue-700',
  分段评分: 'bg-purple-100 text-purple-700',
  档位评分: 'bg-indigo-100 text-indigo-700',
  排名评分: 'bg-cyan-100 text-cyan-700',
  逆向评分: 'bg-amber-100 text-amber-700',
  定性评价: 'bg-slate-100 text-slate-700',
}

function totalWeight(scheme: AssessmentScheme): number {
  return scheme.indicators.reduce((sum, i) => sum + i.weight, 0)
}

function toggleScheme(id: string) {
  selectedSchemeId.value = selectedSchemeId.value === id ? null : id
}

const approvalSteps = [
  { key: 'draft', label: '草稿编制' },
  { key: 'pending', label: '提交审批' },
  { key: 'approved', label: '审批通过' },
]

function currentStepIndex(status: string): number {
  if (status === 'rejected') return 1
  return approvalSteps.findIndex((s) => s.key === status)
}
</script>

<template>
  <div class="space-y-4">
    <!-- Toolbar -->
    <div class="bg-white rounded-lg shadow-card p-5">
      <div class="flex flex-wrap items-center gap-3">
        <button
          class="inline-flex items-center gap-1.5 px-4 py-2 bg-primary-600 text-white text-sm rounded-lg hover:bg-primary-700 transition-colors"
        >
          <Plus :size="16" /> 新建方案
        </button>
        <select
          v-model.number="yearFilter"
          class="px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-primary-400"
        >
          <option :value="2026">2026年</option>
          <option :value="2025">2025年</option>
        </select>
        <select
          v-model="statusFilter"
          class="px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-primary-400"
        >
          <option v-for="o in statusOptions" :key="o.value" :value="o.value">{{ o.label }}</option>
        </select>
        <div class="relative flex-1 min-w-[200px] max-w-xs ml-auto">
          <Search :size="16" class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            v-model="searchQuery"
            type="text"
            placeholder="搜索方案名称 / 组织"
            class="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-primary-400"
          />
        </div>
      </div>
    </div>

    <!-- Scheme cards grid -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div
        v-for="scheme in filteredSchemes"
        :key="scheme.id"
        @click="toggleScheme(scheme.id)"
        :class="[
          'bg-white rounded-lg shadow-card p-5 cursor-pointer transition-all hover:shadow-card-hover border-2',
          selectedSchemeId === scheme.id ? 'border-primary-500' : 'border-transparent'
        ]"
      >
        <div class="flex items-start justify-between gap-3 mb-3">
          <div class="flex-1 min-w-0">
            <h3 class="text-base font-semibold text-slate-800 truncate">{{ scheme.name }}</h3>
            <div class="flex items-center gap-1.5 mt-1 text-xs text-slate-500">
              <Building2 :size="13" /> {{ scheme.orgName }}
            </div>
          </div>
          <span :class="['px-2 py-0.5 text-xs rounded-full whitespace-nowrap', statusMap[scheme.status].class]">
            {{ statusMap[scheme.status].label }}
          </span>
        </div>
        <div class="flex items-center gap-3 text-xs text-slate-500">
          <span class="inline-flex items-center gap-1"><Calendar :size="13" /> {{ scheme.year }}年</span>
          <span class="inline-flex items-center gap-1 px-2 py-0.5 bg-primary-50 text-primary-700 rounded">{{ cycleMap[scheme.cycle] }}</span>
          <span class="inline-flex items-center gap-1"><FileText :size="13" /> {{ scheme.indicators.length }} 项指标</span>
        </div>
      </div>
      <div
        v-if="!filteredSchemes.length"
        class="col-span-full bg-white rounded-lg shadow-card p-10 text-center text-sm text-slate-400"
      >
        暂无匹配的考核方案
      </div>
    </div>

    <!-- Detail panel -->
    <div v-if="selectedScheme" class="bg-white rounded-lg shadow-card p-5 space-y-5">
      <div class="flex items-center justify-between border-b border-slate-100 pb-3">
        <h3 class="text-lg font-semibold text-slate-800">{{ selectedScheme.name }} - 方案详情</h3>
        <span :class="['px-2.5 py-1 text-xs rounded-full', statusMap[selectedScheme.status].class]">
          {{ statusMap[selectedScheme.status].label }}
        </span>
      </div>

      <!-- Approval flow -->
      <div>
        <div class="text-xs text-slate-500 font-medium mb-3">审批流程</div>
        <div class="flex items-center">
          <template v-for="(step, idx) in approvalSteps" :key="step.key">
            <div class="flex items-center">
              <div class="flex flex-col items-center">
                <div
                  :class="[
                    'w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium border-2',
                    idx < currentStepIndex(selectedScheme.status)
                      ? 'bg-green-500 border-green-500 text-white'
                      : idx === currentStepIndex(selectedScheme.status)
                        ? (selectedScheme.status === 'rejected' ? 'bg-red-500 border-red-500 text-white' : 'bg-primary-600 border-primary-600 text-white')
                        : 'bg-white border-slate-300 text-slate-400'
                  ]"
                >
                  <CheckCircle2 v-if="idx < currentStepIndex(selectedScheme.status)" :size="16" />
                  <XCircle v-else-if="idx === currentStepIndex(selectedScheme.status) && selectedScheme.status === 'rejected'" :size="16" />
                  <span v-else>{{ idx + 1 }}</span>
                </div>
                <div class="text-xs mt-1" :class="idx <= currentStepIndex(selectedScheme.status) ? 'text-slate-700' : 'text-slate-400'">
                  {{ selectedScheme.status === 'rejected' && idx === 1 ? '已驳回' : step.label }}
                </div>
              </div>
              <div v-if="idx < approvalSteps.length - 1" :class="['w-16 h-0.5 mx-1', idx < currentStepIndex(selectedScheme.status) ? 'bg-green-500' : 'bg-slate-200']"></div>
            </div>
          </template>
        </div>
      </div>

      <!-- Indicator table -->
      <div>
        <div class="flex items-center justify-between mb-2">
          <div class="text-xs text-slate-500 font-medium">考核指标</div>
          <div class="text-xs">
            <span class="text-slate-500">权重合计：</span>
            <span :class="totalWeight(selectedScheme) === 100 ? 'text-green-600 font-medium' : 'text-warning-red font-medium'">
              {{ totalWeight(selectedScheme) }}%
            </span>
            <span v-if="totalWeight(selectedScheme) !== 100" class="text-warning-red ml-1">（应等于100%）</span>
          </div>
        </div>
        <table class="w-full text-sm">
          <thead>
            <tr class="text-xs text-slate-500 font-medium">
              <th class="text-left py-2">指标名称</th>
              <th class="text-left py-2 w-48">权重</th>
              <th class="text-right py-2 w-32">目标值</th>
              <th class="text-right py-2 w-24">评分规则</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="ind in selectedScheme.indicators" :key="ind.indicatorId" class="border-b border-slate-100">
              <td class="py-2.5 text-slate-700">{{ ind.indicatorName }}</td>
              <td class="py-2.5">
                <div class="flex items-center gap-2">
                  <div class="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div class="h-full bg-primary-500 rounded-full" :style="{ width: ind.weight + '%' }"></div>
                  </div>
                  <span class="text-xs text-slate-600 w-10 text-right">{{ ind.weight }}%</span>
                </div>
              </td>
              <td class="py-2.5 text-right text-slate-700">{{ ind.targetValue.toLocaleString() }}</td>
              <td class="py-2.5 text-right">
                <span :class="['inline-block px-2 py-0.5 text-xs rounded', scoringRuleClass[ind.scoringRule] || 'bg-slate-100 text-slate-700']">
                  {{ ind.scoringRule }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Coefficients & meta -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 pt-1">
        <div class="bg-slate-50 rounded-lg p-3">
          <div class="text-xs text-slate-500">业绩考核系数</div>
          <div class="text-lg font-semibold text-primary-700 mt-1">{{ selectedScheme.performanceCoefficient.toFixed(2) }}</div>
        </div>
        <div class="bg-slate-50 rounded-lg p-3">
          <div class="text-xs text-slate-500">企业功能分类系数</div>
          <div class="text-lg font-semibold text-primary-700 mt-1">{{ selectedScheme.functionCoefficient.toFixed(2) }}</div>
        </div>
        <div class="bg-slate-50 rounded-lg p-3">
          <div class="text-xs text-slate-500">创建人</div>
          <div class="text-sm font-medium text-slate-700 mt-1.5">{{ selectedScheme.createdBy }}</div>
        </div>
        <div class="bg-slate-50 rounded-lg p-3">
          <div class="text-xs text-slate-500">创建时间</div>
          <div class="text-sm font-medium text-slate-700 mt-1.5">{{ selectedScheme.createdAt }}</div>
        </div>
      </div>
    </div>
  </div>
</template>
