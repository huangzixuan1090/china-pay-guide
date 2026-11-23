import type { Metadata } from "next";
import DiagnoseResultZh from "@/components/DiagnoseResultZh";
import { prepaidUnsupportedZh as page } from "@/data/zh-hant";
import { BASE_URL, hreflangFor } from "@/lib/zhHant";

const url = `${BASE_URL}/zh-hant/diagnose/prepaid-unsupported`;

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: url, languages: hreflangFor(page.enPath) },
  openGraph: { type: "article", url, title: page.title, description: page.description, locale: "zh_TW" },
};

export default function Page() {
  return <DiagnoseResultZh page={page} />;
}
