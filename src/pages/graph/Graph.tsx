import { useRef, useEffect, useState, useMemo } from "react";
import * as d3 from "d3";
import {
  Share2,
  Search,
  Package,
  Building2,
  Layers,
  Cpu,
  Users,
  ZoomIn,
  ZoomOut,
  Maximize2,
  RefreshCw,
  Info,
} from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { GRAPH_NODES, GRAPH_LINKS, NODE_TYPE_CONFIG } from "@/mock/graph";
import type { GraphNode, GraphLink } from "@/types";

interface SimNode extends GraphNode, d3.SimulationNodeDatum {}
interface SimLink extends d3.SimulationLinkDatum<SimNode> {
  type: string;
}

export default function Graph() {
  const svgRef = useRef<SVGSVGElement>(null);
  const [search, setSearch] = useState("");
  const [selectedNode, setSelectedNode] = useState<GraphNode | null>(null);
  const [filterTypes, setFilterTypes] = useState<Set<string>>(new Set(["asset", "org", "domain", "tech", "customer"]));
  const [nodeCount, setNodeCount] = useState(GRAPH_NODES.length);

  // 过滤节点与边
  const { nodes, links } = useMemo(() => {
    const filteredNodes = GRAPH_NODES.filter((n) => filterTypes.has(n.type));
    const nodeIds = new Set(filteredNodes.map((n) => n.id));
    const filteredLinks = GRAPH_LINKS.filter(
      (l) => nodeIds.has(l.source) && nodeIds.has(l.target)
    );
    return { nodes: filteredNodes, links: filteredLinks };
  }, [filterTypes]);

  useEffect(() => {
    if (!svgRef.current || nodes.length === 0) return;
    setNodeCount(nodes.length);

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const width = svgRef.current.clientWidth;
    const height = svgRef.current.clientHeight;

    // 缩放容器
    const g = svg.append("g");

    // 缩放行为
    const zoom = d3
      .zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.3, 3])
      .on("zoom", (event) => {
        g.attr("transform", event.transform.toString());
      });
    svg.call(zoom);

    // 箭头定义
    const defs = svg.append("defs");
    Object.entries(NODE_TYPE_CONFIG).forEach(([key, cfg]) => {
      defs
        .append("marker")
        .attr("id", `arrow-${key}`)
        .attr("viewBox", "0 -5 10 10")
        .attr("refX", 24)
        .attr("refY", 0)
        .attr("markerWidth", 6)
        .attr("markerHeight", 6)
        .attr("orient", "auto")
        .append("path")
        .attr("d", "M0,-5L10,0L0,5")
        .attr("fill", cfg.color);
    });

    // 力导向模拟
    const simNodes: SimNode[] = nodes.map((n) => ({ ...n }));
    const simLinks: SimLink[] = links.map((l) => ({
      ...l,
      source: l.source,
      target: l.target,
    })) as any;

    const simulation = d3
      .forceSimulation(simNodes)
      .force(
        "link",
        d3
          .forceLink<SimNode, SimLink>(simLinks)
          .id((d) => d.id)
          .distance((d) => (d.type === "市场协同" ? 140 : 90))
          .strength(0.6)
      )
      .force("charge", d3.forceManyBody().strength(-380))
      .force("center", d3.forceCenter(width / 2, height / 2))
      .force("collide", d3.forceCollide().radius(38));

    // 关系线
    const link = g
      .append("g")
      .selectAll("line")
      .data(simLinks)
      .enter()
      .append("line")
      .attr("stroke", (d) => NODE_TYPE_CONFIG[(d.source as SimNode).type]?.color || "#CBD5E1")
      .attr("stroke-opacity", 0.3)
      .attr("stroke-width", 1.2)
      .attr("marker-end", (d) => `url(#arrow-${(d.source as SimNode).type})`);

    // 关系标签
    const linkLabel = g
      .append("g")
      .selectAll("text")
      .data(simLinks)
      .enter()
      .append("text")
      .attr("font-size", 9)
      .attr("fill", "#94A3B8")
      .attr("text-anchor", "middle")
      .attr("opacity", 0.6)
      .text((d) => d.type);

    // 节点组
    const node = g
      .append("g")
      .selectAll<SVGGElement, SimNode>("g")
      .data(simNodes)
      .enter()
      .append("g")
      .attr("cursor", "pointer")
      .call(
        d3
          .drag<SVGGElement, SimNode>()
          .on("start", (event, d) => {
            if (!event.active) simulation.alphaTarget(0.3).restart();
            d.fx = d.x;
            d.fy = d.y;
          })
          .on("drag", (event, d) => {
            d.fx = event.x;
            d.fy = event.y;
          })
          .on("end", (event, d) => {
            if (!event.active) simulation.alphaTarget(0);
            d.fx = null;
            d.fy = null;
          })
      );

    // 节点圆圈
    node
      .append("circle")
      .attr("r", (d) => (d.type === "asset" ? 16 : 12))
      .attr("fill", (d) => NODE_TYPE_CONFIG[d.type].color)
      .attr("stroke", "#fff")
      .attr("stroke-width", 2)
      .attr("opacity", 0.9);

    // 节点标签
    node
      .append("text")
      .attr("dy", (d) => (d.type === "asset" ? 30 : 24))
      .attr("text-anchor", "middle")
      .attr("font-size", (d) => (d.type === "asset" ? 11 : 10))
      .attr("font-weight", (d) => (d.type === "asset" ? 600 : 400))
      .attr("fill", "#334155")
      .text((d) => d.label.length > 10 ? d.label.slice(0, 9) + "…" : d.label);

    // 点击事件
    node.on("click", (_event, d) => {
      setSelectedNode(d);
    });

    // 高亮搜索
    if (search) {
      node.attr("opacity", (d) =>
        d.label.includes(search) || d.id.includes(search) ? 1 : 0.2
      );
      link.attr("opacity", 0.1);
    }

    // tick 更新
    simulation.on("tick", () => {
      link
        .attr("x1", (d) => (d.source as SimNode).x!)
        .attr("y1", (d) => (d.source as SimNode).y!)
        .attr("x2", (d) => (d.target as SimNode).x!)
        .attr("y2", (d) => (d.target as SimNode).y!);

      linkLabel
        .attr("x", (d) => ((d.source as SimNode).x! + (d.target as SimNode).x!) / 2)
        .attr("y", (d) => ((d.source as SimNode).y! + (d.target as SimNode).y!) / 2);

      node.attr("transform", (d) => `translate(${d.x},${d.y})`);
    });

    return () => {
      simulation.stop();
    };
  }, [nodes, links, search]);

  const toggleType = (type: string) => {
    const next = new Set(filterTypes);
    if (next.has(type)) next.delete(type);
    else next.add(type);
    setFilterTypes(next);
  };

  // 缩放控制
  const handleZoom = (action: "in" | "out" | "reset") => {
    if (!svgRef.current) return;
    const svg = d3.select(svgRef.current);
    if (action === "reset") {
      svg.transition().duration(500).call(d3.zoom().transform as any, d3.zoomIdentity);
    } else {
      const scale = action === "in" ? 1.3 : 0.7;
      svg.transition().duration(300).call(d3.zoom().scaleBy as any, scale);
    }
  };

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="品牌关联图谱"
        description="呈现品牌资产与组织、领域、技术、客户的关联关系，挖掘品牌协同价值"
        breadcrumb={[{ label: "可视化分析" }, { label: "关联图谱" }]}
        actions={
          <button className="btn-secondary" onClick={() => handleZoom("reset")}>
            <RefreshCw className="w-4 h-4" /> 重置布局
          </button>
        }
      />

      <div className="grid grid-cols-12 gap-4">
        {/* 图谱主体 */}
        <div className="col-span-9">
          <div className="card p-0 overflow-hidden relative">
            {/* 工具栏 */}
            <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between">
              <div className="relative w-72">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="搜索节点名称..."
                  className="input pl-9 py-1.5 text-sm shadow-sm"
                />
              </div>
              <div className="flex items-center gap-1 bg-white rounded-md shadow-sm p-0.5">
                <button onClick={() => handleZoom("in")} className="p-1.5 hover:bg-slate-100 rounded text-slate-500">
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button onClick={() => handleZoom("out")} className="p-1.5 hover:bg-slate-100 rounded text-slate-500">
                  <ZoomOut className="w-4 h-4" />
                </button>
                <button onClick={() => handleZoom("reset")} className="p-1.5 hover:bg-slate-100 rounded text-slate-500">
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* SVG 图谱 */}
            <div className="bg-grid" style={{ height: 620 }}>
              <svg ref={svgRef} className="w-full h-full" />
            </div>

            {/* 底部状态 */}
            <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur rounded-md px-3 py-2 shadow-sm flex items-center gap-3 text-xs text-slate-500">
              <span>节点：<span className="font-mono font-semibold text-brand-tech">{nodeCount}</span></span>
              <span>关系：<span className="font-mono font-semibold text-brand-tech">{links.length}</span></span>
              <span className="flex items-center gap-1">
                <Info className="w-3.5 h-3.5" /> 拖拽节点 · 滚轮缩放 · 点击查看详情
              </span>
            </div>
          </div>
        </div>

        {/* 右侧面板 */}
        <div className="col-span-3 space-y-4">
          {/* 节点类型筛选 */}
          <div className="card p-4">
            <h4 className="text-sm font-semibold text-brand-deep mb-3 flex items-center gap-2">
              <Layers className="w-4 h-4 text-brand-tech" />
              节点类型
            </h4>
            <div className="space-y-2">
              {Object.entries(NODE_TYPE_CONFIG).map(([key, cfg]) => {
                const count = GRAPH_NODES.filter((n) => n.type === key).length;
                const active = filterTypes.has(key);
                return (
                  <button
                    key={key}
                    onClick={() => toggleType(key)}
                    className={`w-full flex items-center gap-2.5 p-2 rounded-md transition-all ${
                      active ? "bg-slate-50" : "opacity-40"
                    }`}
                  >
                    <span
                      className="w-3 h-3 rounded-full shrink-0"
                      style={{ background: cfg.color }}
                    />
                    <span className="text-sm text-brand-deep flex-1 text-left">{cfg.label}</span>
                    <span className="text-xs font-mono text-slate-400">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 选中节点详情 */}
          {selectedNode ? (
            <div className="card p-4">
              <h4 className="text-sm font-semibold text-brand-deep mb-3 flex items-center gap-2">
                <Share2 className="w-4 h-4 text-accent" />
                节点详情
              </h4>
              <div className="flex items-center gap-2 mb-3">
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ background: NODE_TYPE_CONFIG[selectedNode.type].color }}
                />
                <span className="text-sm font-medium text-brand-deep">{selectedNode.label}</span>
              </div>
              <div className="space-y-2 text-xs">
                <div className="flex items-center gap-2">
                  <span className="text-slate-400 w-16">类型</span>
                  <span className="text-brand-deep">{NODE_TYPE_CONFIG[selectedNode.type].label}</span>
                </div>
                {Object.entries(selectedNode.properties).map(([k, v]) => (
                  <div key={k} className="flex items-center gap-2">
                    <span className="text-slate-400 w-16">{k}</span>
                    <span className="text-brand-deep">{v}</span>
                  </div>
                ))}
              </div>
              {/* 关联节点 */}
              <div className="mt-3 pt-3 border-t border-slate-100">
                <div className="text-xs text-slate-400 mb-2">关联节点</div>
                <div className="space-y-1">
                  {GRAPH_LINKS.filter(
                    (l) => l.source === selectedNode.id || l.target === selectedNode.id
                  ).map((l, i) => {
                    const targetId = l.source === selectedNode.id ? l.target : l.source;
                    const targetNode = GRAPH_NODES.find((n) => n.id === targetId);
                    return targetNode ? (
                      <div key={i} className="flex items-center gap-2 text-xs">
                        <span className="text-slate-400 w-12">{l.type}</span>
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ background: NODE_TYPE_CONFIG[targetNode.type].color }}
                        />
                        <span className="text-brand-deep">{targetNode.label}</span>
                      </div>
                    ) : null;
                  })}
                </div>
              </div>
            </div>
          ) : (
            <div className="card p-4 text-center">
              <Info className="w-8 h-8 text-slate-300 mx-auto mb-2" />
              <p className="text-xs text-slate-400">点击图谱节点查看详情</p>
            </div>
          )}

          {/* 图例 */}
          <div className="card p-4">
            <h4 className="text-sm font-semibold text-brand-deep mb-3">关系类型</h4>
            <div className="space-y-2 text-xs">
              {[
                { name: "归属关系", desc: "资产→单位/领域", color: "#1E5AA8" },
                { name: "技术关联", desc: "资产→技术标签", color: "#F5A623" },
                { name: "市场协同", desc: "多资产→共同客户", color: "#DB2777" },
              ].map((r) => (
                <div key={r.name} className="flex items-center gap-2">
                  <div className="w-6 h-px" style={{ background: r.color }} />
                  <span className="text-brand-deep">{r.name}</span>
                  <span className="text-slate-400 ml-auto">{r.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
