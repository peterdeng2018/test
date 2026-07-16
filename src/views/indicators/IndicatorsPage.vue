<script setup lang="ts">
import { ref, computed, reactive } from 'vue'
import {
  ChevronRight, ChevronDown, Plus, Search, Database, History, FileText,
} from 'lucide-vue-next'
import { indicators, indicatorVersions } from '@/mock/data'
import type { Indicator } from '@/types'

const expanded = reactive<Record<string, boolean>>({
  'ind-001': true, 'ind-002': true, 'ind-003': false, 'ind-004': false,
  'ind-011': false,
})
const selectedId = ref<string>('ind-001')
const keyword = ref('')
const activeTab = ref<'ledger' | 'attr' | 'version'>('ledger')

const childrenMap = computed(() => {
  const map: Record<string, Indicator[]> = {}
  indicators.forEach((i) => {
    const key = i.parentId || 'root'
    if (!map[key]) map[key] = []
    map[key].push(i)
  })
  return map
})

const hasChildren = (id: string) => (childrenMap.value[id] || []).length > 0
const toggle = (id: string) => { expanded[id] = !expanded[id] }
const selectNode = (id: string) => { selectedId.value = id }

const rootNodes = computed(() => {
  const list = childrenMap.value['root'] || []
  if (!keyword.value.trim()) return list
  const kw = keyword.value.toLowerCase()
  const matched = new Set<string>()
  const collect = (nodes: Indicator[]) => {
    nodes.forEach((n) => {
      if (n.name.toLowerCase().includes(kw) || n.code.toLowerCase().includes(kw)) {
        matched.add(n.id)
        let p = n.parentId
        while (p) { matched.add(p); p = indicators.find((i) => i.id === p)?.parentId || null }
      }
    })
  }
  collect(list)
  return list.filter((n) => matched.has(n.id))
})

const renderNode = (node: Indicator, depth: number): any[] => {
  const result: any[] = [{ node, depth }]
  if (expanded[node.id] && hasChildren(node.id)) {
    childrenMap.value[node.id].forEach((c) => result.push(...renderNode(c, depth + 1)))
  }
  return result
}

const flatTree = computed(() => {
  const list: any[] = []
  rootNodes.value.forEach((n) => list.push(...renderNode(n, 0)))
  return list
})

const selectedIndicator = computed(() => indicators.find((i) => i.id === selectedId.value) as Indicator)

const collectDescendants = (id: string): Indicator[] => {
  const result: Indicator[] = []
  const stack = [id]
  while (stack.length) {
    const cur = stack.pop()!
    const kids = childrenMap.value[cur] || []
    kids.forEach((k) => { result.push(k); stack.push(k.id) })
  }
  return result
}

const ledgerRows = computed(() => {
  if (!selectedIndicator.value) return []
  return [selectedIndicator.value, ...collectDescendants(selectedIndicator.value.id)]
})

const versions = computed(() => indicatorVersions.filter((v) => v.indicatorId === selectedId.value))

const levelBadge = (level: number) => ({
  1: 'bg-primary-800 text-white',
  2: 'bg-primary-500 text-white',
  3: 'bg-primary-200 text-primary-800',
  4: 'bg-slate-200 text-slate-600',
} as Record<number, string>)[level]

const attrBadge = (t: string) => t === 'quantitative'
  ? 'bg-blue-100 text-primary-700'
  : 'bg-purple-100 text-purple-700'

const attrLabel = (t: string) => t === 'quantitative' ? '定量' : '定性'

const dirBadge = (d: string) => d === 'positive'
  ? 'bg-green-100 text-warning-green'
  : d === 'negative' ? 'bg-red-100 text-warning-red' : 'bg-slate-100 text-slate-600'

const dirLabel = (d: string) => d === 'positive' ? '正向' : d === 'negative' ? '逆向' : '中性'

const dataTypeLabel: Record<string, string> = { absolute: '绝对值', relative: '相对值', other: '其他' }
const collectionLabel: Record<string, string> = { auto: '自动采集', semi_auto: '半自动', manual: '手工录入' }
const cycleLabel: Record<string, string> = { monthly: '月度', quarterly: '季度', annual: '年度', none: '不定期' }
const orientationLabel: Record<string, string> = {
  quality_benefit: '质量效益', value_creation: '价值创造', tech_innovation: '科技创新',
  industry_control: '产业控制', safety_support: '安全支撑', other: '其他',
}
const functionLabel: Record<string, string> = {
  efficiency: '效率', benefit: '效益', scale: '规模', task: '任务', other: '其他',
}
const timeLabel: Record<string, string> = { period: '时期数', point: '时点数', other: '其他' }

