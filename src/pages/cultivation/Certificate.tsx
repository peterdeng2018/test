import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Download,
  QrCode,
  Shield,
  Stamp,
  Award,
  Printer,
  CheckCircle2,
} from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { CULTIVATIONS } from "@/mock/cultivations";
import { ASSETS } from "@/mock/assets";
import { LEVEL_CONFIG } from "@/mock/config";
import { formatMoney } from "@/utils/format";

export default function Certificate() {
  const { id } = useParams();
  const cult = CULTIVATIONS.find((c) => c.id === id);
  // 优先使用申请单关联资产，否则取一条示例资产
  const asset = cult?.assetId
    ? ASSETS.find((a) => a.id === cult.assetId)
    : ASSETS.find((a) => a.level === "A1");

  if (!asset) {
    return (
      <div className="text-center py-20 text-slate-400">
        <p>未找到证书信息</p>
        <Link to="/cultivation" className="btn-secondary mt-4 inline-flex">返回</Link>
      </div>
    );
  }

  const level = asset.level;
  const levelColor = LEVEL_CONFIG[level].color;

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="品牌资产认定证书"
        description="终审通过后自动生成的电子认定证书，含电子签章与防伪二维码"
        breadcrumb={[
          { label: "品牌资产" },
          { label: "培育申请", path: "/cultivation" },
          { label: "认定证书" },
        ]}
        actions={
          <>
            <Link to={`/cultivation/${id}`} className="btn-ghost">
              <ArrowLeft className="w-4 h-4" /> 返回申请单
            </Link>
            <button className="btn-secondary">
              <Printer className="w-4 h-4" /> 打印
            </button>
            <button className="btn-primary">
              <Download className="w-4 h-4" /> 下载PDF
            </button>
          </>
        }
      />

      <div className="grid grid-cols-12 gap-6">
        {/* 证书主体 */}
        <div className="col-span-9">
          <div className="relative bg-gradient-to-br from-amber-50 via-white to-amber-50/50 rounded-lg border-[3px] border-amber-500/40 shadow-xl overflow-hidden">
            {/* 装饰外框 */}
            <div className="absolute inset-3 border border-amber-500/20 rounded-md pointer-events-none" />
            {/* 四角装饰 */}
            <CornerDecor className="top-3 left-3" />
            <CornerDecor className="top-3 right-3 rotate-90" />
            <CornerDecor className="bottom-3 left-3 -rotate-90" />
            <CornerDecor className="bottom-3 right-3 rotate-180" />

            {/* 水印 */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.04]">
              <span className="text-[120px] font-bold text-brand-deep">中广核</span>
            </div>

            <div className="relative p-12">
              {/* 头部 */}
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-brand-tech to-brand-deep text-white text-sm font-bold mb-4 shadow-lg">
                  中广核
                </div>
                <h1 className="text-3xl font-bold text-brand-deep tracking-wider mb-2">
                  中广核集团品牌资产认定证书
                </h1>
                <div className="text-xs text-slate-400 tracking-widest mb-1">
                  CHINA GENERAL NUCLEAR POWER CORPORATION
                </div>
                <div className="text-xs text-slate-400 tracking-widest">
                  BRAND ASSET CERTIFICATE
                </div>
                <div className="flex items-center justify-center gap-2 mt-4">
                  <div className="h-px w-16 bg-amber-500/40" />
                  <span className="text-xs text-amber-600 font-medium">品牌评价等级</span>
                  <div className="h-px w-16 bg-amber-500/40" />
                </div>
              </div>

              {/* 等级展示 */}
              <div className="text-center mb-8">
                <div
                  className="inline-flex items-center justify-center w-32 h-32 rounded-full border-4 shadow-lg"
                  style={{ borderColor: levelColor, background: `${levelColor}10` }}
                >
                  <div>
                    <div
                      className="text-5xl font-bold font-mono leading-none"
                      style={{ color: levelColor }}
                    >
                      {level}
                    </div>
                    <div className="text-xs text-slate-500 mt-1">级</div>
                  </div>
                </div>
                <div className="text-sm text-slate-500 mt-3">
                  {LEVEL_CONFIG[level].desc}
                </div>
              </div>

              {/* 主体信息 */}
              <div className="max-w-3xl mx-auto mb-8">
                <div className="grid grid-cols-2 gap-x-10 gap-y-3 text-sm">
                  <CertRow label="资产编号" value={asset.code} highlight />
                  <CertRow label="公司名称" value={asset.unit} />
                  <CertRow label="类别" value={asset.category} />
                  <CertRow label="产业领域" value={asset.domain} />
                  <CertRow label="年平均销售额" value={formatMoney(asset.avgSales)} />
                  <CertRow label="市场范围" value={asset.marketScope.join("、")} />
                  <CertRow label="注册日期" value={asset.registerDate} />
                  <CertRow label="有效期至" value={asset.validDate} />
                </div>
                <div className="mt-4 grid grid-cols-1 gap-3">
                  <div className="bg-white/50 rounded p-3 border border-amber-500/10">
                    <div className="text-xs text-slate-400 mb-1">品牌简介</div>
                    <div className="text-sm text-slate-700 leading-relaxed">{asset.intro}</div>
                  </div>
                  <div className="bg-white/50 rounded p-3 border border-amber-500/10">
                    <div className="text-xs text-slate-400 mb-1">核心竞争力</div>
                    <div className="text-sm text-slate-700 leading-relaxed">{asset.coreCompetency}</div>
                  </div>
                </div>
              </div>

              {/* 底部签章区 */}
              <div className="flex items-end justify-between max-w-3xl mx-auto pt-6 border-t border-amber-500/20">
                {/* 防伪二维码 */}
                <div className="text-center">
                  <div className="w-24 h-24 bg-white rounded-md border border-slate-200 flex items-center justify-center shadow-sm">
                    <QrCode className="w-16 h-16 text-slate-700" />
                  </div>
                  <div className="text-[10px] text-slate-400 mt-1.5">扫码验证真伪</div>
                  <div className="text-[10px] text-slate-400 font-mono">CGN-{asset.code.slice(-8)}</div>
                </div>

                {/* 印章 */}
                <div className="text-center">
                  <div
                    className="w-28 h-28 rounded-full border-[3px] border-red-500/60 flex items-center justify-center text-red-500 text-[11px] font-bold leading-tight rotate-[-8deg] opacity-90"
                    style={{
                      boxShadow: "inset 0 0 0 2px rgba(239,68,68,0.3)",
                    }}
                  >
                    <div className="text-center">
                      <div className="text-base">★</div>
                      <div>中国广核集团</div>
                      <div>有限公司</div>
                      <div className="text-[9px] mt-0.5">品牌认定专用章</div>
                    </div>
                  </div>
                  <div className="text-[10px] text-slate-400 mt-1.5">发证机关电子签章</div>
                </div>

                {/* 签字 */}
                <div className="text-center">
                  <div className="h-16 flex items-end justify-center">
                    <span className="text-2xl font-bold text-brand-deep italic" style={{ fontFamily: "cursive" }}>
                      赵建国
                    </span>
                  </div>
                  <div className="border-t border-slate-300 w-28 mt-1" />
                  <div className="text-[10px] text-slate-400 mt-1.5">集团品牌分管领导</div>
                  <div className="text-[10px] text-slate-400">电子签字</div>
                </div>
              </div>

              {/* 发证信息 */}
              <div className="text-center mt-6 text-xs text-slate-400">
                发证日期：{asset.createdAt}　|　证书编号：CERT-{asset.code}　|　本证书长期有效
              </div>
            </div>
          </div>
        </div>

        {/* 右侧信息 */}
        <div className="col-span-3 space-y-4">
          <div className="card p-5">
            <h4 className="text-sm font-semibold text-brand-deep mb-3 flex items-center gap-2">
              <Shield className="w-4 h-4 text-emerald-500" />
              证书状态
            </h4>
            <div className="space-y-2.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-500">签发状态</span>
                <span className="flex items-center gap-1 text-emerald-600 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" /> 已签发
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500">电子签章</span>
                <span className="text-emerald-600">已加盖</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500">领导签字</span>
                <span className="text-emerald-600">已签署</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500">防伪标识</span>
                <span className="text-emerald-600">已生成</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500">证书版本</span>
                <span className="text-brand-deep font-mono">v2.3</span>
              </div>
            </div>
          </div>

          <div className="card p-5">
            <h4 className="text-sm font-semibold text-brand-deep mb-3 flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-500" />
              评级信息
            </h4>
            <div className="text-center py-2">
              <div className="text-3xl font-bold font-mono" style={{ color: levelColor }}>
                {level}
              </div>
              <div className="text-xs text-slate-500 mt-1">{LEVEL_CONFIG[level].desc}</div>
            </div>
            <div className="space-y-1.5 text-xs mt-3">
              <div className="flex justify-between">
                <span className="text-slate-500">品牌类型</span>
                <span className="text-brand-deep">{asset.type}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">销售额档位</span>
                <span className="text-brand-deep">
                  {asset.avgSales >= 10000 ? "亿级" : asset.avgSales >= 1000 ? "千万级" : asset.avgSales >= 100 ? "百万级" : "小额"}
                </span>
              </div>
            </div>
          </div>

          <div className="card p-5 bg-gradient-to-br from-brand-mist to-transparent">
            <h4 className="text-sm font-semibold text-brand-deep mb-2 flex items-center gap-2">
              <Stamp className="w-4 h-4 text-brand-tech" />
              防伪验证
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed mb-3">
              本证书附带专属防伪二维码，扫码可查验资产真伪与实时详情，确保证书有效性。
            </p>
            <button className="btn-secondary w-full text-xs">
              <QrCode className="w-3.5 h-3.5" /> 扫码验证
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function CertRow({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="flex items-baseline gap-2">
      <span className="text-xs text-slate-400 shrink-0 w-24 text-right">{label}：</span>
      <span className={`text-sm ${highlight ? "text-brand-tech font-mono font-semibold" : "text-brand-deep font-medium"}`}>
        {value}
      </span>
    </div>
  );
}

function CornerDecor({ className }: { className: string }) {
  return (
    <div className={`absolute w-8 h-8 pointer-events-none ${className}`}>
      <div className="absolute top-0 left-0 w-full h-0.5 bg-amber-500/40" />
      <div className="absolute top-0 left-0 h-full w-0.5 bg-amber-500/40" />
    </div>
  );
}
