import { Question } from "@/types/financial-year";
import { FormBeContext } from "../context";
import { PERSONAL_IDS } from "./constants";

export function createCurrentStatus(ctx: FormBeContext): Question {
  return {
    id: PERSONAL_IDS.CURRENT_STATUS,
    icon: "person-circle-question",
    title: "Current Status",
    description: `What is your current status as of 31 December ${ctx.year}?`,
    allowAttachment: false,
    inputType: {
      type: "select",
      options: [
        {
          value: "single",
          title: "Single",
        },
        {
          value: "married",
          title: "Married",
        },
        {
          value: "divorced-widowed",
          title: "Divorced / Widowed",
        },
      ],
    },
  };
}
