import { Section } from "@/types/financial-year";
import { FormBeContext } from "../../context";
import { RELIEF_IDS } from "../constants";
import { EducationMedicalInsurance } from "./EducationMedicalInsurance";
import { createEPFApprovedSchemes } from "./EPFApprovedSchemes";
import { createLifeInsuranceEPF } from "./LifeInsuranceEPF";
import { PRSAnnuity } from "./PRSAnnuity";
import { SOCSOEIS } from "./SOCSOEIS";

export function createInsuranceSection(ctx: FormBeContext): Section {
  return {
    id: RELIEF_IDS.INSURANCE_SECTION,
    title: "Insurance",
    icon: "shield",
    questions: [
      createLifeInsuranceEPF(ctx),
      createEPFApprovedSchemes(ctx),
      PRSAnnuity,
      EducationMedicalInsurance,
      SOCSOEIS,
    ],
  };
}
