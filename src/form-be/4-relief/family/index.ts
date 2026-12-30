import { Section } from "@/types/financial-year";
import { FormBeContext } from "../../context";
import { RELIEF_IDS } from "../constants";
import { Alimony } from "./Alimony";
import { createBreastfeedingEquipment } from "./BreastfeedingEquipment";
import { Child } from "./Child";
import { createChildCareFees } from "./ChildCareFees";
import { DisabledSpouse } from "./DisabledSpouse";
import { Spouse } from "./Spouse";
import { createSSPN } from "./SSPN";

export function createFamilySection(ctx: FormBeContext): Section {
  return {
    id: RELIEF_IDS.FAMILY_SECTION,
    title: "Family",
    icon: "people-roof",
    questions: [
      createBreastfeedingEquipment(ctx),
      createChildCareFees(ctx),
      createSSPN(ctx),
      Spouse,
      Alimony,
      DisabledSpouse,
      Child,
    ],
  };
}
