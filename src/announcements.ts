import { Announcement } from "@/types/announcement";

/**
 * In-app announcements displayed on the CukaiMate Home screen.
 * The first active, non-dismissed announcement in this array is shown.
 *
 * Example:
 * {
 *   id: "fy2026-live",
 *   title: "YA 2026 Reliefs Are Live",
 *   body: "Switch to FY 2026 from the top-right selector to start tracking this year's tax reliefs.",
 *   tone: "highlight",
 *   startsAt: "2026-01-01T00:00:00+08:00",
 *   expiresAt: "2026-05-01T00:00:00+08:00",
 *   url: "https://example.com/ya-2026-changes",
 *   actionLabel: "What's new",
 *   i18n: {
 *     ms: {
 *       title: "Pelepasan TT 2026 Kini Tersedia",
 *       body: "Tukar ke TT 2026 di bahagian atas kanan untuk mula menjejak pelepasan cukai tahun ini.",
 *       actionLabel: "Apa yang baharu",
 *     },
 *   },
 * }
 */
export const announcements: Announcement[] = [];
