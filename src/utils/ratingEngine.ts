import type { RatingRule, AssetLevel } from "@/types";

// 根据年平均销售额获取档位
export function getSalesLevel(avgSales: number): string {
  if (avgSales >= 10000) return "亿级";
  if (avgSales >= 1000) return "千万级";
  if (avgSales >= 100) return "百万级";
  return "小额";
}

// 自动评级引擎 - 根据品牌类型与年平均销售额计算等级
export function autoRating(
  brandType: string,
  avgSales: number,
  rule: RatingRule
): AssetLevel {
  const salesLevel = getSalesLevel(avgSales);
  const cell = rule.matrix.find(
    (c) => c.dim1Value === brandType && c.dim2Value === salesLevel
  );
  return cell ? cell.level : "C";
}

// 生成申请单号
export function genApplyNo(prefix: string): string {
  const year = new Date().getFullYear();
  const seq = Math.floor(Math.random() * 9000) + 1000;
  return `${prefix}-${year}-${String(seq).padStart(4, "0")}`;
}

// 生成资产编号
export function genAssetCode(brandType: string): string {
  const year = new Date().getFullYear();
  const typeCode = brandType.charAt(0);
  const seq = Math.floor(Math.random() * 9000) + 1000;
  return `CGN-${typeCode}-${year}-${String(seq).padStart(4, "0")}`;
}
