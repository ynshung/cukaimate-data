import { Question } from "@/types/financial-year";
import { FormBeContext } from "../context";
import { PAID_IDS } from "./constants";

export function createMTD(ctx: FormBeContext): Question {
  return {
    id: PAID_IDS.MTD,
    title: "Monthly Tax Deductions (MTD)",
    description: "Deductions amount made by the employer in the tax year.",
    allowAttachment: true,
    inputType: {
      type: "number",
      isCurrency: true,
    },
    explanatoryNotes: `Enter the deductions amount made by the employer in the year ${ctx.year} in respect of the following income in this item:

1. Income for the year ${ctx.year};
2. Employment income of preceding years (including bonus, director’s fee, arrears, etc.) paid in the year ${ctx.year}; and
3. Employment income in respect of other year(s) paid in advance in the year ${ctx.year}.

Example: Salary for the month of January ${ctx.nextYear} paid in December ${ctx.year} and MTD is paid on or before 15 January ${ctx.nextYear}.`,
  };
}
