import { getLevelBadgeClass, getStatusBadgeClass, getTypeBadgeClass } from "@/utils/format";

// 等级徽章
export function LevelBadge({ level }: { level: string }) {
  return (
    <span className={`badge border ${getLevelBadgeClass(level)} font-mono font-semibold`}>
      {level}
    </span>
  );
}

// 状态徽章
export function StatusBadge({ status }: { status: string }) {
  return (
    <span className={`badge border ${getStatusBadgeClass(status)}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70" />
      {status}
    </span>
  );
}

// 品牌类型徽章
export function TypeBadge({ type }: { type: string }) {
  return (
    <span className={`badge ${getTypeBadgeClass(type)}`}>{type}</span>
  );
}

// 通用徽章
export function Badge({
  children,
  color = "slate",
}: {
  children: React.ReactNode;
  color?: "slate" | "blue" | "green" | "amber" | "red" | "violet";
}) {
  const colorMap = {
    slate: "bg-slate-100 text-slate-600",
    blue: "bg-blue-50 text-blue-700",
    green: "bg-emerald-50 text-emerald-700",
    amber: "bg-amber-50 text-amber-700",
    red: "bg-red-50 text-red-700",
    violet: "bg-violet-50 text-violet-700",
  };
  return <span className={`badge ${colorMap[color]}`}>{children}</span>;
}
