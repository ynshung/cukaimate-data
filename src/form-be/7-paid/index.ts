import { Section } from "@/types/financial-year";
import { FormBeContext } from "../context";
import { PAID_IDS } from "./constants";
import { createMTD } from "./MTD";
import { createSection107D } from "./Section107D";
import { createSelfInstalments } from "./SelfInstalments";

export function createPaidSection(ctx: FormBeContext): Section {
  return {
    id: PAID_IDS.SECTION,
    title: "Tax Paid",
    icon: "money-bill-transfer",
    questions: [
      createMTD(ctx),
      createSection107D(ctx),
      createSelfInstalments(ctx),
    ],
    color: "#658d40",
  };
}
