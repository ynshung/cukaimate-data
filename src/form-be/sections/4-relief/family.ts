import { FormBeContext } from "../../context";
import {
  ASSESSMENT_TYPE_OPTIONS,
  CURRENT_STATUS_OPTIONS,
  PERSONAL_IDS,
  RELIEF_IDS,
} from "../../ids";
import { FormBeQuestion, FormBeSection } from "../../schema";

function createBreastfeedingEquipment(ctx: FormBeContext): FormBeQuestion {
  return {
    id: RELIEF_IDS.BREASTFEEDING_EQUIPMENT,
    icon: "person-breastfeeding",
    title: "Breastfeeding Equipment",
    description:
      "Purchase of breastfeeding tools for children aged 2 and below (Women only, once every 2 years).",
    inputType: {
      type: "number",
      isCurrency: true,
      totalLimit: {
        type: "fixed-limit",
        limit: 1000,
      },
    },
    allowAttachment: true,
    explanatoryNotes: `- This deduction is allowed exclusively for **women taxpayers**, provided that the individual:
  - is a breastfeeding mother;
  - has incurred expenditure for the purchase of breastfeeding equipment for her own use to breastfeed her own child aged 2 years and below; and
  - makes a claim that is evidenced by receipts issued in respect of the purchase.
- **Breastfeeding equipment** which qualifies are:
  - breast pump kit and ice pack;
  - breast milk collection and storage equipment; and
  - cooler set or cooler bag.
- The amount of deduction is **limited to RM1,000** although the individual has more than one child.
- This deduction is only allowed **ONCE in every two (2) years of assessment**.
-	In the case of a **Combined Assessment**, this deduction is only allowed if the assessment is made **in the name of the wife**.

### Example 1: Joint Assessment in the Wife’s Name
Madam Arina has given birth to a child in the year ${ctx.year} and has purchased breastfeeding equipment at the cost of RM1,700. Her husband who is a non- resident Malaysian citizen **has elected for joint assessment in the name of his wife**.

Madam Arina is entitled to claim this deduction but limited to RM1,000.

### Example 2: Joint Assessment in the Husband’s Name
Madam Sally has given birth to a child in the year ${ctx.year} and has purchased breastfeeding equipment at the cost of RM1,300. Madam Sally **has elected for joint assessment in the name of her husband**.

The claim for this deduction is NOT allowed because the joint assessment is made in the name of Madam Sally’s husband.`,
    i18n: {
      ms: {
        title: "Peralatan Penyusuan Ibu",
        description:
          "Pembelian peralatan penyusuan ibu untuk anak berumur 2 tahun dan ke bawah (Wanita sahaja, sekali setiap 2 tahun).",
        explanatoryNotes: `- Potongan ini dibenarkan khusus untuk **pembayar cukai wanita**, dengan syarat individu:
  - adalah ibu yang menyusukan anak;
  - telah melakukan perbelanjaan atas pembelian peralatan penyusuan ibu untuk kegunaannya bagi menyusukan anaknya yang berumur 2 tahun dan ke bawah; dan
  - membuat tuntutan yang disokong dengan resit atas pembelian.
- **Peralatan penyusuan ibu** yang layak mendapat potongan adalah:
  - set pam susu dan pek ais (breast pump kit dan ice pack);
  - bekas pengumpulan dan penyimpanan susu (breast milk collection and storage equipment); serta
  - set penyejuk atau beg penyejuk (cooler set / cooler bag).
- Amaun potongan adalah **terhad kepada RM1,000** walaupun individu berkenaan mempunyai lebih daripada seorang anak.
- Potongan hanya dibenarkan **SEKALI setiap dua (2) tahun taksiran**.
- Dalam kes **Taksiran Bersama**, potongan ini hanya dibenarkan sekiranya taksiran dibangkitkan **atas nama isteri**.

### Contoh 1: Taksiran Bersama Atas Nama Isteri
Puan Arina telah melahirkan anak pada tahun ${ctx.year} dan telah membeli peralatan penyusuan ibu berjumlah RM1,700. Suaminya yang bukan pemastautin tetapi warganegara Malaysia **telah memilih taksiran bersama atas nama isterinya**.

Puan Arina layak menuntut potongan ini tetapi terhad kepada RM1,000.

### Contoh 2: Taksiran Bersama Atas Nama Suami
Puan Sally telah melahirkan anak pada tahun ${ctx.year} dan telah membeli peralatan penyusuan ibu berjumlah RM1,300. Puan Sally **telah memilih taksiran bersama atas nama suaminya**.

Tuntutan potongan ini TIDAK dibenarkan kerana taksiran dibuat atas nama suami Puan Sally.`,
      },
    },
  };
}

