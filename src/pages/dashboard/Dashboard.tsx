import {
  Boxes,
  TrendingUp,
  TrendingDown,
  FileCheck2,
  Target,
  Clock,
  Activity,
  ClipboardCheck,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import EChart from "@/components/charts/EChart";
import PageHeader from "@/components/ui/PageHeader";
import { LevelBadge } from "@/components/ui/Badge";
import {
  DASHBOARD_KPI,
  LEVEL_DISTRIBUTION,
  TYPE_DISTRIBUTION,
  UNIT_DISTRIBUTION,
  DOMAIN_DISTRIBUTION,
  MONTHLY_TREND,
  INVENTORY_KPI,
  CULTIVATION_STATS,
} from "@/mock/dashboard";
import { ASSETS } from "@/mock/assets";
import { LEVEL_CONFIG } from "@/mock/config";
import { formatMoney } from "@/utils/format";
import type { EChartsOption } from "echarts";

// KPI 指标卡片
function KpiCard({
  title,
  value,
  unit,
  icon: Icon,
  trend,
  trendUp,
  color,
  sub,
}: {
  title: string;
  value: string | number;
  unit?: string;
  icon: React.ElementType;
  trend?: string;
  trendUp?: boolean;
  color: string;
  sub?: string;
}) {
  return (
    <div className="card card-hover p-5 relative overflow-hidden group">
      <div
        className="absolute top-0 right-0 w-24 h-24 rounded-full opacity-10 blur-2xl transition-all group-hover:opacity-20"
        style={{ background: color }}
      />
      <div className="relative">
        <div className="flex items-center justify-between mb-3">
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center"
            style={{ background: `${color}15`, color }}
          >
            <Icon className="w-5 h-5" />
          </div>
          {trend && (
            <div
              className={`flex items-center gap-0.5 text-xs font-medium ${
                trendUp ? "text-emerald-600" : "text-red-500"
              }`}
            >
              {trendUp ? (
                <ArrowUpRight className="w-3.5 h-3.5" />
              ) : (
                <ArrowDownRight className="w-3.5 h-3.5" />
              )}
              {trend}
            </div>
          )}
        </div>
        <div className="text-xs text-slate-500 mb-1">{title}</div>
        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-bold text-brand-deep font-mono">
            {value}
          </span>
          {unit && <span className="text-sm text-slate-400">{unit}</span>}
        </div>
        {sub && <div className="text-[11px] text-slate-400 mt-1">{sub}</div>}
      </div>
    </div>
  );
}

export default function Dashboard() {
  // 单位分布柱状图
  const unitBarOption: EChartsOption = {
    grid: { left: 10, right: 20, top: 20, bottom: 10, containLabel: true },
    tooltip: {
      trigger: "axis",
      axisPointer: { type: "shadow" },
      backgroundColor: "rgba(10, 37, 64, 0.92)",
      borderWidth: 0,
      textStyle: { color: "#fff", fontSize: 12 },
    },
    xAxis: {
      type: "value",
      splitLine: { lineStyle: { color: "#F1F5F9" } },
      axisLabel: { color: "#94A3B8", fontSize: 11 },
    },
    yAxis: {
      type: "category",
      data: UNIT_DISTRIBUTION.map((u) => u.name.replace("中广核", "").replace("有限公司", "")),
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: { color: "#475569", fontSize: 11 },
    },
    series: [
      {
        type: "bar",
        data: UNIT_DISTRIBUTION.map((u) => u.value),
        barWidth: 14,
        itemStyle: {
          borderRadius: [0, 4, 4, 0],
          color: {
            type: "linear",
            x: 0,
            y: 0,
            x2: 1,
            y2: 0,
            colorStops: [
              { offset: 0, color: "#3B82F6" },
              { offset: 1, color: "#1E5AA8" },
            ],
          },
        },
        label: {
          show: true,
          position: "right",
          color: "#1E5AA8",
          fontSize: 11,
          fontWeight: 600,
        },
      },
    ],
  };

  // 等级分布环形图
  const levelPieOption: EChartsOption = {
    tooltip: {
      trigger: "item",
      backgroundColor: "rgba(10, 37, 64, 0.92)",
      borderWidth: 0,
      textStyle: { color: "#fff", fontSize: 12 },
      formatter: "{b}: {c} 个 ({d}%)",
    },
    legend: {
      bottom: 0,
      icon: "circle",
      itemWidth: 8,
      itemHeight: 8,
      textStyle: { color: "#64748B", fontSize: 11 },
    },
    series: [
      {
        type: "pie",
        radius: ["48%", "72%"],
        center: ["50%", "42%"],
        avoidLabelOverlap: false,
        itemStyle: { borderRadius: 6, borderColor: "#fff", borderWidth: 2 },
        label: {
          show: true,
          position: "center",
          formatter: "{c|30}\n{a|在库资产}",
          rich: {
            c: { fontSize: 28, fontWeight: 700, color: "#0A2540", lineHeight: 36 },
            a: { fontSize: 11, color: "#94A3B8" },
          },
        },
        emphasis: {
          label: { show: false },
          scaleSize: 6,
        },
        data: LEVEL_DISTRIBUTION.map((d) => ({
          name: d.name,
          value: d.value,
          itemStyle: { color: d.color },
        })),
      },
    ],
  };

  // 月度趋势折线图
  const trendLineOption: EChartsOption = {
    grid: { left: 10, right: 20, top: 30, bottom: 10, containLabel: true },
    tooltip: {
      trigger: "axis",
      backgroundColor: "rgba(10, 37, 64, 0.92)",
      borderWidth: 0,
      textStyle: { color: "#fff", fontSize: 12 },
    },
    legend: {
      top: 0,
      right: 0,
      icon: "roundRect",
      itemWidth: 12,
      itemHeight: 4,
      textStyle: { color: "#64748B", fontSize: 11 },
    },
    xAxis: {
      type: "category",
      boundaryGap: false,
      data: MONTHLY_TREND.map((d) => d.month.slice(5)),
      axisLine: { lineStyle: { color: "#E2E8F0" } },
      axisLabel: { color: "#94A3B8", fontSize: 11 },
    },
    yAxis: {
      type: "value",
      splitLine: { lineStyle: { color: "#F1F5F9" } },
      axisLabel: { color: "#94A3B8", fontSize: 11 },
    },
    series: [
      {
        name: "新增资产",
        type: "line",
        smooth: true,
        symbol: "circle",
        symbolSize: 6,
        data: MONTHLY_TREND.map((d) => d.newAdd),
        lineStyle: { width: 2.5, color: "#1E5AA8" },
        itemStyle: { color: "#1E5AA8" },
        areaStyle: {
          color: {
            type: "linear",
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: "rgba(30, 90, 168, 0.25)" },
              { offset: 1, color: "rgba(30, 90, 168, 0)" },
            ],
          },
        },
      },
      {
        name: "退出资产",
        type: "line",
        smooth: true,
        symbol: "circle",
        symbolSize: 6,
        data: MONTHLY_TREND.map((d) => d.exit),
        lineStyle: { width: 2.5, color: "#F5A623" },
        itemStyle: { color: "#F5A623" },
      },
      {
        name: "评级调整",
        type: "line",
        smooth: true,
        symbol: "circle",
        symbolSize: 6,
        data: MONTHLY_TREND.map((d) => d.levelChange),
        lineStyle: { width: 2.5, color: "#00B8A9" },
        itemStyle: { color: "#00B8A9" },
      },
    ],
  };

  // 品牌类型分布
  const typePieOption: EChartsOption = {
    tooltip: {
      trigger: "item",
      backgroundColor: "rgba(10, 37, 64, 0.92)",
      borderWidth: 0,
      textStyle: { color: "#fff", fontSize: 12 },
    },
    legend: {
      bottom: 0,
      icon: "circle",
      itemWidth: 8,
      itemHeight: 8,
      textStyle: { color: "#64748B", fontSize: 11 },
    },
    series: [
      {
        type: "pie",
        radius: ["40%", "68%"],
        center: ["50%", "42%"],
        roseType: "radius",
        itemStyle: { borderRadius: 5, borderColor: "#fff", borderWidth: 2 },
        label: { show: false },
        data: TYPE_DISTRIBUTION.map((d) => ({
          name: d.name,
          value: d.value,
          itemStyle: { color: d.color },
        })),
      },
    ],
  };

  // 领域分布横向柱状
  const domainBarOption: EChartsOption = {
    grid: { left: 10, right: 30, top: 10, bottom: 10, containLabel: true },
    tooltip: {
      trigger: "axis",
      axisPointer: { type: "shadow" },
      backgroundColor: "rgba(10, 37, 64, 0.92)",
      borderWidth: 0,
      textStyle: { color: "#fff", fontSize: 12 },
    },
    xAxis: {
      type: "value",
      splitLine: { lineStyle: { color: "#F1F5F9" } },
      axisLabel: { color: "#94A3B8", fontSize: 11 },
    },
    yAxis: {
      type: "category",
      data: DOMAIN_DISTRIBUTION.map((d) => d.name).reverse(),
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: { color: "#475569", fontSize: 11 },
    },
    series: [
      {
        type: "bar",
        data: DOMAIN_DISTRIBUTION.map((d) => d.value).reverse(),
        barWidth: 12,
        itemStyle: {
          borderRadius: [0, 4, 4, 0],
          color: {
            type: "linear",
            x: 0,
            y: 0,
            x2: 1,
            y2: 0,
            colorStops: [
              { offset: 0, color: "#5EEAD4" },
              { offset: 1, color: "#00B8A9" },
            ],
          },
        },
        label: {
          show: true,
          position: "right",
          color: "#0F766E",
          fontSize: 11,
          fontWeight: 600,
        },
      },
    ],
  };

  // 高价值资产 TOP5
  const topAssets = [...ASSETS]
    .filter((a) => a.status === "在库正常")
    .sort((a, b) => b.avgSales - a.avgSales)
    .slice(0, 5);

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="品牌资产数字看板"
        description="一站式掌握集团品牌资产总量、结构、趋势与运营效率"
        actions={
          <div className="flex items-center gap-2">
            <select className="input w-auto text-sm py-1.5">
              <option>全集团</option>
              <option>大亚湾核电运营公司</option>
              <option>中广核工程有限公司</option>
            </select>
            <select className="input w-auto text-sm py-1.5">
              <option>2026年度</option>
              <option>2025年度</option>
            </select>
          </div>
        }
      />

      {/* KPI 指标卡片区 */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <KpiCard
          title="品牌资产总量"
          value={DASHBOARD_KPI.totalAssets}
          unit="个"
          icon={Boxes}
          trend="+7.1%"
          trendUp
          color="#1E5AA8"
          sub={`在库 ${DASHBOARD_KPI.activeAssets} · 历史退出 ${DASHBOARD_KPI.exitedAssets}`}
        />
        <KpiCard
          title="本年新增资产"
          value={DASHBOARD_KPI.newThisYear}
          unit="个"
          icon={TrendingUp}
          trend="+22.4%"
          trendUp
          color="#00B8A9"
          sub="较去年同期增长显著"
        />
        <KpiCard
          title="培育入库转化率"
          value={`${DASHBOARD_KPI.conversionRate}%`}
          icon={Target}
          trend="-3.2%"
          trendUp={false}
          color="#F5A623"
          sub={`申报 ${CULTIVATION_STATS.total} · 入库 ${CULTIVATION_STATS.completed}`}
        />
        <KpiCard
          title="平均审批周期"
          value={DASHBOARD_KPI.avgApprovalDays}
          unit="天"
          icon={Clock}
          trend="-1.8天"
          trendUp
          color="#7C3AED"
          sub="较上季度提速"
        />
      </div>

      {/* 图表区 第一行 */}
      <div className="grid grid-cols-12 gap-4 mb-6">
        {/* 单位分布 */}
        <div className="card p-5 col-span-7">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-brand-deep">单位资产分布 TOP8</h3>
            <span className="text-xs text-slate-400">按归属单位统计</span>
          </div>
          <div style={{ height: 280 }}>
            <EChart option={unitBarOption} />
          </div>
        </div>
        {/* 等级分布 */}
        <div className="card p-5 col-span-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-brand-deep">资产等级结构</h3>
            <span className="text-xs text-slate-400">A1 - C 级分布</span>
          </div>
          <div style={{ height: 280 }}>
            <EChart option={levelPieOption} />
          </div>
        </div>
      </div>

      {/* 图表区 第二行 */}
      <div className="grid grid-cols-12 gap-4 mb-6">
        {/* 月度趋势 */}
        <div className="card p-5 col-span-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-brand-deep">近12个月运营趋势</h3>
            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-400">新增 / 退出 / 评级调整</span>
            </div>
          </div>
          <div style={{ height: 280 }}>
            <EChart option={trendLineOption} />
          </div>
        </div>
        {/* 类型分布 */}
        <div className="card p-5 col-span-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-brand-deep">品牌类型分布</h3>
          </div>
          <div style={{ height: 280 }}>
            <EChart option={typePieOption} />
          </div>
        </div>
      </div>

      {/* 图表区 第三行 */}
      <div className="grid grid-cols-12 gap-4">
        {/* 领域分布 */}
        <div className="card p-5 col-span-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-brand-deep">产业领域分布</h3>
            <span className="text-xs text-slate-400">按所属集团领域</span>
          </div>
          <div style={{ height: 280 }}>
            <EChart option={domainBarOption} />
          </div>
        </div>

        {/* 高价值资产 TOP5 */}
        <div className="card p-5 col-span-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-brand-deep">高价值资产 TOP5</h3>
            <span className="text-xs text-slate-400">按年平均销售额</span>
          </div>
          <div className="space-y-2.5">
            {topAssets.map((asset, idx) => (
              <div
                key={asset.id}
                className="flex items-center gap-3 p-2.5 rounded-md hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <div
                  className={`w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold shrink-0 ${
                    idx === 0
                      ? "bg-amber-100 text-amber-700"
                      : idx === 1
                      ? "bg-slate-200 text-slate-600"
                      : idx === 2
                      ? "bg-orange-100 text-orange-700"
                      : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {idx + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-brand-deep truncate">
                    {asset.name}
                  </div>
                  <div className="text-[11px] text-slate-400">{asset.unit}</div>
                </div>
                <LevelBadge level={asset.level} />
                <div className="text-sm font-mono font-semibold text-brand-tech shrink-0">
                  {formatMoney(asset.avgSales)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 盘点运营 + 培育效率 */}
        <div className="col-span-3 space-y-4">
          <div className="card p-5">
            <div className="flex items-center gap-2 mb-3">
              <ClipboardCheck className="w-4 h-4 text-brand-tech" />
              <h3 className="text-sm font-semibold text-brand-deep">盘点运营</h3>
            </div>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-500">年度完成率</span>
                  <span className="font-mono font-semibold text-brand-deep">
                    {INVENTORY_KPI.yearlyCompleteRate}%
                  </span>
                </div>
                <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-brand-tech rounded-full"
                    style={{ width: `${INVENTORY_KPI.yearlyCompleteRate}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-500">账实相符率</span>
                  <span className="font-mono font-semibold text-emerald-600">
                    {INVENTORY_KPI.matchRate}%
                  </span>
                </div>
                <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 rounded-full"
                    style={{ width: `${INVENTORY_KPI.matchRate}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-500">差异整改率</span>
                  <span className="font-mono font-semibold text-amber-600">
                    {INVENTORY_KPI.diffResolveRate}%
                  </span>
                </div>
                <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-amber-500 rounded-full"
                    style={{ width: `${INVENTORY_KPI.diffResolveRate}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="card p-5">
            <div className="flex items-center gap-2 mb-3">
              <Activity className="w-4 h-4 text-accent" />
              <h3 className="text-sm font-semibold text-brand-deep">培育效率</h3>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="text-2xl font-bold font-mono text-brand-deep">
                  {CULTIVATION_STATS.total}
                </div>
                <div className="text-[11px] text-slate-400">申报总数</div>
              </div>
              <div>
                <div className="text-2xl font-bold font-mono text-emerald-600">
                  {CULTIVATION_STATS.completed}
                </div>
                <div className="text-[11px] text-slate-400">已入库</div>
              </div>
              <div>
                <div className="text-2xl font-bold font-mono text-amber-600">
                  {CULTIVATION_STATS.inProgress}
                </div>
                <div className="text-[11px] text-slate-400">进行中</div>
              </div>
              <div>
                <div className="text-2xl font-bold font-mono text-brand-tech">
                  {CULTIVATION_STATS.avgDays}
                </div>
                <div className="text-[11px] text-slate-400">平均天数</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 等级说明 */}
      <div className="card p-4 mt-6 bg-gradient-to-r from-brand-mist to-transparent border-brand-tech/10">
        <div className="flex items-center gap-6 flex-wrap">
          <span className="text-xs font-semibold text-brand-deep">评级说明：</span>
          {Object.entries(LEVEL_CONFIG).map(([level, cfg]) => (
            <div key={level} className="flex items-center gap-1.5">
              <span
                className="badge border font-mono font-semibold"
                style={{ color: cfg.color, borderColor: `${cfg.color}40`, background: `${cfg.color}10` }}
              >
                {level}
              </span>
              <span className="text-xs text-slate-500">{cfg.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
