import { announcements } from "@/announcements";
import type { CatalogInput, CatalogYearEntry } from "@/compiler";
import { FY2025 } from "@/years/FY2025";
import { FY2026 } from "@/years/FY2026";
import { FY2027 } from "@/years/FY2027";

export const years = {
  2025: FY2025,
  2026: FY2026,
  2027: FY2027,
} as const satisfies Record<number, CatalogYearEntry>;

export type AvailableYears = keyof typeof years;

export const catalog = {
  years,
  announcements,
} satisfies CatalogInput;

export { announcements };