function createChildCareFees(ctx: FormBeContext): FormBeQuestion {
  return {
    id: RELIEF_IDS.CHILD_CARE_FEES,
    icon: "hands-holding-child",
    title: "Child Care Fees",
    description:
      "Fees for registered kindergartens or childcare centers for children aged 6 and below.",
    inputType: {
      type: "number",
      isCurrency: true,
      totalLimit: {
        type: "fixed-limit",
        limit: 3000,
      },
    },
    allowAttachment: true,
    explanatoryNotes: `This deduction is allowed in respect of **child care fees for a child aged 6 years and below** paid to a:
1. **child care centre registered** with the Department of Social Welfare (DSW) pursuant to the Child Care Centre Act 1984 (Act 308) under the Ministry of Women, Family and Community Development; or
2. **kindergarten registered** with the Ministry of Education Malaysia pursuant to the Education Act 1996 (Act 550).

This deduction is **restricted to RM3,000** even though the number of children who fulfills the mentioned conditions exceeds one. If the amount of claim is less than RM3,000, the amount of deduction allowed is **limited to the amount paid only**.

Where a husband and a wife are assessed separately, the tax deduction under this paragraph can only be claimed either by the husband **OR** the wife who incurs the expenses.

Where a husband and wife are divorced, the tax deduction can be claimed by the former husband and the former wife provided that they both made payment for the fees of the child and that child is not the same child.

The claim for deduction is allowed for the years of assessment 2025 to 2027 and must be evidenced by the:
- birth document of the child (MyKid or birth certificate); and
- receipts for the monthly fees issued by the child care centre or kindergarden.

You may see the example for child care fees distribution (married or divorced) in the [full explanatory notes](${ctx.fullNotesPage(24)}) under page 24.`,
    i18n: {
      ms: {
        title: "Yuran Taska / Tadika",
        description:
          "Yuran taman asuhan kanak-kanak atau tadika berdaftar bagi anak berumur 6 tahun dan ke bawah.",
        explanatoryNotes: `Potongan ini dibenarkan berhubung **yuran penghantaran anak yang berumur 6 tahun dan ke bawah** ke:
1. **taman asuhan kanak-kanak yang berdaftar** dengan Jabatan Kebajikan Masyarakat (JKM) dan tertakluk pada Akta Taman Asuhan Kanak-Kanak 1984 (Akta 308) di bawah Kementerian Pembangunan Wanita, Keluarga dan Masyarakat; atau
2. **tadika yang berdaftar** dengan Jabatan Pendidikan Negeri di bawah Kementerian Pendidikan Malaysia dan tertakluk pada Akta Pendidikan 1996 (Akta 550).

Potongan ini **terhad kepada RM3,000** walaupun bilangan anak yang memenuhi syarat-syarat tersebut melebihi satu. Sekiranya amaun tuntutan kurang daripada RM3,000, amaun potongan yang dibenarkan adalah **terhad kepada amaun yang dibayar sahaja**.

Sekiranya taksiran suami dan isteri dibuat secara berasingan, potongan cukai di bawah perenggan ini hanya boleh dituntut sama ada oleh suami **ATAU** isteri yang melakukan perbelanjaan tersebut.

Bagi pasangan yang sudah bercerai, potongan cukai ini layak dituntut oleh bekas suami dan bekas isteri dengan syarat kedua-duanya telah membuat pembayaran bagi yuran penjagaan anak dan anak tersebut bukan anak yang sama.

Tuntutan potongan dibenarkan bagi Tahun Taksiran 2025 hingga 2027 dan hendaklah disokong dengan:
- dokumen kelahiran anak (MyKid atau sijil kelahiran); dan
- resit pembayaran yuran bulanan yang dikeluarkan oleh taman asuhan kanak-kanak atau tadika tersebut.

Anda boleh melihat contoh agihan yuran penjagaan anak (pasangan berkahwin atau bercerai) dalam [nota penerangan penuh](${ctx.fullNotesPageMs(24)}) pada muka surat 24–25.`,
      },
    },
  };
}

