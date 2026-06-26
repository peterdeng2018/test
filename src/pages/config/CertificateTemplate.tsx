import { useState } from "react";
import {
  Edit,
  Download,
  FileText,
  Check,
  QrCode,
  Award,
  Shield,
} from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { CERTIFICATE_TEMPLATE } from "@/mock/config";

// 模板列表项
function TemplateItem({
  name,
  time,
  status,
  active,
  onClick,
}: {
  name: string;
  time: string;
  status: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left p-3.5 rounded-lg border transition-all ${
        active
          ? "border-brand-tech bg-brand-mist shadow-sm"
          : "border-slate-200 bg-white hover:border-brand-tech/30 hover:bg-slate-50"
      }`}
    >
      <div className="flex items-start gap-3">
        <div
          className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
            active ? "bg-brand-tech text-white" : "bg-slate-100 text-slate-500"
          }`}
        >
          <FileText className="w-4 h-4" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-medium text-brand-deep truncate">{name}</div>
          <div className="text-[11px] text-slate-400 mt-0.5">{time}</div>
          <div className="mt-1.5">
            <span
              className={`badge border ${
                status === "启用"
                  ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                  : "bg-slate-100 text-slate-500 border-slate-200"
              }`}
            >
              {status}
            </span>
          </div>
        </div>
      </div>
    </button>
  );
}

// 证书字段行
function CertField({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="flex py-1.5">
      <div className="w-28 text-xs text-slate-500 shrink-0 text-right pr-3 pt-0.5">
        {label}
      </div>
      <div
        className={`flex-1 text-sm ${
          highlight ? "font-bold text-red-600" : "font-medium text-brand-deep"
        }`}
      >
        {value}
      </div>
    </div>
  );
}

