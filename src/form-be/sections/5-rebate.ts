import {
  ASSESSMENT_TYPE_OPTIONS,
  CURRENT_STATUS_OPTIONS,
  GlobalCalculations,
  PERSONAL_IDS,
  REBATE_IDS,
} from "../ids";
import { FormBeQuestion, FormBeSection } from "../schema";

const SelfRebate: FormBeQuestion = {
  id: REBATE_IDS.SELF,
  title: "Self Rebate",
  description:
    "A rebate for individuals with chargeable income of RM35,000 or less.",
  allowAttachment: false,
  inputType: {
    type: "number",
    isCurrency: true,
    fixed: 400,
  },
  i18n: {
    ms: {
      title: "Rebat Sendiri",
      description:
        "Rebat cukai bagi individu dengan pendapatan bercukai tidak melebihi RM35,000.",
    },
  },
};

const SpouseRebate: FormBeQuestion = {
  id: REBATE_IDS.SPOUSE,
  title: "Husband/Wife Rebate",
  description:
    "A rebate granted when a spouse has no income or elects for joint assessment.",
  allowAttachment: false,
  inputType: {
    type: "number",
    isCurrency: true,
    fixed: 400,
  },
  visibilityCondition: {
    type: "and",
    conditions: [
      {
        type: "string",
        dependsOn: PERSONAL_IDS.ASSESSMENT_TYPE,
        value: ASSESSMENT_TYPE_OPTIONS.SEPARATE,
        operator: "neq",
      },
      {
        type: "string",
        dependsOn: PERSONAL_IDS.CURRENT_STATUS,
        value: CURRENT_STATUS_OPTIONS.MARRIED,
        operator: "eq",
      },
    ],
  },
  i18n: {
    ms: {
      title: "Rebat Suami / Isteri",
      description:
        "Rebat cukai apabila pasangan tiada pendapatan atau memilih taksiran bersama.",
    },
  },
};

const LowIncomeSection: FormBeSection = {
  id: REBATE_IDS.LOW_INCOME_SECTION,
  title: "Low Income",
  questions: [SelfRebate, SpouseRebate],
  visibilityCondition: {
    type: "number",
    dependsOn: GlobalCalculations.CHARGEABLE_INCOME,
    value: 35000,
    operator: "lte",
  },
  noSubsectionDisplay: true,
  i18n: {
    ms: {
      title: "Pendapatan Rendah",
    },
  },
};

const ZakatFitrah: FormBeQuestion = {
  id: REBATE_IDS.ZAKAT_FITRAH,
  icon: "mosque",
  title: "Zakat & Fitrah",
  description:
    "Rebate for obligatory religious payments made during the basis year.",
  allowAttachment: true,
  inputType: {
    type: "number",
    isCurrency: true,
  },
  i18n: {
    ms: {
      title: "Zakat & Fitrah",
      description:
        "Rebat bagi bayaran zakat dan fitrah wajib yang dibuat dalam tahun asas.",
    },
  },
};

const DepartureLevy: FormBeQuestion = {
  id: REBATE_IDS.DEPARTURE_LEVY,
  icon: "plane-departure",
  title: "Departure Levy",
  description:
    "A rebate for travel out of Malaysia for religious pilgrimage (e.g., Umrah) by air (twice in lifetime).",
  allowAttachment: true,
  inputType: {
    type: "number",
    isCurrency: true,
  },
  explanatoryNotes: `This tax rebate is granted to any individual who leaves Malaysia by air for the purpose of performing umrah or other religious pilgrimage but NOT for the purpose of performing hajj.

  The rebate granted is equivalent to the **amount of departure levy paid** but the claim is **limited to two (2) trips in a lifetime**.

Eligibility to claim shall be evidenced by the following documents:
- the boarding pass; and
- in the case of:
  - **umrah**: a copy of the visa issued by the embassy of the Kingdom of Saudi Arabia
  - **any other religious pilgrimage**: A written verification by a religious body recognised by the Committee for the Promotion of Inter Religious Understanding and Harmony Among Adherents, Department of National Unity and Integration in the Prime Minister’s Department.
  
Rate of departure levy:
- **ASEAN countries**: Economy: RM8, Other: RM50
- **Non-ASEAN countries**: Economy: RM20, Other: RM150

For the following types of assessment:
- joint assessment;
- separate assessment; or
- assessment on self whose spouse has no income, no source of income or no total income

The individual in whose name the assessment is raised, is:
- eligible to claim for the amount of departure levy paid on own self travel.
- NOT eligible to claim if the depature levy is paid for the behalf of spouse, family member or other party.
- NOT eligible to claim if the depature levy for own travel is paid by other party.`,
  i18n: {
    ms: {
      title: "Levi Pelepasan",
      description:
        "Rebat bagi perjalanan udara meninggalkan Malaysia untuk menunaikan umrah atau ziarah keagamaan lain (terhad dua kali seumur hidup).",
      explanatoryNotes: `Rebat cukai ini diberikan kepada mana-mana individu yang meninggalkan Malaysia melalui udara untuk tujuan menunaikan umrah atau ziarah ke tempat suci untuk tujuan keagamaan agama lain tetapi BUKAN untuk menunaikan haji.

Rebat yang dibenarkan adalah bersamaan **amaun levi pelepasan yang dibayar** tetapi tuntutan adalah **terhad kepada dua (2) kali perjalanan seumur hidup**.

Kelayakan tuntutan hendaklah dibuktikan dengan dokumen berikut:
- pas masuk (boarding pass); dan
- bagi kes:
  - **umrah**: salinan visa yang dikeluarkan oleh kedutaan Arab Saudi
  - **ziarah ke tempat suci bagi tujuan keagamaan agama lain**: pengesahan perjalanan yang sah daripada badan keagamaan yang diiktiraf oleh Jawatankuasa Keharmonian Antara Penganut Agama di Kementerian Perpaduan Negara.

Kadar levi pelepasan:
- **Negara ASEAN**: Kelas ekonomi: RM8, Selain kelas ekonomi: RM50
- **Selain negara ASEAN**: Kelas ekonomi: RM20, Selain kelas ekonomi: RM150

Bagi jenis taksiran berikut:
- taksiran bersama;
- taksiran berasingan; atau
- taksiran diri sendiri di mana pasangan tiada pendapatan, tiada punca pendapatan atau tiada jumlah pendapatan

Individu yang atas namanya taksiran itu dibangkitkan:
- hanya layak menuntut levi pelepasan yang dibayar bagi perjalanan diri sendiri;
- TIDAK layak menuntut levi pelepasan yang dibayar bagi perjalanan pasangannya, ahli keluarga atau orang lain;
- TIDAK layak menuntut levi pelepasan bagi perjalanan sendiri yang dibayar oleh pihak lain.`,
    },
  },
};

export const RebateSection: FormBeSection = {
  id: REBATE_IDS.SECTION,
  title: "Rebates",
  icon: "percent",
  questions: [LowIncomeSection, ZakatFitrah, DepartureLevy],
  color: "#e5772e",
  i18n: {
    ms: {
      title: "Rebat",
    },
  },
};
