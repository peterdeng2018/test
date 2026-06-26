import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Building2,
  MapPin,
  Calendar,
  TrendingUp,
  Award,
  Tag,
  FileText,
  History,
  Layers,
  GitBranch,
  Download,
  QrCode,
  Target,
  Users,
} from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { LevelBadge, StatusBadge, TypeBadge, Badge } from "@/components/ui/Badge";
import { ASSETS } from "@/mock/assets";
import { PORTFOLIOS } from "@/mock/portfolios";
import { CHANGE_REQUESTS } from "@/mock/operations";
import { LEVEL_CONFIG, TYPE_CONFIG } from "@/mock/config";
import { formatMoney } from "@/utils/format";

type TabKey = "basic" | "certificate" | "changes" | "records";

export default function AssetDetail() {
  const { id } = useParams();
  const [tab, setTab] = useState<TabKey>("basic");
  const asset = ASSETS.find((a) => a.id === id);

  if (!asset) {
    return (
      <div className="text-center py-20 text-slate-400">
        <p>未找到该资产</p>
        <Link to="/assets" className="btn-secondary mt-4 inline-flex">返回资产库</Link>
      </div>
    );
  }

  const portfolios = PORTFOLIOS.filter((p) => asset.portfolioIds.includes(p.id));
  const changes = CHANGE_REQUESTS.filter((c) => c.assetId === asset.id);
  const levelCfg = LEVEL_CONFIG[asset.level];
  const typeCfg = TYPE_CONFIG[asset.type];

  return (
    <div className="animate-fade-in">
      <PageHeader
        title={asset.name}
        description={asset.code}
        breadcrumb={[
          { label: "品牌资产" },
          { label: "资产库", path: "/assets" },
          { label: asset.name },
        ]}
        actions={
          <>
            <Link to="/assets" className="btn-ghost">
              <ArrowLeft className="w-4 h-4" /> 返回
            </Link>
            <Link to={`/cultivation/c001/certificate`} className="btn-secondary">
              <FileText className="w-4 h-4" /> 查看证书
            </Link>
          </>
        }
      />

      {/* 概览卡 */}
      <div className="card p-6 mb-4 relative overflow-hidden">
        <div
          className="absolute top-0 left-0 right-0 h-1"
          style={{ background: levelCfg.color }}
        />
        <div className="flex items-start gap-6">
          {/* 左侧标识 */}
          <div
            className="w-20 h-20 rounded-xl flex flex-col items-center justify-center shrink-0 shadow-sm"
            style={{ background: `${levelCfg.color}15` }}
          >
            <span
              className="text-2xl font-bold font-mono"
              style={{ color: levelCfg.color }}
            >
              {asset.level}
            </span>
            <span className="text-[10px] text-slate-500 mt-0.5">评级</span>
          </div>

          {/* 中间信息 */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <LevelBadge level={asset.level} />
              <TypeBadge type={asset.type} />
              <StatusBadge status={asset.status} />
              <Badge color="slate">{asset.domain}</Badge>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed mb-4 max-w-3xl">
              {asset.intro}
            </p>
            <div className="grid grid-cols-4 gap-4">
              <InfoItem icon={Building2} label="归属单位" value={asset.unit} />
              <InfoItem icon={MapPin} label="产业领域" value={asset.domain} />
              <InfoItem icon={TrendingUp} label="年平均销售额" value={formatMoney(asset.avgSales)} mono />
              <InfoItem icon={Calendar} label="有效期至" value={asset.validDate} />
            </div>
          </div>

          {/* 右侧操作 */}
          <div className="flex flex-col gap-2 shrink-0">
            <button className="btn-primary">
              <GitBranch className="w-4 h-4" /> 发起变更
            </button>
            <button className="btn-secondary">
              <Download className="w-4 h-4" /> 导出档案
            </button>
          </div>
        </div>
      </div>

      {/* 标签页 */}
      <div className="card overflow-hidden">
        <div className="flex items-center border-b border-slate-100 px-4">
          {[
            { key: "basic" as TabKey, label: "基本信息", icon: FileText },
            { key: "certificate" as TabKey, label: "认定证书", icon: Award },
            { key: "changes" as TabKey, label: "变更记录", icon: History },
            { key: "records" as TabKey, label: "运营档案", icon: Layers },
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
          {tab === "basic" && <BasicInfoTab asset={asset} portfolios={portfolios} />}
          {tab === "certificate" && <CertificateTab asset={asset} />}
          {tab === "changes" && <ChangesTab changes={changes} />}
          {tab === "records" && <RecordsTab asset={asset} />}
        </div>
      </div>
    </div>
  );
}

function InfoItem({
  icon: Icon,
  label,
  value,
  mono,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div>
      <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
        <Icon className="w-3.5 h-3.5" />
        {label}
      </div>
      <div className={`text-sm text-brand-deep ${mono ? "font-mono font-semibold" : ""}`}>
        {value}
      </div>
    </div>
  );
}

// 基本信息
function BasicInfoTab({ asset, portfolios }: { asset: typeof ASSETS[0]; portfolios: typeof PORTFOLIOS }) {
  const sections = [
    {
      title: "基础信息",
      items: [
        { label: "产品/服务名称", value: asset.name },
        { label: "品牌类型", value: asset.type },
        { label: "分类", value: asset.category },
        { label: "资产编号", value: asset.code, mono: true },
        { label: "归属单位", value: asset.unit },
        { label: "产业领域", value: asset.domain },
      ],
    },
    {
      title: "经营与市场",
      items: [
        { label: "年平均销售额", value: formatMoney(asset.avgSales), mono: true },
        { label: "集团外部销售占比", value: `${asset.externalSalesRatio}%`, mono: true },
        { label: "年平均利润", value: formatMoney(asset.avgProfit), mono: true },
        { label: "市场范围", value: asset.marketScope.join("、") },
        { label: "目标客户群体", value: asset.targetCustomers },
        { label: "最高荣誉级别", value: asset.highestHonor },
      ],
    },
    {
      title: "品牌与商标",
      items: [
        { label: "品牌简介", value: asset.intro, full: true },
        { label: "核心竞争力", value: asset.coreCompetency, full: true },
        { label: "注册日期", value: asset.registerDate },
        { label: "有效期", value: asset.validDate },
      ],
    },
  ];

  return (
    <div className="space-y-6">
      {sections.map((section) => (
        <div key={section.title}>
          <h4 className="text-sm font-semibold text-brand-deep mb-3 flex items-center gap-2">
            <span className="w-1 h-4 bg-brand-tech rounded-full" />
            {section.title}
          </h4>
          <div className={`grid gap-4 ${section.title === "品牌与商标" ? "grid-cols-1" : "grid-cols-3"}`}>
            {section.items.map((item) => (
              <div
                key={item.label}
                className={item.full ? "col-span-3" : ""}
              >
                <div className="text-xs text-slate-400 mb-1">{item.label}</div>
                <div
                  className={`text-sm text-brand-deep ${
                    item.mono ? "font-mono" : ""
                  } ${item.full ? "leading-relaxed bg-slate-50 p-3 rounded-md" : ""}`}
                >
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* 技术标签 */}
      <div>
        <h4 className="text-sm font-semibold text-brand-deep mb-3 flex items-center gap-2">
          <span className="w-1 h-4 bg-accent rounded-full" />
          技术标签
        </h4>
        <div className="flex flex-wrap gap-2">
          {asset.techTags.map((tag) => (
            <span key={tag} className="badge bg-accent/10 text-accent-dark">
              <Tag className="w-3 h-3" /> {tag}
            </span>
          ))}
        </div>
      </div>

      {/* 关联组合 */}
      <div>
        <h4 className="text-sm font-semibold text-brand-deep mb-3 flex items-center gap-2">
          <span className="w-1 h-4 bg-violet-500 rounded-full" />
          所属品牌组合（{portfolios.length}）
        </h4>
        {portfolios.length > 0 ? (
          <div className="grid grid-cols-2 gap-3">
            {portfolios.map((p) => (
              <div key={p.id} className="flex items-center gap-3 p-3 rounded-md border border-slate-100 hover:border-brand-tech/30 transition-colors">
                <div className="w-8 h-8 rounded-md bg-violet-50 flex items-center justify-center">
                  <Layers className="w-4 h-4 text-violet-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-brand-deep truncate">{p.name}</div>
                  <div className="text-xs text-slate-400">{p.scope} · {p.domain}</div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-sm text-slate-400">暂未加入任何品牌组合</div>
        )}
      </div>
    </div>
  );
}

// 证书预览
function CertificateTab({ asset }: { asset: typeof ASSETS[0] }) {
  return (
    <div className="flex gap-6">
      <div className="flex-1">
        <div className="relative bg-gradient-to-br from-amber-50 to-white p-8 rounded-lg border-4 border-amber-500/30 shadow-inner">
          {/* 装饰边框 */}
          <div className="absolute inset-3 border border-amber-500/20 rounded-md pointer-events-none" />

          <div className="relative text-center">
            {/* Logo */}
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-brand-tech to-brand-deep text-white text-xs font-bold mb-3 shadow-lg">
              中广核
            </div>
            <h2 className="text-2xl font-bold text-brand-deep tracking-wide mb-1">
              中广核集团品牌资产认定证书
            </h2>
            <div className="text-xs text-slate-400 mb-1">CHINA GENERAL NUCLEAR POWER BRAND ASSET CERTIFICATE</div>
            <div className="text-xs text-amber-600 mb-4">— 品牌评价等级 —</div>

            <div className="inline-block px-8 py-2 mb-5">
              <span className="text-4xl font-bold font-mono" style={{ color: LEVEL_CONFIG[asset.level].color }}>
                {asset.level}
              </span>
              <span className="text-sm text-slate-400 ml-2">级</span>
            </div>

            <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-left max-w-2xl mx-auto text-sm">
              <CertField label="资产编号" value={asset.code} />
              <CertField label="公司名称" value={asset.unit} />
              <CertField label="类别" value={asset.category} />
              <CertField label="产业领域" value={asset.domain} />
              <CertField label="年平均销售额" value={formatMoney(asset.avgSales)} />
              <CertField label="市场范围" value={asset.marketScope.join("、")} />
              <CertField label="注册日期" value={asset.registerDate} />
              <CertField label="有效期至" value={asset.validDate} />
            </div>

            <div className="mt-6 max-w-2xl mx-auto text-left">
              <div className="text-xs text-slate-400 mb-1">品牌简介</div>
              <div className="text-sm text-slate-600 leading-relaxed">{asset.intro}</div>
            </div>

            {/* 底部签章区 */}
            <div className="flex items-end justify-between mt-8 max-w-2xl mx-auto">
              <div className="text-left">
                <div className="text-xs text-slate-400 mb-1">防伪二维码</div>
                <div className="w-20 h-20 bg-slate-50 rounded-md flex items-center justify-center border border-slate-200">
                  <QrCode className="w-12 h-12 text-slate-400" />
                </div>
              </div>
              <div className="text-center">
                <div className="w-24 h-24 rounded-full border-2 border-red-500/50 flex items-center justify-center text-red-500 text-xs font-bold leading-tight rotate-[-8deg] opacity-80">
                  中国广核<br />集团有限公司<br />品牌认定章
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs text-slate-400 mb-1">发证日期</div>
                <div className="text-sm text-brand-deep">{asset.createdAt}</div>
                <div className="text-xs text-slate-400 mt-2">分管领导签字</div>
                <div className="text-sm text-brand-deep italic">赵建国</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="w-64 space-y-3">
        <div className="card p-4">
          <div className="text-xs font-semibold text-slate-500 mb-2">证书信息</div>
          <div className="space-y-2 text-xs">
            <div className="flex justify-between"><span className="text-slate-400">证书版本</span><span>v2.3</span></div>
            <div className="flex justify-between"><span className="text-slate-400">签发状态</span><span className="text-emerald-600">已签发</span></div>
            <div className="flex justify-between"><span className="text-slate-400">电子签章</span><span className="text-emerald-600">已加盖</span></div>
            <div className="flex justify-between"><span className="text-slate-400">防伪标识</span><span className="text-emerald-600">已生成</span></div>
          </div>
        </div>
        <button className="btn-primary w-full"><Download className="w-4 h-4" /> 下载PDF证书</button>
        <button className="btn-secondary w-full"><QrCode className="w-4 h-4" /> 验证真伪</button>
      </div>
    </div>
  );
}

function CertField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <span className="text-xs text-slate-400">{label}：</span>
      <span className="text-sm text-brand-deep font-medium">{value}</span>
    </div>
  );
}

// 变更记录
function ChangesTab({ changes }: { changes: typeof CHANGE_REQUESTS }) {
  if (changes.length === 0) {
    return <div className="text-center py-12 text-slate-400 text-sm">暂无变更记录</div>;
  }
  return (
    <div className="space-y-4">
      {changes.map((c) => (
        <div key={c.id} className="border border-slate-100 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-slate-400">{c.applyNo}</span>
              <Badge color={c.type === "评级调整" ? "red" : c.type === "品牌属性变更" ? "amber" : "blue"}>
                {c.type}
              </Badge>
              <span className={`badge ${
                c.status === "已通过" ? "bg-emerald-50 text-emerald-700" :
                c.status === "已驳回" ? "bg-red-50 text-red-700" : "bg-amber-50 text-amber-700"
              }`}>{c.status}</span>
            </div>
            <span className="text-xs text-slate-400">{c.createdAt}</span>
          </div>
          <p className="text-xs text-slate-600 mb-3">{c.reason}</p>
          <div className="space-y-2">
            {c.changes.map((ch, i) => (
              <div key={i} className="flex items-center gap-2 text-xs bg-slate-50 p-2 rounded">
                <span className="text-slate-500 w-24 shrink-0">{ch.label}：</span>
                <span className="text-slate-400 line-through">{ch.oldValue}</span>
                <span className="text-brand-tech">→</span>
                <span className="text-brand-deep font-medium">{ch.newValue}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// 运营档案
function RecordsTab({ asset }: { asset: typeof ASSETS[0] }) {
  const records = [
    { time: asset.createdAt, action: "资产入库", operator: "系统", detail: "终审通过，生成资产编号，正式纳入集团品牌资产库", icon: Award, color: "emerald" },
    { time: asset.updatedAt, action: "信息更新", operator: asset.unit, detail: "资产信息例行维护更新", icon: FileText, color: "blue" },
    { time: "2025-03-15", action: "盘点核对", operator: "刘洋", detail: "2024年度集团全盘：账实相符", icon: Target, color: "violet" },
    { time: "2024-12-01", action: "组合调整", operator: "刘洋", detail: `加入品牌组合：${asset.portfolioIds.length}个`, icon: Layers, color: "amber" },
  ];
  return (
    <div className="space-y-3">
      {records.map((r, i) => (
        <div key={i} className="flex gap-3">
          <div className="flex flex-col items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center bg-${r.color}-50 text-${r.color}-600`}>
              <r.icon className="w-4 h-4" />
            </div>
            {i < records.length - 1 && <div className="w-px h-8 bg-slate-200 my-1" />}
          </div>
          <div className="flex-1 pb-3">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-brand-deep">{r.action}</span>
              <span className="text-xs text-slate-400">{r.time}</span>
            </div>
            <div className="text-xs text-slate-500 mt-0.5">{r.detail}</div>
            <div className="text-xs text-slate-400 mt-0.5">操作人：{r.operator}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
