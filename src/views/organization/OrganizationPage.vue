<script setup lang="ts">
import { ref, computed, reactive } from 'vue'
import {
  ChevronRight, ChevronDown, Building2, Plus, Search, MapPin, Users, Briefcase, Layers, CircleDot,
} from 'lucide-vue-next'
import { organizations } from '@/mock/data'
import type { Organization } from '@/types'

const expanded = reactive<Record<string, boolean>>({ 'org-001': true })
const selectedId = ref<string>('org-001')
const keyword = ref('')

const childrenMap = computed(() => {
  const map: Record<string, Organization[]> = {}
  organizations.forEach((o) => {
    const key = o.parentId || 'root'
    if (!map[key]) map[key] = []
    map[key].push(o)
  })
  return map
})

const filteredChildren = (parentId: string | null) => {
  const list = childrenMap.value[parentId || 'root'] || []
  if (!keyword.value.trim()) return list
  const kw = keyword.value.toLowerCase()
  return list.filter((o) => o.name.toLowerCase().includes(kw))
}

const toggle = (id: string) => { expanded[id] = !expanded[id] }

const selectedOrg = computed(() => organizations.find((o) => o.id === selectedId.value) as Organization)

const subOrgs = computed(() => childrenMap.value[selectedId.value] || [])

const entityTypeLabel: Record<string, string> = {
  group: '集团公司', secondary: '二级单位', tertiary: '三级单位', quaternary: '四级单位',
}
const statusLabel: Record<string, string> = { active: '正常', merged: '已合并', revoked: '已注销' }
const statusClass: Record<string, string> = {
  active: 'bg-green-100 text-warning-green',
  merged: 'bg-yellow-100 text-warning-yellow',
  revoked: 'bg-red-100 text-warning-red',
}

const renderTree = (nodes: Organization[]): Organization[] => {
  const kw = keyword.value.trim().toLowerCase()
  if (!kw) return nodes
  const matched = new Set<string>()
  const walk = (list: Organization[]) => {
    list.forEach((n) => {
      if (n.name.toLowerCase().includes(kw)) {
        matched.add(n.id)
        let p = n.parentId
        while (p) { matched.add(p); p = organizations.find((o) => o.id === p)?.parentId || null }
      }
    })
  }
  walk(nodes)
  return nodes.filter((n) => matched.has(n.id))
}

const rootNodes = computed(() => renderTree(childrenMap.value['root'] || []))

const selectNode = (id: string) => { selectedId.value = id }
const hasChildren = (id: string) => (childrenMap.value[id] || []).length > 0

const renderNode = (node: Organization, depth: number): any[] => {
  const result: any[] = [{ node, depth }]
  if (expanded[node.id] && hasChildren(node.id)) {
    childrenMap.value[node.id].forEach((child) => {
      result.push(...renderNode(child, depth + 1))
    })
  }
  return result
}

const flatTree = computed(() => {
  const list: any[] = []
  rootNodes.value.forEach((n) => list.push(...renderNode(n, 0)))
  return list
})

const basicInfos = computed(() => [
  { label: '组织名称', value: selectedOrg.value?.name, icon: Building2 },
  { label: '组织层级', value: `第${selectedOrg.value?.level}级`, icon: Layers },
  { label: '实体类型', value: entityTypeLabel[selectedOrg.value?.entityType], icon: Briefcase },
  { label: '所属行业', value: selectedOrg.value?.industry, icon: MapPin },
  { label: '资产规模', value: `${selectedOrg.value?.assetScale} 亿元`, icon: Briefcase },
  { label: '员工人数', value: `${selectedOrg.value?.employeeCount.toLocaleString()} 人`, icon: Users },
  { label: '管理层级', value: selectedOrg.value?.managerLevel, icon: CircleDot },
  { label: '组织状态', value: statusLabel[selectedOrg.value?.status], icon: CircleDot },
])
</script>

