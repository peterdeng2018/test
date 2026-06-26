// 格式化数字（万元单位）
export function formatMoney(value: number): string {
  if (value >= 10000) {
    return `${(value / 10000).toFixed(2)}亿`;
  }
  return `${value.toLocaleString()}万`;
}

// 格式化日期
export function formatDate(date: string): string {
  if (!date) return "-";
  return date;
}

// 计算百分比
export function percent(value: number, total: number): string {
  if (total === 0) return "0%";
  return `${((value / total) * 100).toFixed(1)}%`;
}

// 获取等级颜色
export function getLevelColor(level: string): string {
  const map: Record<string, string> = {
    A1: "#DC2626",
    A2: "#EA580C",
    B1: "#F5A623",
    B2: "#CA8A04",
    C: "#3B82F6",
  };
  return map[level] || "#3B82F6";
}

// 获取等级背景色类
export function getLevelBadgeClass(level: string): string {
  const map: Record<string, string> = {
    A1: "bg-red-50 text-red-700 border-red-200",
    A2: "bg-orange-50 text-orange-700 border-orange-200",
    B1: "bg-amber-50 text-amber-700 border-amber-200",
    B2: "bg-yellow-50 text-yellow-700 border-yellow-200",
    C: "bg-blue-50 text-blue-700 border-blue-200",
  };
  return map[level] || "bg-slate-50 text-slate-700 border-slate-200";
}

// 获取状态徽章类
export function getStatusBadgeClass(status: string): string {
  const map: Record<string, string> = {
    在库正常: "bg-emerald-50 text-emerald-700 border-emerald-200",
    变更中: "bg-amber-50 text-amber-700 border-amber-200",
    调拨中: "bg-violet-50 text-violet-700 border-violet-200",
    盘点中: "bg-blue-50 text-blue-700 border-blue-200",
    已退出: "bg-slate-100 text-slate-600 border-slate-200",
  };
  return map[status] || "bg-slate-50 text-slate-700 border-slate-200";
}

// 获取品牌类型徽章类
export function getTypeBadgeClass(type: string): string {
  const map: Record<string, string> = {
    产品品牌: "bg-brand-mist text-brand-tech",
    服务品牌: "bg-teal-50 text-teal-700",
    技术品牌: "bg-violet-50 text-violet-700",
    文化品牌: "bg-pink-50 text-pink-700",
  };
  return map[type] || "bg-slate-50 text-slate-700";
}

// 文件类型图标名
export function getFileIcon(type: string): string {
  const map: Record<string, string> = {
    pdf: "FileText",
    doc: "FileType",
    pptx: "Presentation",
    xlsx: "Sheet",
    img: "Image",
  };
  return map[type] || "File";
}
