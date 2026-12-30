import { announcements } from "@/announcements";
import { FY2025, FY2025Locales } from "@/years/FY2025";
import { FY2026, FY2026Locales } from "@/years/FY2026";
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
  [FY2025.year]: FY2025Locales,
  [FY2026.year]: FY2026Locales,
};

export { announcements };
