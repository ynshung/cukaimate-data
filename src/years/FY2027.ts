import { buildFormBeYear } from "@/form-be";
import { BE_2025_EXPLANATORY_NOTES_URLS } from "./FY2025";

// Form BE 2027 has not been released yet; reuse BE 2025 explanatory notes URLs
// and statutory rules until LHDN publishes the YA 2027 guide.
export const FY2027 = buildFormBeYear({
  year: 2027,
  explanatoryNotesUrls: BE_2025_EXPLANATORY_NOTES_URLS,
});
