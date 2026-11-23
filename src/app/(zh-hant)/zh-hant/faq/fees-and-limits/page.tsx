import LocalizedFaq from "@/components/i18n/LocalizedFaq";
import { feesMetadata } from "@/components/i18n/meta";

export const metadata = feesMetadata("zh-Hant");

export default function Page() {
  return <LocalizedFaq locale="zh-Hant" />;
}
