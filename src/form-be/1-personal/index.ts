import { Section } from "@/types/financial-year";
import { FormBeContext } from "../context";
import { AccountOutsideMalaysia } from "./AccountOutsideMalaysia";
import { AssessmentType } from "./AssessmentType";
import { PERSONAL_IDS } from "./constants";
import { createCurrentStatus } from "./CurrentStatus";
import { DisposalProperty } from "./DisposalProperty";
import { TaxBorneEmployer } from "./TaxBorneEmployer";

export function createPersonalSection(ctx: FormBeContext): Section {
  return {
    id: PERSONAL_IDS.SECTION,
    title: "Personal Particulars",
    icon: "user",
    questions: [
      createCurrentStatus(ctx),
      AssessmentType,
      TaxBorneEmployer,
      AccountOutsideMalaysia,
      DisposalProperty,
    ],
  };
}
