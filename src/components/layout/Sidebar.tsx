import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Map,
  Share2,
  Boxes,
  FileCheck2,
  PackageOpen,
  GitBranch,
  ArrowLeftRight,
  LogOut,
  ClipboardCheck,
  Settings,
  ChevronLeft,
  Sparkles,
} from "lucide-react";
import { useAppStore } from "@/store";

interface NavItem {
  path: string;
  label: string;
  icon: React.ElementType;
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    title: "可视化分析",
    items: [
      { path: "/dashboard", label: "数字看板", icon: LayoutDashboard },
      { path: "/heatmap", label: "品牌热力地图", icon: Map },
      { path: "/graph", label: "品牌关联图谱", icon: Share2 },
    ],
  },
  {
    title: "品牌资产",
    items: [
      { path: "/assets", label: "品牌资产库", icon: Boxes },
      { path: "/cultivation", label: "培育申请", icon: FileCheck2 },
    ],
  },
  {
    title: "资产运营",
    items: [
      { path: "/operations/portfolio", label: "组合管理", icon: PackageOpen },
      { path: "/operations/change", label: "变更管理", icon: GitBranch },
      { path: "/operations/transfer", label: "调拨管理", icon: ArrowLeftRight },
      { path: "/operations/exit", label: "退出管理", icon: LogOut },
      { path: "/operations/inventory", label: "盘点管理", icon: ClipboardCheck },
    ],
  },
  {
    title: "系统配置",
    items: [
      { path: "/config/rating", label: "评级规则", icon: Settings },
      { path: "/config/coding", label: "编码规则", icon: Settings },
      { path: "/config/certificate", label: "证书模板", icon: Sparkles },
    ],
  },
];

export default function Sidebar() {
  const { sidebarCollapsed, toggleSidebar } = useAppStore();

  return (
    <aside
      className={`${
        sidebarCollapsed ? "w-16" : "w-60"
      } shrink-0 bg-brand-deep text-slate-300 flex flex-col transition-all duration-300 relative h-screen sticky top-0`}
    >
      {/* Logo 区 */}
      <div className="h-16 flex items-center gap-3 px-4 border-b border-white/10 shrink-0">
        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-brand-tech to-accent flex items-center justify-center shrink-0 shadow-lg">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        {!sidebarCollapsed && (
          <div className="overflow-hidden">
            <div className="text-white font-bold text-sm leading-tight whitespace-nowrap">
              品牌培育管理
            </div>
            <div className="text-[10px] text-slate-400 whitespace-nowrap">
              中广核集团 · 全过程系统
            </div>
          </div>
        )}
      </div>

      {/* 导航区 */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 sidebar-nav">
        {NAV_GROUPS.map((group) => (
          <div key={group.title} className="mb-4">
            {!sidebarCollapsed && (
              <div className="px-3 py-1.5 text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
                {group.title}
              </div>
            )}
            <div className="space-y-0.5">
              {group.items.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-all duration-200 group relative ${
                      isActive
                        ? "bg-brand-tech text-white shadow-md"
                        : "text-slate-300 hover:bg-white/5 hover:text-white"
                    } ${sidebarCollapsed ? "justify-center" : ""}`
                  }
                  title={sidebarCollapsed ? item.label : undefined}
                >
                  <item.icon className="w-[18px] h-[18px] shrink-0" />
                  {!sidebarCollapsed && (
                    <span className="whitespace-nowrap">{item.label}</span>
                  )}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>

      {/* 折叠按钮 */}
      <button
        onClick={toggleSidebar}
        className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-white shadow-md border border-slate-200 flex items-center justify-center text-slate-500 hover:text-brand-tech hover:border-brand-tech transition-all z-10"
      >
        <ChevronLeft
          className={`w-4 h-4 transition-transform duration-300 ${
            sidebarCollapsed ? "rotate-180" : ""
          }`}
        />
      </button>
    </aside>
  );
}
