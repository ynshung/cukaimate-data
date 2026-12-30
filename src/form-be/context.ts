export interface FormBeExplanatoryNotesUrls {
  en: string;
  ms: string;
}

export interface FormBeContext {
  year: number;
  nextYear: number;
  fullNotesPage: (page: number) => string;
  fullNotesPageMs: (page: number) => string;
}

export function createFormBeContext(
  year: number,
  explanatoryNotesUrls: FormBeExplanatoryNotesUrls
): FormBeContext {
  return {
    year,
    nextYear: year + 1,
    fullNotesPage: (page: number) => `${explanatoryNotesUrls.en}#page=${page}`,
    fullNotesPageMs: (page: number) =>
      `${explanatoryNotesUrls.ms}#page=${page}`,
  };
}
