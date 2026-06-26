import { useState } from "react";
import {
  Plus,
  ArrowRight,
  ChevronRight,
  ChevronDown,
  Check,
  X,
  Clock,
  Building2,
  FileText,
  Calendar,
  ArrowLeftRight,
} from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { TRANSFER_REQUESTS } from "@/mock/operations";
import type { TransferRequest } from "@/types";

const STATUS_BADGE: Record<string, string> = {
  调出方审核: "bg-amber-50 text-amber-700",
  调入方审核: "bg-blue-50 text-blue-700",
  集团复核: "bg-violet-50 text-violet-700",
  已完成: "bg-emerald-50 text-emerald-700",
  已驳回: "bg-red-50 text-red-600",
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

function StepStatus({ data, step }: { data: TransferRequest; step: string }) {
  const items = data.approvals.filter((a) => a.step === step);
  let state: "done" | "current" | "pending" | "rejected" = "pending";
  if (items.length === 0) {
    state = data.status === "已完成" ? "done" : "pending";
  } else if (items.some((a) => a.result === "驳回")) {
    state = "rejected";
  } else if (items.every((a) => a.result === "通过")) {
    state = "done";
  } else {
    state = "current";
  }

  const map = {
    done: { ring: "bg-emerald-500 text-white", icon: Check, label: "已完成", text: "text-emerald-600" },
    current: { ring: "bg-brand-tech text-white", icon: Clock, label: "进行中", text: "text-brand-tech" },
    pending: { ring: "bg-slate-100 text-slate-400", icon: Clock, label: "待处理", text: "text-slate-400" },
    rejected: { ring: "bg-red-500 text-white", icon: X, label: "已驳回", text: "text-red-600" },
  } as const;
  const cfg = map[state];
  const Icon = cfg.icon;
  return { cfg, Icon };
}

function TransferRow({
  data,
  expanded,
  onToggle,
}: {
  data: TransferRequest;
  expanded: boolean;
  onToggle: () => void;
}) {
  const steps = ["调出方审核", "调入方审核", ...(data.needGroupReview ? ["集团复核"] : [])];

  return (
    <>
      <tr className="table-row-hover border-t border-slate-50">
        <td className="px-4 py-3">
          <button onClick={onToggle} className="text-slate-400 hover:text-brand-tech">
            {expanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          </button>
        </td>
        <td className="px-3 py-3 font-mono text-xs text-brand-tech">{data.applyNo}</td>
        <td className="px-3 py-3">
          <div className="font-medium text-brand-deep">{data.assetName}</div>
          <div className="text-[11px] text-slate-400 font-mono">{data.assetCode}</div>
        </td>
        <td className="px-3 py-3">
          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-600">{data.fromUnit}</span>
            <ArrowRight className="w-3.5 h-3.5 text-brand-tech shrink-0" />
            <span className="text-slate-600">{data.toUnit}</span>
          </div>
        </td>
        <td className="px-3 py-3 text-slate-500 max-w-xs truncate" title={data.reason}>
          {data.reason}
        </td>
        <td className="px-3 py-3 text-slate-500 text-xs font-mono">{data.effectiveDate}</td>
        <td className="px-3 py-3">
          <span
            className={`badge ${
              data.needGroupReview ? "bg-violet-50 text-violet-700" : "bg-slate-100 text-slate-500"
            }`}
          >
            {data.needGroupReview ? "跨二级单位" : "同单位内"}
          </span>
        </td>
        <td className="px-3 py-3">
          <span className={`badge ${STATUS_BADGE[data.status]}`}>{data.status}</span>
        </td>
        <td className="px-3 py-3 text-slate-500 text-xs font-mono">{data.createdAt}</td>
        <td className="px-4 py-3">
          <button onClick={onToggle} className="text-brand-tech text-xs font-medium hover:underline">
            详情
          </button>
        </td>
      </tr>
      {expanded && (
        <tr className="bg-slate-50/40">
          <td colSpan={10} className="px-6 py-5">
            <div className="grid grid-cols-3 gap-4 mb-5">
              <div className="card p-3 flex items-center gap-2">
                <FileText className="w-4 h-4 text-brand-tech" />
                <div>
                  <div className="text-[11px] text-slate-400">调拨单号</div>
                  <div className="text-xs font-mono text-brand-deep">{data.applyNo}</div>
                </div>
              </div>
              <div className="card p-3 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-accent" />
                <div>
                  <div className="text-[11px] text-slate-400">权属变动</div>
                  <div className="text-xs text-brand-deep">{data.fromUnit} → {data.toUnit}</div>
                </div>
              </div>
              <div className="card p-3 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-amber-500" />
                <div>
                  <div className="text-[11px] text-slate-400">生效日期</div>
                  <div className="text-xs font-mono text-brand-deep">{data.effectiveDate}</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-md border border-slate-100 p-4">
              <div className="text-xs text-slate-400 mb-1">调拨原因</div>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">{data.reason}</p>

              <div className="text-xs text-slate-400 mb-3">审批流程</div>
              <div className="flex items-start">
                {steps.map((step, i) => {
                  const { cfg, Icon } = StepStatus({ data, step });
                  return (
                    <div key={step} className="flex items-start flex-1 last:flex-none">
                      <div className="flex flex-col items-center" style={{ minWidth: 90 }}>
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${cfg.ring}`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="text-xs font-medium text-brand-deep mt-2 text-center">
                          {step}
                        </div>
                        <div className={`text-[11px] mt-0.5 ${cfg.text}`}>{cfg.label}</div>
                      </div>
                      {i < steps.length - 1 && (
                        <div className="flex-1 h-0.5 bg-slate-200 mt-4 mx-2 rounded relative">
                          <div
                            className={`absolute left-0 top-0 h-full rounded ${
                              StepStatus({ data, step: steps[i] }).cfg.text.includes("emerald")
                                ? "bg-emerald-500 w-full"
                                : "bg-slate-200 w-0"
                            }`}
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </td>
        </tr>
      )}
    </>
  );
}

export default function TransferManagement() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const total = TRANSFER_REQUESTS.length;
  const inReview = TRANSFER_REQUESTS.filter(
    (t) => t.status !== "已完成" && t.status !== "已驳回"
  ).length;
  const completed = TRANSFER_REQUESTS.filter((t) => t.status === "已完成").length;
  const crossUnit = TRANSFER_REQUESTS.filter((t) => t.needGroupReview).length;

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="资产调拨管理"
        description="跨单位品牌资产权属转移，调拨台账全程追溯"
        breadcrumb={[{ label: "运营管理" }, { label: "资产调拨管理" }]}
        actions={
          <button className="btn btn-primary">
            <Plus className="w-4 h-4" />
            发起调拨
          </button>
        }
      />

      <div className="grid grid-cols-4 gap-4 mb-4">
        <StatCard label="调拨总数" value={total} unit="笔" color="#1E5AA8" icon={ArrowLeftRight} />
        <StatCard label="审批中" value={inReview} unit="笔" color="#F5A623" icon={Clock} />
        <StatCard label="已完成" value={completed} unit="笔" color="#059669" icon={Check} />
        <StatCard label="跨二级单位数" value={crossUnit} unit="笔" color="#7C3AED" icon={Building2} />
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-slate-400 bg-slate-50/60">
                <th className="text-left font-medium px-4 py-3 w-8"></th>
                <th className="text-left font-medium px-3 py-3">调拨单号</th>
                <th className="text-left font-medium px-3 py-3">资产名称</th>
                <th className="text-left font-medium px-3 py-3">权属变动</th>
                <th className="text-left font-medium px-3 py-3">调拨原因</th>
                <th className="text-left font-medium px-3 py-3">生效日期</th>
                <th className="text-left font-medium px-3 py-3">审核级别</th>
                <th className="text-left font-medium px-3 py-3">状态</th>
                <th className="text-left font-medium px-3 py-3">创建时间</th>
                <th className="text-left font-medium px-4 py-3">操作</th>
              </tr>
            </thead>
            <tbody>
              {TRANSFER_REQUESTS.map((t) => (
                <TransferRow
                  key={t.id}
                  data={t}
                  expanded={expandedId === t.id}
                  onToggle={() => setExpandedId(expandedId === t.id ? null : t.id)}
                />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
