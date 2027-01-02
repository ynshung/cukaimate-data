import { Calculation } from "@/types/calculation";
import { FinancialYear } from "@/types/financial-year";
import { TranslationLocale, YearLocaleBundle } from "@/types/locale";
import { createCalculations } from "./calculations";
import { createFormBeContext, FormBeExplanatoryNotesUrls } from "./context";
import { FormBeSection, projectFormBeSections } from "./schema";
import { createPersonalSection } from "./sections/1-personal";
import { createIncomeSection } from "./sections/2-income";
import { DonationsSection } from "./sections/3-donations";
import { createReliefSection } from "./sections/4-relief";
import { RebateSection } from "./sections/5-rebate";
import { OtherSection } from "./sections/6-other";
import { createPaidSection } from "./sections/7-paid";

export type { FormBeContext, FormBeExplanatoryNotesUrls } from "./context";
export {
  insertIntoSection,
  removeNode,
  updateQuestion,
  updateSection,
} from "./delta";
export type { InsertPosition } from "./delta";
export {
  ASSESSMENT_TYPE_OPTIONS,
  CURRENT_STATUS_OPTIONS,
  DONATIONS_IDS,
  GlobalCalculations,
  INCOME_IDS,
  OTHER_IDS,
  PAID_IDS,
  PERSONAL_IDS,
  REBATE_IDS,
  RELIEF_IDS,
} from "./ids";
export type {
  FormBeNode,
  FormBeQuestion,
  FormBeSection,
  LocalizedQuestionContent,
} from "./schema";

export interface FormBeYearDraft {
  year: number;
  startDate: Date;
  endDate: Date;
  startFilingDate: Date;
  endFilingDate: Date;
  sections: FormBeSection[];
  calculations: Record<string, Calculation>;
}

export interface FormBeYearPackage {
  financialYear: FinancialYear;
  locales: Record<TranslationLocale, YearLocaleBundle>;
}

export type FormBeYearDelta = (draft: FormBeYearDraft) => void;

export interface FormBeYearConfig {
  year: number;
  explanatoryNotesUrls: FormBeExplanatoryNotesUrls;
  startDate?: Date;
  endDate?: Date;
  startFilingDate?: Date;
  endFilingDate?: Date;
  applyDelta?: FormBeYearDelta;
}

export function buildFormBeYear(config: FormBeYearConfig): FormBeYearPackage {
  const ctx = createFormBeContext(config.year, config.explanatoryNotesUrls);

  const draft: FormBeYearDraft = {
    year: config.year,
    startDate: config.startDate ?? new Date(`${config.year}-01-01`),
    endDate: config.endDate ?? new Date(`${config.year}-12-31`),
    startFilingDate:
      config.startFilingDate ?? new Date(`${ctx.nextYear}-03-01`),
    endFilingDate: config.endFilingDate ?? new Date(`${ctx.nextYear}-04-30`),
    sections: structuredClone([
      createPersonalSection(ctx),
      createIncomeSection(ctx),
      DonationsSection,
      createReliefSection(ctx),
      RebateSection,
      OtherSection,
      createPaidSection(ctx),
    ]),
    calculations: structuredClone(createCalculations()),
  };

  config.applyDelta?.(draft);

  const { sections, locales } = projectFormBeSections(draft.sections);

  return {
    financialYear: {
      type: "BE",
      year: draft.year,
      startDate: draft.startDate,
      endDate: draft.endDate,
      startFilingDate: draft.startFilingDate,
      endFilingDate: draft.endFilingDate,
      sections,
      calculations: draft.calculations,
    },
    locales,
  };
}
