import {
  Save,
  RotateCcw,
  ArrowRight,
  Hash,
  Code2,
  FileText,
  Info,
} from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { CODING_RULE } from "@/mock/config";

// 编码段配色
const SEGMENT_COLORS = ["#1E5AA8", "#00B8A9", "#7C3AED", "#F5A623"];

// 编码段卡片
function SegmentCard({
  segment,
  color,
  isLast,
}: {
  segment: { name: string; value: string; length: number; desc: string };
  color: string;
  isLast: boolean;
}) {
  return (
    <>
      <div
        className="card p-4 flex-1 min-w-[150px] text-center"
        style={{ borderColor: `${color}40` }}
      >
        <div
          className="inline-flex items-center justify-center w-9 h-9 rounded-lg mb-2"
          style={{ background: `${color}15`, color }}
        >
          <Code2 className="w-4 h-4" />
        </div>
        <div className="text-xs text-slate-400 mb-1">{segment.name}</div>
        <div className="text-base font-bold font-mono mb-1" style={{ color }}>
          {segment.value}
        </div>
        <div className="text-[11px] text-slate-500 leading-snug">{segment.desc}</div>
        <div className="mt-2 inline-block px-2 py-0.5 rounded bg-slate-100 text-[10px] text-slate-500 font-mono">
          {segment.length} 位
        </div>
      </div>
      {!isLast && (
        <div className="flex items-center text-slate-300 shrink-0">
          <ArrowRight className="w-5 h-5" />
        </div>
      )}
    </>
  );
}

// 编码示例行
function ExampleRow({
  code,
  type,
  desc,
}: {
  code: string;
  type: string;
  desc: string;
}) {
  const segments = code.split("-");
  return (
    <tr className="table-row-hover">
      <td className="px-4 py-3">
        <span className="badge bg-brand-mist text-brand-tech">{type}</span>
      </td>
      <td className="px-4 py-3">
        <span className="font-mono font-semibold text-brand-deep">
          {segments.map((seg, i) => (
            <span key={i}>
              {i > 0 && <span className="text-slate-300">-</span>}
              {seg}
            </span>
          ))}
        </span>
      </td>
      <td className="px-4 py-3 text-xs text-slate-500">{desc}</td>
    </tr>
  );
}

export default function CodingConfig() {
  const exampleSegments = CODING_RULE.example.split("-");
  const totalLength =
    CODING_RULE.segments.reduce((s, seg) => s + seg.length, 0) +
    (CODING_RULE.segments.length - 1);

  const examples = [
    { type: "产品品牌", code: "CGN-P-2025-0001", desc: "2025年度首个产品类品牌资产" },
    { type: "服务品牌", code: "CGN-S-2025-0042", desc: "2025年度第 42 个服务类品牌资产" },
    { type: "技术品牌", code: "CGN-T-2025-0108", desc: "2025年度第 108 个技术类品牌资产" },
    { type: "文化品牌", code: "CGN-C-2025-0015", desc: "2025年度第 15 个文化类品牌资产" },
    { type: "产品品牌", code: "CGN-P-2024-0312", desc: "2024年度第 312 个产品类品牌资产" },
  ];

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="编码规则配置"
        description="品牌资产统一编码规则，确保编号唯一规范"
        breadcrumb={[{ label: "系统配置" }, { label: "编码规则配置" }]}
      />

      {/* 编码结构预览 */}
      <div className="card p-6 mb-6 bg-gradient-to-br from-brand-mist/60 to-transparent">
        <div className="flex items-center gap-2 mb-4">
          <Hash className="w-4 h-4 text-brand-tech" />
          <h3 className="text-sm font-semibold text-brand-deep">编码结构预览</h3>
          <span className="ml-auto text-xs text-slate-400">
            示例：
            <span className="font-mono font-semibold text-brand-tech ml-1">
              {CODING_RULE.example}
            </span>
          </span>
        </div>
        <div className="flex items-center justify-center gap-1 py-4">
          {exampleSegments.map((seg, i) => (
            <div key={i} className="flex items-center gap-1">
              {i > 0 && <span className="text-2xl font-bold text-slate-300">-</span>}
              <span
                className="px-3 py-2 rounded-md text-2xl font-bold font-mono"
                style={{
                  color: SEGMENT_COLORS[i],
                  background: `${SEGMENT_COLORS[i]}12`,
                  border: `1px solid ${SEGMENT_COLORS[i]}30`,
                }}
              >
                {seg}
              </span>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-center gap-6 flex-wrap mt-2">
          {CODING_RULE.segments.map((seg, i) => (
            <div key={seg.name} className="flex items-center gap-1.5">
              <span
                className="w-3 h-3 rounded-sm"
                style={{ background: SEGMENT_COLORS[i] }}
              />
              <span className="text-xs text-slate-500">{seg.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 编码段构成 */}
      <div className="card p-5 mb-6">
        <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <Code2 className="w-4 h-4 text-brand-tech" />
            <h3 className="text-sm font-semibold text-brand-deep">编码段构成</h3>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="text-slate-400">
              固定前缀：
              <span className="font-mono font-semibold text-brand-tech ml-1">
                {CODING_RULE.prefix}
              </span>
            </span>
            <span className="text-slate-400">
              总长度：
              <span className="font-mono font-semibold text-brand-tech ml-1">
                {totalLength} 位
              </span>
              （含分隔符）
            </span>
          </div>
        </div>
        <div className="flex items-stretch gap-2 flex-wrap">
          {CODING_RULE.segments.map((seg, i) => (
            <SegmentCard
              key={seg.name}
              segment={seg}
              color={SEGMENT_COLORS[i]}
              isLast={i === CODING_RULE.segments.length - 1}
            />
          ))}
        </div>
      </div>

      {/* 编码示例 */}
      <div className="card p-5 mb-6">
        <div className="flex items-center gap-2 mb-4">
          <FileText className="w-4 h-4 text-brand-tech" />
          <h3 className="text-sm font-semibold text-brand-deep">编码示例</h3>
          <span className="ml-auto text-xs text-slate-400">
            品牌类型码：P 产品 / S 服务 / T 技术 / C 文化
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-100 text-xs text-slate-400">
                <th className="px-4 py-2 text-left font-medium">品牌类型</th>
                <th className="px-4 py-2 text-left font-medium">资产编号</th>
                <th className="px-4 py-2 text-left font-medium">说明</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {examples.map((ex) => (
                <ExampleRow
                  key={ex.code}
                  code={ex.code}
                  type={ex.type}
                  desc={ex.desc}
                />
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 底部操作与说明 */}
      <div className="card p-4 flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-start gap-2 flex-1 min-w-[260px]">
          <Info className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
          <p className="text-xs text-amber-800 leading-relaxed">
            编码规则一旦生效，已生成编号不受影响，新入库资产按新规则生成。每个品牌类型对应唯一字母码（P/S/T/C），年度流水号在各自类型内独立递增。
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button className="btn btn-ghost">
            <RotateCcw className="w-4 h-4" />
            重置
          </button>
          <button className="btn btn-primary">
            <Save className="w-4 h-4" />
            保存规则
          </button>
        </div>
      </div>
    </div>
  );
}
