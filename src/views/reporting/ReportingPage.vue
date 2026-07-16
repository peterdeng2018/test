<script setup lang="ts">
import { computed } from 'vue'
import { Database, CheckSquare, FileCheck, Lock, ShieldCheck, AlertCircle, CheckCircle2 } from 'lucide-vue-next'
import { dataReports } from '@/mock/data'

const dataTypeLabels: Record<string, string> = { indicator: '指标数据', scheme: '方案数据', target: '目标数据', result: '结果数据' }
const statusLabels: Record<string, string> = { generating: '生成中', checking: '质量检查中', pending_review: '待复核', approved: '已审批', submitted: '已上报' }
const statusBadge: Record<string, string> = {
  generating: 'bg-slate-100 text-slate-600', checking: 'bg-yellow-100 text-yellow-700',
  pending_review: 'bg-blue-100 text-blue-700', approved: 'bg-green-100 text-green-700', submitted: 'bg-green-100 text-green-700',
}

const steps = [
  { name: '数据生成', icon: Database, desc: '采集汇总考核数据' },
  { name: '质量检查', icon: CheckSquare, desc: '校验数据质量六性' },
  { name: '复核审批', icon: FileCheck, desc: '业务复核与审批' },
  { name: '加密上报', icon: Lock, desc: '加密传输至国资委' },
]
const currentStep = 2

const scoreColor = (s: number) => {
  if (s === 0) return 'text-slate-400'
  if (s > 95) return 'text-green-600'
  if (s >= 80) return 'text-yellow-600'
  return 'text-red-600'
}
const scoreText = (s: number) => (s === 0 ? '待检查' : s.toFixed(1))

const reportsWithIssues = computed(() => dataReports.filter((r) => r.qualityIssues.length > 0))

const sixQualities = [
  { name: '一致性', desc: '数据口径、定义、范围前后一致' },
  { name: '完整性', desc: '应报数据无遗漏，字段无缺失' },
  { name: '及时性', desc: '数据按规定时限上报' },
  { name: '准确性', desc: '数据真实反映业务实际' },
  { name: '有效性', desc: '数据格式与类型符合规范' },
  { name: '唯一性', desc: '数据记录无重复' },
]

const reportLogs = [
  { time: '2026-07-10 14:00:00', operator: '张明', action: '加密上报', result: '成功', ok: true },
  { time: '2026-07-10 10:30:00', operator: '李华', action: '复核审批', result: '审批通过', ok: true },
  { time: '2026-07-10 09:15:00', operator: '系统', action: '质量检查', result: '完成，发现2项问题', ok: false },
  { time: '2026-07-10 08:00:00', operator: '王芳', action: '生成上报数据', result: '成功', ok: true },
]
</script>

