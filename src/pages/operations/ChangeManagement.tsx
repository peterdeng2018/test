import { useState } from "react";
import {
  Plus,
  Layers,
  Search,
  ChevronRight,
  ChevronDown,
  ArrowRight,
  Check,
  X,
  Clock,
  FileEdit,
} from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { Badge } from "@/components/ui/Badge";
import { CHANGE_REQUESTS } from "@/mock/operations";
import type { ChangeRequest, ChangeStatus, ChangeType } from "@/types";

const TYPE_COLOR: Record<ChangeType, "blue" | "amber" | "red"> = {
  基础信息变更: "blue",
  品牌属性变更: "amber",
  评级调整: "red",
};

const STATUS_COLOR: Record<ChangeStatus, "amber" | "green" | "red"> = {
  审批中: "amber",
  已通过: "green",
  已驳回: "red",
};

const STATUS_TABS: ("全部" | ChangeStatus)[] = ["全部", "审批中", "已通过", "已驳回"];

function ApprovalTimeline({ approvals }: { approvals: ChangeRequest["approvals"] }) {
  return (
    <div>
      {approvals.map((ap, i) => {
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
              {i < approvals.length - 1 && <div className="w-px flex-1 bg-slate-200 my-1" />}
            </div>
            <div className="pb-4 flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm font-medium text-brand-deep">{ap.approver}</span>
                <span className="text-[11px] text-slate-400">{ap.role}</span>
              </div>
              <div className="text-xs mt-0.5">
                <Badge color={isPending ? "slate" : isReject ? "red" : "green"}>{ap.result}</Badge>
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
  );
}

function ChangeRow({
  data,
  expanded,
  onToggle,
}: {
  data: ChangeRequest;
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
        <td className="px-3 py-3 font-medium text-brand-deep">{data.assetName}</td>
        <td className="px-3 py-3">
          <Badge color={TYPE_COLOR[data.type]}>{data.type}</Badge>
        </td>
        <td className="px-3 py-3 text-slate-500 max-w-xs truncate" title={data.reason}>
          {data.reason}
        </td>
        <td className="px-3 py-3 text-slate-600">
          <div className="text-sm">{data.applicant}</div>
          <div className="text-[11px] text-slate-400">{data.applicantUnit}</div>
        </td>
        <td className="px-3 py-3">
          <Badge color={STATUS_COLOR[data.status]}>{data.status}</Badge>
        </td>
        <td className="px-3 py-3 text-slate-600 text-xs">{data.currentNode}</td>
        <td className="px-3 py-3 text-slate-500 text-xs font-mono">{data.createdAt}</td>
        <td className="px-4 py-3">
          <button onClick={onToggle} className="text-brand-tech text-xs font-medium hover:underline">
            详情
          </button>
        </td>
      </tr>
      {expanded && (
        <tr className="bg-slate-50/40">
          <td colSpan={10} className="px-6 py-4">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <FileEdit className="w-4 h-4 text-brand-tech" />
                  <h4 className="text-sm font-semibold text-brand-deep">变更字段对比</h4>
                </div>
                <div className="space-y-3">
                  {data.changes.map((ch, i) => (
                    <div key={i} className="bg-white rounded-md border border-slate-100 p-3">
                      <div className="text-xs text-slate-400 mb-2">{ch.label}</div>
                      <div className="flex items-center gap-2 text-xs">
                        <span className="flex-1 bg-slate-50 text-slate-500 rounded px-2 py-1.5 line-clamp-2 break-all">
                          {ch.oldValue || "（空）"}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-brand-tech shrink-0" />
                        <span className="flex-1 bg-brand-mist text-brand-deep rounded px-2 py-1.5 line-clamp-2 break-all font-medium">
                          {ch.newValue || "（空）"}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Clock className="w-4 h-4 text-brand-tech" />
                  <h4 className="text-sm font-semibold text-brand-deep">审批流程</h4>
                </div>
                <ApprovalTimeline approvals={data.approvals} />
              </div>
            </div>
          </td>
        </tr>
      )}
    </>
  );
}

export default function ChangeManagement() {
  const [statusTab, setStatusTab] = useState<"全部" | ChangeStatus>("全部");
  const [typeFilter, setTypeFilter] = useState<"全部" | ChangeType>("全部");
  const [keyword, setKeyword] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(CHANGE_REQUESTS[0].id);

  const filtered = CHANGE_REQUESTS.filter((c) => {
    if (statusTab !== "全部" && c.status !== statusTab) return false;
    if (typeFilter !== "全部" && c.type !== typeFilter) return false;
    if (keyword) {
      const kw = keyword.toLowerCase();
      if (
        !c.assetName.toLowerCase().includes(kw) &&
        !c.applyNo.toLowerCase().includes(kw) &&
        !c.applicant.toLowerCase().includes(kw)
      )
        return false;
    }
    return true;
  });

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="资产变更管理"
        description="规范品牌资产信息调整流程，全程版本可追溯"
        breadcrumb={[{ label: "运营管理" }, { label: "资产变更管理" }]}
        actions={
          <>
            <button className="btn btn-secondary">
              <Layers className="w-4 h-4" />
              批量变更
            </button>
            <button className="btn btn-primary">
              <Plus className="w-4 h-4" />
              发起变更
            </button>
          </>
        }
      />

      <div className="card p-4 mb-4">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-1 bg-slate-100 rounded-md p-1">
            {STATUS_TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setStatusTab(tab)}
                className={`px-3 py-1.5 rounded text-sm font-medium transition-all ${
                  statusTab === tab
                    ? "bg-white text-brand-tech shadow-sm"
                    : "text-slate-500 hover:text-brand-deep"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as "全部" | ChangeType)}
              className="input w-auto text-sm py-1.5"
            >
              <option value="全部">全部类型</option>
              <option value="基础信息变更">基础信息变更</option>
              <option value="品牌属性变更">品牌属性变更</option>
              <option value="评级调整">评级调整</option>
            </select>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="搜索资产/单号/申请人"
                className="input w-56 text-sm py-1.5 pl-8"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-slate-400 bg-slate-50/60">
                <th className="text-left font-medium px-4 py-3 w-8"></th>
                <th className="text-left font-medium px-3 py-3">变更单号</th>
                <th className="text-left font-medium px-3 py-3">资产名称</th>
                <th className="text-left font-medium px-3 py-3">变更类型</th>
                <th className="text-left font-medium px-3 py-3">变更说明</th>
                <th className="text-left font-medium px-3 py-3">申请人</th>
                <th className="text-left font-medium px-3 py-3">状态</th>
                <th className="text-left font-medium px-3 py-3">当前节点</th>
                <th className="text-left font-medium px-3 py-3">创建时间</th>
                <th className="text-left font-medium px-4 py-3">操作</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <ChangeRow
                  key={c.id}
                  data={c}
                  expanded={expandedId === c.id}
                  onToggle={() => setExpandedId(expandedId === c.id ? null : c.id)}
                />
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={10} className="text-center text-slate-400 py-12">
                    暂无符合条件的变更申请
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