export default function CertificateTemplate() {
  const [selected, setSelected] = useState(0);
  const [fields, setFields] = useState<Record<string, boolean>>(
    Object.fromEntries(CERTIFICATE_TEMPLATE.fields.map((f) => [f, true]))
  );

  const templates = [
    { name: "标准认定证书模板", time: "2025-01-15 更新", status: "启用" },
    { name: "简约版证书模板", time: "2024-09-08 更新", status: "启用" },
    { name: "历史归档模板", time: "2023-06-20 更新", status: "停用" },
  ];

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="证书模板管理"
        description="品牌资产认定证书模板维护与预览"
        breadcrumb={[{ label: "系统配置" }, { label: "证书模板管理" }]}
        actions={
          <>
            <button className="btn btn-secondary">
              <Edit className="w-4 h-4" />
              编辑模板
            </button>
            <button className="btn btn-primary">
              <Download className="w-4 h-4" />
              下载预览
            </button>
          </>
        }
      />

      <div className="grid grid-cols-12 gap-4">
        {/* 左侧：模板列表 + 字段配置 */}
        <div className="col-span-3 space-y-4">
          <div className="card p-4">
            <h3 className="text-sm font-semibold text-brand-deep mb-3">模板列表</h3>
            <div className="space-y-2">
              {templates.map((t, i) => (
                <TemplateItem
                  key={t.name}
                  name={t.name}
                  time={t.time}
                  status={t.status}
                  active={selected === i}
                  onClick={() => setSelected(i)}
                />
              ))}
            </div>
          </div>

          {/* 字段配置 */}
          <div className="card p-4">
            <div className="flex items-center gap-2 mb-3">
              <Check className="w-4 h-4 text-brand-tech" />
              <h3 className="text-sm font-semibold text-brand-deep">证书字段配置</h3>
            </div>
            <div className="space-y-2">
              {CERTIFICATE_TEMPLATE.fields.map((f) => (
                <label
                  key={f}
                  className="flex items-center gap-2 cursor-pointer group"
                >
                  <input
                    type="checkbox"
                    checked={fields[f]}
                    onChange={() =>
                      setFields((prev) => ({ ...prev, [f]: !prev[f] }))
                    }
                    className="w-4 h-4 rounded border-slate-300 text-brand-tech focus:ring-brand-tech/20"
                  />
                  <span className="text-xs text-slate-600 group-hover:text-brand-deep">
                    {f}
                  </span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* 右侧：证书预览 */}
        <div className="col-span-9">
          <div className="card p-8">
            <div className="text-xs text-slate-400 mb-4 text-center">
              证书预览（A4 横向）· {templates[selected].name}
            </div>
            {/* 证书主体 */}
            <div className="relative bg-gradient-to-br from-amber-50/40 via-white to-amber-50/30 rounded-lg border-4 border-amber-500/30 p-8 shadow-inner">
              {/* 装饰角 */}
              <div className="absolute top-2 left-2 w-6 h-6 border-l-2 border-t-2 border-amber-500/40" />
              <div className="absolute top-2 right-2 w-6 h-6 border-r-2 border-t-2 border-amber-500/40" />
              <div className="absolute bottom-2 left-2 w-6 h-6 border-l-2 border-b-2 border-amber-500/40" />
              <div className="absolute bottom-2 right-2 w-6 h-6 border-r-2 border-b-2 border-amber-500/40" />

              {/* 头部 */}
              <div className="flex flex-col items-center mb-5">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-brand-tech to-brand-deep flex items-center justify-center mb-2 shadow-md">
                  <span className="text-white font-bold text-sm">中广核</span>
                </div>
                <h1
                  className="text-2xl font-bold text-brand-deep tracking-wide"
                  style={{ fontFamily: '"Noto Serif SC", serif' }}
                >
                  {CERTIFICATE_TEMPLATE.title}
                </h1>
                <div className="flex items-center gap-1 mt-1">
                  <Award className="w-3.5 h-3.5 text-amber-500" />
                  <span className="text-[11px] text-amber-700 tracking-widest">
                    BRAND ASSET CERTIFICATE
                  </span>
                </div>
                <div className="w-32 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent mt-2" />
              </div>

              {/* 内容字段 */}
              <div className="px-8 py-2">
                <div className="text-sm text-slate-600 mb-3 leading-relaxed">
                  兹认定以下品牌资产已纳入中广核集团品牌资产管理体系，特发此证。
                </div>
                <div className="bg-white/60 rounded-md p-4 border border-amber-100">
                  <CertField label="品牌评价等级" value="A1  战略核心品牌" highlight />
                  <CertField label="资产编号" value="CGN-P-2023-0001" />
                  <CertField label="公司名称" value="中广核工程有限公司" />
                  <CertField label="类别" value="产品品牌 · 清洁能源" />
                  <CertField label="产业领域" value="核能发电" />
                  <CertField
                    label="简介"
                    value="华龙一号核电技术品牌，具备完全自主知识产权的第三代核电技术。"
                  />
                  <CertField
                    label="核心竞争力"
                    value="自主三代核电技术，国产化率达 95% 以上，国际竞争力强。"
                  />
                  <CertField label="目前市场范围" value="华南、华东、东南亚、一带一路" />
                  <CertField label="年平均销售额" value="32,580 万元" />
                  <CertField label="注册日期" value="2023-06-18" />
                  <CertField label="有效期" value="2026-06-17" />
                </div>
              </div>

              {/* 底部：二维码 / 印章 / 签字 */}
              <div className="flex items-end justify-between px-8 mt-6">
                <div>
                  <div className="text-[11px] text-slate-400 mb-1">防伪验证</div>
                  <div className="w-20 h-20 bg-white border border-slate-200 rounded-md flex flex-col items-center justify-center">
                    <QrCode className="w-10 h-10 text-brand-deep" />
                    <span className="text-[9px] text-slate-400 mt-1">扫码查验</span>
                  </div>
                </div>
                <div className="flex flex-col items-center">
                  <div className="relative w-24 h-24 mb-1">
                    <div className="absolute inset-0 rounded-full border-[3px] border-red-600/80 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-[10px] font-bold text-red-600 leading-tight">
                          中国广核集团
                        </div>
                        <div className="text-[9px] text-red-600 leading-tight">
                          有限公司
                        </div>
                        <div className="text-[7px] text-red-600/70 mt-0.5">
                          ★ 品牌认定 ★
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="text-xs text-slate-600 font-medium">
                    中国广核集团有限公司
                  </div>
                  <div className="text-[10px] text-slate-400">发证机关</div>
                </div>
                <div className="text-right">
                  <div className="text-[11px] text-slate-400 mb-1">领导电子签字</div>
                  <div className="w-24 h-20 bg-white/40 border border-dashed border-slate-200 rounded-md flex items-center justify-center">
                    <span className="text-xs text-slate-400 italic">签字区</span>
                  </div>
                  <div className="text-[10px] text-slate-400 mt-1 font-mono">
                    2023-06-18
                  </div>
                </div>
              </div>

              {/* 防伪标识 */}
              <div className="flex items-center justify-center gap-1.5 mt-4 text-[10px] text-slate-400">
                <Shield className="w-3 h-3" />
                <span>
                  证书编号：CGN-BA-2023-0001 · 本证书含防伪二维码，涂改无效
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
