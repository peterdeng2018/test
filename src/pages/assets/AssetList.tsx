import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  Download,
  Search,
  LayoutGrid,
  List,
  MapPin,
  Building2,
  Calendar,
  Filter,
} from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { LevelBadge, StatusBadge, TypeBadge } from "@/components/ui/Badge";
import { ASSETS } from "@/mock/assets";
import { DICT, LEVELS } from "@/mock/config";
import { formatMoney } from "@/utils/format";
import type { Asset } from "@/types";

export default function AssetList() {
  const [view, setView] = useState<"card" | "table">("card");
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("");
  const [filterLevel, setFilterLevel] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [filterDomain, setFilterDomain] = useState("");

  const filtered = useMemo(() => {
    return ASSETS.filter((a) => {
      if (search && !a.name.includes(search) && !a.code.includes(search)) return false;
      if (filterType && a.type !== filterType) return false;
      if (filterLevel && a.level !== filterLevel) return false;
      if (filterStatus && a.status !== filterStatus) return false;
      if (filterDomain && a.domain !== filterDomain) return false;
      return true;
    });
  }, [search, filterType, filterLevel, filterStatus, filterDomain]);

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="品牌资产库"
        description="集团统一品牌资产台账，覆盖全类型、全单位、全生命周期"
        breadcrumb={[{ label: "品牌资产" }, { label: "资产库" }]}
        actions={
          <>
            <button className="btn-secondary">
              <Download className="w-4 h-4" /> 导出
            </button>
            <Link to="/cultivation" className="btn-primary">
              <Plus className="w-4 h-4" /> 新增资产
            </Link>
          </>
        }
      />

      {/* 筛选栏 */}
      <div className="card p-4 mb-4">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="搜索品牌名称或资产编号..."
              className="input pl-9"
            />
          </div>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="input w-auto"
          >
            <option value="">全部类型</option>
            {DICT.brandTypes.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          <select
            value={filterLevel}
            onChange={(e) => setFilterLevel(e.target.value)}
            className="input w-auto"
          >
            <option value="">全部等级</option>
            {LEVELS.map((l) => (
              <option key={l} value={l}>{l}级</option>
            ))}
          </select>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="input w-auto"
          >
            <option value="">全部状态</option>
            <option value="在库正常">在库正常</option>
            <option value="变更中">变更中</option>
            <option value="盘点中">盘点中</option>
            <option value="已退出">已退出</option>
          </select>
          <select
            value={filterDomain}
            onChange={(e) => setFilterDomain(e.target.value)}
            className="input w-auto"
          >
            <option value="">全部领域</option>
            {DICT.domains.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
          <div className="flex items-center gap-1 ml-auto bg-slate-100 rounded-md p-0.5">
            <button
              onClick={() => setView("card")}
              className={`p-1.5 rounded transition-colors ${
                view === "card" ? "bg-white text-brand-tech shadow-sm" : "text-slate-400"
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setView("table")}
              className={`p-1.5 rounded transition-colors ${
                view === "table" ? "bg-white text-brand-tech shadow-sm" : "text-slate-400"
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div className="flex items-center gap-2 mt-3 text-xs text-slate-500">
          <Filter className="w-3.5 h-3.5" />
          共筛选出 <span className="font-semibold text-brand-tech">{filtered.length}</span> 项资产
        </div>
      </div>

      {/* 资产展示 */}
      {view === "card" ? (
        <div className="grid grid-cols-3 gap-4">
          {filtered.map((asset) => (
            <AssetCard key={asset.id} asset={asset} />
          ))}
        </div>
      ) : (
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-xs">
                <th className="text-left px-4 py-3 font-medium">资产编号</th>
                <th className="text-left px-4 py-3 font-medium">品牌名称</th>
                <th className="text-left px-4 py-3 font-medium">类型</th>
                <th className="text-left px-4 py-3 font-medium">等级</th>
                <th className="text-left px-4 py-3 font-medium">归属单位</th>
                <th className="text-left px-4 py-3 font-medium">领域</th>
                <th className="text-right px-4 py-3 font-medium">年销售额</th>
                <th className="text-left px-4 py-3 font-medium">状态</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((asset) => (
                <tr key={asset.id} className="table-row-hover border-t border-slate-100">
                  <td className="px-4 py-3 font-mono text-xs text-slate-500">{asset.code}</td>
                  <td className="px-4 py-3">
                    <Link
                      to={`/assets/${asset.id}`}
                      className="font-medium text-brand-tech hover:underline"
                    >
                      {asset.name}
                    </Link>
                  </td>
                  <td className="px-4 py-3"><TypeBadge type={asset.type} /></td>
                  <td className="px-4 py-3"><LevelBadge level={asset.level} /></td>
                  <td className="px-4 py-3 text-slate-600">{asset.unit}</td>
                  <td className="px-4 py-3 text-slate-600">{asset.domain}</td>
                  <td className="px-4 py-3 text-right font-mono font-medium text-brand-deep">
                    {formatMoney(asset.avgSales)}
                  </td>
                  <td className="px-4 py-3"><StatusBadge status={asset.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// 资产卡片
function AssetCard({ asset }: { asset: Asset }) {
  return (
    <Link
      to={`/assets/${asset.id}`}
      className="card card-hover p-0 overflow-hidden group block"
    >
      {/* 顶部色带 */}
      <div className="h-1" style={{ background: getLevelColor(asset.level) }} />
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center gap-2 flex-wrap">
            <LevelBadge level={asset.level} />
            <TypeBadge type={asset.type} />
          </div>
          <StatusBadge status={asset.status} />
        </div>
        <h3 className="text-base font-bold text-brand-deep mb-1 group-hover:text-brand-tech transition-colors">
          {asset.name}
        </h3>
        <div className="font-mono text-[11px] text-slate-400 mb-3">{asset.code}</div>
        <p className="text-xs text-slate-500 line-clamp-2 mb-3 leading-relaxed">
          {asset.intro}
        </p>
        <div className="space-y-1.5 text-xs">
          <div className="flex items-center gap-2 text-slate-500">
            <Building2 className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{asset.unit}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-500">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span>{asset.domain} · {asset.region}</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-slate-500">
              <Calendar className="w-3.5 h-3.5 shrink-0" />
              <span>有效期至 {asset.validDate}</span>
            </div>
            <div className="font-mono font-semibold text-brand-tech">
              {formatMoney(asset.avgSales)}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

function getLevelColor(level: string): string {
  const map: Record<string, string> = {
    A1: "#DC2626", A2: "#EA580C", B1: "#F5A623", B2: "#CA8A04", C: "#3B82F6",
  };
  return map[level] || "#3B82F6";
}
