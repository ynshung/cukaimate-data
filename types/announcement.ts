export type AnnouncementTone = "info" | "warning" | "highlight";

export interface Announcement {
  id: string;
  title: string;
  body: string;
  tone?: AnnouncementTone;
  startsAt?: string;
  expiresAt?: string;
  url?: string;
  actionLabel?: string;
}
