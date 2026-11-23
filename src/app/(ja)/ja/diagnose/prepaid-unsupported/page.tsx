import LocalizedDiagnose from "@/components/i18n/LocalizedDiagnose";
import { diagnoseMetadata } from "@/components/i18n/meta";

export const metadata = diagnoseMetadata("ja", "prepaid");

export default function Page() {
  return <LocalizedDiagnose locale="ja" page="prepaid" />;
}
