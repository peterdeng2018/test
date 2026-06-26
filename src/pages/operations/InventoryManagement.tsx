import { useState } from "react";
import {
  Plus,
  ClipboardCheck,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Play,
  Eye,
  CalendarClock,
  User,
  RefreshCw,
} from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { Badge } from "@/components/ui/Badge";
import { INVENTORY_PLANS, INVENTORY_ITEMS } from "@/mock/operations";
import { percent } from "@/utils/format";
import type { InventoryPlan, InventoryItem, InventoryStatus } from "@/types";

const STATUS_BADGE: Record<InventoryStatus, string> = {
  待开始: "bg-slate-100 text-slate-500",
  盘点中: "bg-blue-50 text-blue-700",
  差异处理: "bg-amber-50 text-amber-700",
  已完成: "bg-emerald-50 text-emerald-700",
};

const RESULT_BADGE: Record<InventoryItem["result"], "green" | "amber" | "red" | "slate"> = {
  账实相符: "green",
  信息差异: "amber",
  盘亏: "red",
  待核对: "slate",
};

function StatCard({
  label,
  value,
  unit,
  color,
  icon: Icon,
}: {
  label: string;
  value: number;
  unit?: string;
  color: string;
  icon: React.ElementType;
}) {
  return (
    <div className="card p-4 flex items-center gap-3">
      <div
        className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
        style={{ background: `${color}15`, color }}
      >
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <div className="text-xs text-slate-500">{label}</div>
        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-bold text-brand-deep font-mono">{value}</span>
          {unit && <span className="text-xs text-slate-400">{unit}</span>}
        </div>
      </div>
    </div>
  );
}

function ResultSummary({ plan }: { plan: InventoryPlan }) {
  return (
    <div className="flex items-center gap-3 text-xs">
      <span className="flex items-center gap-1 text-emerald-600">
        <CheckCircle2 className="w-3.5 h-3.5" />
        相符 {plan.matchCount}
      </span>
      <span className="flex items-center gap-1 text-amber-600">
        <AlertTriangle className="w-3.5 h-3.5" />
        差异 {plan.diffCount}
      </span>
      <span className="flex items-center gap-1 text-red-500">
        <XCircle className="w-3.5 h-3.5" />
        盘亏 {plan.lossCount}
      </span>
    </div>
  );
}

