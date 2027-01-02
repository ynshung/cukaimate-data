import { RELIEF_IDS } from "../../ids";
import { FormBeQuestion, FormBeSection } from "../../schema";

const SportsEquipment: FormBeQuestion = {
  id: RELIEF_IDS.SPORTS_EQUIPMENT,
  icon: "futbol",
  title: "Sports Equipment",
  description:
    "Purchase of sports gear for activities under the Sports Development Act (excluding motorized bikes) for self, spouse, child or parents (Malaysian).",
  inputType: {
    type: "number",
    isCurrency: true,
  },
  allowAttachment: true,
  explanatoryNotes: `Expenditure for the purchase of sports equipment for any sports activity listed under the Sports Development Act 1997 (**EXCLUDING motorized two-wheel bicycles**) for the use by own self, spouse, child or parents.`,
  i18n: {
    ms: {
      title: "Peralatan Sukan",
      description:
        "Pembelian peralatan sukan bagi aktiviti di bawah Akta Pembangunan Sukan (tidak termasuk basikal bermotor) untuk diri sendiri, pasangan, anak atau ibu bapa (bermastautin di Malaysia).",
      explanatoryNotes: `Perbelanjaan bagi pembelian peralatan sukan bagi apa-apa aktiviti sukan yang disenaraikan di bawah Akta Pembangunan Sukan 1997 (**TIDAK termasuk basikal roda dua bermotor**) untuk kegunaan diri sendiri, pasangan, anak atau ibu bapa dibenarkan sebagai potongan.`,
    },
  },
};

const SportsFacilityFees: FormBeQuestion = {
  id: RELIEF_IDS.SPORTS_FACILITY_FEES,
  icon: "flag-checkered",
  title: "Sports Facility Fees",
  description:
    "Rental or entrance fees for using sports facilities for self, spouse, child or parents (Malaysian).",
  inputType: {
    type: "number",
    isCurrency: true,
  },
  allowAttachment: true,
  i18n: {
    ms: {
      title: "Sewa / Fi Fasiliti Sukan",
      description:
        "Bayaran sewa atau fi kemasukan fasiliti sukan untuk diri sendiri, pasangan, anak atau ibu bapa (bermastautin di Malaysia).",
    },
  },
};

const CompetitionFees: FormBeQuestion = {
  id: RELIEF_IDS.COMPETITION_FEES,
  icon: "trophy",
  title: "Competition Fees",
  description:
    "Registration fees for licensed sports competitions for self, spouse, child or parents (Malaysian).",
  inputType: {
    type: "number",
    isCurrency: true,
  },
  allowAttachment: true,
  explanatoryNotes: `Expenditure for payments of registration fee for any sports competition where the organizer is approved and licensed by the Commissioner of Sports under the Sport Development Act 1997 for the use by own self, spouse or child.`,
  i18n: {
    ms: {
      title: "Fi Pertandingan Sukan",
      description:
        "Fi pendaftaran bagi menyertai pertandingan sukan berlesen untuk diri sendiri, pasangan, anak atau ibu bapa (bermastautin di Malaysia).",
      explanatoryNotes: `Perbelanjaan bayaran fi pendaftaran bagi penyertaan apa-apa pertandingan sukan yang mana penganjur tersebut diluluskan dan dilesenkan oleh Pesuruhjaya Sukan di bawah Akta Pembangunan Sukan 1997 untuk kegunaan diri sendiri, pasangan atau anak.`,
    },
  },
};

const GymSportsTraining: FormBeQuestion = {
  id: RELIEF_IDS.GYM_SPORTS_TRAINING,
  icon: "dumbbell",
  title: "Gym/Sports Training",
  description:
    "Gym memberships or sports training fees provided by registered clubs or companies for self, spouse, child or parents (Malaysian).",
  inputType: {
    type: "number",
    isCurrency: true,
  },
  allowAttachment: true,
  explanatoryNotes: `Expenses for gym membership fees or sports training fees provided by sports associations or clubs registered with the Commissioner of Sports or companies incorporated under the Companies Act 2016 [Act 777] to carrying out sports activities listed under the Sports Development Act 1997 [Act 576].`,
  i18n: {
    ms: {
      title: "Gimnasium / Latihan Sukan",
      description:
        "Fi keahlian gimnasium atau yuran latihan sukan yang disediakan oleh kelab atau syarikat berdaftar untuk diri sendiri, pasangan, anak atau ibu bapa (bermastautin di Malaysia).",
      explanatoryNotes: `Perbelanjaan bayaran fi keahlian gimnasium atau yuran latihan sukan yang disediakan oleh persatuan atau kelab sukan yang berdaftar dengan Pesuruhjaya Sukan atau syarikat yang diperbadankan di bawah Akta Syarikat 2016 [Akta 777] untuk menjalankan aktiviti sukan yang disenaraikan di bawah Akta Pembangunan Sukan 1997 [Akta 576].`,
    },
  },
};

export const SportsSection: FormBeSection = {
  id: RELIEF_IDS.SPORTS_SECTION,
  title: "Sports",
  icon: "person-running",
  questions: [
    SportsEquipment,
    SportsFacilityFees,
    CompetitionFees,
    GymSportsTraining,
  ],
  sectionLimit: {
    type: "fixed-limit",
    limit: 1000,
  },
  i18n: {
    ms: {
      title: "Sukan",
    },
  },
};
