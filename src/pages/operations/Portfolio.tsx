import { useState } from "react";
import {
  FolderKanban,
  Plus,
  Download,
  Building2,
  User,
  Globe,
  Calendar,
  Boxes,
} from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { LevelBadge, StatusBadge, TypeBadge, Badge } from "@/components/ui/Badge";
import { PORTFOLIOS } from "@/mock/portfolios";
import { ASSETS } from "@/mock/assets";
import { LEVEL_CONFIG } from "@/mock/config";
import { formatMoney } from "@/utils/format";
import type { Portfolio, Asset, AssetLevel } from "@/types";

const LEVELS: AssetLevel[] = ["A1", "A2", "B1", "B2", "C"];

function getPortfolioAssets(portfolioId: string): Asset[] {
  return ASSETS.filter((a) => a.portfolioIds.includes(portfolioId));
}

function InfoItem({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-2">
      <Icon className="w-3.5 h-3.5 text-slate-400 shrink-0" />
      <span className="text-xs text-slate-400">{label}</span>
      <span className="text-sm text-brand-deep font-medium ml-auto truncate">{value}</span>
    </div>
  );
}

function PortfolioCard({
  portfolio,
  selected,
  onSelect,
}: {
  portfolio: Portfolio;
  selected: boolean;
  onSelect: () => void;
}) {
  const count = getPortfolioAssets(portfolio.id).length;
  return (
    <div
      onClick={onSelect}
      className={`card p-4 cursor-pointer transition-all duration-200 ${
        selected
          ? "ring-2 ring-brand-tech border-brand-tech shadow-glow"
          : "card-hover hover:border-brand-tech/30"
      }`}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-8 h-8 rounded-md bg-brand-mist flex items-center justify-center shrink-0">
            <FolderKanban className="w-4 h-4 text-brand-tech" />
          </div>
          <h3 className="text-sm font-semibold text-brand-deep truncate">{portfolio.name}</h3>
        </div>
        <span
          className={`badge shrink-0 ${
            portfolio.status === "启用"
              ? "bg-emerald-50 text-emerald-700"
              : "bg-slate-100 text-slate-500"
          }`}
        >
          {portfolio.status}
        </span>
      </div>
      <p className="text-xs text-slate-500 line-clamp-2 mb-3 leading-relaxed">
        {portfolio.positioning}
      </p>
      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <Badge color={portfolio.scope === "集团级" ? "violet" : "blue"}>{portfolio.scope}</Badge>
          <span className="text-slate-400">{portfolio.domain}</span>
        </div>
        <div className="flex items-center gap-3 text-slate-400">
          <span className="flex items-center gap-1">
            <Boxes className="w-3 h-3" />
            {count}
          </span>
          <span className="flex items-center gap-1">
            <User className="w-3 h-3" />
            {portfolio.owner}
          </span>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  unit,
  sub,
}: {
  label: string;
  value: string | number;
  unit?: string;
  sub?: string;
}) {
  return (
    <div className="card p-4">
      <div className="text-xs text-slate-500 mb-2">{label}</div>
      <div className="flex items-baseline gap-1 mb-1">
        <span className="text-2xl font-bold text-brand-deep font-mono">{value}</span>
        {unit && <span className="text-xs text-slate-400">{unit}</span>}
      </div>
      {sub && <div className="text-[11px] text-slate-400">{sub}</div>}
    </div>
  );
}

