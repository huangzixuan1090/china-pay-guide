import LocalizedHome from "@/components/i18n/LocalizedHome";
import { homeMetadata } from "@/components/i18n/meta";

export const metadata = homeMetadata("zh-Hant");

export default function Page() {
  return <LocalizedHome locale="zh-Hant" />;
}
