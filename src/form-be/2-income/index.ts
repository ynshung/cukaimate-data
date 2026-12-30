import { Section } from "@/types/financial-year";
import { FormBeContext } from "../context";
import { INCOME_IDS } from "./constants";
import { createDividendsIncome } from "./DividendsIncome";
import { EmploymentCount } from "./EmploymentCount";
import { createEmploymentIncome } from "./EmploymentIncome";
import { NonMalaysiaIncome } from "./NonMalaysiaIncome";
import { createOtherIncome } from "./OtherIncome";
import { RentalIncome } from "./RentalIncome";
import { SpouseIncome } from "./SpouseIncome";

export function createIncomeSection(ctx: FormBeContext): Section {
  return {
    id: INCOME_IDS.SECTION,
    title: "Income",
    icon: "money-bill-1-wave",
    // TODO: Account for zero employment (income), make minimum 1?
    questions: [
      EmploymentCount,
      createEmploymentIncome(ctx),
      createDividendsIncome(ctx),
      RentalIncome,
      createOtherIncome(ctx),
      NonMalaysiaIncome,
      SpouseIncome,
    ],
    color: "#68b24d",
  };
}
