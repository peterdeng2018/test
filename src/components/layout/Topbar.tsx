import { useState } from "react";
import { useAppStore, type UserRole } from "@/store";
import { ChevronDown, User, Check, Bell, Search } from "lucide-react";

const ROLES: UserRole[] = [
  "集团品牌管理员",
  "集团品牌分管领导",
  "成员公司品牌管理员",
  "标的对接人",
  "单位领导",
];

export default function Topbar() {
  const { currentUser, setRole } = useAppStore();
  const [roleOpen, setRoleOpen] = useState(false);

  return (
    <header className="h-16 bg-white border-b border-slate-100 flex items-center justify-between px-6 shrink-0 sticky top-0 z-20">
      {/* 左侧 - 搜索 */}
      <div className="flex items-center gap-4 flex-1 max-w-md">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="搜索品牌资产、申请单..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 rounded-md border border-transparent focus:bg-white focus:border-brand-tech/30 focus:outline-none transition-all"
          />
        </div>
      </div>

      {/* 右侧 - 通知与用户 */}
      <div className="flex items-center gap-3">
        {/* 通知 */}
        <button className="relative w-9 h-9 rounded-md hover:bg-slate-100 flex items-center justify-center text-slate-500 transition-colors">
          <Bell className="w-[18px] h-[18px]" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white" />
        </button>

        <div className="w-px h-6 bg-slate-200" />

        {/* 角色切换 */}
        <div className="relative">
          <button
            onClick={() => setRoleOpen(!roleOpen)}
            className="flex items-center gap-2.5 px-3 py-1.5 rounded-md hover:bg-slate-100 transition-colors"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-tech to-accent flex items-center justify-center text-white text-sm font-medium">
              {currentUser.name.charAt(0)}
            </div>
            <div className="text-left">
              <div className="text-sm font-medium text-brand-deep leading-tight">
                {currentUser.name}
              </div>
              <div className="text-[11px] text-slate-500 leading-tight">
                {currentUser.role}
              </div>
            </div>
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </button>

          {roleOpen && (
            <>
              <div
                className="fixed inset-0 z-30"
                onClick={() => setRoleOpen(false)}
              />
              <div className="absolute right-0 top-full mt-1 w-64 bg-white rounded-lg shadow-lg border border-slate-100 py-1.5 z-40 animate-slide-up">
                <div className="px-3 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                  切换角色视角（演示）
                </div>
                {ROLES.map((role) => (
                  <button
                    key={role}
                    onClick={() => {
                      setRole(role);
                      setRoleOpen(false);
                    }}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 text-sm transition-colors ${
                      currentUser.role === role
                        ? "bg-brand-mist text-brand-tech"
                        : "text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <User className="w-4 h-4 shrink-0" />
                    <span className="flex-1 text-left">{role}</span>
                    {currentUser.role === role && (
                      <Check className="w-4 h-4 text-brand-tech" />
                    )}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
