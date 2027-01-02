import { FormBeContext } from "../context";
import {
  ASSESSMENT_TYPE_OPTIONS,
  CURRENT_STATUS_OPTIONS,
  PERSONAL_IDS,
} from "../ids";
import { FormBeQuestion, FormBeSection } from "../schema";

function createCurrentStatus(ctx: FormBeContext): FormBeQuestion {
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
          value: CURRENT_STATUS_OPTIONS.SINGLE,
          title: "Single",
        },
        {
          value: CURRENT_STATUS_OPTIONS.MARRIED,
          title: "Married",
        },
        {
          value: CURRENT_STATUS_OPTIONS.DIVORCED_WIDOWED,
          title: "Divorced / Widowed",
        },
      ],
    },
    i18n: {
      ms: {
        title: "Status Semasa",
        description: `Apakah status anda pada 31 Disember ${ctx.year}?`,
        options: {
          [CURRENT_STATUS_OPTIONS.SINGLE]: "Bujang",
          [CURRENT_STATUS_OPTIONS.MARRIED]: "Berkahwin",
          [CURRENT_STATUS_OPTIONS.DIVORCED_WIDOWED]: "Bercerai / Balu / Duda",
        },
      },
    },
  };
}

const AssessmentType: FormBeQuestion = {
  id: PERSONAL_IDS.ASSESSMENT_TYPE,
  icon: "arrows-to-dot",
  title: "Assessment Type",
  description: "Are you filing with your spouse, separate or by yourself?",
  allowAttachment: false,
  inputType: {
    type: "select",
    options: [
      {
        value: ASSESSMENT_TYPE_OPTIONS.JOINT,
        title: "Joint",
      },
      {
        value: ASSESSMENT_TYPE_OPTIONS.SEPARATE,
        title: "Separate",
      },
      {
        value: ASSESSMENT_TYPE_OPTIONS.SELF_SPOUSE_NO_INCOME,
        title: "Self where spouse has no income",
      },
    ],
  },
  visibilityCondition: {
    type: "string",
    dependsOn: PERSONAL_IDS.CURRENT_STATUS,
    value: CURRENT_STATUS_OPTIONS.MARRIED,
    operator: "eq",
  },
  tips: "The best way to check if you should file for joint or separate assessment is to prepare the tax return in both ways to see which is more beneficial.",
  explanatoryNotes: `Choose ‘Joint’ if the spouse elects for joint assessment to be raised in the name of the husband/wife. He or she does not have to fill in items B10 to B23 and Part G of her Form BE.`,
  i18n: {
    ms: {
      title: "Jenis Taksiran",
      description:
        "Adakah anda memilih taksiran bersama pasangan, berasingan atau diri sendiri?",
      options: {
        [ASSESSMENT_TYPE_OPTIONS.JOINT]: "Bersama",
        [ASSESSMENT_TYPE_OPTIONS.SEPARATE]: "Berasingan",
        [ASSESSMENT_TYPE_OPTIONS.SELF_SPOUSE_NO_INCOME]:
          "Sendiri (pasangan tiada pendapatan)",
      },
      tips: "Cara terbaik untuk menentukan sama ada anda patut memilih taksiran bersama atau berasingan adalah dengan menyediakan pengiraan cukai bagi kedua-dua cara untuk melihat mana yang lebih menguntungkan.",
      explanatoryNotes: `Pilih ‘Bersama’ jika pasangan memilih taksiran bersama untuk dikeluarkan atas nama suami / isteri. Pasangan tersebut tidak perlu mengisi ruang B11 hingga B28 dan Bahagian G Borang BE.`,
    },
  },
};

const TaxBorneEmployer: FormBeQuestion = {
  id: PERSONAL_IDS.TAX_BORNE_EMPLOYER,
  icon: "user-tie",
  title: "Tax Borne by Employer",
  description: "Does your company pay taxes on your behalf?",
  allowAttachment: false,
  inputType: {
    type: "boolean",
  },
  explanatoryNotes:
    "Income tax liability of an employee is paid by the employer which this benefit falls within the definition of a perquisite (tax allowance). Perquisite is part of the gross income from employment under paragraph 13(1)(a) of the ITA 1967. Refer to Public Ruling No. 3/2024",
  i18n: {
    ms: {
      title: "Cukai Ditanggung Majikan",
      description: "Adakah majikan menanggung cukai pendapatan bagi pihak anda?",
      explanatoryNotes: `Cukai pendapatan pekerja yang ditanggung oleh majikannya merupakan manfaat yang tergolong dalam definisi perkuisit (elaun cukai) dan adalah sebahagian daripada pendapatan kasar daripada penggajian di bawah perenggan 13(1)(a) ACP 1967. Rujuk Ketetapan Umum No. 3/2024.`,
    },
  },
};

