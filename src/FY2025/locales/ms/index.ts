import { YearLocaleBundle } from "@/types/locale";
import { sectionsMs } from "./sections";
import { personalMs } from "./1-personal";
import { incomeMs } from "./2-income";
import { donationsMs } from "./3-donations";
import { reliefAMs } from "./4-relief-a";
import { reliefBMs } from "./4-relief-b";
import { rebateOtherPaidMs } from "./5-rebate-6-other-7-paid";

export const FY2025MsBundle: YearLocaleBundle = {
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
