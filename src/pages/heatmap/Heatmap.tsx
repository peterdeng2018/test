import { useState, useEffect } from "react";
import * as echarts from "echarts";
import {
  Map as MapIcon,
  Layers,
  TrendingUp,
  Award,
  ChevronRight,
  Info,
  Building2,
} from "lucide-react";
import EChart from "@/components/charts/EChart";
import PageHeader from "@/components/ui/PageHeader";
import { LevelBadge } from "@/components/ui/Badge";
import { HEATMAP_DATA, HEAT_COLORS, type HeatmapView } from "@/mock/heatmap";
import type { EChartsOption } from "echarts";

export default function Heatmap() {
  const [view, setView] = useState<HeatmapView>("数量");
  const [selectedProvince, setSelectedProvince] = useState(HEATMAP_DATA[0]);
  const [mapLoaded, setMapLoaded] = useState(false);

  // 加载中国地图 GeoJSON
  useEffect(() => {
    if (echarts.getMap("china")) {
      setMapLoaded(true);
      return;
    }
    fetch("https://geo.datav.aliyun.com/areas_v3/bound/100000_full.json")
      .then((res) => res.json())
      .then((geo) => {
        echarts.registerMap("china", geo);
        setMapLoaded(true);
      })
      .catch(() => {
        // 加载失败，使用 fallback
        setMapLoaded(false);
      });
  }, []);

  // 根据视图获取数值
  const getValue = (p: typeof HEATMAP_DATA[0]) => {
    if (view === "数量") return p.assetCount;
    if (view === "等级") return p.highGradeCount;
    return p.marketCoverage;
  };

  const maxValue = Math.max(...HEATMAP_DATA.map(getValue));

  // 地图配置
  const mapOption: EChartsOption = {
    tooltip: {
      trigger: "item",
      backgroundColor: "rgba(10, 37, 64, 0.92)",
      borderWidth: 0,
      textStyle: { color: "#fff", fontSize: 12 },
      formatter: (params: any) => {
        const data = HEATMAP_DATA.find((d) => d.name === params.name);
        if (!data) return params.name;
        return `
          <div style="font-weight:600;margin-bottom:4px">${data.name}</div>
          <div style="font-size:11px;opacity:0.9">资产数量：${data.assetCount} 个</div>
          <div style="font-size:11px;opacity:0.9">高等级资产：${data.highGradeCount} 个</div>
          <div style="font-size:11px;opacity:0.9">市场覆盖：${data.marketCoverage}%</div>
        `;
      },
    },
    visualMap: {
      min: 0,
      max: maxValue,
      left: 20,
      bottom: 20,
      text: ["高", "低"],
      textStyle: { color: "#64748B", fontSize: 11 },
      calculable: true,
      inRange: { color: HEAT_COLORS },
      itemHeight: 120,
    },
    geo: {
      map: "china",
      roam: true,
      zoom: 1.2,
      label: { show: false },
      emphasis: {
        label: { show: true, color: "#0A2540", fontSize: 11 },
        itemStyle: { areaColor: "#F5A623", shadowBlur: 10, shadowColor: "rgba(245,166,35,0.4)" },
      },
      itemStyle: {
        areaColor: "#EAF2FB",
        borderColor: "#CBD5E1",
        borderWidth: 0.5,
      },
    },
    series: [
      {
        type: "map",
        map: "china",
        geoIndex: 0,
        data: HEATMAP_DATA.map((d) => ({
          name: d.name,
          value: getValue(d),
        })),
      },
    ],
  };

  // 各省份 TOP 排名数据
  const ranked = [...HEATMAP_DATA].sort((a, b) => getValue(b) - getValue(a));

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="品牌影响热力地图"
        description="基于地理空间维度呈现中广核品牌资产全国布局与影响力强弱"
        breadcrumb={[{ label: "可视化分析" }, { label: "热力地图" }]}
        actions={
          <div className="flex items-center gap-1 bg-slate-100 rounded-md p-0.5">
            {(["数量", "等级", "市场覆盖"] as HeatmapView[]).map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`px-3 py-1.5 text-xs rounded transition-colors flex items-center gap-1 ${
                  view === v
                    ? "bg-white text-brand-tech shadow-sm font-medium"
                    : "text-slate-500 hover:text-brand-deep"
                }`}
              >
                {v === "数量" && <MapIcon className="w-3.5 h-3.5" />}
                {v === "等级" && <Award className="w-3.5 h-3.5" />}
                {v === "市场覆盖" && <TrendingUp className="w-3.5 h-3.5" />}
                {v}热力
              </button>
            ))}
          </div>
        }
      />

      <div className="grid grid-cols-12 gap-4">
        {/* 地图主体 */}
        <div className="col-span-8">
          <div className="card p-5 relative">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-brand-deep">
                全国品牌资产{view}分布
              </h3>
              <span className="text-xs text-slate-400 flex items-center gap-1">
                <Info className="w-3.5 h-3.5" />
                {mapLoaded ? "支持缩放与拖拽，点击省份查看详情" : "正在加载地图数据..."}
              </span>
            </div>
            <div style={{ height: 560 }}>
              {mapLoaded ? (
                <EChart option={mapOption} />
              ) : (
                <ProvinceGridView
                  data={HEATMAP_DATA}
                  getValue={getValue}
                  max={maxValue}
                  onSelect={setSelectedProvince}
                  selected={selectedProvince}
                />
              )}
            </div>
            {/* 色阶图例 */}
            <div className="flex items-center gap-2 mt-2 px-4">
              <span className="text-xs text-slate-400">少</span>
              <div className="flex-1 h-2 rounded-full" style={{ background: `linear-gradient(to right, ${HEAT_COLORS.join(",")})` }} />
              <span className="text-xs text-slate-400">多</span>
              <span className="text-xs text-slate-400 ml-2">当前视图：{view}</span>
            </div>
          </div>
        </div>

        {/* 右侧：省份排名 + 详情 */}
        <div className="col-span-4 space-y-4">
          {/* 选中省份详情 */}
          <div className="card p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-brand-deep flex items-center gap-2">
                <Building2 className="w-4 h-4 text-brand-tech" />
                {selectedProvince.name}
              </h3>
              <span className="text-xs text-slate-400 font-mono">{selectedProvince.code}</span>
            </div>
            <div className="grid grid-cols-3 gap-2 mb-4">
              <div className="bg-brand-mist/50 rounded-md p-2.5 text-center">
                <div className="text-xl font-bold font-mono text-brand-tech">
                  {selectedProvince.assetCount}
                </div>
                <div className="text-[10px] text-slate-500">资产总数</div>
              </div>
              <div className="bg-red-50 rounded-md p-2.5 text-center">
                <div className="text-xl font-bold font-mono text-red-600">
                  {selectedProvince.highGradeCount}
                </div>
                <div className="text-[10px] text-slate-500">高等级数</div>
              </div>
              <div className="bg-emerald-50 rounded-md p-2.5 text-center">
                <div className="text-xl font-bold font-mono text-emerald-600">
                  {selectedProvince.marketCoverage}%
                </div>
                <div className="text-[10px] text-slate-500">市场覆盖</div>
              </div>
            </div>

            {/* 代表资产 */}
            <div className="mb-3">
              <div className="text-xs text-slate-400 mb-2">代表品牌资产</div>
              <div className="space-y-1.5">
                {selectedProvince.topAssets.map((a, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-tech" />
                    <span className="text-brand-deep">{a}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 城市分布 */}
            {selectedProvince.cities && (
              <div>
                <div className="text-xs text-slate-400 mb-2">城市分布</div>
                <div className="space-y-1.5">
                  {selectedProvince.cities.map((c) => (
                    <div key={c.name} className="flex items-center gap-2">
                      <span className="text-xs text-slate-500 w-16">{c.name}</span>
                      <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-brand-light to-brand-tech rounded-full"
                          style={{ width: `${(c.count / selectedProvince.assetCount) * 100}%` }}
                        />
                      </div>
                      <span className="text-xs font-mono text-brand-tech w-4 text-right">{c.count}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 省份排名 */}
          <div className="card p-5">
            <h3 className="text-sm font-semibold text-brand-deep mb-3 flex items-center gap-2">
              <Layers className="w-4 h-4 text-accent" />
              {view}排名 TOP12
            </h3>
            <div className="space-y-1">
              {ranked.map((p, idx) => (
                <button
                  key={p.name}
                  onClick={() => setSelectedProvince(p)}
                  className={`w-full flex items-center gap-2.5 p-2 rounded-md transition-colors text-left ${
                    selectedProvince.name === p.name
                      ? "bg-brand-mist"
                      : "hover:bg-slate-50"
                  }`}
                >
                  <span className={`w-5 text-xs font-bold text-center ${
                    idx < 3 ? "text-amber-500" : "text-slate-400"
                  }`}>
                    {idx + 1}
                  </span>
                  <span className="text-sm text-brand-deep flex-1">{p.name}</span>
                  <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${(getValue(p) / maxValue) * 100}%`,
                        background: idx < 3 ? "#F5A623" : "#1E5AA8",
                      }}
                    />
                  </div>
                  <span className="text-xs font-mono font-semibold text-brand-tech w-8 text-right">
                    {getValue(p)}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 省份网格视图（地图加载失败的 fallback）
function ProvinceGridView({
  data,
  getValue,
  max,
  onSelect,
  selected,
}: {
  data: typeof HEATMAP_DATA;
  getValue: (p: typeof HEATMAP_DATA[0]) => number;
  max: number;
  onSelect: (p: typeof HEATMAP_DATA[0]) => void;
  selected: typeof HEATMAP_DATA[0];
}) {
  const getColor = (val: number) => {
    const ratio = val / max;
    if (ratio > 0.8) return HEAT_COLORS[5];
    if (ratio > 0.6) return HEAT_COLORS[4];
    if (ratio > 0.4) return HEAT_COLORS[3];
    if (ratio > 0.2) return HEAT_COLORS[2];
    if (ratio > 0.05) return HEAT_COLORS[1];
    return HEAT_COLORS[0];
  };

  return (
    <div className="h-full flex flex-col items-center justify-center">
      <div className="grid grid-cols-4 gap-3 max-w-2xl">
        {data.map((p) => {
          const val = getValue(p);
          const color = getColor(val);
          const isSelected = selected.name === p.name;
          return (
            <button
              key={p.name}
              onClick={() => onSelect(p)}
              className={`relative rounded-lg p-4 text-center transition-all hover:scale-105 ${
                isSelected ? "ring-2 ring-brand-tech ring-offset-2" : ""
              }`}
              style={{ background: color, minHeight: 90 }}
            >
              <div className="text-sm font-bold text-brand-deep">{p.name}</div>
              <div className="text-2xl font-bold font-mono mt-1" style={{ color: val > max * 0.4 ? "#fff" : "#0A2540" }}>
                {val}
              </div>
              <div className="text-[10px] mt-0.5" style={{ color: val > max * 0.4 ? "rgba(255,255,255,0.8)" : "#64748B" }}>
                个资产
              </div>
            </button>
          );
        })}
      </div>
      <div className="text-xs text-slate-400 mt-4 flex items-center gap-1">
        <Info className="w-3.5 h-3.5" />
        地图数据加载中，当前为省份网格视图
      </div>
    </div>
  );
}