export default function InventoryManagement() {
  const [selectedId, setSelectedId] = useState<string>(INVENTORY_PLANS[0].id);

  const total = INVENTORY_PLANS.length;
  const inProgress = INVENTORY_PLANS.filter((p) => p.status === "盘点中").length;
  const diffHandling = INVENTORY_PLANS.filter((p) => p.status === "差异处理").length;
  const completed = INVENTORY_PLANS.filter((p) => p.status === "已完成").length;

  const selected = INVENTORY_PLANS.find((p) => p.id === selectedId)!;
  const items = INVENTORY_ITEMS.filter((it) => it.planId === selected.id);

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="资产盘点管理"
        description="定期盘点线上化，保障资产账实相符"
        breadcrumb={[{ label: "运营管理" }, { label: "资产盘点管理" }]}
        actions={
          <button className="btn btn-primary">
            <Plus className="w-4 h-4" />
            创建盘点计划
          </button>
        }
      />

      <div className="grid grid-cols-4 gap-4 mb-4">
        <StatCard label="盘点计划数" value={total} unit="个" color="#1E5AA8" icon={ClipboardCheck} />
        <StatCard label="进行中" value={inProgress} unit="个" color="#3B82F6" icon={RefreshCw} />
        <StatCard label="差异处理中" value={diffHandling} unit="个" color="#F5A623" icon={AlertTriangle} />
        <StatCard label="已完成" value={completed} unit="个" color="#059669" icon={CheckCircle2} />
      </div>

      {/* 计划列表 */}
      <div className="card overflow-hidden mb-4">
        <div className="px-5 py-3.5 border-b border-slate-100">
          <h3 className="text-sm font-semibold text-brand-deep">盘点计划列表</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-slate-400 bg-slate-50/60">
                <th className="text-left font-medium px-5 py-3">计划单号</th>
                <th className="text-left font-medium px-3 py-3">计划名称</th>
                <th className="text-left font-medium px-3 py-3">类型</th>
                <th className="text-left font-medium px-3 py-3">周期</th>
                <th className="text-left font-medium px-3 py-3">盘点范围</th>
                <th className="text-left font-medium px-3 py-3">截止日期</th>
                <th className="text-left font-medium px-3 py-3">负责人</th>
                <th className="text-left font-medium px-3 py-3">状态</th>
                <th className="text-left font-medium px-3 py-3">盘点进度</th>
                <th className="text-left font-medium px-3 py-3">结果</th>
                <th className="text-left font-medium px-5 py-3">操作</th>
              </tr>
            </thead>
            <tbody>
              {INVENTORY_PLANS.map((p) => {
                const isSel = p.id === selectedId;
                return (
                  <tr
                    key={p.id}
                    onClick={() => setSelectedId(p.id)}
                    className={`table-row-hover border-t border-slate-50 cursor-pointer ${
                      isSel ? "bg-brand-mist/50" : ""
                    }`}
                  >
                    <td className="px-5 py-3 font-mono text-xs text-brand-tech">{p.planNo}</td>
                    <td className="px-3 py-3 font-medium text-brand-deep">{p.name}</td>
                    <td className="px-3 py-3">
                      <Badge color={p.type === "全盘" ? "blue" : "violet"}>{p.type}</Badge>
                    </td>
                    <td className="px-3 py-3 text-slate-500 text-xs">{p.cycle}</td>
                    <td className="px-3 py-3 text-slate-500 text-xs max-w-[160px] truncate" title={p.scope}>
                      {p.scope}
                    </td>
                    <td className="px-3 py-3 text-slate-500 text-xs font-mono">{p.deadline}</td>
                    <td className="px-3 py-3 text-slate-600 text-xs">{p.owner}</td>
                    <td className="px-3 py-3">
                      <span className={`badge ${STATUS_BADGE[p.status]}`}>{p.status}</span>
                    </td>
                    <td className="px-3 py-3">
                      <div className="min-w-[110px]">
                        <div className="flex items-center justify-between text-[11px] mb-1">
                          <span className="text-slate-500 font-mono">
                            {p.checkedAssets}/{p.totalAssets}
                          </span>
                          <span className="text-brand-tech font-medium">
                            {percent(p.checkedAssets, p.totalAssets)}
                          </span>
                        </div>
                        <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-brand-tech rounded-full transition-all"
                            style={{
                              width: percent(p.checkedAssets, p.totalAssets),
                            }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <ResultSummary plan={p} />
                    </td>
                    <td className="px-5 py-3" onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={() => setSelectedId(p.id)}
                        className="text-brand-tech text-xs font-medium hover:underline flex items-center gap-1"
                      >
                        {p.status === "待开始" ? (
                          <>
                            <Play className="w-3 h-3" />
                            执行
                          </>
                        ) : (
                          <>
                            <Eye className="w-3 h-3" />
                            查看
                          </>
                        )}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* 盘点明细 */}
      <div className="card overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ClipboardCheck className="w-4 h-4 text-brand-tech" />
            <h3 className="text-sm font-semibold text-brand-deep">{selected.name} · 盘点明细</h3>
          </div>
          <div className="flex items-center gap-4 text-xs text-slate-400">
            <span className="flex items-center gap-1">
              <CalendarClock className="w-3.5 h-3.5" />
              截止 {selected.deadline}
            </span>
            <span className="flex items-center gap-1">
              <User className="w-3.5 h-3.5" />
              {selected.owner}
            </span>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-slate-400 bg-slate-50/60">
                <th className="text-left font-medium px-5 py-3">资产名称</th>
                <th className="text-left font-medium px-3 py-3">编号</th>
                <th className="text-left font-medium px-3 py-3">归属单位</th>
                <th className="text-left font-medium px-3 py-3">盘点结果</th>
                <th className="text-left font-medium px-3 py-3">差异说明</th>
                <th className="text-left font-medium px-3 py-3">盘点人</th>
                <th className="text-left font-medium px-5 py-3">盘点时间</th>
              </tr>
            </thead>
            <tbody>
              {items.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center text-slate-400 py-12">
                    该计划暂无盘点明细
                  </td>
                </tr>
              ) : (
                items.map((it) => (
                  <tr key={it.id} className="table-row-hover border-t border-slate-50">
                    <td className="px-5 py-3 font-medium text-brand-deep">{it.assetName}</td>
                    <td className="px-3 py-3 font-mono text-xs text-slate-500">{it.assetCode}</td>
                    <td className="px-3 py-3 text-slate-600 text-xs">{it.unit}</td>
                    <td className="px-3 py-3">
                      <Badge color={RESULT_BADGE[it.result]}>{it.result}</Badge>
                    </td>
                    <td className="px-3 py-3 text-slate-500 text-xs">
                      {it.diffDesc || <span className="text-slate-300">—</span>}
                    </td>
                    <td className="px-3 py-3 text-slate-600 text-xs">
                      {it.checker || <span className="text-slate-300">—</span>}
                    </td>
                    <td className="px-5 py-3 text-slate-500 text-xs font-mono">
                      {it.checkTime || <span className="text-slate-300">—</span>}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
