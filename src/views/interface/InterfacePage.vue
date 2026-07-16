<script setup lang="ts">
import { ref, computed } from 'vue'
import { interfaceConfigs, protocolTemplates, indicators } from '@/mock/data'
import type { InterfaceConfig } from '@/types'
import {
  Plus, Search, CheckCircle2, XCircle, Loader2,
  Play, Link2, Code2, Table2, Calculator, Clock, AlertTriangle,
  Server, Info, Shield,
} from 'lucide-vue-next'

const keyword = ref('')
const selectedId = ref<string>(interfaceConfigs[0]?.id ?? '')
const selected = computed<InterfaceConfig | null>(
  () => interfaceConfigs.find((i) => i.id === selectedId.value) ?? null,
)
const filtered = computed(() =>
  interfaceConfigs.filter((i) => i.name.toLowerCase().includes(keyword.value.trim().toLowerCase())),
)

const indicatorName = (id: string) => indicators.find((x) => x.id === id)?.name ?? id
const linkedNames = (cfg: InterfaceConfig) => cfg.linkedIndicators.map(indicatorName)

const protocolLabel = (p: 'jdbc' | 'http') => (p === 'jdbc' ? 'JDBC' : 'HTTP')
const statusLabel = (s: string) =>
  ({ active: '运行中', inactive: '已停用', error: '异常' } as Record<string, string>)[s] ?? s
const runLabel = (s: string) =>
  ({ success: '成功', failed: '失败', running: '运行中' } as Record<string, string>)[s] ?? s
const authLabel = (a: string) =>
  ({ none: '无认证', basic: '基础认证', token: 'Token认证', oauth2: 'OAuth2' } as Record<string, string>)[a] ?? a
const nullLabel = (n: string) =>
  ({ skip: '跳过', default: '默认值', error: '报错' } as Record<string, string>)[n] ?? n

const maskVal = (k: string, v: string) => (/password|secret/i.test(k) ? '••••••' : v)

const runIcon = (s: string) =>
  s === 'success' ? CheckCircle2 : s === 'failed' ? XCircle : Loader2
const runColor = (s: string) =>
  s === 'success' ? 'text-green-600' : s === 'failed' ? 'text-red-600' : 'text-blue-600'
</script>

