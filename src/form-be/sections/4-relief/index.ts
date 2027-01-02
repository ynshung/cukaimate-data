import { FormBeContext } from "../../context";
import { RELIEF_IDS } from "../../ids";
import { FormBeQuestion, FormBeSection } from "../../schema";
import { EducationSection } from "./education";
import { createFamilySection } from "./family";
import { createInsuranceSection } from "./insurance";
import { LifestyleSection } from "./lifestyle";
import { MedicalSection } from "./medical";
import { createOtherReliefSection } from "./other";
import { ParentsSection } from "./parents";
import { SportsSection } from "./sports";

const AngelInvestor: FormBeQuestion = {
  id: RELIEF_IDS.ANGEL_INVESTOR,
  icon: "hand-holding-dollar",
  title: "Angel Investor Incentive",
  description:
    "Have you invested on companies under the angel investor tax incentive?",
  tips: "If you don't know what this means, you probably don't need to worry about it.",
  inputType: {
    type: "number",
    isCurrency: true,
  },
  allowAttachment: true,
  explanatoryNotes: `
## (i) Angel Investor
A tax incentive for investment made by a qualified angel investor in a qualified investee company. The amount of aggregate income exempted is an amount equal to the amount of investment made by the angel investor in the investee company. The exemption is granted subject to the conditions specified by the Minister in the approval letter for the investment, which include the following:

1. the investment must not be disposed of (fully or in part) within two (2) years from the date the investment is made; and
2. the amount of investment made per annum must not be less than RM5,000 and not more than RM500,000.

Application to make an investment in an investee company is made on or after 1 January 2013 but not later than 31 December 2023 for the approval of the Minister of Finance.

Refer to the Income Tax (Exemption) (No. 3) 2014 [P.U. (A) 167/2014], Income Tax (Exemption) (Amendment) 2019 [P.U. (A) 399/2019] and Public Ruling No. 12/2020 for further information.

Amount in B7 is restricted to the amount in B6 (restricted to RM500,000). If the amount in B7 exceeds the amount in B6, enter the amount as per B6 in this item.


**OR**

## (ii) Equity Crowdfunding
Tax incentive for an investment made by an individual resident in an investee company on or after 1 January 2021 but not later than 31 December 2026 and made an investment in the form of holding shares which are paid in cash to the investee company through an equity crowdfunding platform or through nominee limited liability partnership or nominee company. The exemption granted is subject to terms that stated in P.U.(A)367/2024 which includes the following:
  
1. The investment is not disposed of (in full or in part) within two (2) years from the date the investment is made; and
2. an amount equal to fifty per cent of the amount of investment made by the qualifying individual and shall not exceed fifty thousand ringgit for each year of assessment; and
3. limited to ten per cent of the aggregate income of the qualifying individual in the basis period for a year of assessment in which the exemption is granted.

Refer to the Income Tax (Exemption) (No. 4) 2022 [P.U. (A) 142/2022], Income Tax (Exemption) (No. 4) 2022 (Amendment) 2024 [P.U. (A) 367/2024] and Public Ruling No. 12/2020 for further information.

Amount in B7 is restricted to 50% of the amount of investment (Not exceed RM50,000) and 10% of B6.`,
  i18n: {
    ms: {
      title: "Insentif Pelabur Mangkin",
      description:
        "Adakah anda melabur dalam syarikat di bawah insentif cukai pelabur mangkin atau pendanaan awam ekuiti?",
      tips: "Jika anda tidak pasti maksud perkara ini, kemungkinan besar ia tidak berkaitan dengan anda.",
      explanatoryNotes: `## (i) Pelabur Mangkin
Insentif cukai bagi pelaburan yang dibuat oleh seorang pelabur mangkin bertauliah dalam sebuah syarikat penerima pelaburan yang layak. Amaun pendapatan agregat dikecualikan bersamaan dengan amaun pelaburan yang dibuat dalam syarikat penerima pelaburan. Pengecualian diberi tertakluk kepada syarat yang dinyatakan dalam surat kelulusan Menteri Kewangan termasuklah:

1. pelaburan tidak boleh dilupuskan (sepenuhnya atau sebahagian) dalam tempoh dua (2) tahun dari tarikh pelaburan itu dibuat; dan
2. amaun pelaburan yang dibuat untuk tempoh setahun adalah tidak kurang daripada RM5,000 dan tidak lebih daripada RM500,000.

Insentif cukai ini layak dituntut bagi permohonan yang diterima untuk mendapatkan kelulusan Menteri Kewangan dalam tempoh 1 Januari 2013 sehingga 31 Disember 2023.

Sila rujuk Perintah Cukai Pendapatan (Pengecualian) (No. 3) 2014 [P.U. (A) 167/2014], Perintah Cukai Pendapatan (Pengecualian) (Pindaan) 2019 [P.U. (A) 399/2019] dan Ketetapan Umum No. 12/2020 untuk maklumat lanjut.

Amaun B7 adalah terhad kepada amaun B6 (terhad kepada RM500,000). Jika amaun B7 melebihi B6, masukkan amaun B6 ke ruang ini.

**ATAU**

## (ii) Pendanaan Awam Ekuiti
Insentif cukai bagi pelaburan yang dibuat oleh individu pemastautin dalam suatu syarikat penerima pelaburan pada atau selepas 1 Januari 2021 tetapi tidak lewat daripada 31 Disember 2026 dan membuat pelaburan dalam bentuk pemegangan syer yang dibayar secara tunai kepada suatu syarikat penerima pelaburan melalui suatu platform pendanaan awam ekuiti atau melalui suatu perkongsian liabiliti terhad nomini atau syarikat nomini. Pengecualian diberi tertakluk kepada syarat yang dinyatakan dalam P.U. (A) 367/2024 termasuk perkara berikut:

1. pelaburan tidak boleh dilupuskan (sepenuhnya atau sebahagian) dalam tempoh dua (2) tahun dari tarikh pelaburan itu dibuat;
2. suatu amaun yang bersamaan dengan 50% amaun pelaburan dan tidak melebihi RM50,000 bagi setiap tahun taksiran; dan
3. terhad kepada 10% daripada pendapatan agregat dalam tempoh asas bagi suatu tahun taksiran yang pengecualian itu diberikan.

Sila rujuk Perintah Cukai Pendapatan (Pengecualian) (No. 4) 2022 [P.U. (A) 142/2022], Perintah Cukai Pendapatan (Pengecualian) (No. 4) 2022 (Pindaan) 2024 [P.U. (A) 367/2024] dan Ketetapan Umum No. 12/2020 untuk maklumat lanjut.

Amaun B7 adalah terhad kepada 50% amaun pelaburan (tidak melebihi RM50,000) dan 10% daripada B6.`,
    },
  },
};