export default function PortfolioPage() {
  const [selectedId, setSelectedId] = useState<string>(PORTFOLIOS[0].id);
  const selected = PORTFOLIOS.find((p) => p.id === selectedId)!;
  const assets = getPortfolioAssets(selected.id);

  const levelDist = LEVELS.map((lv) => ({
    level: lv,
    count: assets.filter((a) => a.level === lv).length,
  }));
  const totalAvgSales = assets.reduce((sum, a) => sum + a.avgSales, 0);
  const aLevelCount = levelDist
    .filter((d) => d.level.startsWith("A"))
    .reduce((s, d) => s + d.count, 0);

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="品牌组合管理"
        description="构建集团品牌组合矩阵，统筹规划品牌协同与战略布局"
        breadcrumb={[{ label: "运营管理" }, { label: "品牌组合管理" }]}
        actions={
          <>
            <button className="btn btn-secondary">
              <Download className="w-4 h-4" />
              导出
            </button>
            <button className="btn btn-primary">
              <Plus className="w-4 h-4" />
              新建组合
            </button>
          </>
        }
      />

      <div className="grid grid-cols-12 gap-4">
        {/* 左侧组合列表 */}
        <div className="col-span-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-brand-deep">
              品牌组合（{PORTFOLIOS.length}）
            </h2>
            <span className="text-xs text-slate-400">点击查看详情</span>
          </div>
          <div className="space-y-3 max-h-[calc(100vh-220px)] overflow-y-auto pr-1">
            {PORTFOLIOS.map((p) => (
              <PortfolioCard
                key={p.id}
                portfolio={p}
                selected={p.id === selectedId}
                onSelect={() => setSelectedId(p.id)}
              />
            ))}
          </div>
        </div>

        {/* 右侧详情 */}
        <div className="col-span-7 space-y-4">
          <div className="card p-5">
            <div className="flex items-start justify-between mb-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <h2 className="text-lg font-bold text-brand-deep">{selected.name}</h2>
                  <Badge color={selected.scope === "集团级" ? "violet" : "blue"}>
                    {selected.scope}
                  </Badge>
                  <span
                    className={`badge ${
                      selected.status === "启用"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {selected.status}
                  </span>
                </div>
                <p className="text-sm text-slate-500">{selected.positioning}</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-brand-tech to-accent flex items-center justify-center shrink-0">
                <FolderKanban className="w-6 h-6 text-white" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-x-6 gap-y-3 pt-4 border-t border-slate-100">
              <InfoItem icon={Globe} label="所属领域" value={selected.domain} />
              <InfoItem icon={User} label="管理责任人" value={selected.owner} />
              <InfoItem icon={Building2} label="创建单位" value={selected.unit} />
              <InfoItem icon={Calendar} label="创建时间" value={selected.createdAt} />
            </div>
            <div className="mt-3 pt-3 border-t border-slate-100">
              <div className="text-xs text-slate-400 mb-1">组合说明</div>
              <p className="text-sm text-slate-600 leading-relaxed">{selected.description}</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <StatCard label="包含资产数" value={assets.length} unit="个" sub={`覆盖 ${selected.domain}`} />
            <StatCard label="年平均销售总额" value={formatMoney(totalAvgSales)} sub="组合内品牌合计" />
            <StatCard label="高等级品牌(A级)" value={aLevelCount} unit="个" sub="战略核心品牌" />
          </div>

          <div className="card p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-brand-deep">资产等级分布</h3>
              <span className="text-xs text-slate-400">共 {assets.length} 项</span>
            </div>
            <div className="flex items-center gap-3">
              {levelDist.map((d) => {
                const cfg = LEVEL_CONFIG[d.level];
                const ratio = assets.length ? (d.count / assets.length) * 100 : 0;
                return (
                  <div key={d.level} className="flex-1">
                    <div className="flex items-center justify-between mb-1.5">
                      <span
                        className="badge border font-mono font-semibold"
                        style={{
                          color: cfg.color,
                          borderColor: `${cfg.color}40`,
                          background: `${cfg.color}10`,
                        }}
                      >
                        {d.level}
                      </span>
                      <span className="text-xs font-mono font-semibold text-brand-deep">
                        {d.count}
                      </span>
                    </div>
                    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{ width: `${ratio}%`, background: cfg.color }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="card overflow-hidden">
            <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-brand-deep">组合内资产清单</h3>
              <span className="text-xs text-slate-400">{assets.length} 项资产</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-xs text-slate-400 bg-slate-50/60">
                    <th className="text-left font-medium px-5 py-2.5">资产名称</th>
                    <th className="text-left font-medium px-3 py-2.5">编号</th>
                    <th className="text-left font-medium px-3 py-2.5">等级</th>
                    <th className="text-left font-medium px-3 py-2.5">类型</th>
                    <th className="text-left font-medium px-3 py-2.5">归属单位</th>
                    <th className="text-left font-medium px-5 py-2.5">状态</th>
                  </tr>
                </thead>
                <tbody>
                  {assets.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="text-center text-slate-400 py-10 text-sm">
                        该组合暂无关联资产
                      </td>
                    </tr>
                  ) : (
                    assets.map((a) => (
                      <tr key={a.id} className="table-row-hover border-t border-slate-50">
                        <td className="px-5 py-3 font-medium text-brand-deep">{a.name}</td>
                        <td className="px-3 py-3 font-mono text-xs text-slate-500">{a.code}</td>
                        <td className="px-3 py-3">
                          <LevelBadge level={a.level} />
                        </td>
                        <td className="px-3 py-3">
                          <TypeBadge type={a.type} />
                        </td>
                        <td className="px-3 py-3 text-slate-600 text-xs">{a.unit}</td>
                        <td className="px-5 py-3">
                          <StatusBadge status={a.status} />
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