<template>
  <div class="space-y-4">
    <!-- Key design message -->
    <div class="flex items-start gap-3 bg-primary-50 border border-primary-200 rounded-lg p-4">
      <Info :size="18" class="text-primary-600 shrink-0 mt-0.5" />
      <p class="text-sm text-primary-800 leading-relaxed">
        系统仅开发 <span class="font-semibold">JDBC</span> 和 <span class="font-semibold">HTTP</span> 两套固定协议通用网关接口，所有指标数据采集通过前台配置完成，无需二次开发。
        <span class="text-primary-700">新增指标 → 配置数据源接口 → 配置计算公式 → 配置台账格式，全程配置化操作。</span>
      </p>
    </div>

    <!-- Protocol templates -->
    <div>
      <h3 class="text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
        <Server :size="16" class="text-primary-600" /> 固定协议通用网关（仅两套）
      </h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div v-for="t in protocolTemplates" :key="t.id" class="bg-white rounded-lg shadow-card p-4">
          <div class="flex items-center justify-between mb-2">
            <span class="text-sm font-semibold text-slate-800">{{ t.name }}</span>
            <span
              :class="[
                'px-2 py-0.5 text-xs rounded-full font-medium',
                t.protocolType === 'jdbc' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700',
              ]"
            >{{ protocolLabel(t.protocolType) }}</span>
          </div>
          <p class="text-xs text-slate-500 mb-3 leading-relaxed">{{ t.description }}</p>
          <div class="space-y-1.5 text-xs">
            <div class="flex gap-2"><span class="text-slate-400 w-16 shrink-0">连接模板</span><code class="font-mono text-slate-700 bg-slate-50 px-1.5 py-0.5 rounded">{{ t.connectionTemplate }}</code></div>
            <div class="flex gap-2"><span class="text-slate-400 w-16 shrink-0">认证模板</span><span class="text-slate-700">{{ t.authTemplate }}</span></div>
            <div class="flex gap-2"><span class="text-slate-400 w-16 shrink-0">请求模板</span><code class="font-mono text-slate-700 bg-slate-50 px-1.5 py-0.5 rounded">{{ t.requestTemplate }}</code></div>
          </div>
        </div>
      </div>
    </div>

    <!-- List + Detail -->
    <div class="flex flex-col lg:flex-row gap-4">
      <!-- Left list -->
      <div class="w-full lg:w-2/5 bg-white rounded-lg shadow-card p-4">
        <div class="flex items-center justify-between mb-3">
          <h3 class="text-sm font-semibold text-slate-800">接口配置列表</h3>
          <button class="flex items-center gap-1 px-2.5 py-1 text-xs bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors">
            <Plus :size="14" /> 新增接口配置
          </button>
        </div>
        <div class="relative mb-3">
          <Search :size="14" class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            v-model="keyword"
            type="text"
            placeholder="搜索接口名称..."
            class="w-full pl-9 pr-3 py-1.5 text-sm border border-slate-200 rounded-md focus:outline-none focus:border-primary-400 focus:ring-1 focus:ring-primary-100"
          />
        </div>
        <div class="space-y-2 max-h-[560px] overflow-y-auto">
          <button
            v-for="item in filtered"
            :key="item.id"
            @click="selectedId = item.id"
            :class="[
              'w-full text-left p-3 rounded-md border transition-colors',
              selectedId === item.id ? 'border-primary-400 bg-primary-50' : 'border-slate-100 hover:bg-slate-50',
            ]"
          >
            <div class="flex items-center justify-between mb-1.5">
              <span class="text-sm font-medium text-slate-800 truncate">{{ item.name }}</span>
              <component :is="runIcon(item.lastRunStatus)" :size="14" :class="runColor(item.lastRunStatus)" />
            </div>
            <div class="flex items-center gap-1.5 flex-wrap">
              <span
                :class="[
                  'px-1.5 py-0.5 text-xs rounded font-medium',
                  item.protocolType === 'jdbc' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700',
                ]"
              >{{ protocolLabel(item.protocolType) }}</span>
              <span
                :class="[
                  'px-1.5 py-0.5 text-xs rounded font-medium',
                  item.status === 'active' ? 'bg-green-100 text-green-700'
                    : item.status === 'error' ? 'bg-red-100 text-red-700'
                    : 'bg-slate-100 text-slate-500',
                ]"
              >{{ statusLabel(item.status) }}</span>
              <span class="px-1.5 py-0.5 text-xs rounded bg-slate-100 text-slate-600">关联 {{ item.linkedIndicators.length }} 指标</span>
            </div>
          </button>
          <p v-if="!filtered.length" class="text-center text-xs text-slate-400 py-6">无匹配接口</p>
        </div>
      </div>

      <!-- Right detail -->
      <div class="w-full lg:w-3/5">
        <div v-if="selected" class="bg-white rounded-lg shadow-card p-5 space-y-5">
          <!-- Header -->
          <div class="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 class="text-lg font-semibold text-slate-800">{{ selected.name }}</h3>
              <p class="text-xs text-slate-400 mt-0.5">接口ID：{{ selected.id }}</p>
            </div>
            <button class="flex items-center gap-1.5 px-3 py-1.5 text-sm bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors">
              <Play :size="14" /> 测试连接
            </button>
          </div>

          <!-- 基本信息 -->
          <section>
            <h4 class="text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2"><Link2 :size="14" class="text-primary-600" /> 基本信息</h4>
            <div class="grid grid-cols-2 gap-2 text-sm">
              <div class="flex"><span class="text-slate-400 w-20">协议类型</span><span :class="['px-1.5 py-0.5 text-xs rounded font-medium h-fit', selected.protocolType === 'jdbc' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700']">{{ protocolLabel(selected.protocolType) }}</span></div>
              <div class="flex"><span class="text-slate-400 w-20">状态</span><span :class="['px-1.5 py-0.5 text-xs rounded font-medium h-fit', selected.status === 'active' ? 'bg-green-100 text-green-700' : selected.status === 'error' ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-500']">{{ statusLabel(selected.status) }}</span></div>
              <div class="flex col-span-2"><span class="text-slate-400 w-20">关联指标</span><div class="flex flex-wrap gap-1">
                <span v-for="n in linkedNames(selected)" :key="n" class="px-1.5 py-0.5 text-xs rounded bg-primary-50 text-primary-700 border border-primary-100">{{ n }}</span>
              </div></div>
            </div>
          </section>

          <!-- 连接配置 -->
          <section>
            <h4 class="text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2"><Code2 :size="14" class="text-primary-600" /> 连接配置</h4>
            <div class="space-y-2">
              <div><span class="text-xs text-slate-400">连接URL</span><pre class="mt-1 font-mono text-xs bg-slate-900 text-green-300 rounded-md p-2.5 overflow-x-auto">{{ selected.connectionUrl }}</pre></div>
              <div class="flex items-center gap-2 text-sm"><Shield :size="14" class="text-slate-400" /><span class="text-slate-400">认证方式：</span><span class="text-slate-700">{{ authLabel(selected.authType) }}</span></div>
              <div class="text-xs">
                <span class="text-slate-400">认证参数：</span>
                <div class="mt-1 grid grid-cols-2 gap-1">
                  <div v-for="(v, k) in selected.authParams" :key="k" class="flex gap-1 bg-slate-50 rounded px-2 py-1"><span class="text-slate-500">{{ k }}:</span><span class="text-slate-700 font-mono">{{ maskVal(k, v) }}</span></div>
                </div>
              </div>
            </div>
          </section>

          <!-- 请求参数 -->
          <section>
            <h4 class="text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2"><Table2 :size="14" class="text-primary-600" /> 请求参数</h4>
            <table class="w-full text-sm border-b border-slate-100">
              <tbody>
                <tr v-for="(v, k) in selected.requestParams" :key="k" class="border-b border-slate-50">
                  <td class="py-1.5 pr-3 text-slate-400 w-1/3">{{ k }}</td>
                  <td class="py-1.5 font-mono text-xs text-slate-700 break-all">{{ v }}</td>
                </tr>
              </tbody>
            </table>
          </section>

          <!-- 数据映射 -->
          <section>
            <h4 class="text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2"><Table2 :size="14" class="text-primary-600" /> 数据映射</h4>
            <div class="overflow-x-auto">
              <table class="w-full text-xs border-b border-slate-100">
                <thead><tr class="text-slate-400 text-left">
                  <th class="py-1.5 pr-2 font-medium">源字段</th><th class="py-1.5 pr-2 font-medium">目标指标</th><th class="py-1.5 pr-2 font-medium">转换规则</th><th class="py-1.5 pr-2 font-medium">单位换算</th><th class="py-1.5 pr-2 font-medium">空值处理</th><th class="py-1.5 font-medium">默认值</th>
                </tr></thead>
                <tbody>
                  <tr v-for="(m, idx) in selected.responseMapping" :key="idx" class="border-b border-slate-50">
                    <td class="py-1.5 pr-2 font-mono text-slate-700">{{ m.sourceField }}</td>
                    <td class="py-1.5 pr-2 text-slate-700">{{ m.targetIndicator }}</td>
                    <td class="py-1.5 pr-2 text-slate-600">{{ m.transformRule }}</td>
                    <td class="py-1.5 pr-2 text-slate-600">{{ m.unitConversion }}</td>
                    <td class="py-1.5 pr-2 text-slate-600">{{ nullLabel(m.nullHandling) }}</td>
                    <td class="py-1.5 text-slate-600">{{ m.defaultValue || '—' }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <!-- 计算公式 -->
          <section>
            <h4 class="text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2"><Calculator :size="14" class="text-primary-600" /> 计算公式</h4>
            <pre class="font-mono text-sm bg-amber-50 border border-amber-200 text-amber-800 rounded-md p-3 overflow-x-auto">{{ selected.formula }}</pre>
            <p class="mt-1.5 text-xs text-slate-500 flex items-center gap-1"><Info :size="12" /> 公式引擎支持四则运算、IF条件判断、聚合函数、跨指标引用</p>
          </section>

          <!-- 采集调度 -->
          <section>
            <h4 class="text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2"><Clock :size="14" class="text-primary-600" /> 采集调度</h4>
            <div class="grid grid-cols-2 gap-2 text-sm">
              <div class="flex"><span class="text-slate-400 w-20">Cron表达式</span><code class="font-mono text-xs text-slate-700">{{ selected.cronExpression }}</code></div>
              <div class="flex"><span class="text-slate-400 w-20">重试次数</span><span class="text-slate-700">{{ selected.retryStrategy.maxRetries }} 次</span></div>
              <div class="flex"><span class="text-slate-400 w-20">重试间隔</span><span class="text-slate-700">{{ selected.retryStrategy.interval }} 秒</span></div>
              <div class="flex"><span class="text-slate-400 w-20">最后执行</span><span class="text-slate-700">{{ selected.lastRunAt }}</span></div>
              <div class="flex"><span class="text-slate-400 w-20">执行状态</span><span :class="runColor(selected.lastRunStatus) + ' font-medium'">{{ runLabel(selected.lastRunStatus) }}</span></div>
            </div>
            <div class="mt-2 flex items-start gap-1.5 text-xs text-slate-600 bg-slate-50 rounded p-2">
              <AlertTriangle :size="13" class="text-amber-500 shrink-0 mt-0.5" /><span><span class="text-slate-400">告警规则：</span>{{ selected.alertRule }}</span>
            </div>
          </section>
        </div>

        <div v-else class="bg-white rounded-lg shadow-card p-10 text-center text-slate-400 text-sm">请选择左侧接口查看详情</div>
      </div>
    </div>
  </div>
</template>
