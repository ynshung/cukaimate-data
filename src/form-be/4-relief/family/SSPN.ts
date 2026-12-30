import { Question } from "@/types/financial-year";
import { FormBeContext } from "../../context";
import { RELIEF_IDS } from "../constants";

export function createSSPN(ctx: FormBeContext): Question {
  return {
    id: RELIEF_IDS.SSPN,
    icon: "graduation-cap",
    title: "SSPN Net Deposit",
    description:
      "The net amount deposited into the National Education Savings Scheme (Deposit minus Withdrawal).",
    inputType: {
      type: "number",
      isCurrency: true,
      totalLimit: {
        type: "fixed-limit",
        limit: 8000,
      },
    },
    allowAttachment: true,
    explanatoryNotes: `This relief is extended and shall take effect for the **years of assessment 2025 to 2027**.

  Amount deposited in SSPN by an individual for the purpose of financing their children’s education are allowable as a deduction, **limited to RM8,000**, subject to the following conditions:

1. The allowable deduction is limited to the net amount deposited in that basis year only. (Deposit minus Withdrawal).

2. For a husband or wife who is assessed separately for a year of assessment, the deduction may only be claimed by either the husband or the wife who made the SSPN savings. Refer to Example 2.

3. The allowable maximum claim is RM8,000 even if the number of children exceeds one.

See example of distribution of relief for separate or joint assessment in the [full explanatory notes](${ctx.fullNotesPage(25)}) under page 25.`,
  };
}
