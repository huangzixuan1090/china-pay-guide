import type { ErrorEntry } from "@/data/errors";

/** Short app label used in the error lookup list. */
export function errorAppShortLabel(app: ErrorEntry["app"]): string {
  return app === "both" ? "Both" : app === "alipay" ? "Alipay" : "WeChat";
}

/** Full app label used in error detail pages and metadata. */
export function errorAppLabel(app: ErrorEntry["app"]): string {
  return app === "both" ? "Alipay & WeChat Pay" : app === "alipay" ? "Alipay" : "WeChat Pay";
}
