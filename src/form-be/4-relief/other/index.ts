import { Section } from "@/types/financial-year";
import { FormBeContext } from "../../context";
import { RELIEF_IDS } from "../constants";
import { createResidentalInterest } from "./residental-interest";
import { Sustainability } from "./sustainablility";

export function createOtherReliefSection(ctx: FormBeContext): Section {
  return {
    id: RELIEF_IDS.OTHER_SECTION,
    title: "Other",
    icon: "list-ol",
    questions: [Sustainability, createResidentalInterest(ctx)],
  };
}
