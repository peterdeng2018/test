<script setup lang="ts">
import { Plus, FileText, Eye, Pencil, FileDown, FileType } from 'lucide-vue-next'
import { reportTemplates } from '@/mock/data'

const typeLabels: Record<string, string> = { annual: '年度', tenure: '任期', monthly: '月度', benchmark: '对标', risk: '风险' }
const typeBadge: Record<string, string> = {
  annual: 'bg-blue-100 text-blue-700', tenure: 'bg-purple-100 text-purple-700',
  monthly: 'bg-green-100 text-green-700', benchmark: 'bg-orange-100 text-orange-700', risk: 'bg-red-100 text-red-700',
}

const generatedReports = [
  { id: 'gr-001', name: '中核集团2026年上半年考核执行情况报告', type: 'annual', period: '2026年上半年', generatedAt: '2026-07-10 14:30:00', status: '已审核' },
  { id: 'gr-002', name: '中核铀业2026年7月考核进度简报', type: 'monthly', period: '2026年7月', generatedAt: '2026-07-12 09:15:00', status: '已生成' },
  { id: 'gr-003', name: '核电板块行业对标分析报告', type: 'benchmark', period: '2026年上半年', generatedAt: '2026-07-14 16:00:00', status: '草稿' },
  { id: 'gr-004', name: '2026年二季度风险预警专题报告', type: 'risk', period: '2026年Q2', generatedAt: '2026-07-08 11:20:00', status: '已审核' },
]

const statusBadge = (s: string) => ({
  草稿: 'bg-slate-100 text-slate-600', 已生成: 'bg-blue-100 text-blue-700', 已审核: 'bg-green-100 text-green-700',
} as Record<string, string>)[s] || 'bg-slate-100 text-slate-600'
</script>

<template>
  <div class="space-y-5">
    <!-- Templates -->
    <div class="flex items-center justify-between">
      <div>
        <h2 class="text-lg font-semibold text-slate-800">报告模板</h2>
        <p class="text-xs text-slate-500 mt-0.5">选择模板一键生成考核分析报告</p>
      </div>
      <button class="inline-flex items-center gap-1.5 px-4 py-2 bg-primary-600 text-white text-sm rounded-lg hover:bg-primary-700 transition-colors shadow-sm">
        <Plus :size="16" /> 新建模板
      </button>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      <div v-for="t in reportTemplates" :key="t.id" class="bg-white rounded-lg shadow-card p-5 flex flex-col hover:shadow-card-hover transition-shadow">
        <div class="flex items-start justify-between mb-3">
          <div class="flex items-center gap-2">
            <div class="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center">
              <FileText :size="20" class="text-primary-600" />
            </div>
            <div>
              <h3 class="text-sm font-semibold text-slate-800 leading-tight">{{ t.name }}</h3>
              <span class="inline-block mt-1 px-2 py-0.5 rounded text-xs font-medium" :class="typeBadge[t.type]">{{ typeLabels[t.type] }}</span>
            </div>
          </div>
        </div>
        <p class="text-xs text-slate-500 leading-relaxed mb-3">{{ t.description }}</p>
        <div class="bg-slate-50 rounded-lg p-3 mb-4 flex-1">
          <p class="text-xs text-slate-400 mb-2">报告章节</p>
          <ol class="space-y-1.5">
            <li v-for="(sec, i) in t.sections" :key="i" class="flex items-start gap-2 text-xs text-slate-600">
              <span class="w-4 h-4 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-[10px] font-semibold shrink-0 mt-0.5">{{ i + 1 }}</span>
              <span>{{ sec }}</span>
            </li>
          </ol>
        </div>
        <button class="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-primary-600 text-white text-sm rounded-lg hover:bg-primary-700 transition-colors">
          <FileText :size="14" /> 生成报告
        </button>
      </div>
    </div>

    <!-- Generated reports -->
    <div class="bg-white rounded-lg shadow-card overflow-hidden">
      <div class="px-5 py-3 border-b border-slate-100 flex items-center justify-between">
        <h3 class="text-lg font-semibold text-slate-800">已生成报告</h3>
        <span class="text-xs text-slate-400">共 {{ generatedReports.length }} 份</span>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead class="bg-slate-50 text-xs text-slate-500">
            <tr>
              <th class="text-left px-4 py-3 font-medium">报告名称</th>
              <th class="text-left px-4 py-3 font-medium">模板类型</th>
              <th class="text-left px-4 py-3 font-medium">报告周期</th>
              <th class="text-left px-4 py-3 font-medium">生成时间</th>
              <th class="text-left px-4 py-3 font-medium">状态</th>
              <th class="text-center px-4 py-3 font-medium">操作</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            <tr v-for="g in generatedReports" :key="g.id" class="hover:bg-slate-50">
              <td class="px-4 py-3 text-slate-700 font-medium">{{ g.name }}</td>
              <td class="px-4 py-3"><span class="inline-block px-2 py-0.5 rounded text-xs font-medium" :class="typeBadge[g.type]">{{ typeLabels[g.type] }}</span></td>
              <td class="px-4 py-3 text-slate-600">{{ g.period }}</td>
              <td class="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">{{ g.generatedAt }}</td>
              <td class="px-4 py-3"><span class="inline-block px-2 py-0.5 rounded text-xs font-medium" :class="statusBadge(g.status)">{{ g.status }}</span></td>
              <td class="px-4 py-3">
                <div class="flex items-center justify-center gap-1">
                  <button class="p-1.5 text-slate-500 hover:text-primary-600 hover:bg-primary-50 rounded" title="查看"><Eye :size="15" /></button>
                  <button class="p-1.5 text-slate-500 hover:text-primary-600 hover:bg-primary-50 rounded" title="编辑"><Pencil :size="15" /></button>
                  <button class="p-1.5 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded" title="导出PDF"><FileDown :size="15" /></button>
                  <button class="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded" title="导出Word"><FileType :size="15" /></button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
