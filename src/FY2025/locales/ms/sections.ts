import { PERSONAL_IDS } from "../../1-personal/constants";
import { INCOME_IDS } from "../../2-income/constants";
import { DONATIONS_IDS } from "../../3-donations/constants";
import { RELIEF_IDS } from "../../4-relief/constants";
import { REBATE_IDS } from "../../5-rebate/constants";
import { OTHER_IDS } from "../../6-other/constants";
import { PAID_IDS } from "../../7-paid/constants";
import { SectionTranslation } from "@/types/locale";

export const sectionsMs: Record<string, SectionTranslation> = {
  [PERSONAL_IDS.SECTION]: {
    title: "Maklumat Individu",
  },
  [INCOME_IDS.SECTION]: {
    title: "Pendapatan",
  },
  [DONATIONS_IDS.SECTION]: {
    title: "Derma",
  },
  [DONATIONS_IDS.SECTION_DETAILS]: {
    title: "Derma",
  },
  [DONATIONS_IDS.F2_SECTION]: {
    title: "Derma Terpilih",
  },
  [RELIEF_IDS.SECTION]: {
    title: "Pelepasan",
  },
  [RELIEF_IDS.PARENT_SECTION]: {
    title: "Ibu Bapa & Datuk Nenek",
  },
  [RELIEF_IDS.EDUCATION_SECTION]: {
    title: "Pendidikan",
  },
  [RELIEF_IDS.MEDICAL_SECTION]: {
    title: "Perubatan",
  },
  [RELIEF_IDS.MEDICAL_EXPENSE_SECTION]: {
    title: "Perbelanjaan Perubatan",
  },
  [RELIEF_IDS.MEDICAL_EXAM_SECTION]: {
    title: "Pemeriksaan Perubatan",
  },
  [RELIEF_IDS.CHILD_DISABILITY_SECTION]: {
    title: "Anak Kurang Upaya",
  },
  [RELIEF_IDS.LIFESTYLE_SECTION]: {
    title: "Gaya Hidup",
  },
  [RELIEF_IDS.SPORTS_SECTION]: {
    title: "Sukan",
  },
  [RELIEF_IDS.FAMILY_SECTION]: {
    title: "Keluarga",
  },
  [RELIEF_IDS.INSURANCE_SECTION]: {
    title: "Insurans",
  },
  [RELIEF_IDS.OTHER_SECTION]: {
    title: "Lain-lain",
  },
  [RELIEF_IDS.SUSTAINABILITY]: {
    title: "Kelestarian",
  },
  [RELIEF_IDS.RESIDENTAL_INTEREST]: {
    title: "Faedah Pinjaman Rumah",
  },
  [REBATE_IDS.SECTION]: {
    title: "Rebat",
  },
  [REBATE_IDS.LOW_INCOME_SECTION]: {
    title: "Pendapatan Rendah",
  },
  [OTHER_IDS.SECTION]: {
    title: "Potongan Lain",
  },
  [PAID_IDS.SECTION]: {
    title: "Cukai Dibayar",
  },
};
