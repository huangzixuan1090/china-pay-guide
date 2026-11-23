import type { TranslatedLocale } from "@/lib/i18n";
import type { LocaleContent } from "./types";
import { zhHant } from "./zh-hant";
import { ja } from "./ja";
import { ko } from "./ko";

export const CONTENT: Record<TranslatedLocale, LocaleContent> = { "zh-Hant": zhHant, ja, ko };
