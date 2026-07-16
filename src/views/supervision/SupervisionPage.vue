<script setup lang="ts">
import { ref, computed } from 'vue'
import { CheckSquare, Plus, ClipboardList, User, CalendarClock, Activity, CheckCircle2 } from 'lucide-vue-next'
import { supervisions, warnings } from '@/mock/data'
import type { Supervision } from '@/types'

const statusLabels: Record<string, string> = { pending: '待处理', processing: '处理中', completed: '已完成', closed: '已闭环' }

const pendingCount = computed(() => supervisions.filter((s) => s.status === 'pending').length)
const processingCount = computed(() => supervisions.filter((s) => s.status === 'processing').length)
const completedCount = computed(() => supervisions.filter((s) => s.status === 'completed').length)
const closedCount = computed(() => supervisions.filter((s) => s.status === 'closed').length)

const selectedId = ref<string>(supervisions[0]?.id ?? '')
const selected = computed<Supervision | undefined>(() => supervisions.find((s) => s.id === selectedId.value))

const relatedWarning = computed(() => {
  if (!selected.value) return null
  return warnings.find((w) => w.id === selected.value!.warningId) || null
})

const statusBadge = (s: string) => ({
  pending: 'bg-slate-100 text-slate-600', processing: 'bg-yellow-100 text-yellow-700',
  completed: 'bg-green-100 text-green-700', closed: 'bg-slate-100 text-slate-500',
} as Record<string, string>)[s] || 'bg-slate-100 text-slate-600'

const stats = computed(() => [
  { label: '待处理', value: pendingCount.value, icon: ClipboardList, cls: 'bg-slate-50 text-slate-700', dot: 'bg-slate-400' },
  { label: '处理中', value: processingCount.value, icon: Activity, cls: 'bg-yellow-50 text-yellow-700', dot: 'bg-yellow-500' },
  { label: '已完成', value: completedCount.value, icon: CheckCircle2, cls: 'bg-green-50 text-green-700', dot: 'bg-green-500' },
  { label: '已闭环', value: closedCount.value, icon: CheckSquare, cls: 'bg-primary-50 text-primary-700', dot: 'bg-primary-500' },
])

const truncate = (s: string, n = 20) => (s.length > n ? s.slice(0, n) + '…' : s)
</script>

