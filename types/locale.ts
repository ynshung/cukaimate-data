export const SUPPORTED_LOCALES = ["en", "ms"] as const;
export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];
export type TranslationLocale = Exclude<SupportedLocale, "en">;
export const TRANSLATION_LOCALES: readonly TranslationLocale[] =
  SUPPORTED_LOCALES.filter(
    (locale): locale is TranslationLocale => locale !== "en"
  );

export interface SectionTranslation {
  title: string;
}

export interface QuestionTranslation {
  title: string;
  description: string;
  tips?: string;
  /** Keyed by SelectInput option `value` (e.g. "single", "married") */
  options?: Record<string, string>;
}

export interface YearLocaleOverlay {
  locale: TranslationLocale;
  sections: Record<string, SectionTranslation>;
  questions: Record<string, QuestionTranslation>;
}

export interface YearLocaleBundle {
  overlay: YearLocaleOverlay;
  /** Keyed by question ID; markdown matching canonical English notes keys */
  notes: Record<string, string>;
}