const AccountOutsideMalaysia: FormBeQuestion = {
  id: PERSONAL_IDS.ACCOUNT_OUTSIDE_MALAYSIA,
  icon: "earth-americas",
  title: "Account Outside Malaysia",
  description: "Do you have any financial accounts outside Malaysia?",
  allowAttachment: false,
  inputType: {
    type: "boolean",
  },
  explanatoryNotes: `This declaration is a counter check measure to ensure compliance of the **Malaysian tax law**, in line with Malaysia’s commitment to the **Automatic Exchange of Financial Account Information** with other tax jurisdictions. Under this commitment, Malaysia will also be receiving information on financial accounts kept at overseas by Malaysian tax resident.

However, please note that having a financial account(s) in overseas is not an indication that a tax non-compliance has occurred.

**“Financial Account”** refers to a financial account maintained by a financial institution outside Malaysia which includes:

### (i) Depository Accounts
* Savings account, current account and other deposit accounts.

### (ii) Custodial Accounts
* An account (other than an Insurance Contract or Annuity Contract) for the benefit of another person that holds any financial instrument or contract held for investment.

### (iii) Cash Value Insurance Contracts
* An insurance contract where the policyholder is entitled to receive payment on surrender or termination of the contract. 
* An insurance contract will also be a Cash Value Insurance Contract where the policyholder can borrow against the contract. 
* It is an investment product that has an element of life insurance attached to it. The life insurance element usually is small compared to the investment element.

### (iv) Annuity Contracts
A contract:
* Under which the issuer agrees to make payments for a period of time determined in whole or in part by reference to the life expectancy of one or more individuals; or
* That is considered to be an annuity contract in accordance with the law, regulation or practice of Malaysia in which the contract was issued and under which the issuer agrees to make payments for a term of years.

### (v) Equity and Debt Interests in Investment Entities.
  `,
  i18n: {
    ms: {
      title: "Akaun di Luar Negara",
      description:
        "Adakah anda mempunyai akaun kewangan di institusi kewangan di luar Malaysia?",
      explanatoryNotes: `Pengisytiharan ini bertujuan untuk memastikan pematuhan terhadap **undang-undang percukaian Malaysia**, selaras dengan komitmen Malaysia terhadap **Pertukaran Automatik Maklumat Akaun Kewangan** dengan Negara-negara Pejanji. Di bawah komitmen tersebut, Malaysia akan menerima maklumat berkenaan akaun kewangan yang disimpan di luar negara oleh pemastautin cukai Malaysia.

Walau bagaimanapun, status mempunyai akaun kewangan di luar negara bukanlah petunjuk bahawa berlakunya ketidakpatuhan cukai.

**“Akaun Kewangan”** merujuk kepada akaun kewangan yang disenggara oleh institusi kewangan di luar Malaysia yang merangkumi:

### (i) Akaun Depositori
* Akaun simpanan, akaun semasa dan akaun deposit lain.

### (ii) Akaun Jagaan (Custodial)
* Akaun (selain daripada Kontrak Insurans atau Kontrak Anuiti) untuk manfaat orang lain yang memegang sebarang instrumen kewangan atau kontrak untuk pelaburan.

### (iii) Kontrak Insurans Nilai Tunai
* Kontrak Insurans Nilai Tunai ialah satu kontrak insurans yang mana pemegang polisi berhak menerima pembayaran semasa penyerahan atau penamatan kontrak.
* Kontrak insurans juga akan menjadi Kontrak Insurans Nilai Tunai apabila pemegang polisi boleh meminjam di bawah kontrak tersebut.
* Ia adalah produk pelaburan yang mempunyai unsur insurans hayat di dalamnya. Elemen insurans hayat biasanya kecil berbanding dengan elemen pelaburan.

### (iv) Kontrak Anuiti
Suatu kontrak:
* Di mana pihak yang menawarkannya bersetuju untuk membuat pembayaran untuk jangka masa yang ditentukan secara keseluruhan atau sebahagian dengan merujuk kepada jangka hayat satu atau lebih individu; atau
* Yang dianggap sebagai kontrak anuiti di bawah undang-undang, peraturan atau praktis di Malaysia di mana kontrak itu dibuat dan pihak yang menawarkan bersetuju untuk membuat pembayaran dalam satu jangka masa tertentu.

### (v) Kepentingan Ekuiti dan Hutang dalam Entiti Pelaburan`,
    },
  },
};

const DisposalProperty: FormBeQuestion = {
  id: PERSONAL_IDS.DISPOSAL_PROPERTY,
  icon: "house-flag",
  title: "Disposal of Property",
  description: "Have you disposed of any property in the tax year?",
  allowAttachment: false,
  inputType: {
    type: "boolean",
  },
  explanatoryNotes: `Refers to chargeable asset under the Real Property Gains Tax Act 1976. See [details](https://www.hasil.gov.my/en/rpgt/).`,
  i18n: {
    ms: {
      title: "Pelupusan Harta Tanah",
      description:
        "Adakah anda melupuskan sebarang aset harta tanah dalam tahun taksiran ini?",
      explanatoryNotes: `Merujuk kepada aset yang boleh dikenakan cukai di bawah Akta Cukai Keuntungan Harta Tanah 1976. Lihat [butiran lanjut](https://www.hasil.gov.my/ckht/).`,
    },
  },
};

export function createPersonalSection(ctx: FormBeContext): FormBeSection {
  return {
    id: PERSONAL_IDS.SECTION,
    title: "Personal Particulars",
    icon: "user",
    questions: [
      createCurrentStatus(ctx),
      AssessmentType,
      TaxBorneEmployer,
      AccountOutsideMalaysia,
      DisposalProperty,
    ],
    i18n: {
      ms: {
        title: "Maklumat Individu",
      },
    },
  };
}
