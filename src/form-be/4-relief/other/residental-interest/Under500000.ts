import { Question } from "@/types/financial-year";
import { FormBeContext } from "../../../context";
import { RELIEF_IDS } from "../../constants";
import { createResidentalInterestNotes } from "./constants";

export function createResidentUnder500000(ctx: FormBeContext): Question {
  return {
    id: RELIEF_IDS.RESIDENTAL_INTEREST_500000,
    title: "Property under RM500,000",
    description:
      "Interest paid for the first home (value not more than RM500,000), which you lived in and signed the agreement between January 1, 2025, and December 31, 2027.",
    inputType: {
      type: "number",
      isCurrency: true,
      totalLimit: {
        type: "fixed-limit",
        limit: 7000,
      },
    },
    allowAttachment: true,
    explanatoryNotes: createResidentalInterestNotes(ctx),
  };
}
