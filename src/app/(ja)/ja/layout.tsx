// Root layout for the ja pilot pages (/ja/*). See LocaleRoot.
import "../../globals.css";
import LocaleRoot from "@/components/i18n/LocaleRoot";
import { layoutMetadata } from "@/components/i18n/meta";

export const metadata = layoutMetadata("ja");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <LocaleRoot locale="ja">{children}</LocaleRoot>;
}
