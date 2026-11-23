// Root layout for the zh-Hant pilot pages (/zh-hant/*). See LocaleRoot.
import "../../globals.css";
import LocaleRoot from "@/components/i18n/LocaleRoot";
import { layoutMetadata } from "@/components/i18n/meta";

export const metadata = layoutMetadata("zh-Hant");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <LocaleRoot locale="zh-Hant">{children}</LocaleRoot>;
}
