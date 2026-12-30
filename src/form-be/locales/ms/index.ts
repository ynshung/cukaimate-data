import { YearLocaleBundle } from "@/types/locale";
import { FormBeContext } from "../../context";
import { createPersonalMs } from "./1-personal";
import { createIncomeMs } from "./2-income";
import { donationsMs } from "./3-donations";
import { createReliefAMs } from "./4-relief-a";
import { createReliefBMs } from "./4-relief-b";
import { createRebateOtherPaidMs } from "./5-rebate-6-other-7-paid";
import { sectionsMs } from "./sections";

export function createMsBundle(ctx: FormBeContext): YearLocaleBundle {
  const personalMs = createPersonalMs(ctx);
  const incomeMs = createIncomeMs(ctx);
  const reliefAMs = createReliefAMs(ctx);
  const reliefBMs = createReliefBMs(ctx);
  const rebateOtherPaidMs = createRebateOtherPaidMs(ctx);

  return {
    overlay: {
      locale: "ms",
      sections: sectionsMs,
      questions: {
        ...personalMs.questions,
        ...incomeMs.questions,
        ...donationsMs.questions,
        ...reliefAMs.questions,
        ...reliefBMs.questions,
        ...rebateOtherPaidMs.questions,
      },
    },
    notes: {
      ...personalMs.notes,
      ...incomeMs.notes,
      ...donationsMs.notes,
      ...reliefAMs.notes,
      ...reliefBMs.notes,
      ...rebateOtherPaidMs.notes,
    },
  };
}
