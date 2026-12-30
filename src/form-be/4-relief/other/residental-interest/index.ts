import { Section } from "@/types/financial-year";
import { FormBeContext } from "../../../context";
import { RELIEF_IDS } from "../../constants";
import { createResidentUnder500000 } from "./Under500000";
import { createResidentUnder750000 } from "./Under750000";

export function createResidentalInterest(ctx: FormBeContext): Section {
  return {
    id: RELIEF_IDS.RESIDENTAL_INTEREST,
    title: "Residental Interest",
    icon: "house-chimney",
    questions: [
      createResidentUnder500000(ctx),
      createResidentUnder750000(ctx),
    ],
  };
}
