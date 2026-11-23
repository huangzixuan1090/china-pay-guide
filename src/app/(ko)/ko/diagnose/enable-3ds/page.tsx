import LocalizedDiagnose from "@/components/i18n/LocalizedDiagnose";
import { diagnoseMetadata } from "@/components/i18n/meta";

export const metadata = diagnoseMetadata("ko", "enable3ds");

export default function Page() {
  return <LocalizedDiagnose locale="ko" page="enable3ds" />;
}
