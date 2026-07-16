<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { Plus, Play, CheckCircle2, Clock } from 'lucide-vue-next'
import { assessmentSchemes } from '@/mock/data'

type TabKey = 'rules' | 'calc' | 'adjust' | 'rounds'

const tabs: { key: TabKey; label: string }[] = [
  { key: 'rules', label: '评分规则配置' },
  { key: 'calc', label: '评分计算' },
  { key: 'adjust', label: '加减分管理' },
  { key: 'rounds', label: '多轮评价' },
]
const activeTab = ref<TabKey>('rules')

// ---- Tab 1: 评分规则配置 ----
const scoringRules = [
  { name: '线性评分', desc: '按完成率线性映射得分，完成率越高得分越高', applicable: '正向量化指标（利润总额、增加值等）' },
  { name: '分段评分', desc: '按完成区间分段赋分，不同区间采用不同得分系数', applicable: '效益类指标（EVA等）' },
  { name: '档位评分', desc: '按完成档位评定分数，达到指定档位获对应分数', applicable: '研发投入强度等档位类指标' },
  { name: '排名评分', desc: '按组织排名先后赋分，排名越靠前得分越高', applicable: '横向比较类指标' },
  { name: '逆向评分', desc: '值越低得分越高，适用于负向控制类指标', applicable: '资产负债率、WANO指数等负向指标' },
]

// ---- Tab 2: 评分计算 ----
const schemes = assessmentSchemes
const orgOptions = computed(() => {
  const map = new Map<string, string>()
  schemes.forEach((s) => map.set(s.orgId, s.orgName))
  return Array.from(map.entries()).map(([id, name]) => ({ id, name }))
})
const selectedOrgId = ref<string>(orgOptions.value[0]?.id ?? '')
const selectedSchemeId = ref<string>(
  schemes.find((s) => s.orgId === selectedOrgId.value)?.id ?? ''
)
watch(selectedOrgId, (v) => {
  const first = schemes.find((s) => s.orgId === v)
  selectedSchemeId.value = first?.id ?? ''
  evaluated.value = false
})
watch(selectedSchemeId, () => { evaluated.value = false })

const selectedScheme = computed(
  () => schemes.find((s) => s.id === selectedSchemeId.value) ?? null
)

const factors = [1.08, 0.92, 1.02, 0.85, 0.96, 1.12, 0.78, 0.94]
function mockActual(target: number, idx: number): number {
  return +(target * factors[idx % factors.length]).toFixed(2)
}

const scoringRows = computed(() => {
  if (!selectedScheme.value) return []
  return selectedScheme.value.indicators.map((ind, idx) => {
    const actual = mockActual(ind.targetValue, idx)
    const rate = ind.targetValue ? (actual / ind.targetValue) * 100 : 0
    let score: number
    if (ind.scoringRule === '逆向评分') {
      score = actual > 0 ? Math.min(Math.round((ind.targetValue / actual) * 100), 100) : 0
    } else {
      score = ind.targetValue > 0 ? Math.min(Math.round(rate), 100) : 100
    }
    const weighted = +((score * ind.weight) / 100).toFixed(2)
    return { ...ind, actual, rate: +rate.toFixed(1), score, weighted }
  })
})
const totalWeighted = computed(() => +scoringRows.value.reduce((s, r) => s + r.weighted, 0).toFixed(2))
const finalScore = computed(() => {
  if (!selectedScheme.value) return 0
  return +(totalWeighted.value * selectedScheme.value.performanceCoefficient).toFixed(2)
})
const evaluated = ref(false)

// ---- Tab 3: 加减分管理 ----
const adjustments = [
  { id: 'ad1', org: '中国核能电力股份有限公司', indicator: 'WANO先进值综合指数', type: '加分', points: 2.0, reason: 'WANO指数达到国际先进水平', status: 'approved' },
  { id: 'ad2', org: '中核铀业有限责任公司', indicator: '战新产业投资额', type: '扣分', points: 1.5, reason: '战新产业投资严重滞后', status: 'approved' },
  { id: 'ad3', org: '中核环保有限责任公司', indicator: '首台套重大技术装备', type: '加分', points: 3.0, reason: '完成首台套重大技术装备研制任务', status: 'pending' },
  { id: 'ad4', org: '中核建中核燃料元件有限公司', indicator: '资产负债率', type: '扣分', points: 1.0, reason: '资产负债率超过控制目标', status: 'pending' },
]
const adjTypeClass: Record<string, string> = {
  加分: 'bg-green-100 text-green-700',
  扣分: 'bg-red-100 text-red-700',
}
const adjStatusClass: Record<string, string> = {
  approved: 'bg-green-100 text-green-700',
  pending: 'bg-yellow-100 text-yellow-700',
}