<template>
  <div class="space-y-5">
    <!-- Flow + Actions -->
    <div class="bg-white rounded-lg shadow-card p-5">
      <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
        <h3 class="text-lg font-semibold text-slate-800">上报流程</h3>
        <div class="flex flex-wrap gap-2">
          <button class="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary-600 text-white text-sm rounded-lg hover:bg-primary-700 transition-colors"><Database :size="14" /> 生成上报数据</button>
          <button class="inline-flex items-center gap-1.5 px-3 py-1.5 bg-yellow-500 text-white text-sm rounded-lg hover:bg-yellow-600 transition-colors"><CheckSquare :size="14" /> 质量检查</button>
          <button class="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"><FileCheck :size="14" /> 提交审核</button>
          <button class="inline-flex items-center gap-1.5 px-3 py-1.5 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition-colors"><Lock :size="14" /> 加密上报</button>
        </div>
      </div>
      <div class="flex items-center">
        <template v-for="(step, i) in steps" :key="step.name">
          <div class="flex flex-col items-center flex-1">
            <div :class="[
              'w-11 h-11 rounded-full flex items-center justify-center border-2 transition-colors',
              i < currentStep ? 'bg-primary-600 border-primary-600 text-white' : i === currentStep ? 'bg-white border-primary-500 text-primary-600 ring-4 ring-primary-50' : 'bg-white border-slate-200 text-slate-400'
            ]">
              <component :is="step.icon" :size="20" />
            </div>
            <p :class="['text-sm mt-2 font-medium', i <= currentStep ? 'text-slate-700' : 'text-slate-400']">{{ step.name }}</p>
            <p class="text-xs text-slate-400 mt-0.5 text-center">{{ step.desc }}</p>
          </div>
          <div v-if="i < steps.length - 1" :class="['h-0.5 flex-1 -mt-8 mx-1', i < currentStep ? 'bg-primary-500' : 'bg-slate-200']"></div>
        </template>
      </div>
    </div>

    <!-- Report list -->
    <div class="bg-white rounded-lg shadow-card overflow-hidden">
      <div class="px-5 py-3 border-b border-slate-100"><h3 class="text-lg font-semibold text-slate-800">上报数据列表</h3></div>
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead class="bg-slate-50 text-xs text-slate-500">
            <tr>
              <th class="text-left px-4 py-3 font-medium">企业名称</th>
              <th class="text-left px-4 py-3 font-medium">上报周期</th>
              <th class="text-left px-4 py-3 font-medium">数据类型</th>
              <th class="text-center px-4 py-3 font-medium">质量评分</th>
              <th class="text-left px-4 py-3 font-medium">状态</th>
              <th class="text-center px-4 py-3 font-medium">质量问题</th>
              <th class="text-left px-4 py-3 font-medium">创建时间</th>
              <th class="text-left px-4 py-3 font-medium">提交时间</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            <tr v-for="r in dataReports" :key="r.id" class="hover:bg-slate-50">
              <td class="px-4 py-3 text-slate-700 font-medium">{{ r.orgName }}</td>
              <td class="px-4 py-3 text-slate-600 whitespace-nowrap">{{ r.period }}</td>
              <td class="px-4 py-3"><span class="inline-block px-2 py-0.5 rounded bg-primary-50 text-primary-700 text-xs">{{ dataTypeLabels[r.dataType] }}</span></td>
              <td class="px-4 py-3 text-center"><span class="text-sm font-semibold" :class="scoreColor(r.qualityScore)">{{ scoreText(r.qualityScore) }}</span></td>
              <td class="px-4 py-3"><span class="inline-block px-2 py-0.5 rounded text-xs font-medium" :class="statusBadge[r.status]">{{ statusLabels[r.status] }}</span></td>
              <td class="px-4 py-3 text-center">
                <span v-if="r.qualityIssues.length" class="inline-flex items-center gap-0.5 text-xs text-red-600"><AlertCircle :size="12" />{{ r.qualityIssues.length }}项</span>
                <span v-else class="text-xs text-slate-400">无</span>
              </td>
              <td class="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">{{ r.createdAt }}</td>
              <td class="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">{{ r.submittedAt || '—' }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <!-- Quality issues -->
      <div class="lg:col-span-2 bg-white rounded-lg shadow-card p-5">
        <div class="flex items-center gap-2 mb-3">
          <AlertCircle :size="18" class="text-red-500" />
          <h3 class="text-lg font-semibold text-slate-800">质量问题明细</h3>
        </div>
        <div v-if="reportsWithIssues.length" class="space-y-3">
          <div v-for="r in reportsWithIssues" :key="r.id" class="border border-red-100 rounded-lg p-3 bg-red-50/30">
            <div class="flex items-center justify-between mb-2">
              <span class="text-sm font-medium text-slate-700">{{ r.orgName }} · {{ r.period }}</span>
              <span class="text-xs text-red-500">{{ r.qualityIssues.length }} 项问题</span>
            </div>
            <ul class="space-y-1">
              <li v-for="(issue, i) in r.qualityIssues" :key="i" class="flex items-start gap-1.5 text-xs text-slate-600">
                <span class="w-1 h-1 rounded-full bg-red-500 mt-1.5 shrink-0"></span>{{ issue }}
              </li>
            </ul>
          </div>
        </div>
        <div v-else class="py-8 text-center text-sm text-slate-400">暂无质量问题</div>
      </div>

      <!-- Six qualities -->
      <div class="bg-white rounded-lg shadow-card p-5">
        <div class="flex items-center gap-2 mb-3">
          <ShieldCheck :size="18" class="text-primary-600" />
          <h3 class="text-lg font-semibold text-slate-800">数据质量六性</h3>
        </div>
        <div class="space-y-2.5">
          <div v-for="(q, i) in sixQualities" :key="q.name" class="flex items-start gap-2.5 p-2 rounded-lg hover:bg-slate-50">
            <span class="w-6 h-6 rounded-md bg-primary-100 text-primary-700 flex items-center justify-center text-xs font-semibold shrink-0">{{ i + 1 }}</span>
            <div>
              <p class="text-sm font-medium text-slate-700">{{ q.name }}</p>
              <p class="text-xs text-slate-500">{{ q.desc }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Logs -->
    <div class="bg-white rounded-lg shadow-card overflow-hidden">
      <div class="px-5 py-3 border-b border-slate-100"><h3 class="text-lg font-semibold text-slate-800">上报日志</h3></div>
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead class="bg-slate-50 text-xs text-slate-500">
            <tr>
              <th class="text-left px-4 py-3 font-medium">时间</th>
              <th class="text-left px-4 py-3 font-medium">操作人</th>
              <th class="text-left px-4 py-3 font-medium">操作</th>
              <th class="text-left px-4 py-3 font-medium">结果</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            <tr v-for="(log, i) in reportLogs" :key="i" class="hover:bg-slate-50">
              <td class="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">{{ log.time }}</td>
              <td class="px-4 py-3 text-slate-600">{{ log.operator }}</td>
              <td class="px-4 py-3 text-slate-700">{{ log.action }}</td>
              <td class="px-4 py-3">
                <span class="inline-flex items-center gap-1 text-xs" :class="log.ok ? 'text-green-600' : 'text-yellow-600'">
                  <component :is="log.ok ? CheckCircle2 : AlertCircle" :size="13" />{{ log.result }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