const attrList = computed(() => {
  if (!selectedIndicator.value) return []
  const ind = selectedIndicator.value
  return [
    { label: '指标编码', value: ind.code },
    { label: '指标名称', value: ind.name },
    { label: '指标定义', value: ind.definition, full: true },
    { label: '计算公式', value: ind.formula || '—', full: true },
    { label: '计量单位', value: ind.unit },
    { label: '数据精度', value: ind.precision + ' 位小数' },
    { label: '属性分类', value: attrLabel(ind.attributeType), tag: attrBadge(ind.attributeType) },
    { label: '数值类型', value: dataTypeLabel[ind.dataType] },
    { label: '发展方向', value: dirLabel(ind.direction), tag: dirBadge(ind.direction) },
    { label: '时间属性', value: timeLabel[ind.timeType] },
    { label: '功能属性', value: functionLabel[ind.functionType] },
    { label: '考核导向', value: orientationLabel[ind.orientation] },
    { label: '采集方式', value: collectionLabel[ind.collectionMethod] },
    { label: '监测周期', value: cycleLabel[ind.monitorCycle] },
    { label: '当前版本', value: ind.version, tag: 'bg-primary-50 text-primary-700' },
  ]
})

const tabs = [
  { key: 'ledger' as const, label: '指标台账', icon: FileText },
  { key: 'attr' as const, label: '指标属性', icon: Database },
  { key: 'version' as const, label: '版本历史', icon: History },
]
</script>

