// Root layout for the ko pilot pages (/ko/*). See LocaleRoot.
import "../../globals.css";
import LocaleRoot from "@/components/i18n/LocaleRoot";
import { layoutMetadata } from "@/components/i18n/meta";

export const metadata = layoutMetadata("ko");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <LocaleRoot locale="ko">{children}</LocaleRoot>;
}
