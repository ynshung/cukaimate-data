import { FinancialYear } from "@/types/financial-year";
import { TranslationLocale, YearLocaleBundle } from "@/types/locale";
import { createPersonalSection } from "./1-personal";
import { createIncomeSection } from "./2-income";
import { DonationsSection } from "./3-donations";
import { createReliefSection } from "./4-relief";
import { RebateSection } from "./5-rebate";
import { OtherSection } from "./6-other";
import { createPaidSection } from "./7-paid";
import { createCalculations } from "./calculations";
import { createFormBeContext, FormBeExplanatoryNotesUrls } from "./context";
import { createMsBundle } from "./locales/ms";

export type { FormBeContext, FormBeExplanatoryNotesUrls } from "./context";
export {
  insertIntoSection,
  removeLocaleQuestion,
  removeNode,
  updateLocaleQuestion,
  updateQuestion,
  updateSection,
} from "./delta";
export type { InsertPosition, SectionNode } from "./delta";

export interface FormBeYearPackage {
  financialYear: FinancialYear;
  locales: Record<TranslationLocale, YearLocaleBundle>;
}

export type FormBeYearDelta = (draft: FormBeYearPackage) => void;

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

  const pkg: FormBeYearPackage = {
    financialYear: {
      type: "BE",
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
    },
    locales: {
      ms: structuredClone(createMsBundle(ctx)),
    },
  };

  config.applyDelta?.(pkg);
  return pkg;
}
