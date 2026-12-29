import { TranslationLocale } from "./locale";

export type AnnouncementTone = "info" | "warning" | "highlight";

export interface AnnouncementTranslation {
  title: string;
  body: string;
  actionLabel?: string;
}

export interface Announcement {
  id: string;
  title: string;
  body: string;
  tone?: AnnouncementTone;
  startsAt?: string;
  expiresAt?: string;
  url?: string;
  actionLabel?: string;
  i18n?: Partial<Record<TranslationLocale, AnnouncementTranslation>>;
}
