import LocalizedDiagnose from "@/components/i18n/LocalizedDiagnose";
import { diagnoseMetadata } from "@/components/i18n/meta";

export const metadata = diagnoseMetadata("zh-Hant", "enable3ds");

export default function Page() {
  return <LocalizedDiagnose locale="zh-Hant" page="enable3ds" />;
}
