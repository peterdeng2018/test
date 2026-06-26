import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  Search,
  FileCheck2,
  Clock,
  CheckCircle2,
  XCircle,
  FileEdit,
  Upload,
  Sparkles,
  ChevronRight,
} from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { LevelBadge, Badge } from "@/components/ui/Badge";
import { CULTIVATIONS, CULTIVATION_NODES } from "@/mock/cultivations";
import { LEVEL_CONFIG } from "@/mock/config";

export default function CultivationList() {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("");

  const filtered = useMemo(() => {
    return CULTIVATIONS.filter((c) => {
      if (search && !c.assetName.includes(search) && !c.applyNo.includes(search)) return false;
      if (filterStatus && c.status !== filterStatus) return false;
      return true;
    });
  }, [search, filterStatus]);

  const stats = {
    total: CULTIVATIONS.length,
    inProgress: CULTIVATIONS.filter((c) => c.status === "进行中").length,
    completed: CULTIVATIONS.filter((c) => c.status === "已完成").length,
    rejected: CULTIVATIONS.filter((c) => c.status === "已驳回").length,
  };

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="培育申请"
        description="高潜力标的发掘与培育全流程管理，6节点闭环流转"
        breadcrumb={[{ label: "品牌资产" }, { label: "培育申请" }]}
        actions={
          <>
            <button className="btn-secondary">
              <Upload className="w-4 h-4" /> 批量导入
            </button>
            <button className="btn-primary">
              <Plus className="w-4 h-4" /> 创建申请
            </button>
          </>
        }
      />

      {/* 统计卡 */}
      <div className="grid grid-cols-4 gap-4 mb-4">
        <StatCard icon={FileCheck2} label="申报总数" value={stats.total} color="#1E5AA8" />
        <StatCard icon={Clock} label="进行中" value={stats.inProgress} color="#F5A623" />
        <StatCard icon={CheckCircle2} label="已入库" value={stats.completed} color="#10B981" />
        <StatCard icon={XCircle} label="已驳回" value={stats.rejected} color="#EF4444" />
      </div>

      {/* 筛选栏 */}
      <div className="card p-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="搜索标的名称或申请单号..."
              className="input pl-9"
            />
          </div>
          <div className="flex items-center gap-1 bg-slate-100 rounded-md p-0.5">
            {["", "进行中", "已完成", "已驳回", "草稿"].map((s) => (
              <button
                key={s}
                onClick={() => setFilterStatus(s)}
                className={`px-3 py-1.5 text-xs rounded transition-colors ${
                  filterStatus === s
                    ? "bg-white text-brand-tech shadow-sm font-medium"
                    : "text-slate-500 hover:text-brand-deep"
                }`}
              >
                {s || "全部"}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 申请单列表 */}
      <div className="space-y-3">
        {filtered.map((c) => (
          <Link
            key={c.id}
            to={`/cultivation/${c.id}`}
            className="card card-hover p-5 block group"
          >
            <div className="flex items-center gap-4">
              {/* 状态图标 */}
              <div
                className={`w-12 h-12 rounded-lg flex items-center justify-center shrink-0 ${
                  c.status === "已完成"
                    ? "bg-emerald-50 text-emerald-600"
                    : c.status === "已驳回"
                    ? "bg-red-50 text-red-500"
                    : c.status === "草稿"
                    ? "bg-slate-100 text-slate-400"
                    : "bg-amber-50 text-amber-600"
                }`}
              >
                {c.status === "已完成" ? (
                  <CheckCircle2 className="w-6 h-6" />
                ) : c.status === "已驳回" ? (
                  <XCircle className="w-6 h-6" />
                ) : c.status === "草稿" ? (
                  <FileEdit className="w-6 h-6" />
                ) : (
                  <Clock className="w-6 h-6" />
                )}
              </div>

              {/* 主体信息 */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="font-mono text-xs text-slate-400">{c.applyNo}</span>
                  <Badge color={c.status === "已完成" ? "green" : c.status === "已驳回" ? "red" : c.status === "草稿" ? "slate" : "amber"}>
                    {c.status}
                  </Badge>
                  {c.isAppeal && (
                    <Badge color="violet">
                      <Sparkles className="w-3 h-3" /> 评级申诉
                    </Badge>
                  )}
                  {c.autoLevel && (
                    <div className="flex items-center gap-1 text-xs text-slate-500">
                      自动评级
                      <LevelBadge level={c.autoLevel} />
                      {c.finalLevel && (
                        <>
                          <ChevronRight className="w-3 h-3 text-slate-300" />
                          最终
                          <LevelBadge level={c.finalLevel} />
                        </>
                      )}
                    </div>
                  )}
                </div>
                <h3 className="text-base font-semibold text-brand-deep group-hover:text-brand-tech transition-colors mb-1">
                  {c.assetName}
                </h3>
                <div className="flex items-center gap-4 text-xs text-slate-500">
                  <span>{c.unit}</span>
                  <span>·</span>
                  <span>对接人：{c.contact}</span>
                  <span>·</span>
                  <span>{c.domain}</span>
                  <span>·</span>
                  <span>{c.createdAt}</span>
                </div>
              </div>

              {/* 流程进度 */}
              <div className="flex items-center gap-1 shrink-0">
                {CULTIVATION_NODES.map((node, idx) => {
                  const reached = c.currentNode > node.key || c.status === "已完成";
                  const current = c.currentNode === node.key && c.status !== "已完成";
                  return (
                    <div key={node.key} className="flex items-center">
                      <div
                        className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-medium transition-all ${
                          reached
                            ? "bg-brand-tech text-white"
                            : current
                            ? "bg-amber-100 text-amber-700 ring-2 ring-amber-300 animate-pulse-slow"
                            : "bg-slate-100 text-slate-400"
                        }`}
                        title={node.name}
                      >
                        {reached ? <CheckCircle2 className="w-3.5 h-3.5" /> : node.key}
                      </div>
                      {idx < CULTIVATION_NODES.length - 1 && (
                        <div className={`w-6 h-0.5 ${reached ? "bg-brand-tech" : "bg-slate-200"}`} />
                      )}
                    </div>
                  );
                })}
              </div>

              <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-brand-tech transition-colors shrink-0" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  color,
}: {
  icon: React.ElementType;
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div className="card p-4 flex items-center gap-3">
      <div
        className="w-10 h-10 rounded-lg flex items-center justify-center"
        style={{ background: `${color}15`, color }}
      >
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <div className="text-2xl font-bold font-mono text-brand-deep">{value}</div>
        <div className="text-xs text-slate-400">{label}</div>
      </div>
    </div>
  );
}