<template>
  <div class="flex gap-4">
    <!-- Left tree -->
    <div class="w-1/3 bg-white rounded-lg shadow-card p-3 flex flex-col" style="min-height: 680px">
      <div class="flex items-center justify-between gap-2 px-1 pb-2 border-b border-slate-100 mb-2">
        <button class="flex items-center gap-1 px-2 py-1 bg-primary-600 text-white text-xs rounded-md hover:bg-primary-700 transition-colors">
          <Plus :size="14" /> 新增指标
        </button>
        <div class="relative flex-1">
          <Search :size="14" class="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input v-model="keyword" type="text" placeholder="搜索指标..." class="w-full pl-8 pr-2 py-1 text-xs border border-slate-200 rounded-md focus:outline-none focus:border-primary-400" />
        </div>
      </div>
      <div class="space-y-0.5 overflow-y-auto flex-1">
        <div
          v-for="item in flatTree"
          :key="item.node.id"
          @click="selectNode(item.node.id)"
          :class="['flex items-center gap-1.5 px-2 py-1.5 rounded-md cursor-pointer text-sm transition-colors', selectedId === item.node.id ? 'bg-primary-50 text-primary-700 font-medium' : 'text-slate-600 hover:bg-slate-50']"
          :style="{ paddingLeft: 8 + item.depth * 14 + 'px' }"
        >
          <component
            :is="hasChildren(item.node.id) ? (expanded[item.node.id] ? ChevronDown : ChevronRight) : 'span'"
            :size="14"
            :class="hasChildren(item.node.id) ? 'text-slate-400' : 'w-3.5 inline-block'"
            @click.stop="hasChildren(item.node.id) && toggle(item.node.id)"
          />
          <span :class="['px-1 py-0.5 rounded text-xs font-medium shrink-0', levelBadge(item.node.level)]">L{{ item.node.level }}</span>
          <span class="truncate flex-1">{{ item.node.name }}</span>
          <span class="text-xs text-slate-400 font-mono shrink-0">{{ item.node.code }}</span>
        </div>
      </div>
    </div>

    <!-- Right tabs -->
    <div class="w-2/3 bg-white rounded-lg shadow-card flex flex-col" style="min-height: 680px">
      <!-- Tabs -->
      <div class="flex items-center border-b border-slate-100 px-3">
        <button
          v-for="tab in tabs"
          :key="tab.key"
          @click="activeTab = tab.key"
          :class="['flex items-center gap-1.5 px-4 py-3 text-sm font-medium border-b-2 transition-colors', activeTab === tab.key ? 'border-primary-600 text-primary-700' : 'border-transparent text-slate-500 hover:text-slate-700']"
        >
          <component :is="tab.icon" :size="16" /> {{ tab.label }}
        </button>
      </div>

      <!-- Ledger tab -->
      <div v-if="activeTab === 'ledger'" class="p-4 overflow-x-auto">
        <h3 class="text-base font-semibold text-slate-800 mb-3">
          {{ selectedIndicator?.name }} - 指标台账
          <span class="text-xs font-normal text-slate-400 ml-2">共 {{ ledgerRows.length }} 项</span>
        </h3>
        <table class="w-full text-xs">
          <thead>
            <tr class="text-slate-500 bg-slate-50">
              <th class="text-left font-medium py-2 px-2">指标编码</th>
              <th class="text-left font-medium py-2 px-2">指标名称</th>
              <th class="text-center font-medium py-2 px-2">层级</th>
              <th class="text-center font-medium py-2 px-2">属性</th>
              <th class="text-center font-medium py-2 px-2">数据类型</th>
              <th class="text-center font-medium py-2 px-2">方向</th>
              <th class="text-right font-medium py-2 px-2">权重</th>
              <th class="text-right font-medium py-2 px-2">目标值</th>
              <th class="text-center font-medium py-2 px-2">单位</th>
              <th class="text-center font-medium py-2 px-2">采集方式</th>
              <th class="text-center font-medium py-2 px-2">监测周期</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in ledgerRows" :key="row.id" class="border-b border-slate-100 hover:bg-slate-50">
              <td class="py-2 px-2 font-mono text-slate-600">{{ row.code }}</td>
              <td class="py-2 px-2 text-slate-700 font-medium">{{ row.name }}</td>
              <td class="py-2 px-2 text-center"><span :class="['px-1 py-0.5 rounded text-xs font-medium', levelBadge(row.level)]">L{{ row.level }}</span></td>
              <td class="py-2 px-2 text-center"><span :class="['px-1.5 py-0.5 rounded text-xs', attrBadge(row.attributeType)]">{{ attrLabel(row.attributeType) }}</span></td>
              <td class="py-2 px-2 text-center text-slate-600">{{ dataTypeLabel[row.dataType] }}</td>
              <td class="py-2 px-2 text-center"><span :class="['px-1.5 py-0.5 rounded text-xs', dirBadge(row.direction)]">{{ dirLabel(row.direction) }}</span></td>
              <td class="py-2 px-2 text-right text-slate-700">{{ row.weight }}</td>
              <td class="py-2 px-2 text-right text-slate-700">{{ row.targetValue !== null ? row.targetValue.toLocaleString() : '—' }}</td>
              <td class="py-2 px-2 text-center text-slate-600">{{ row.unit }}</td>
              <td class="py-2 px-2 text-center text-slate-600">{{ collectionLabel[row.collectionMethod] }}</td>
              <td class="py-2 px-2 text-center text-slate-600">{{ cycleLabel[row.monitorCycle] }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Attr tab -->
      <div v-else-if="activeTab === 'attr'" class="p-5 overflow-y-auto">
        <h3 class="text-base font-semibold text-slate-800 mb-4">{{ selectedIndicator?.name }} - 指标属性</h3>
        <dl class="grid grid-cols-2 gap-x-6 gap-y-4">
          <template v-for="item in attrList" :key="item.label">
            <div :class="item.full ? 'col-span-2' : ''">
              <dt class="text-xs text-slate-500">{{ item.label }}</dt>
              <dd v-if="item.tag" class="mt-1">
                <span :class="['inline-block px-2 py-0.5 rounded text-xs font-medium', item.tag]">{{ item.value }}</span>
              </dd>
              <dd v-else class="mt-1 text-sm text-slate-800 font-medium">{{ item.value }}</dd>
            </div>
          </template>
        </dl>
      </div>

      <!-- Version tab -->
      <div v-else class="p-4 overflow-x-auto">
        <h3 class="text-base font-semibold text-slate-800 mb-3">
          {{ selectedIndicator?.name }} - 版本历史
          <span class="text-xs font-normal text-slate-400 ml-2">共 {{ versions.length }} 个版本</span>
        </h3>
        <table class="w-full text-sm">
          <thead>
            <tr class="text-xs text-slate-500">
              <th class="text-left font-medium py-2 px-2">版本号</th>
              <th class="text-left font-medium py-2 px-2">变更说明</th>
              <th class="text-left font-medium py-2 px-2">变更人</th>
              <th class="text-left font-medium py-2 px-2">变更时间</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="ver in versions" :key="ver.id" class="border-b border-slate-100">
              <td class="py-2.5 px-2"><span class="px-2 py-0.5 rounded text-xs bg-primary-50 text-primary-700 font-mono">{{ ver.version }}</span></td>
              <td class="py-2.5 px-2 text-slate-700">{{ ver.changeDescription }}</td>
              <td class="py-2.5 px-2 text-slate-600">{{ ver.changedBy }}</td>
              <td class="py-2.5 px-2 text-slate-500 text-xs">{{ ver.changedAt }}</td>
            </tr>
            <tr v-if="versions.length === 0">
              <td colspan="4" class="py-8 text-center text-slate-400 text-sm">暂无版本记录</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
