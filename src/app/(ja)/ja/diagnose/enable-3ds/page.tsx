import LocalizedDiagnose from "@/components/i18n/LocalizedDiagnose";
import { diagnoseMetadata } from "@/components/i18n/meta";

export const metadata = diagnoseMetadata("ja", "enable3ds");

export default function Page() {
  return <LocalizedDiagnose locale="ja" page="enable3ds" />;
}
