<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  LayoutDashboard, Building2, Database, FileText, Target,
  ClipboardCheck, Award, AlertTriangle, CheckSquare,
  FileBarChart, TrendingUp, Upload, Settings, BarChart3,
  ChevronLeft, ChevronRight, Bell, Search
} from 'lucide-vue-next'

const route = useRoute()
const router = useRouter()
const collapsed = ref(false)

const menuGroups = [
  {
    title: '总览',
    items: [
      { name: 'dashboard', label: '仪表盘', icon: LayoutDashboard, path: '/' },
    ],
  },
  {
    title: '考核业务管理',
    items: [
      { name: 'organization', label: '考核组织管理', icon: Building2, path: '/organization' },
      { name: 'indicators', label: '考核指标库', icon: Database, path: '/indicators' },
      { name: 'scheme', label: '考核方案管理', icon: FileText, path: '/scheme' },
      { name: 'target', label: '目标值管理', icon: Target, path: '/target' },
      { name: 'evaluation', label: '考核评价管理', icon: ClipboardCheck, path: '/evaluation' },
      { name: 'result', label: '考核结果管理', icon: Award, path: '/result' },
    ],
  },
  {
    title: '监测分析',
    items: [
      { name: 'warning', label: '预警监测', icon: AlertTriangle, path: '/warning' },
      { name: 'supervision', label: '风险督办', icon: CheckSquare, path: '/supervision' },
      { name: 'report', label: '分析报告', icon: FileBarChart, path: '/report' },
      { name: 'analysis', label: '分析监测场景', icon: TrendingUp, path: '/analysis' },
    ],
  },
  {
    title: '数据上报',
    items: [
      { name: 'reporting', label: '数据上报', icon: Upload, path: '/reporting' },
    ],
  },
  {
    title: '配置中台',
    items: [
      { name: 'interface', label: '接口管理', icon: Settings, path: '/interface' },
      { name: 'display', label: '数据展示', icon: BarChart3, path: '/display' },
    ],
  },
]

const activeMenu = computed(() => route.name as string)
const pageTitle = computed(() => (route.meta?.title as string) || '央企考核系统')
</script>

<template>
  <div class="flex h-screen overflow-hidden bg-slate-50">
    <!-- Sidebar -->
    <aside
      :class="[
        'flex flex-col bg-primary-900 text-white transition-all duration-300 ease-in-out',
        collapsed ? 'w-16' : 'w-60'
      ]"
    >
      <!-- Logo -->
      <div class="flex items-center h-16 px-4 border-b border-primary-800 shrink-0">
        <div class="flex items-center gap-3 overflow-hidden">
          <div class="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center shrink-0 font-bold text-sm">考</div>
          <span v-if="!collapsed" class="text-sm font-semibold whitespace-nowrap">央企考核系统</span>
        </div>
      </div>

      <!-- Menu -->
      <nav class="flex-1 overflow-y-auto py-3 px-2">
        <template v-for="group in menuGroups" :key="group.title">
          <div v-if="!collapsed" class="px-3 py-2 text-xs text-primary-400 font-medium uppercase tracking-wide">
            {{ group.title }}
          </div>
          <div v-else class="h-px bg-primary-800 my-2 mx-2"></div>
          <router-link
            v-for="item in group.items"
            :key="item.name"
            :to="item.path"
            :class="[
              'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm mb-0.5 transition-colors',
              activeMenu === item.name
                ? 'bg-primary-600 text-white font-medium'
                : 'text-primary-200 hover:bg-primary-800 hover:text-white'
            ]"
          >
            <component :is="item.icon" :size="18" class="shrink-0" />
            <span v-if="!collapsed" class="whitespace-nowrap">{{ item.label }}</span>
          </router-link>
        </template>
      </nav>

      <!-- Collapse button -->
      <button
        @click="collapsed = !collapsed"
        class="flex items-center justify-center h-12 border-t border-primary-800 text-primary-300 hover:text-white hover:bg-primary-800 transition-colors shrink-0"
      >
        <component :is="collapsed ? ChevronRight : ChevronLeft" :size="20" />
      </button>
    </aside>

    <!-- Main area -->
    <div class="flex-1 flex flex-col overflow-hidden">
      <!-- Header -->
      <header class="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0 shadow-sm">
        <div class="flex items-center gap-4">
          <h1 class="text-lg font-semibold text-slate-800">{{ pageTitle }}</h1>
        </div>
        <div class="flex items-center gap-4">
          <div class="relative">
            <Search :size="16" class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="搜索..."
              class="w-48 pl-9 pr-3 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-primary-400 focus:ring-1 focus:ring-primary-100"
            />
          </div>
          <button class="relative p-2 text-slate-500 hover:text-primary-600 hover:bg-slate-50 rounded-lg transition-colors">
            <Bell :size="18" />
            <span class="absolute top-1 right-1 w-4 h-4 bg-warning-red text-white text-xs rounded-full flex items-center justify-center">3</span>
          </button>
          <div class="flex items-center gap-2 pl-4 border-l border-slate-200">
            <div class="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center text-white text-sm font-medium">管</div>
            <div class="text-sm">
              <div class="font-medium text-slate-700">考核管理员</div>
              <div class="text-xs text-slate-400">集团总部</div>
            </div>
          </div>
        </div>
      </header>

      <!-- Content -->
      <main class="flex-1 overflow-y-auto p-6">
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </main>
    </div>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