const Individual: FormBeQuestion = {
  id: RELIEF_IDS.INDIVIDUAL,
  icon: "user",
  title: "Individual",
  description:
    "A standard automatic relief for yourself and your dependent relatives.",
  inputType: {
    type: "number",
    isCurrency: true,
    fixed: 9000,
  },
  allowAttachment: false,
  i18n: {
    ms: {
      title: "Individu",
      description:
        "Pelepasan automatik standard untuk diri sendiri dan saudara tanggungan.",
    },
  },
};

const SupportingEquipment: FormBeQuestion = {
  id: RELIEF_IDS.SUPPORTING_EQUIPMENT,
  icon: "wheelchair",
  title: "Supporting Equipment",
  description:
    "Purchase of basic supporting tools (e.g., wheelchairs, hearing aids) for a disabled self, spouse, child, or parent.",
  inputType: {
    type: "number",
    isCurrency: true,
    totalLimit: {
      type: "fixed-limit",
      limit: 6000,
    },
  },
  allowAttachment: true,
  explanatoryNotes: `Expenditure incurred for the purchase of any necessary basic supporting equipment is allowed as a deduction **up to RM6,000** for the use by:

1. the individual, if he / she is a disabled person; or
2. the spouse, if he / she is a disabled person; or
3. his / her child, if the child is a disabled person; or
4. his / her parent, who is a disabled person.

This deduction will NOT be allowed if the disabled individual for whom the basic supporting equipment is purchased, is not registered with the Department of Social Welfare (DSW) as a disabled person.

Basic supporting equipment includes hemodialysis machine, wheel chair, artificial leg and hearing aids but excludes spectacles and optical lenses.`,
  i18n: {
    ms: {
      title: "Peralatan Sokongan Asas",
      description:
        "Pembelian peralatan sokongan asas (cth. kerusi roda, alat pendengaran) untuk diri sendiri, pasangan, anak atau ibu bapa yang kurang upaya.",
      explanatoryNotes: `Perbelanjaan membeli peralatan sokongan asas dibenarkan potongan **sehingga RM6,000** untuk kegunaan:

1. diri sendiri, jika dia kurang upaya; atau
2. pasangannya, jika pasangan kurang upaya; atau
3. anak, jika anak kurang upaya; atau
4. ibu bapa, jika ibu bapa kurang upaya.

Potongan ini TIDAK dibenarkan jika peralatan sokongan asas dibeli untuk individu kurang upaya yang tidak berdaftar dengan Jabatan Kebajikan Masyarakat (JKM) sebagai orang kurang upaya.

Alat sokongan asas termasuk mesin hemodialisis, kerusi roda, kaki palsu dan alat pendengaran tetapi TIDAK termasuk cermin mata dan kanta lekap.`,
    },
  },
};

const DisabledIndividual: FormBeQuestion = {
  id: RELIEF_IDS.DISABLED_INDIVIDUAL,
  icon: "person-walking-with-cane",
  title: "Disabled Individual",
  description:
    "Are you a disabled person under the Department of Social Welfare (DSW)?",
  inputType: {
    type: "boolean",
    valueIfTrue: 7000,
  },
  allowAttachment: true,
  explanatoryNotes: `A further deduction of RM7,000 is allowed if the individual is a disabled person.

  An individual is eligible to claim this deduction if he is certified in writing by the Department of Social Welfare (DSW) as a disabled person.`,
  i18n: {
    ms: {
      title: "Individu Kurang Upaya",
      description:
        "Adakah anda seorang yang kurang upaya berdaftar dengan Jabatan Kebajikan Masyarakat (JKM)?",
      explanatoryNotes: `Potongan tambahan sebanyak RM7,000 dibenarkan sekiranya individu itu kurang upaya.

Individu layak menuntut potongan ini sekiranya beliau telah disahkan secara bertulis oleh Jabatan Kebajikan Masyarakat (JKM) sebagai seorang yang kurang upaya.`,
    },
  },
};

export function createReliefSection(ctx: FormBeContext): FormBeSection {
  return {
    id: RELIEF_IDS.SECTION,
    title: "Reliefs",
    icon: "hand-holding-heart",
    questions: [
      AngelInvestor,
      Individual,
      ParentsSection,
      SupportingEquipment,
      DisabledIndividual,
      EducationSection,
      MedicalSection,
      LifestyleSection,
      SportsSection,
      createFamilySection(ctx),
      createInsuranceSection(ctx),
      createOtherReliefSection(ctx),
    ],
    color: "#377ffc",
    i18n: {
      ms: {
        title: "Pelepasan",
      },
    },
  };
}