function createSSPN(ctx: FormBeContext): FormBeQuestion {
  return {
    id: RELIEF_IDS.SSPN,
    icon: "graduation-cap",
    title: "SSPN Net Deposit",
    description:
      "The net amount deposited into the National Education Savings Scheme (Deposit minus Withdrawal).",
    inputType: {
      type: "number",
      isCurrency: true,
      totalLimit: {
        type: "fixed-limit",
        limit: 8000,
      },
    },
    allowAttachment: true,
    explanatoryNotes: `This relief is extended and shall take effect for the **years of assessment 2025 to 2027**.

  Amount deposited in SSPN by an individual for the purpose of financing their children’s education are allowable as a deduction, **limited to RM8,000**, subject to the following conditions:

1. The allowable deduction is limited to the net amount deposited in that basis year only. (Deposit minus Withdrawal).

2. For a husband or wife who is assessed separately for a year of assessment, the deduction may only be claimed by either the husband or the wife who made the SSPN savings. Refer to Example 2.

3. The allowable maximum claim is RM8,000 even if the number of children exceeds one.

See example of distribution of relief for separate or joint assessment in the [full explanatory notes](${ctx.fullNotesPage(25)}) under page 25.`,
    i18n: {
      ms: {
        title: "Tabungan Bersih SSPN",
        description:
          "Amaun tabungan bersih yang didepositkan ke dalam Skim Simpanan Pendidikan Nasional (Simpanan tolak Pengeluaran).",
        explanatoryNotes: `Pelepasan ini dilanjutkan tempoh berkuat kuasa bagi **Tahun Taksiran 2025 hingga 2027**.

Simpanan ke dalam tabung SSPN oleh seseorang individu untuk membiayai pelajaran anak-anak dibenarkan sebagai potongan yang **terhad kepada RM8,000** dengan syarat potongan seperti berikut:

1. Potongan yang dituntut adalah terhad kepada amaun tabungan bersih yang dilakukan dalam tahun asas tersebut sahaja (Simpanan tolak Pengeluaran).

2. Bagi suami atau isteri yang ditaksir secara berasingan bagi suatu tahun taksiran, potongan hanya boleh dituntut sama ada oleh suami atau isteri yang membuat simpanan dalam tabung SSPN. Rujuk Contoh 2.

3. Had tuntutan maksimum adalah sebanyak RM8,000 walaupun bilangan anak melebihi satu.

Lihat contoh agihan pelepasan bagi taksiran berasingan atau bersama dalam [nota penerangan penuh](${ctx.fullNotesPageMs(26)}) pada muka surat 26.`,
      },
    },
  };
}

