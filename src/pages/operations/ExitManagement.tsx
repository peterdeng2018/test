import { useState } from "react";
import {
  Plus,
  ChevronRight,
  ChevronDown,
  Check,
  X,
  Clock,
  AlertTriangle,
  Archive,
  LogOut,
  FileCheck2,
  CalendarClock,
} from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { LevelBadge, Badge } from "@/components/ui/Badge";
import { EXIT_REQUESTS } from "@/mock/operations";
import type { ExitRequest, ExitReason, ExitStatus } from "@/types";

const REASON_COLOR: Record<ExitReason, "blue" | "amber" | "red" | "violet"> = {
  到期退出: "blue",
  主动退出: "amber",
  资质失效: "red",
  盘点异常: "violet",
};

const STATUS_COLOR: Record<ExitStatus, "amber" | "green" | "red"> = {
  审批中: "amber",
  已通过: "green",
  已驳回: "red",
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

function ExitRow({
  data,
  expanded,
  onToggle,
}: {
  data: ExitRequest;
  expanded: boolean;
  onToggle: () => void;
}) {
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
          <div className="flex items-center gap-2">
            <LevelBadge level={data.assetLevel} />
            <div>
              <div className="font-medium text-brand-deep">{data.assetName}</div>
              <div className="text-[11px] text-slate-400 font-mono">{data.assetCode}</div>
            </div>
          </div>
        </td>
        <td className="px-3 py-3">
          <Badge color={REASON_COLOR[data.reason]}>{data.reason}</Badge>
        </td>
        <td className="px-3 py-3 text-slate-500 max-w-xs truncate" title={data.reasonDetail}>
          {data.reasonDetail}
        </td>
        <td className="px-3 py-3 text-slate-500 text-xs font-mono">{data.exitDate}</td>
        <td className="px-3 py-3">
          <span
            className={`badge ${
              data.needLeaderApprove
                ? "bg-red-50 text-red-600"
                : "bg-slate-100 text-slate-500"
            }`}
          >
            {data.needLeaderApprove ? "需分管领导" : "常规审批"}
          </span>
        </td>
        <td className="px-3 py-3">
          <Badge color={STATUS_COLOR[data.status]}>{data.status}</Badge>
        </td>
        <td className="px-4 py-3">
          <button onClick={onToggle} className="text-brand-tech text-xs font-medium hover:underline">
            详情
          </button>
        </td>
      </tr>
      {expanded && (
        <tr className="bg-slate-50/40">
          <td colSpan={9} className="px-6 py-5">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Archive className="w-4 h-4 text-brand-tech" />
                  <h4 className="text-sm font-semibold text-brand-deep">退出信息</h4>
                </div>
                <div className="bg-white rounded-md border border-slate-100 p-4 space-y-3">
                  <div className="flex items-start gap-2">
                    <CalendarClock className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                    <div>
                      <div className="text-[11px] text-slate-400">计划退出日期</div>
                      <div className="text-sm font-mono text-brand-deep">{data.exitDate}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
                    <div className="min-w-0">
                      <div className="text-[11px] text-slate-400">退出原因说明</div>
                      <p className="text-sm text-slate-600 leading-relaxed">{data.reasonDetail}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                    <FileCheck2 className="w-4 h-4 text-brand-tech shrink-0" />
                    <span className="text-[11px] text-slate-400">审批级别：</span>
                    <span className="text-xs text-brand-deep font-medium">
                      {data.needLeaderApprove ? "A级以上需分管领导审批" : "常规三级审批"}
                    </span>
                  </div>
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Clock className="w-4 h-4 text-brand-tech" />
                  <h4 className="text-sm font-semibold text-brand-deep">审批流程</h4>
                </div>
                <div>
                  {data.approvals.map((ap, i) => {
                    const isPending = ap.result === "待审批";
                    const isReject = ap.result === "驳回";
                    return (
                      <div key={i} className="flex gap-3">
                        <div className="flex flex-col items-center">
                          <div
                            className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                              isPending
                                ? "bg-slate-100 text-slate-400"
                                : isReject
                                ? "bg-red-50 text-red-600"
                                : "bg-emerald-50 text-emerald-600"
                            }`}
                          >
                            {isPending ? (
                              <Clock className="w-3 h-3" />
                            ) : isReject ? (
                              <X className="w-3 h-3" />
                            ) : (
                              <Check className="w-3 h-3" />
                            )}
                          </div>
                          {i < data.approvals.length - 1 && (
                            <div className="w-px flex-1 bg-slate-200 my-1" />
                          )}
                        </div>
                        <div className="pb-4 flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-sm font-medium text-brand-deep">{ap.approver}</span>
                            <span className="text-[11px] text-slate-400">{ap.role}</span>
                          </div>
                          <div className="text-xs mt-0.5">
                            <Badge color={isPending ? "slate" : isReject ? "red" : "green"}>
                              {ap.result}
                            </Badge>
                          </div>
                          {ap.opinion && (
                            <p className="text-xs text-slate-500 mt-1.5 bg-white rounded px-2 py-1.5 border border-slate-100 leading-relaxed">
                              {ap.opinion}
                            </p>
                          )}
                          {ap.time && (
                            <p className="text-[11px] text-slate-400 mt-1 font-mono">{ap.time}</p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </td>
        </tr>
      )}
    </>
  );
}

export default function ExitManagement() {
  const [tab, setTab] = useState<"审批中" | "已退出归档">("审批中");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const total = EXIT_REQUESTS.length;
  const inReview = EXIT_REQUESTS.filter((e) => e.status === "审批中").length;
  const passed = EXIT_REQUESTS.filter((e) => e.status === "已通过").length;
  const thisYear = EXIT_REQUESTS.filter((e) => e.exitDate.startsWith("2025")).length;

  const filtered = EXIT_REQUESTS.filter((e) =>
    tab === "审批中" ? e.status === "审批中" : e.status === "已通过"
  );

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="资产退出管理"
        description="失效资产清算归档，历史数据完整保留"
        breadcrumb={[{ label: "运营管理" }, { label: "资产退出管理" }]}
        actions={
          <button className="btn btn-primary">
            <Plus className="w-4 h-4" />
            发起退出
          </button>
        }
      />

      <div className="grid grid-cols-4 gap-4 mb-4">
        <StatCard label="退出总数" value={total} unit="个" color="#1E5AA8" icon={LogOut} />
        <StatCard label="审批中" value={inReview} unit="个" color="#F5A623" icon={Clock} />
        <StatCard label="已通过" value={passed} unit="个" color="#059669" icon={Check} />
        <StatCard label="本年度退出数" value={thisYear} unit="个" color="#7C3AED" icon={CalendarClock} />
      </div>

      <div className="card p-3 mb-4 bg-amber-50/60 border-amber-200">
        <div className="flex items-center gap-2 text-sm text-amber-700">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>退出为不可逆操作，终审通过后资产移入历史库</span>
        </div>
      </div>

      <div className="card p-4 mb-4">
        <div className="flex items-center gap-1 bg-slate-100 rounded-md p-1 w-fit">
          {(["审批中", "已退出归档"] as const).map((t) => (
            <button
              key={t}
              onClick={() => {
                setTab(t);
                setExpandedId(null);
              }}
              className={`px-4 py-1.5 rounded text-sm font-medium transition-all ${
                tab === t ? "bg-white text-brand-tech shadow-sm" : "text-slate-500 hover:text-brand-deep"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-slate-400 bg-slate-50/60">
                <th className="text-left font-medium px-4 py-3 w-8"></th>
                <th className="text-left font-medium px-3 py-3">退出单号</th>
                <th className="text-left font-medium px-3 py-3">退出资产</th>
                <th className="text-left font-medium px-3 py-3">退出类型</th>
                <th className="text-left font-medium px-3 py-3">退出说明</th>
                <th className="text-left font-medium px-3 py-3">退出日期</th>
                <th className="text-left font-medium px-3 py-3">审批级别</th>
                <th className="text-left font-medium px-3 py-3">状态</th>
                <th className="text-left font-medium px-4 py-3">操作</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((e) => (
                <ExitRow
                  key={e.id}
                  data={e}
                  expanded={expandedId === e.id}
                  onToggle={() => setExpandedId(expandedId === e.id ? null : e.id)}
                />
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={9} className="text-center text-slate-400 py-12">
                    暂无相关退出申请
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
