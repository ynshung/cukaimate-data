import { buildFormBeYear } from "@/form-be";
import { BE_2025_EXPLANATORY_NOTES_URLS } from "./FY2025";

// Form BE 2026 has not been released yet; reuse BE 2025 explanatory notes URLs
// and statutory rules until LHDN publishes the YA 2026 guide.
const fy2026 = buildFormBeYear({
  year: 2026,
  explanatoryNotesUrls: BE_2025_EXPLANATORY_NOTES_URLS,
});

export const FY2026 = fy2026.financialYear;
export const FY2026Locales = fy2026.locales;
