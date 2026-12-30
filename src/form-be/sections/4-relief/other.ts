import { FormBeContext } from "../../context";
import { RELIEF_IDS } from "../../ids";
import { FormBeQuestion, FormBeSection } from "../../schema";

function createResidentialInterestNotes(ctx: FormBeContext): string {
  return `To qualify an individual to claim this deduction, the following conditions must be fulfilled:
1. The residential property is the first residential property purchased by the individual to be occupied as his place of residence and limited to only one unit;
2. The Sale and Purchase Agreement for the purchase is executed on or after 1 January 2025 but not later than 31 December 2027; and
3. The individual shall not derive any income in respect of that residential property.

The amount of individual tax deduction on the allowable interest paid is for three (3) consecutive years of assessment beginning from the year in which the interest is first expended, and the individual is not allowed to choose the preferred year of assessment for claiming the deduction.

See examples in the [full explanatory notes](${ctx.fullNotesPage(31)}) under page 31.`;
}

function createResidentialInterestNotesMs(ctx: FormBeContext): string {
  return `Bagi melayakkan individu menuntut potongan ini, syarat-syarat berikut perlu dipatuhi:
1. Rumah kediaman tersebut hendaklah rumah kediaman pertama yang dibeli oleh individu untuk diduduki sebagai tempat tinggal dan terhad kepada satu unit sahaja;
2. Perjanjian jual beli hendaklah disempurnakan dalam tempoh 1 Januari 2025 hingga 31 Disember 2027; dan
3. Individu tidak memperoleh apa-apa pendapatan atas rumah kediaman pertama tersebut.

Amaun potongan cukai individu ke atas bayaran faedah yang dibenarkan adalah bagi tiga (3) tahun taksiran berturut-turut bermula dari tahun faedah mula dibayar dan individu tidak boleh memilih tahun taksiran yang ingin dituntut potongan.

Lihat contoh dalam [nota penerangan penuh](${ctx.fullNotesPageMs(32)}) pada muka surat 32.`;
}

const EVChargingFacility: FormBeQuestion = {
  id: RELIEF_IDS.EV_CHARGING_FACILITY,
  icon: "charging-station",
  title: "EV Charging Facility",
  description:
    "Costs for installing, renting, or buying equipment or subscription for home electric vehicle charging (not for business use).",
  inputType: {
    type: "number",
    isCurrency: true,
  },
  allowAttachment: true,
  explanatoryNotes: `A deduction limited to a maximum of RM2,500 expended for the electric vehicle charging facility as follows:
1. Cost of installation of electric vehicle charging;
2. Purchase including hire-purchase of electric vehicle charging;
3. Rental of electric vehicle charging; or
4. Subscription for use of electric vehicle charging facility

The allowable deduction is effective for the Year of Assessment 2024 and 2027.`,
  i18n: {
    ms: {
      title: "Kemudahan Pengecasan EV",
      description:
        "Kos pemasangan, sewaan, pembelian peralatan atau langganan kemudahan pengecasan kenderaan elektrik di rumah (bukan kegunaan perniagaan).",
      explanatoryNotes: `Potongan terhad kepada maksimum RM2,500 atas amaun yang dibelanjakan untuk bayaran kemudahan pengecasan kenderaan elektrik seperti berikut:
1. Kos pemasangan alat pengecasan kenderaan elektrik;
2. Pembelian termasuk pembelian secara sewa beli alat pengecasan kenderaan elektrik;
3. Sewaan alat pengecasan kenderaan elektrik; atau
4. Yuran langganan kemudahan pengecasan kenderaan elektrik.

Potongan dibenarkan bagi Tahun Taksiran 2024 hingga 2027.`,
    },
  },
};

const FoodWasteCompost: FormBeQuestion = {
  id: RELIEF_IDS.FOOD_WASTE,
  icon: "worm",
  title: "Food Waste Compost",
  description:
    "Purchase of food waste compost machine for household use, deduction allowed once every 3 years.",
  inputType: {
    type: "number",
    isCurrency: true,
  },
  allowAttachment: true,
  i18n: {
    ms: {
      title: "Mesin Kompos Sisa Makanan",
      description:
        "Pembelian mesin kompos sisa makanan bagi kegunaan isi rumah, potongan dibenarkan sekali setiap 3 tahun.",
    },
  },
};

const SustainabilitySection: FormBeSection = {
  id: RELIEF_IDS.SUSTAINABILITY,
  title: "Sustainability",
  icon: "leaf",
  questions: [EVChargingFacility, FoodWasteCompost],
  sectionLimit: {
    type: "fixed-limit",
    limit: 2500,
  },
  i18n: {
    ms: {
      title: "Kelestarian",
    },
  },
};

function createResidentialUnder500000(ctx: FormBeContext): FormBeQuestion {
  return {
    id: RELIEF_IDS.RESIDENTIAL_INTEREST_500000,
    title: "Property under RM500,000",
    description:
      "Interest paid for the first home (value not more than RM500,000), which you lived in and signed the agreement between January 1, 2025, and December 31, 2027.",
    inputType: {
      type: "number",
      isCurrency: true,
      totalLimit: {
        type: "fixed-limit",
        limit: 7000,
      },
    },
    allowAttachment: true,
    explanatoryNotes: createResidentialInterestNotes(ctx),
    i18n: {
      ms: {
        title: "Rumah sehingga RM500,000",
        description:
          "Faedah pinjaman rumah kediaman pertama (harga tidak melebihi RM500,000) untuk diduduki sendiri dengan perjanjian jual beli disempurnakan antara 1 Januari 2025 hingga 31 Disember 2027.",
        explanatoryNotes: createResidentialInterestNotesMs(ctx),
      },
    },
  };
}

function createResidentialUnder750000(ctx: FormBeContext): FormBeQuestion {
  return {
    id: RELIEF_IDS.RESIDENTIAL_INTEREST_750000,
    title: "Property under RM750,000",
    description:
      "Interest paid for the first home (value between RM500,001 and RM750,000), which you lived in and signed the agreement between January 1, 2025, and December 31, 2027.",
    inputType: {
      type: "number",
      isCurrency: true,
      totalLimit: {
        type: "fixed-limit",
        limit: 5000,
      },
    },
    allowAttachment: true,
    explanatoryNotes: createResidentialInterestNotes(ctx),
    i18n: {
      ms: {
        title: "Rumah sehingga RM750,000",
        description:
          "Faedah pinjaman rumah kediaman pertama (harga melebihi RM500,000 sehingga RM750,000) untuk diduduki sendiri dengan perjanjian jual beli disempurnakan antara 1 Januari 2025 hingga 31 Disember 2027.",
        explanatoryNotes: createResidentialInterestNotesMs(ctx),
      },
    },
  };
}

function createResidentialInterestSection(ctx: FormBeContext): FormBeSection {
  return {
    id: RELIEF_IDS.RESIDENTIAL_INTEREST,
    title: "Residential Interest",
    icon: "house-chimney",
    questions: [
      createResidentialUnder500000(ctx),
      createResidentialUnder750000(ctx),
    ],
    i18n: {
      ms: {
        title: "Faedah Pinjaman Rumah",
      },
    },
  };
}

export function createOtherReliefSection(ctx: FormBeContext): FormBeSection {
  return {
    id: RELIEF_IDS.OTHER_SECTION,
    title: "Other",
    icon: "list-ol",
    questions: [SustainabilitySection, createResidentialInterestSection(ctx)],
    i18n: {
      ms: {
        title: "Lain-lain",
      },
    },
  };
}