<template>
  <div class="space-y-4">
    <!-- Toolbar -->
    <div class="flex items-center justify-between gap-3">
      <button class="flex items-center gap-1.5 px-3 py-1.5 bg-primary-600 text-white text-sm rounded-lg hover:bg-primary-700 transition-colors">
        <Plus :size="16" /> 新增组织
      </button>
      <div class="relative flex-1 max-w-xs">
        <Search :size="16" class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input v-model="keyword" type="text" placeholder="搜索组织名称..." class="w-full pl-9 pr-3 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-primary-400 focus:ring-1 focus:ring-primary-100" />
      </div>
    </div>

    <div class="flex gap-4">
      <!-- Left tree -->
      <div class="w-1/3 bg-white rounded-lg shadow-card p-3" style="min-height: 600px">
        <h3 class="text-sm font-semibold text-slate-700 px-2 py-2 border-b border-slate-100 mb-2">组织架构</h3>
        <div class="space-y-0.5">
          <div
            v-for="item in flatTree"
            :key="item.node.id"
            @click="selectNode(item.node.id)"
            :class="['flex items-center gap-1.5 px-2 py-1.5 rounded-md cursor-pointer text-sm transition-colors', selectedId === item.node.id ? 'bg-primary-50 text-primary-700 font-medium' : 'text-slate-600 hover:bg-slate-50']"
            :style="{ paddingLeft: 8 + item.depth * 16 + 'px' }"
          >
            <component
              :is="hasChildren(item.node.id) ? (expanded[item.node.id] ? ChevronDown : ChevronRight) : 'span'"
              :size="14"
              :class="hasChildren(item.node.id) ? 'text-slate-400 cursor-pointer' : 'w-3.5 inline-block'"
              @click.stop="hasChildren(item.node.id) && toggle(item.node.id)"
            />
            <Building2 :size="14" class="text-slate-400 shrink-0" />
            <span class="truncate">{{ item.node.name }}</span>
            <span class="ml-auto text-xs text-slate-400">L{{ item.node.level }}</span>
          </div>
        </div>
      </div>

      <!-- Right detail -->
      <div class="w-2/3 space-y-4">
        <!-- Basic info -->
        <div class="bg-white rounded-lg shadow-card p-5">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-lg font-semibold text-slate-800">组织基本信息</h3>
            <span :class="['px-2 py-0.5 rounded-full text-xs font-medium', statusClass[selectedOrg?.status]]">
              {{ statusLabel[selectedOrg?.status] }}
            </span>
          </div>
          <div class="grid grid-cols-2 gap-x-6 gap-y-4">
            <div v-for="info in basicInfos" :key="info.label" class="flex items-start gap-3">
              <div class="w-8 h-8 rounded-lg bg-primary-50 flex items-center justify-center shrink-0">
                <component :is="info.icon" :size="16" class="text-primary-600" />
              </div>
              <div>
                <p class="text-xs text-slate-500">{{ info.label }}</p>
                <p class="text-sm text-slate-800 font-medium mt-0.5">{{ info.value }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Sub organizations -->
        <div class="bg-white rounded-lg shadow-card p-5">
          <div class="flex items-center justify-between mb-3">
            <h3 class="text-lg font-semibold text-slate-800">下级组织</h3>
            <span class="text-xs text-slate-400">共 {{ subOrgs.length }} 个</span>
          </div>
          <table class="w-full text-sm">
            <thead>
              <tr class="text-xs text-slate-500">
                <th class="text-left font-medium py-2 px-2">组织名称</th>
                <th class="text-left font-medium py-2 px-2">层级</th>
                <th class="text-left font-medium py-2 px-2">行业</th>
                <th class="text-right font-medium py-2 px-2">资产规模(亿元)</th>
                <th class="text-center font-medium py-2 px-2">状态</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="sub in subOrgs" :key="sub.id" @click="selectNode(sub.id)" class="border-b border-slate-100 cursor-pointer hover:bg-slate-50">
                <td class="py-2.5 px-2 text-slate-700">{{ sub.name }}</td>
                <td class="py-2.5 px-2"><span class="px-1.5 py-0.5 rounded text-xs bg-primary-50 text-primary-600">L{{ sub.level }}</span></td>
                <td class="py-2.5 px-2 text-slate-600">{{ sub.industry }}</td>
                <td class="py-2.5 px-2 text-right text-slate-600">{{ sub.assetScale.toLocaleString() }}</td>
                <td class="py-2.5 px-2 text-center">
                  <span :class="['px-2 py-0.5 rounded-full text-xs', statusClass[sub.status]]">{{ statusLabel[sub.status] }}</span>
                </td>
              </tr>
              <tr v-if="subOrgs.length === 0">
                <td colspan="5" class="py-8 text-center text-slate-400 text-sm">暂无下级组织</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>