const Spouse: FormBeQuestion = {
  id: RELIEF_IDS.SPOUSE,
  icon: "person",
  title: "Spouse",
  description:
    "Relief for a spouse with no income OR elected for joint assessment.",
  inputType: {
    type: "number",
    isCurrency: true,
    fixed: 4000,
  },
  allowAttachment: true,
  visibilityCondition: {
    type: "and",
    conditions: [
      {
        type: "string",
        dependsOn: PERSONAL_IDS.CURRENT_STATUS,
        value: CURRENT_STATUS_OPTIONS.MARRIED,
        operator: "eq",
      },
      {
        type: "string",
        dependsOn: PERSONAL_IDS.ASSESSMENT_TYPE,
        value: ASSESSMENT_TYPE_OPTIONS.SEPARATE,
        operator: "neq",
      },
    ],
  },
  explanatoryNotes: `**(i) A deduction for husband of RM4,000** is given to the wife if the husband has no source of income / no total income or the husband has elected for joint assessment in the name of his wife. Only one wife is eligible to claim this deduction although the husband has more than one wife.

With effect from Year of Assessment 2017, the deduction for husband is NOT allowed if the husband (not a husband who is a disabled person) has gross income exceeding RM4,000 derived from sources outside Malaysia.

**(ii) A deduction for wife of RM4,000** is given to the husband who has a wife living together with him in the basis year, and the wife has no source of income / no total income or the wife has elected for joint assessment in the name of her husband.

With effect from Year of Assessment 2017, the deduction for wife is NOT allowed if the wife (not a wife who is a disabled person) has gross income exceeding RM4,000 derived from sources outside Malaysia.`,
  i18n: {
    ms: {
      title: "Suami / Isteri",
      description:
        "Pelepasan bagi suami / isteri yang tiada pendapatan ATAU memilih taksiran bersama.",
      explanatoryNotes: `**(i) Potongan bagi suami sebanyak RM4,000** diberi kepada isteri jika suami tiada punca pendapatan / tiada jumlah pendapatan; atau suami telah memilih taksiran bersama atas nama isterinya. Potongan ini hanya layak dituntut oleh seorang isteri sahaja walaupun suami mempunyai lebih daripada seorang isteri.

Mulai Tahun Taksiran 2017, potongan bagi suami TIDAK dibenarkan jika suami (bukan suami kurang upaya) menerima pendapatan kasar yang melebihi RM4,000 daripada punca luar Malaysia.

**(ii) Potongan bagi isteri sebanyak RM4,000** diberi kepada individu yang mempunyai isteri yang tinggal bersamanya dalam tahun asas, dan isteri tiada punca pendapatan / jumlah pendapatan; atau isteri telah memilih taksiran bersama atas nama suaminya.

Mulai Tahun Taksiran 2017, potongan bagi isteri TIDAK dibenarkan jika isteri (bukan isteri kurang upaya) menerima pendapatan kasar yang melebihi RM4,000 daripada punca luar Malaysia.`,
    },
  },
};

const Alimony: FormBeQuestion = {
  id: RELIEF_IDS.ALIMONY,
  icon: "gavel",
  title: "Alimony",
  description: "Alimony payments to a former wife.",
  inputType: {
    type: "number",
    isCurrency: true,
    totalLimit: {
      type: "fixed-limit",
      limit: 4000,
    },
  },
  allowAttachment: true,
  visibilityCondition: {
    type: "string",
    dependsOn: PERSONAL_IDS.CURRENT_STATUS,
    value: CURRENT_STATUS_OPTIONS.DIVORCED_WIDOWED,
    operator: "eq",
  },
  explanatoryNotes: `Deduction for payment of alimony to a former wife** is limited to RM4,000 or the actual amount paid if the amount of alimony paid is less than the allowable deduction. The total deduction for a wife living together and alimony payments to the former wife is restricted to RM4,000.

Voluntary alimony payments under a mutual agreement but without any formal agreement do not qualify for deduction.`,
  i18n: {
    ms: {
      title: "Bayaran Alimoni",
      description: "Bayaran alimoni / nafkah kepada bekas isteri.",
      explanatoryNotes: `Potongan bagi bayaran alimoni / nafkah kepada bekas isteri adalah terhad kepada RM4,000 atau amaun sebenar yang dibayar jika amaun bayaran alimoni / nafkah kurang daripada potongan yang dibenarkan. Jumlah potongan bagi isteri yang tinggal bersama dan potongan bagi bayaran alimoni / nafkah kepada bekas isteri adalah terhad kepada RM4,000.

Bayaran alimoni / nafkah secara sukarela kepada bekas isteri di bawah perjanjian bersama tanpa sebarang perjanjian rasmi tidak layak dituntut sebagai potongan.`,
    },
  },
};