<template>
  <div class="space-y-5">
    <!-- Stats + New button -->
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 flex-1">
        <div v-for="st in stats" :key="st.label" class="bg-white rounded-lg shadow-card p-4 flex items-center gap-3">
          <div class="w-10 h-10 rounded-lg flex items-center justify-center" :class="st.cls">
            <component :is="st.icon" :size="20" />
          </div>
          <div>
            <p class="text-2xl font-bold text-slate-800">{{ st.value }}</p>
            <p class="text-xs text-slate-500">{{ st.label }}</p>
          </div>
        </div>
      </div>
      <button class="inline-flex items-center gap-1.5 px-4 py-2 bg-primary-600 text-white text-sm rounded-lg hover:bg-primary-700 transition-colors shadow-sm">
        <Plus :size="16" /> 新建督办
      </button>
    </div>

    <div class="grid grid-cols-1 xl:grid-cols-5 gap-4">
      <!-- List -->
      <div class="xl:col-span-3 bg-white rounded-lg shadow-card overflow-hidden">
        <div class="px-5 py-3 border-b border-slate-100">
          <h3 class="text-lg font-semibold text-slate-800">督办事项列表</h3>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead class="bg-slate-50 text-xs text-slate-500">
              <tr>
                <th class="text-left px-4 py-3 font-medium">指标名称</th>
                <th class="text-left px-4 py-3 font-medium">企业名称</th>
                <th class="text-left px-4 py-3 font-medium">督办人</th>
                <th class="text-left px-4 py-3 font-medium">整改要求</th>
                <th class="text-left px-4 py-3 font-medium">截止日期</th>
                <th class="text-left px-4 py-3 font-medium">状态</th>
                <th class="text-left px-4 py-3 font-medium">创建时间</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              <tr v-for="s in supervisions" :key="s.id" @click="selectedId = s.id"
                :class="['cursor-pointer transition-colors', selectedId === s.id ? 'bg-primary-50' : 'hover:bg-slate-50']">
                <td class="px-4 py-3 text-slate-700 font-medium">{{ s.indicatorName }}</td>
                <td class="px-4 py-3 text-slate-600">{{ s.orgName }}</td>
                <td class="px-4 py-3 text-slate-600">{{ s.supervisor }}</td>
                <td class="px-4 py-3 text-slate-500 text-xs max-w-[200px] truncate" :title="s.description">{{ truncate(s.description) }}</td>
                <td class="px-4 py-3 text-slate-600 whitespace-nowrap">{{ s.deadline }}</td>
                <td class="px-4 py-3"><span class="inline-block px-2 py-0.5 rounded text-xs font-medium" :class="statusBadge(s.status)">{{ statusLabels[s.status] }}</span></td>
                <td class="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">{{ s.createdAt }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Detail -->
      <div class="xl:col-span-2 bg-white rounded-lg shadow-card p-5">
        <template v-if="selected">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-lg font-semibold text-slate-800">督办详情</h3>
            <span class="inline-block px-2 py-0.5 rounded text-xs font-medium" :class="statusBadge(selected.status)">{{ statusLabels[selected.status] }}</span>
          </div>

          <div class="grid grid-cols-2 gap-3 mb-4">
            <div class="bg-slate-50 rounded-lg p-3">
              <p class="text-xs text-slate-400 mb-1">关联指标</p>
              <p class="text-sm text-slate-700 font-medium">{{ selected.indicatorName }}</p>
            </div>
            <div class="bg-slate-50 rounded-lg p-3">
              <p class="text-xs text-slate-400 mb-1">责任企业</p>
              <p class="text-sm text-slate-700 font-medium">{{ selected.orgName }}</p>
            </div>
            <div class="bg-slate-50 rounded-lg p-3 flex items-start gap-2">
              <User :size="14" class="text-slate-400 mt-0.5 shrink-0" />
              <div><p class="text-xs text-slate-400 mb-1">督办人</p><p class="text-sm text-slate-700">{{ selected.supervisor }}</p></div>
            </div>
            <div class="bg-slate-50 rounded-lg p-3 flex items-start gap-2">
              <CalendarClock :size="14" class="text-slate-400 mt-0.5 shrink-0" />
              <div><p class="text-xs text-slate-400 mb-1">截止日期</p><p class="text-sm text-slate-700">{{ selected.deadline }}</p></div>
            </div>
            <div class="bg-slate-50 rounded-lg p-3 col-span-2">
              <p class="text-xs text-slate-400 mb-1">创建时间</p>
              <p class="text-sm text-slate-700">{{ selected.createdAt }}</p>
            </div>
          </div>

          <div class="mb-4">
            <p class="text-xs text-slate-400 mb-1.5">整改要求</p>
            <div class="border border-slate-200 rounded-lg p-3 bg-amber-50/40">
              <p class="text-sm text-slate-700 leading-relaxed">{{ selected.description }}</p>
            </div>
          </div>

          <div class="mb-4">
            <p class="text-xs text-slate-400 mb-2">整改进度 ({{ selected.progressRecords.length }})</p>
            <div v-if="selected.progressRecords.length" class="relative pl-5">
              <div class="absolute left-1.5 top-1 bottom-1 w-px bg-slate-200"></div>
              <div v-for="(r, i) in selected.progressRecords" :key="r.id" class="relative mb-4 last:mb-0">
                <div class="absolute -left-[18px] top-1 w-3 h-3 rounded-full bg-primary-500 ring-4 ring-white"></div>
                <p class="text-sm text-slate-700 leading-relaxed">{{ r.content }}</p>
                <p class="text-xs text-slate-400 mt-1">{{ r.submitter }} · {{ r.submittedAt }}</p>
              </div>
            </div>
            <div v-else class="text-sm text-slate-400 py-3 text-center bg-slate-50 rounded-lg">暂无进度记录</div>
          </div>

          <div v-if="relatedWarning" class="mb-4 p-3 rounded-lg bg-red-50 border border-red-100">
            <p class="text-xs text-red-500 mb-1">关联预警</p>
            <p class="text-sm text-slate-700">{{ relatedWarning.description }}</p>
          </div>

          <div class="flex gap-2 pt-2 border-t border-slate-100">
            <button class="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-primary-600 text-white text-sm rounded-lg hover:bg-primary-700 transition-colors">
              <Plus :size="14" /> 提交整改进度
            </button>
            <button class="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition-colors">
              <CheckCircle2 :size="14" /> 确认闭环
            </button>
          </div>
        </template>
        <div v-else class="py-16 text-center text-sm text-slate-400">请选择左侧督办事项查看详情</div>
      </div>
    </div>
  </div>
</template>
