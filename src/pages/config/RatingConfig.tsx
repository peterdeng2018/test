import { useState } from "react";
import {
  Plus,
  Save,
  History,
  LayoutGrid,
  Settings2,
  Info,
} from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { RATING_RULE, LEVEL_CONFIG, LEVELS } from "@/mock/config";
import type { AssetLevel } from "@/types";

// 维度配置卡片
function DimensionCard({
  index,
  name,
  options,
}: {
  index: number;
  name: string;
  options: { label: string; value: string }[];
}) {
  return (
    <div className="card p-5">
      <div className="flex items-center gap-2 mb-4">
        <span className="w-6 h-6 rounded-md bg-brand-tech/10 text-brand-tech text-xs font-bold flex items-center justify-center">
          {index}
        </span>
        <h3 className="text-sm font-semibold text-brand-deep">{name}</h3>
        <span className="ml-auto text-[11px] text-slate-400">
          {options.length} 个档位
        </span>
      </div>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <span
            key={opt.value}
            className="px-3 py-1.5 rounded-md bg-slate-50 border border-slate-200 text-xs text-brand-deep hover:border-brand-tech/30 hover:bg-brand-mist transition-colors cursor-default"
          >
            {opt.label}
          </span>
        ))}
      </div>
    </div>
  );
}

// 评级矩阵单元格（热力图样式）
function MatrixCell({ level }: { level: AssetLevel }) {
  const cfg = LEVEL_CONFIG[level];
  return (
    <td className="p-1.5">
      <div
        className="h-14 rounded-md flex items-center justify-center cursor-pointer transition-all hover:scale-[1.04] hover:shadow-md border group relative"
        style={{
          background: `${cfg.color}18`,
          borderColor: `${cfg.color}30`,
        }}
        title={`${level} · ${cfg.desc}`}
      >
        <span
          className="text-base font-bold font-mono"
          style={{ color: cfg.color }}
        >
          {level}
        </span>
        <Settings2 className="w-3 h-3 absolute top-1 right-1 opacity-0 group-hover:opacity-40 transition-opacity" style={{ color: cfg.color }} />
      </div>
    </td>
  );
}

export default function RatingConfig() {
  const [version, setVersion] = useState(RATING_RULE.version);
  const versions = ["v2.3", "v2.2", "v2.1"];

  const dim1 = RATING_RULE.dimensions[0]; // 品牌类型
  const dim2 = RATING_RULE.dimensions[1]; // 年平均销售额

  // 构建矩阵查找表
  const matrixMap = new Map<string, AssetLevel>();
  RATING_RULE.matrix.forEach((cell) => {
    matrixMap.set(`${cell.dim1Value}|${cell.dim2Value}`, cell.level);
  });
  const getLevel = (d1: string, d2: string): AssetLevel =>
    matrixMap.get(`${d1}|${d2}`) ?? "C";

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="评级规则配置"
        description="二维矩阵评级模型，支持维度与档位可视化配置"
        breadcrumb={[{ label: "系统配置" }, { label: "评级规则配置" }]}
      />

      {/* 版本信息卡片 */}
      <div className="card p-5 mb-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-6 flex-wrap">
            <div>
              <div className="text-xs text-slate-400 mb-1">当前版本</div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold font-mono text-brand-deep">
                  {RATING_RULE.version}
                </span>
                <span className="badge border bg-emerald-50 text-emerald-700 border-emerald-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  {RATING_RULE.status}
                </span>
              </div>
            </div>
            <div className="h-10 w-px bg-slate-200" />
            <div>
              <div className="text-xs text-slate-400 mb-1">生效日期</div>
              <div className="text-sm font-medium text-brand-deep font-mono">
                {RATING_RULE.effectiveDate}
              </div>
            </div>
            <div className="h-10 w-px bg-slate-200" />
            <div>
              <div className="text-xs text-slate-400 mb-1">版本切换</div>
              <select
                value={version}
                onChange={(e) => setVersion(e.target.value)}
                className="input w-auto text-sm py-1.5"
              >
                {versions.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 text-xs text-slate-400 mr-2">
              <History className="w-3.5 h-3.5" />
              可切换查看历史版本
            </div>
            <button className="btn btn-secondary">
              <Plus className="w-4 h-4" />
              新增版本
            </button>
            <button className="btn btn-primary">
              <Save className="w-4 h-4" />
              保存配置
            </button>
          </div>
        </div>
      </div>

      {/* 维度配置 */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <DimensionCard
          index={1}
          name={`维度一：${dim1.name}`}
          options={dim1.options}
        />
        <DimensionCard
          index={2}
          name={`维度二：${dim2.name}`}
          options={dim2.options}
        />
      </div>

      {/* 评级矩阵 */}
      <div className="card p-5 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <LayoutGrid className="w-4 h-4 text-brand-tech" />
            <h3 className="text-sm font-semibold text-brand-deep">评级矩阵</h3>
          </div>
          <span className="text-xs text-slate-400">
            行：品牌类型 · 列：销售额档位 · 悬停可编辑
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className="p-1.5 w-36">
                  <div className="h-14 rounded-md bg-slate-50 border border-slate-200 flex flex-col items-center justify-center">
                    <Settings2 className="w-4 h-4 text-slate-400 mb-0.5" />
                    <span className="text-[10px] text-slate-400">类型＼销售额</span>
                  </div>
                </th>
                {dim2.options.map((opt) => (
                  <th key={opt.value} className="p-1.5">
                    <div className="h-14 rounded-md bg-brand-mist border border-brand-tech/15 flex flex-col items-center justify-center px-2">
                      <span className="text-xs font-semibold text-brand-tech">
                        {opt.value}
                      </span>
                      <span className="text-[10px] text-slate-400">
                        {opt.label.replace(opt.value, "").replace(/[()（）]/g, "")}
                      </span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {dim1.options.map((rowOpt) => (
                <tr key={rowOpt.value}>
                  <td className="p-1.5">
                    <div className="h-14 rounded-md bg-brand-mist border border-brand-tech/15 flex items-center justify-center px-2">
                      <span className="text-xs font-semibold text-brand-tech text-center">
                        {rowOpt.label}
                      </span>
                    </div>
                  </td>
                  {dim2.options.map((colOpt) => (
                    <MatrixCell
                      key={colOpt.value}
                      level={getLevel(rowOpt.value, colOpt.value)}
                    />
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 等级图例 */}
      <div className="card p-4 mb-6 bg-gradient-to-r from-brand-mist to-transparent border-brand-tech/10">
        <div className="flex items-center gap-5 flex-wrap">
          <span className="text-xs font-semibold text-brand-deep">等级说明：</span>
          {LEVELS.map((level) => {
            const cfg = LEVEL_CONFIG[level];
            return (
              <div key={level} className="flex items-center gap-1.5">
                <span
                  className="badge border font-mono font-semibold"
                  style={{
                    color: cfg.color,
                    borderColor: `${cfg.color}40`,
                    background: `${cfg.color}10`,
                  }}
                >
                  {level}
                </span>
                <span className="text-xs text-slate-500">{cfg.desc}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* 业务规则说明 */}
      <div className="card p-4 bg-amber-50/50 border-amber-200/60">
        <div className="flex items-start gap-2">
          <Info className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
          <p className="text-xs text-amber-800 leading-relaxed">
            评级规则变更后需重新发布版本，历史评级不受影响。新版本生效后，新申请的培育资产将按新规则自动评级；已入库资产评级维持不变，如需调整须提交评级调整申请。
          </p>
        </div>
      </div>
    </div>
  );
}
