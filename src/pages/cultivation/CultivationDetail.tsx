import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  FileText,
  Target,
  Award,
  CheckCircle2,
  XCircle,
  Clock,
  ChevronRight,
  AlertCircle,
  Sparkles,
  Paperclip,
  FileCheck,
  FilePlus,
  Stamp,
  Download,
} from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { LevelBadge, Badge } from "@/components/ui/Badge";
import { CULTIVATIONS, CULTIVATION_NODES } from "@/mock/cultivations";
import { LEVEL_CONFIG } from "@/mock/config";
import { formatMoney, getFileIcon } from "@/utils/format";
import { autoRating } from "@/utils/ratingEngine";
import { RATING_RULE } from "@/mock/config";
import type { Cultivation } from "@/types";

type TabKey = "basic" | "strategy" | "brand";

export default function CultivationDetail() {
  const { id } = useParams();
  const [tab, setTab] = useState<TabKey>("basic");
  const cult = CULTIVATIONS.find((c) => c.id === id);

  if (!cult) {
    return (
      <div className="text-center py-20 text-slate-400">
        <p>未找到该申请单</p>
        <Link to="/cultivation" className="btn-secondary mt-4 inline-flex">返回列表</Link>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <PageHeader
        title={cult.assetName}
        description={`申请单号：${cult.applyNo}`}
        breadcrumb={[
          { label: "品牌资产" },
          { label: "培育申请", path: "/cultivation" },
          { label: cult.assetName },
        ]}
        actions={
          <>
            <Link to="/cultivation" className="btn-ghost">
              <ArrowLeft className="w-4 h-4" /> 返回
            </Link>
            {cult.status === "已完成" && cult.assetId && (
              <Link to={`/cultivation/${cult.id}/certificate`} className="btn-primary">
                <Award className="w-4 h-4" /> 查看证书
              </Link>
            )}
          </>
        }
      />

      {/* 流程时间轴 */}
      <div className="card p-6 mb-4">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-sm font-semibold text-brand-deep flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-brand-tech" />
            培育流程进度
          </h3>
          <div className="flex items-center gap-2">
            <Badge color={cult.status === "已完成" ? "green" : cult.status === "已驳回" ? "red" : cult.status === "草稿" ? "slate" : "amber"}>
              {cult.status}
            </Badge>
            {cult.isAppeal && (
              <Badge color="violet"><AlertCircle className="w-3 h-3" /> 评级申诉中</Badge>
            )}
          </div>
        </div>

        {/* 横向流程节点 */}
        <div className="flex items-start">
          {CULTIVATION_NODES.map((node, idx) => {
            const reached = cult.currentNode > node.key || cult.status === "已完成";
            const current = cult.currentNode === node.key && cult.status !== "已完成";
            const isLast = idx === CULTIVATION_NODES.length - 1;
            return (
              <div key={node.key} className="flex items-start flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                      reached
                        ? "bg-brand-tech text-white shadow-md"
                        : current
                        ? "bg-amber-100 text-amber-700 ring-4 ring-amber-200/60"
                        : "bg-slate-100 text-slate-400"
                    }`}
                  >
                    {reached ? (
                      <CheckCircle2 className="w-5 h-5" />
                    ) : current ? (
                      <Clock className="w-5 h-5 animate-pulse-slow" />
                    ) : (
                      <span className="text-xs font-bold">{node.key}</span>
                    )}
                  </div>
                  <div className={`text-xs font-medium mt-2 ${reached || current ? "text-brand-deep" : "text-slate-400"}`}>
                    {node.name}
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5 text-center">{node.desc}</div>
                </div>
                {!isLast && (
                  <div className={`h-0.5 flex-1 mt-5 -ml-1 -mr-1 ${reached ? "bg-brand-tech" : "bg-slate-200"}`} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-12 gap-4">
        {/* 左侧：信息标签页 */}
        <div className="col-span-8">
          <div className="card overflow-hidden">
            {/* 标签页头 */}
            <div className="flex items-center border-b border-slate-100 px-4">
              {[
                { key: "basic" as TabKey, label: "基本信息", icon: FileText },
                { key: "strategy" as TabKey, label: "战略考量 & 市场表现", icon: Target },
                { key: "brand" as TabKey, label: "品牌化情况", icon: Award },
              ].map((t) => (
                <button
                  key={t.key}
                  onClick={() => setTab(t.key)}
                  className={`flex items-center gap-1.5 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                    tab === t.key
                      ? "border-brand-tech text-brand-tech"
                      : "border-transparent text-slate-500 hover:text-brand-deep"
                  }`}
                >
                  <t.icon className="w-4 h-4" />
                  {t.label}
                </button>
              ))}
            </div>

            <div className="p-6">
              {tab === "basic" && <BasicTab cult={cult} />}
              {tab === "strategy" && <StrategyTab cult={cult} />}
              {tab === "brand" && <BrandTab cult={cult} />}
            </div>
          </div>

          {/* 附件 */}
          <div className="card p-5 mt-4">
            <h4 className="text-sm font-semibold text-brand-deep mb-3 flex items-center gap-2">
              <Paperclip className="w-4 h-4 text-brand-tech" />
              佐证材料（{cult.attachments.length}）
            </h4>
            {cult.attachments.length > 0 ? (
              <div className="grid grid-cols-2 gap-2">
                {cult.attachments.map((f) => (
                  <div key={f.id} className="flex items-center gap-2.5 p-2.5 rounded-md border border-slate-100 hover:border-brand-tech/30 hover:bg-slate-50 transition-all cursor-pointer">
                    <div className="w-8 h-8 rounded-md bg-brand-mist flex items-center justify-center shrink-0">
                      <FileText className="w-4 h-4 text-brand-tech" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm text-brand-deep truncate">{f.name}</div>
                      <div className="text-[11px] text-slate-400">{f.size} · {f.uploadTime}</div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-sm text-slate-400 text-center py-4">暂无附件</div>
            )}
          </div>
        </div>

        {/* 右侧：评级 + 审批 */}
        <div className="col-span-4 space-y-4">
          {/* 自动评级结果 */}
          <div className="card p-5">
            <h4 className="text-sm font-semibold text-brand-deep mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-accent" />
              自动评级结果
            </h4>
            {cult.autoLevel ? (
              <>
                <div className="bg-gradient-to-br from-brand-mist to-transparent rounded-lg p-4 text-center mb-3">
                  <div className="text-xs text-slate-500 mb-1">系统自动评级</div>
                  <div
                    className="text-4xl font-bold font-mono mb-1"
                    style={{ color: LEVEL_CONFIG[cult.autoLevel].color }}
                  >
                    {cult.autoLevel}
                  </div>
                  <div className="text-xs text-slate-500">{LEVEL_CONFIG[cult.autoLevel].desc}</div>
                </div>

                {/* 评级依据 */}
                <div className="space-y-2 mb-4">
                  <div className="text-xs text-slate-400">评级依据</div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500">品牌类型</span>
                    <span className="text-brand-deep font-medium">{cult.brandType}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500">年平均销售额</span>
                    <span className="text-brand-deep font-mono font-medium">
                      {cult.avgSales ? formatMoney(cult.avgSales) : "-"}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500">销售额档位</span>
                    <span className="text-brand-deep font-medium">
                      {cult.avgSales
                        ? cult.avgSales >= 10000 ? "亿级" : cult.avgSales >= 1000 ? "千万级" : cult.avgSales >= 100 ? "百万级" : "小额"
                        : "-"}
                    </span>
                  </div>
                </div>

                {/* 申诉信息 */}
                {cult.isAppeal && (
                  <div className="bg-violet-50 border border-violet-200 rounded-md p-3 mb-3">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertCircle className="w-4 h-4 text-violet-600" />
                      <span className="text-xs font-semibold text-violet-700">评级申诉</span>
                    </div>
                    <div className="text-xs text-violet-600 mb-1">
                      申请调整至：<LevelBadge level={cult.appealLevel || ""} />
                    </div>
                    <div className="text-xs text-slate-600 mt-2 leading-relaxed">{cult.appealReason}</div>
                  </div>
                )}

                {cult.finalLevel && (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-md p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span className="text-xs font-semibold text-emerald-700">最终评级</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <LevelBadge level={cult.finalLevel} />
                      <span className="text-xs text-emerald-600">{LEVEL_CONFIG[cult.finalLevel].desc}</span>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-6 text-slate-400 text-sm">
                信息补充完成后将自动评级
              </div>
            )}
          </div>

          {/* 审批记录 */}
          <div className="card p-5">
            <h4 className="text-sm font-semibold text-brand-deep mb-4 flex items-center gap-2">
              <FileCheck className="w-4 h-4 text-brand-tech" />
              审批流转记录
            </h4>
            <div className="space-y-3">
              {cult.approvals.map((a, i) => (
                <div key={i} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                        a.result === "通过"
                          ? "bg-emerald-50 text-emerald-600"
                          : a.result === "驳回"
                          ? "bg-red-50 text-red-500"
                          : a.result === "补充意见"
                          ? "bg-violet-50 text-violet-600"
                          : "bg-slate-100 text-slate-400"
                      }`}
                    >
                      {a.result === "通过" ? (
                        <CheckCircle2 className="w-4 h-4" />
                      ) : a.result === "驳回" ? (
                        <XCircle className="w-4 h-4" />
                      ) : a.result === "待审批" ? (
                        <Clock className="w-4 h-4" />
                      ) : (
                        <AlertCircle className="w-4 h-4" />
                      )}
                    </div>
                    {i < cult.approvals.length - 1 && <div className="w-px h-6 bg-slate-200 my-1" />}
                  </div>
                  <div className="flex-1 pb-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-medium text-brand-deep">{a.node}</span>
                      <span className={`badge text-[10px] ${
                        a.result === "通过" ? "bg-emerald-50 text-emerald-700" :
                        a.result === "驳回" ? "bg-red-50 text-red-700" :
                        a.result === "待审批" ? "bg-slate-100 text-slate-500" :
                        "bg-violet-50 text-violet-700"
                      }`}>{a.result}</span>
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5">
                      {a.approver} · {a.approverRole}
                    </div>
                    {a.opinion && (
                      <div className="text-xs text-slate-600 mt-1 bg-slate-50 p-2 rounded">{a.opinion}</div>
                    )}
                    {a.time && (
                      <div className="text-[10px] text-slate-300 mt-1">{a.time}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 基本信息
function BasicTab({ cult }: { cult: Cultivation }) {
  const items = [
    { label: "产品/服务名称", value: cult.assetName },
    { label: "类别", value: cult.category },
    { label: "归属单位", value: cult.unit },
    { label: "所属集团领域", value: cult.domain },
    { label: "标的对接人", value: cult.contact },
    { label: "在研时间", value: cult.researchTime || "-" },
    { label: "试行时间", value: cult.trialTime || "-" },
    { label: "预计销售时间", value: cult.expectedSalesTime || "-" },
    { label: "投入销售时间", value: cult.salesTime || "-" },
  ];
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-x-6 gap-y-4">
        {items.map((it) => (
          <div key={it.label}>
            <div className="text-xs text-slate-400 mb-1">{it.label}</div>
            <div className="text-sm text-brand-deep">{it.value}</div>
          </div>
        ))}
      </div>
      <div>
        <div className="text-xs text-slate-400 mb-1">简介（300字限制）</div>
        <div className="text-sm text-brand-deep leading-relaxed bg-slate-50 p-3 rounded-md">
          {cult.intro || "未填写"}
        </div>
      </div>
      <div>
        <div className="text-xs text-slate-400 mb-1">核心竞争力（300字限制）</div>
        <div className="text-sm text-brand-deep leading-relaxed bg-slate-50 p-3 rounded-md">
          {cult.coreCompetency || "未填写"}
        </div>
      </div>
    </div>
  );
}

// 战略与市场
function StrategyTab({ cult }: { cult: Cultivation }) {
  return (
    <div className="space-y-5">
      <div>
        <h5 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">战略属性</h5>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-500">符合公司战略方向：</span>
            {cult.strategicFit !== undefined ? (
              <Badge color={cult.strategicFit ? "green" : "slate"}>
                {cult.strategicFit ? "是" : "否"}
              </Badge>
            ) : <span className="text-sm text-slate-400">-</span>}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-500">党委层面认可：</span>
            {cult.partyApproved !== undefined ? (
              <Badge color={cult.partyApproved ? "green" : "slate"}>
                {cult.partyApproved ? "是" : "否"}
              </Badge>
            ) : <span className="text-sm text-slate-400">-</span>}
          </div>
        </div>
      </div>

      <div>
        <h5 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">市场属性</h5>
        <div className="space-y-3">
          <div>
            <div className="text-xs text-slate-400 mb-1">目前市场范围（多选）</div>
            <div className="flex flex-wrap gap-1.5">
              {cult.marketScope?.map((m) => (
                <Badge key={m} color="blue">{m}</Badge>
              )) || <span className="text-sm text-slate-400">-</span>}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-400 mb-1">目标客户群体</div>
            <div className="text-sm text-brand-deep">{cult.targetCustomers || "-"}</div>
          </div>
        </div>
      </div>

      <div>
        <h5 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">经营指标</h5>
        <div className="grid grid-cols-3 gap-4">
          <div className="card p-3 bg-slate-50">
            <div className="text-xs text-slate-400">年平均销售额</div>
            <div className="text-lg font-bold font-mono text-brand-deep">
              {cult.avgSales ? formatMoney(cult.avgSales) : "-"}
            </div>
          </div>
          <div className="card p-3 bg-slate-50">
            <div className="text-xs text-slate-400">集团外部销售占比</div>
            <div className="text-lg font-bold font-mono text-brand-deep">
              {cult.externalSalesRatio !== undefined ? `${cult.externalSalesRatio}%` : "-"}
            </div>
          </div>
          <div className="card p-3 bg-slate-50">
            <div className="text-xs text-slate-400">年平均利润</div>
            <div className="text-lg font-bold font-mono text-brand-deep">
              {cult.avgProfit ? formatMoney(cult.avgProfit) : "-"}
            </div>
          </div>
        </div>
      </div>

      <div>
        <h5 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">荣誉资质</h5>
        <div className="text-sm text-brand-deep">
          最高荣誉级别：<Badge color="amber">{cult.highestHonor || "-"}</Badge>
        </div>
      </div>
    </div>
  );
}

// 品牌化情况
function BrandTab({ cult }: { cult: Cultivation }) {
  return (
    <div className="space-y-5">
      <div>
        <h5 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">品牌属性</h5>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="text-xs text-slate-400 mb-1">品牌类型</div>
            <div>{cult.brandType ? <Badge color="blue">{cult.brandType}</Badge> : "-"}</div>
          </div>
          <div>
            <div className="text-xs text-slate-400 mb-1">品牌名称</div>
            <div className="text-sm text-brand-deep font-medium">{cult.brandName || "-"}</div>
          </div>
        </div>
      </div>

      <div>
        <h5 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">商标属性</h5>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <div className="text-xs text-slate-400 mb-1">注册进度</div>
            <div>{cult.trademarkStatus ? (
              <Badge color={cult.trademarkStatus === "已注册" ? "green" : cult.trademarkStatus === "注册中" ? "amber" : "slate"}>
                {cult.trademarkStatus}
              </Badge>
            ) : "-"}</div>
          </div>
          <div>
            <div className="text-xs text-slate-400 mb-1">注册商标日期</div>
            <div className="text-sm text-brand-deep">{cult.trademarkDate || "-"}</div>
          </div>
          <div>
            <div className="text-xs text-slate-400 mb-1">商标有效期</div>
            <div className="text-sm text-brand-deep">{cult.trademarkValidDate || "-"}</div>
          </div>
        </div>
      </div>

      <div>
        <h5 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">品牌建设情况</h5>
        <div className="flex flex-wrap gap-1.5">
          {cult.brandBuilding && cult.brandBuilding.length > 0 ? (
            cult.brandBuilding.map((b) => (
              <Badge key={b} color="violet">{b}</Badge>
            ))
          ) : (
            <span className="text-sm text-slate-400">暂未选择</span>
          )}
        </div>
      </div>
    </div>
  );
}
