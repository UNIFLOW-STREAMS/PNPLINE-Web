import {inquiryConfig} from "./inquiry-config";

export const siteData = {
  name: "PNPLINE",
  language: "zh-CN",
  homeTitle: "PNPLINE 美国自营海外仓｜一件代发与 FBA 补货",
  homeDescription: "PNPLINE 在洛杉矶地区的 Carson 和休斯顿地区的 Katy 运营美国自营海外仓，为跨境电商卖家提供一件代发、FBA 补货和退货处理服务。比较两地仓点，了解入库流程与报价条件。",
  privacyTitle: "您的询价信息｜PNPLINE 隐私声明",
  privacyDescription: inquiryConfig ? "了解 PNPLINE 如何处理询价信息及如何行使您的个人信息权利。" : "了解 PNPLINE 预览版如何在浏览器中保存询价草稿。询价信息不会发送到服务器。",
} as const;

export const isStaticExport = process.env.PNPLINE_STATIC_EXPORT === '1';
export const privacyPath = isStaticExport ? '/privacy/' : '/privacy';

// Static releases opt in. A server preview can explicitly block indexing, too.
export const allowIndexing = Boolean(getSiteUrl()) && (
  process.env.SITE_INDEXING === 'allow' ||
  (!isStaticExport && process.env.NODE_ENV === 'production' && process.env.SITE_INDEXING === undefined)
);

// A deployment origin must be explicitly supplied; never infer it from a request
// header, the English site's domain, or the local development server.
export function getSiteUrl(configured = process.env.SITE_URL): string | undefined {
  if (!configured?.trim()) return undefined;
  const value = configured.trim();
  let parsed: URL;
  try { parsed = new URL(value); } catch {
    throw new Error("SITE_URL must be an absolute HTTP(S) origin.");
  }
  if (!['http:', 'https:'].includes(parsed.protocol) || parsed.username || parsed.password ||
      parsed.pathname !== '/' || value.includes('?') || value.includes('#')) {
    throw new Error("SITE_URL must be an absolute HTTP(S) origin without credentials, a path, query, or fragment.");
  }
  return parsed.origin + '/';
}
