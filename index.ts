import { announcements } from "@/announcements";
import { FY2026 } from "@/FY2026";
import { FY2026MsBundle } from "@/FY2026/locales/ms";
import { FY2025 } from "./src/FY2025";
import { FY2025MsBundle } from "./src/FY2025/locales/ms";
import { TranslationLocale, YearLocaleBundle } from "@/types/locale";

export const years = {
  [FY2025.year]: FY2025,
  [FY2026.year]: FY2026,
};

export type AvailableYears = keyof typeof years;

export const yearLocales: Record<
  AvailableYears,
  Partial<Record<TranslationLocale, YearLocaleBundle>>
> = {
  [FY2025.year]: {
    ms: FY2025MsBundle,
  },
  [FY2026.year]: {
    ms: FY2026MsBundle,
  },
};

export { announcements };
