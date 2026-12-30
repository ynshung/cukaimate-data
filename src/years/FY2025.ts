import { buildFormBeYear, FormBeExplanatoryNotesUrls } from "@/form-be";

export const BE_2025_EXPLANATORY_NOTES_URLS: FormBeExplanatoryNotesUrls = {
  en: "https://www.hasil.gov.my/media/pshpbomm/explanatorynotes_be2025_2.pdf",
  ms: "https://www.hasil.gov.my/wp-content/uploads/notapenerangan_be2025_1.pdf",
};

const fy2025 = buildFormBeYear({
  year: 2025,
  explanatoryNotesUrls: BE_2025_EXPLANATORY_NOTES_URLS,
});

export const FY2025 = fy2025.financialYear;
export const FY2025Locales = fy2025.locales;
