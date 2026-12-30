import { Section } from "@/types/financial-year";
import { FormBeContext } from "../context";
import { RELIEF_IDS } from "./constants";
import { EducationSection } from "./education";
import { createFamilySection } from "./family";
import { createInsuranceSection } from "./insurance";
import { AngelInvestor } from "./items/AngelInvestor";
import { DisabledIndividual } from "./items/DisabledIndividual";
import { Individual } from "./items/Individual";
import { SupportingEquipment } from "./items/SupportingEquipment";
import { LifestyleSection } from "./lifestyle";
import { MedicalSection } from "./medical";
import { createOtherReliefSection } from "./other";
import { ParentsSection } from "./parents";
import { SportsSection } from "./sports";

export function createReliefSection(ctx: FormBeContext): Section {
  return {
    id: RELIEF_IDS.SECTION,
    title: "Reliefs",
    icon: "hand-holding-heart",
    questions: [
      AngelInvestor,
      Individual,
      ParentsSection,
      SupportingEquipment,
      DisabledIndividual,
      EducationSection,
      MedicalSection,
      LifestyleSection,
      SportsSection,
      createFamilySection(ctx),
      createInsuranceSection(ctx),
      createOtherReliefSection(ctx),
    ],
    color: "#377ffc",
  };
}