const DisabledSpouse: FormBeQuestion = {
  id: RELIEF_IDS.DISABLED_SPOUSE,
  icon: "wheelchair",
  title: "Disabled Spouse",
  description: "Is your husband or wife is certified as a disabled person?",
  inputType: {
    type: "boolean",
    valueIfTrue: 6000,
  },
  allowAttachment: true,
  visibilityCondition: {
    type: "string",
    dependsOn: PERSONAL_IDS.CURRENT_STATUS,
    value: CURRENT_STATUS_OPTIONS.SINGLE,
    operator: "neq",
  },
  i18n: {
    ms: {
      title: "Pasangan Kurang Upaya",
      description:
        "Adakah suami atau isteri anda disahkan sebagai orang kurang upaya?",
    },
  },
};

const Child: FormBeQuestion = {
  id: RELIEF_IDS.CHILD,
  icon: "children",
  title: "Child",
  description:
    "Please refer to the Tips and Explanatory Notes on how to calculate the relief amount.",
  inputType: {
    type: "number",
    isCurrency: true,
  },
  allowAttachment: true,
  tips: `For each unmarried child, the relief is:
  * Under 18: RM2,000
  * 18 and above and studying: RM2,000
  * 18 and above and studying Degree/Master/PhD: RM8,000
   
  ### Disabled Child
  * Basic Relief (regardless of age): RM8,000
  * Higher Education Bonus: RM8,000 (Total of RM16,000)
  
  **Separate or divorced** assessment: Can claim for 50% of the relief amount.`,
  explanatoryNotes: `## Child - Under the age of 18 years
  A deduction of RM2,000 per child is allowed if the child is unmarried and who at any time in the basis year is below the age 18 years.

## Child - 18 years and above and studying
(i)	A deduction of RM2,000 per child is allowed if the child is unmarried, 18 years of age and above, and receiving full-time instruction.

OR

(ii)	A deduction of RM8,000 is allowed if the child is unmarried, 18 years of age and above, and satisfies the following conditions:
- receiving full-time instruction (excluding matriculation course / pre degree / A-Level) at a university, college or other similar educational establishment in Malaysia; or
- serving under articles or indentures with a view to qualify in a trade or profession in Malaysia; or
- receiving full-time instruction outside Malaysia in respect of a degree (including a degree at Master or Doctorate level) or the equivalent of a degree.

## Child - Disabled child
(i)	Relief allowed for a disabled child who is unmarried is RM8,000.

(ii)	An additional relief of RM8,000 is allowed if the disabled child is unmarried, 18 years of age and above, and satisfies the following conditions:
- receiving full-time instruction (excluding matriculation course / pre degree / A-Level) at a university, college or other similar educational establishment in Malaysia; or
- serving under articles or indentures with a view to qualify in a trade or profession in Malaysia; or
- receiving full-time instruction outside Malaysia in respect of a degree (including a degree at Master or Doctorate level) or the equivalent of a degree.

An individual is entitled to a child relief of RM16,000 if the above conditions are complied with.

## Eligibility

- **100% Eligibility**: This item is to be completed by an individual entitled to claim full child relief.
- **50% Eligibility**: This item is only relevant where two or more individuals (not husband and wife living together) are each entitled to claim a deduction for payment made in respect of the same child, and each of those individuals is entitled to claim 50% of the allowable relief as a deduction. For example, when divorce occurs and there are two or more individuals entitled to claim a deduction on the same child.
For separate assessment, the individual and his spouse are required to select the relief in respect of each child on whom to claim respectively.`,
  i18n: {
    ms: {
      title: "Anak",
      description:
        "Sila rujuk Tip dan Nota Penerangan untuk cara mengira jumlah pelepasan anak.",
      tips: `Bagi setiap anak yang belum berkahwin, pelepasan adalah:
  * Di bawah 18 tahun: RM2,000
  * 18 tahun dan ke atas serta masih belajar: RM2,000
  * 18 tahun dan ke atas serta mengikuti Ijazah/Sarjana/PhD: RM8,000

  ### Anak Kurang Upaya
  * Pelepasan Asas (tanpa mengira umur): RM8,000
  * Tambahan Pengajian Tinggi: RM8,000 (Jumlah RM16,000)

  **Taksiran berasingan atau bercerai**: Boleh menuntut 50% daripada jumlah pelepasan yang dibenarkan.`,
      explanatoryNotes: `## Anak - Di bawah umur 18 tahun
Potongan bagi anak yang belum berkahwin dan berumur di bawah 18 tahun pada bila-bila masa dalam tahun semasa adalah sebanyak RM2,000 seorang.

## Anak - 18 tahun dan ke atas yang masih belajar
(i) Pelepasan sebanyak RM2,000 seorang dibenarkan jika anak belum berkahwin, berumur 18 tahun dan ke atas pada bila-bila masa dalam tahun semasa, serta menerima pendidikan sepenuh masa.

ATAU

(ii) Pelepasan sebanyak RM8,000 dibenarkan jika anak belum berkahwin, berumur 18 tahun dan ke atas pada bila-bila masa dalam tahun semasa, serta mematuhi syarat-syarat berikut:
- mengikuti pengajian tinggi sepenuh masa (tidak termasuk kursus matrikulasi / pra ijazah / A-Level) di universiti, kolej atau institut pelajaran lain yang serupa dengannya di Malaysia; atau
- berkhidmat di bawah satu ikatan artikel atau indentur untuk memperoleh kelayakan perdagangan atau profesion di Malaysia; atau
- mengikuti kursus sepenuh masa di luar Malaysia di peringkat ijazah (termasuk ijazah di peringkat sarjana atau kedoktoran) atau yang setaraf dengannya.

## Anak - Kurang upaya
(i) Pelepasan anak kurang upaya yang belum berkahwin dibenarkan sebanyak RM8,000.

(ii) Pelepasan tambahan sebanyak RM8,000 bagi anak kurang upaya yang belum berkahwin, berumur 18 tahun dan ke atas serta mematuhi syarat-syarat berikut:
- mengikuti pengajian tinggi sepenuh masa (tidak termasuk kursus matrikulasi / pra ijazah / A-Level) di universiti, kolej atau institut pelajaran lain yang serupa dengannya di Malaysia; atau
- berkhidmat di bawah satu ikatan artikel atau indentur untuk memperoleh kelayakan perdagangan atau profesion di Malaysia; atau
- mengikuti kursus sepenuh masa di luar Malaysia di peringkat ijazah (termasuk ijazah di peringkat sarjana atau kedoktoran) atau yang setaraf dengannya.

Individu layak mendapat pelepasan anak sebanyak RM16,000 sekiranya syarat-syarat di atas dipatuhi.

## Kelayakan

- **Kelayakan 100%**: Ruang ini untuk diisi oleh individu yang layak menuntut pelepasan anak sepenuhnya.
- **Kelayakan 50%**: Ruang ini hanya berkenaan jika dua atau lebih individu (bukan suami isteri yang tinggal bersama) layak menuntut potongan berhubung bayaran yang dibuat ke atas anak yang sama, dan setiap individu tersebut layak menuntut 50% daripada pelepasan yang dibenarkan sebagai potongan. Contohnya, apabila berlaku perceraian dan terdapat dua atau lebih individu yang layak menuntut potongan ke atas anak yang sama.
Bagi Taksiran Berasingan, individu dan suami / isteri perlu memilih pelepasan ke atas setiap anak yang ingin dituntut masing-masing.`,
    },
  },
};

export function createFamilySection(ctx: FormBeContext): FormBeSection {
  return {
    id: RELIEF_IDS.FAMILY_SECTION,
    title: "Family",
    icon: "people-roof",
    questions: [
      createBreastfeedingEquipment(ctx),
      createChildCareFees(ctx),
      createSSPN(ctx),
      Spouse,
      Alimony,
      DisabledSpouse,
      Child,
    ],
    i18n: {
      ms: {
        title: "Keluarga",
      },
    },
  };
}