// ---- Tab 4: 多轮评价 ----
const rounds = [
  { id: 'rd1', name: '半年度预评价', period: '2026-07', status: 'completed', score: 82.5, desc: '基于上半年数据开展预评价，识别风险指标并预警', orgCount: 4 },
  { id: 'rd2', name: '年度最终评价', period: '2027-01', status: 'pending', score: null as number | null, desc: '基于全年数据开展年度最终评价，确定考核等级', orgCount: 4 },
]
const roundStatusMap: Record<string, { label: string; class: string; icon: typeof CheckCircle2 }> = {
  completed: { label: '已完成', class: 'bg-green-100 text-green-700', icon: CheckCircle2 },
  pending: { label: '待执行', class: 'bg-yellow-100 text-yellow-700', icon: Clock },
}
</script>

<template>
  <div class="space-y-4">
    <!-- Formula box -->
    <div class="bg-gradient-to-r from-primary-50 to-blue-50 border border-primary-100 rounded-lg p-4">
      <div class="text-xs text-primary-600 font-medium mb-1">综合评分公式</div>
      <div class="text-sm text-slate-800 font-medium tracking-wide">
        综合得分 = Σ(指标得分 × 指标权重) × 考核系数 + 奖励加分 - 考核扣分
      </div>
    </div>

    <div class="bg-white rounded-lg shadow-card p-5">
      <!-- Tabs -->
      <div class="flex items-center gap-1 border-b border-slate-200 mb-4 overflow-x-auto">
        <button
          v-for="t in tabs"
          :key="t.key"
          @click="activeTab = t.key"
          :class="[
            'px-4 py-2 text-sm font-medium border-b-2 -mb-px transition-colors whitespace-nowrap',
            activeTab === t.key ? 'border-primary-600 text-primary-700' : 'border-transparent text-slate-500 hover:text-slate-700'
          ]"
        >
          {{ t.label }}
        </button>
      </div>

      <!-- Tab 1: 评分规则配置 -->
      <div v-if="activeTab === 'rules'">
        <div class="flex justify-end mb-3">
          <button class="inline-flex items-center gap-1.5 px-4 py-2 bg-primary-600 text-white text-sm rounded-lg hover:bg-primary-700">
            <Plus :size="16" /> 新增规则
          </button>
        </div>
        <table class="w-full text-sm">
          <thead>
            <tr class="text-xs text-slate-500 font-medium">
              <th class="text-left py-2">规则名称</th>
              <th class="text-left py-2">规则说明</th>
              <th class="text-left py-2">适用指标类型</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="r in scoringRules" :key="r.name" class="border-b border-slate-100">
              <td class="py-2.5">
                <span class="inline-block px-2 py-0.5 text-xs rounded bg-primary-50 text-primary-700 font-medium">{{ r.name }}</span>
              </td>
              <td class="py-2.5 text-slate-600">{{ r.desc }}</td>
              <td class="py-2.5 text-slate-600">{{ r.applicable }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Tab 2: 评分计算 -->
      <div v-else-if="activeTab === 'calc'">
        <div class="flex flex-wrap items-center gap-3 mb-4">
          <div class="flex items-center gap-2">
            <span class="text-xs text-slate-500">考核组织</span>
            <select v-model="selectedOrgId" class="px-3 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-primary-400">
              <option v-for="o in orgOptions" :key="o.id" :value="o.id">{{ o.name }}</option>
            </select>
          </div>
          <div class="flex items-center gap-2">
            <span class="text-xs text-slate-500">考核方案</span>
            <select v-model="selectedSchemeId" class="px-3 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-primary-400 min-w-[240px]">
              <option v-for="s in schemes.filter(x => x.orgId === selectedOrgId)" :key="s.id" :value="s.id">{{ s.name }}</option>
            </select>
          </div>
          <button
            @click="evaluated = true"
            class="ml-auto inline-flex items-center gap-1.5 px-4 py-1.5 bg-primary-600 text-white text-sm rounded-lg hover:bg-primary-700"
          >
            <Play :size="14" /> 执行评分
          </button>
        </div>

        <table v-if="selectedScheme" class="w-full text-sm">
          <thead>
            <tr class="text-xs text-slate-500 font-medium">
              <th class="text-left py-2">指标名称</th>
              <th class="text-right py-2">权重</th>
              <th class="text-right py-2">目标值</th>
              <th class="text-right py-2">实际值</th>
              <th class="text-right py-2">完成率</th>
              <th class="text-right py-2">指标得分</th>
              <th class="text-right py-2">加权得分</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="r in scoringRows" :key="r.indicatorId" class="border-b border-slate-100">
              <td class="py-2.5 text-slate-700">{{ r.indicatorName }}</td>
              <td class="py-2.5 text-right text-slate-600">{{ r.weight }}%</td>
              <td class="py-2.5 text-right text-slate-600">{{ r.targetValue.toLocaleString() }}</td>
              <td class="py-2.5 text-right text-slate-700 font-medium">{{ r.actual.toLocaleString() }}</td>
              <td class="py-2.5 text-right text-slate-600">{{ r.rate }}%</td>
              <td class="py-2.5 text-right text-slate-700 font-medium">{{ r.score }}</td>
              <td class="py-2.5 text-right text-primary-700 font-medium">{{ r.weighted }}</td>
            </tr>
          </tbody>
        </table>

        <div v-if="selectedScheme" class="mt-4 flex items-center justify-end gap-6 text-sm">
          <div>
            <span class="text-xs text-slate-500">加权得分合计：</span>
            <span class="font-semibold text-slate-800">{{ totalWeighted }}</span>
          </div>
          <div>
            <span class="text-xs text-slate-500">考核系数：</span>
            <span class="font-semibold text-slate-800">{{ selectedScheme.performanceCoefficient.toFixed(2) }}</span>
          </div>
          <div class="px-4 py-2 bg-primary-50 rounded-lg">
            <span class="text-xs text-primary-600">综合得分：</span>
            <span class="text-lg font-bold text-primary-700">{{ evaluated ? finalScore : '--' }}</span>
          </div>
        </div>
        <div v-if="!evaluated && selectedScheme" class="mt-3 text-xs text-slate-400 text-right">点击"执行评分"计算综合得分</div>
      </div>

      <!-- Tab 3: 加减分管理 -->
      <div v-else-if="activeTab === 'adjust'">
        <div class="flex justify-end mb-3">
          <button class="inline-flex items-center gap-1.5 px-4 py-2 bg-primary-600 text-white text-sm rounded-lg hover:bg-primary-700">
            <Plus :size="16" /> 登记加减分
          </button>
        </div>
        <table class="w-full text-sm">
          <thead>
            <tr class="text-xs text-slate-500 font-medium">
              <th class="text-left py-2">组织名称</th>
              <th class="text-left py-2">指标</th>
              <th class="text-center py-2">类型</th>
              <th class="text-right py-2">分值</th>
              <th class="text-left py-2">原因</th>
              <th class="text-center py-2">状态</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="a in adjustments" :key="a.id" class="border-b border-slate-100">
              <td class="py-2.5 text-slate-700">{{ a.org }}</td>
              <td class="py-2.5 text-slate-700">{{ a.indicator }}</td>
              <td class="py-2.5 text-center">
                <span :class="['inline-block px-2 py-0.5 text-xs rounded-full', adjTypeClass[a.type]]">{{ a.type }}</span>
              </td>
              <td class="py-2.5 text-right font-medium" :class="a.type === '加分' ? 'text-green-600' : 'text-red-600'">
                {{ a.type === '加分' ? '+' : '-' }}{{ a.points }}
              </td>
              <td class="py-2.5 text-slate-600">{{ a.reason }}</td>
              <td class="py-2.5 text-center">
                <span :class="['inline-block px-2 py-0.5 text-xs rounded-full', adjStatusClass[a.status]]">
                  {{ a.status === 'approved' ? '已生效' : '待审核' }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Tab 4: 多轮评价 -->
      <div v-else-if="activeTab === 'rounds'" class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div v-for="r in rounds" :key="r.id" class="border border-slate-200 rounded-lg p-4 hover:shadow-card transition-shadow">
          <div class="flex items-start justify-between gap-3 mb-2">
            <div>
              <h4 class="text-base font-semibold text-slate-800">{{ r.name }}</h4>
              <div class="text-xs text-slate-500 mt-0.5">评价周期：{{ r.period }} · 参评企业：{{ r.orgCount }} 家</div>
            </div>
            <span :class="['inline-flex items-center gap-1 px-2 py-0.5 text-xs rounded-full', roundStatusMap[r.status].class]">
              <component :is="roundStatusMap[r.status].icon" :size="12" />
              {{ roundStatusMap[r.status].label }}
            </span>
          </div>
          <p class="text-xs text-slate-600 leading-relaxed mb-3">{{ r.desc }}</p>
          <div class="flex items-center justify-between pt-3 border-t border-slate-100">
            <span class="text-xs text-slate-500">综合得分汇总</span>
            <span v-if="r.score !== null" class="text-xl font-bold text-primary-700">{{ r.score }}</span>
            <span v-else class="text-sm text-slate-400">待评价</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
