import { create } from "zustand";

export type UserRole =
  | "集团品牌管理员"
  | "集团品牌分管领导"
  | "成员公司品牌管理员"
  | "标的对接人"
  | "单位领导";

interface AppState {
  // 当前用户角色
  currentUser: {
    role: UserRole;
    name: string;
    unit: string;
  };
  // 侧边栏折叠
  sidebarCollapsed: boolean;
  // 设置角色
  setRole: (role: UserRole) => void;
  // 切换侧边栏
  toggleSidebar: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  currentUser: {
    role: "集团品牌管理员",
    name: "刘洋",
    unit: "集团党群工作部",
  },
  sidebarCollapsed: false,
  setRole: (role) =>
    set((state) => {
      const userMap: Record<UserRole, { name: string; unit: string }> = {
        集团品牌管理员: { name: "刘洋", unit: "集团党群工作部" },
        集团品牌分管领导: { name: "赵建国", unit: "集团党群工作部" },
        成员公司品牌管理员: { name: "孙丽", unit: "中广核新能源控股有限公司" },
        标的对接人: { name: "李明华", unit: "中广核研究院有限公司" },
        单位领导: { name: "郑强", unit: "中广核新能源控股有限公司" },
      };
      return { currentUser: { role, ...userMap[role] } };
    }),
  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
}));
