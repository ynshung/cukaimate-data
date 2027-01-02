import { FormBeContext } from "../context";
import {
  ASSESSMENT_TYPE_OPTIONS,
  CURRENT_STATUS_OPTIONS,
  INCOME_IDS,
  PERSONAL_IDS,
} from "../ids";
import { FormBeQuestion, FormBeSection } from "../schema";

const EmploymentCount: FormBeQuestion = {
  id: INCOME_IDS.EMPLOYMENT_COUNT,
  icon: "building",
  title: "Employment Count",
  description: "The total number of company where you had received income.",
  allowAttachment: false,
  inputType: {
    type: "number",
    isCurrency: false,
  },
  excludeSum: true,
  i18n: {
    ms: {
      title: "Bilangan Penggajian",
      description:
        "Jumlah bilangan majikan atau syarikat yang mana anda menerima pendapatan penggajian.",
    },
  },
};

function createEmploymentIncome(ctx: FormBeContext): FormBeQuestion {
  return {
    id: INCOME_IDS.EMPLOYMENT_INCOME,
    icon: "money-check-dollar",
    title: "Employment Income",
    description:
      "Your total earnings from work in Malaysia, including salary, bonuses, and allowances. You should refer to the EA form from your employer.",
    allowAttachment: true,
    inputType: {
      type: "number",
      isCurrency: true,
    },
    explanatoryNotes: `Salary, bonus, director’s fee, commission and any perquisite [such as share option scheme (Public Ruling No. 11/2012) [Original and amended], insurance premium / school and tuition fee paid by the employer] have to be declared. Entertainment and travelling expenditure incurred in the production of gross employment income and discharge of official duties are allowable deductions. Deduction of entertainment expenditure is restricted to the amount of entertainment allowance included as gross income from employment. However, reimbursements by the employer in respect of both types of expenditure are neither deductible nor liable to tax. Refer to amount N4 from Working Sheet HK-2.

Please refer to the [full explanatory notes](${ctx.fullNotesPage(4)}) under page 4 regarding taxability of Gratuity, Tax Allowance, Benefit In Kind (BIK), Value Of Living Accommodation, Refund From Unapproved Pension Or Provident Fund, Scheme Or Society, and Compensation For Loss Of Employment.`,
    i18n: {
      ms: {
        title: "Pendapatan Penggajian",
        description:
          "Jumlah pendapatan daripada pekerjaan di Malaysia termasuk gaji, bonus dan elaun. Rujuk penyata EA daripada majikan anda.",
        explanatoryNotes: `Gaji, bonus, yuran pengarah, komisen dan apa-apa perkuisit [seperti skim opsyen saham (Ketetapan Umum No. 11/2012 [Asal dan pindaan]), premium insurans / yuran sekolah dan tuisyen yang dibayar oleh majikan] hendaklah dilaporkan. Perbelanjaan keraian dan perjalanan adalah potongan yang dibenarkan dengan syarat perbelanjaan dilakukan dalam menghasilkan pendapatan penggajian dan dalam menjalankan tugas rasmi. Tuntutan perbelanjaan keraian dihadkan kepada jumlah elaun keraian yang dimasukkan sebagai pendapatan kasar daripada penggajian. Sekiranya perbelanjaan dibayar ganti oleh majikan, ia tidak merupakan perbelanjaan yang boleh dituntut sebagai potongan dan juga tidak dikenakan cukai. Rujuk amaun N4 dari Helaian Kerja HK-2.

Sila rujuk [nota penerangan penuh](${ctx.fullNotesPageMs(4)}) pada muka surat 4–5 mengenai layanan cukai bagi Ganjaran, Elaun Cukai, Manfaat Berupa Barangan (MBB), Nilai Tempat Kediaman, Bayaran Balik Daripada Skim Pencen Yang Tidak Diluluskan dan Pampasan Kehilangan Pekerjaan.`,
      },
    },
  };
}

function createDividendsIncome(ctx: FormBeContext): FormBeQuestion {
  return {
    id: INCOME_IDS.DIVIDENDS_INCOME,
    icon: "percent",
    title: "Dividends Income",
    description:
      "Combined income from interest, discounts, royalties, pensions, or other miscellaneous gains in Malaysia.",
    allowAttachment: true,
    inputType: {
      type: "number",
      isCurrency: true,
    },
    explanatoryNotes: `The imposition of this tax is known as Dividend Tax. The scope of the imposition of Dividend Tax is as follows:

1. Dividend income received by individual shareholders from income paid, credited or distributed from company profits covering listed shares and unlisted shares in Malaysia. Dividend income includes payments in monetary or other forms;
2. Individual shareholders consist of resident and non-resident individuals; and
3. Individuals who hold shares through nomination. The imposition of tax on individuals for dividend income exceeding RM100,000 is at a rate of 2% on taxable income related to dividend income under Part XXII Schedule 1 of the ITA.

The determination of the taxable income of this dividend is based on the Income Tax Rules (Determination of Individual Taxable Income Regarding Dividends) 2025 [P.U. (A) 148/2025] which was gazetted on 7 May 2025.

Example:
- Mr. Razif, a resident in Malaysia, received a dividend distribution from his shareholding in Syarikat Harmoni Sdn Bhd, a controlled company, amounting to RM2,500,000 in the year ${ctx.year}.
- The dividend income received by Mr. Razif is subject to Dividend Tax because it exceeds the RM100,000 threshold set. The amount of RM100,000 should be deducted from the dividend statutory income.
- Therefore, the dividend statutory income to be reported by Mr. Razif for the year of assessment ${ctx.year} is RM2,400,000.`,
    i18n: {
      ms: {
        title: "Pendapatan Dividen",
        description:
          "Pendapatan berkanun dividen punca Malaysia daripada saham tersenarai dan tidak tersenarai (melebihi RM100,000 tertakluk kepada Cukai Dividen 2%).",
        explanatoryNotes: `Pengenaan cukai ini dikenali sebagai Cukai Dividen. Skop pengenaan Cukai Dividen adalah seperti berikut:

1. Pendapatan dividen yang diterima oleh pemegang saham individu daripada pendapatan yang dibayar, dikreditkan atau diagihkan daripada keuntungan syarikat meliputi saham tersenarai dan saham tidak tersenarai di Malaysia. Pendapatan dividen meliputi pembayaran dalam bentuk kewangan atau selainnya;
2. Pemegang saham individu terdiri daripada individu pemastautin dan bukan pemastautin; dan
3. Individu yang memegang saham melalui nomini. Pengenaan cukai ke atas individu bagi pendapatan dividen yang melebihi RM100,000 tersebut adalah pada kadar 2% atas pendapatan bercukai yang berkaitan dengan pendapatan dividen di bawah Bahagian XXII Jadual 1 ACP.

Penentuan pendapatan bercukai dividen ini adalah berdasarkan Kaedah-Kaedah Cukai Pendapatan (Penentuan Pendapatan Kena Cukai Individu Berkenaan Dengan Dividen) 2025 [P.U. (A) 148/2025] yang diwartakan pada 7 Mei 2025.

Contoh:
- Encik Razif, seorang pemastautin di Malaysia, menerima agihan dividen daripada pemegangan saham dalam Syarikat Harmoni Sdn Bhd, sebuah syarikat terkawal, berjumlah RM2,500,000 dalam tahun ${ctx.year}.
- Pendapatan dividen yang diterima oleh Encik Razif adalah tertakluk kepada Cukai Dividen kerana melebihi nilai ambang RM100,000 yang ditetapkan. Amaun RM100,000 tersebut hendaklah ditolak daripada pendapatan berkanun dividen.
- Oleh itu, pendapatan berkanun dividen yang perlu dilaporkan oleh Encik Razif bagi Tahun Taksiran ${ctx.year} ialah RM2,400,000.`,
      },
    },
  };
}

const RentalIncome: FormBeQuestion = {
  id: INCOME_IDS.RENTAL_INCOME,
  icon: "house",
  title: "Rental Income",
  description:
    "Money received from renting out properties like houses, shops, land etc. in Malaysia.",
  allowAttachment: true,
  inputType: {
    type: "number",
    isCurrency: true,
  },
  explanatoryNotes: `Rental received in respect of houses, shop houses, land, plant, machines, furniture and other similar assets.`,
  i18n: {
    ms: {
      title: "Pendapatan Sewa",
      description:
        "Pendapatan daripada sewaan harta seperti rumah, rumah kedai, tanah dan sebagainya di Malaysia.",
      explanatoryNotes: `Penerimaan daripada sewaan rumah, rumah kedai, tanah, loji, mesin, perabot dan aset lain yang seumpamanya.`,
    },
  },
};

function createOtherIncome(ctx: FormBeContext): FormBeQuestion {
  return {
    id: INCOME_IDS.OTHER_INCOME,
    icon: "tags",
    title: "Other Income",
    description:
      "Combined income from interest, discounts, royalties, pensions, or other miscellaneous gains in Malaysia.",
    allowAttachment: true,
    inputType: {
      type: "number",
      isCurrency: true,
    },
    explanatoryNotes: `Please refer to the [full explanatory notes](${ctx.fullNotesPage(6)}) under page 6 regarding the details of each items.

* **Interest from sources in Malaysia**: Interest received by Malaysian-resident individuals from deposits with specified licensed banks, financial institutions, Tabung Haji, approved housing finance institutions, and registered co-operative societies is tax exempt.
* **Discounts from sources in Malaysia**: Income earned from discounting transactions involving treasury bills, bills of exchange, or promissory notes is taxable.
* **Royalties from sources in Malaysia**: Royalties from the use of copyrights or patents are taxable only on amounts exceeding the specified exemption limits by type of royalty.
* **Pensions from sources in Malaysia**: Pensions paid by the Malaysian Government or approved pension schemes are tax exempt if received upon reaching age 55, compulsory retirement age, or due to ill-health, with only the highest pension exempt if multiple pensions are received.
* **Annuities from sources in Malaysia**: Annuities are payments received under a will or from an investment that provides a series of annual payments, whether regular or for a limited period.
* **Periodical payments from sources in Malaysia**: Periodical payments are recurring payments received at fixed intervals.
* **Other gains or profits from sources in Malaysia**: Other taxable income includes payments from part-time or occasional activities such as broadcasting, lecturing, or writing.
* **Additions pursuant to paragraph 43(1)(c) from sources in Malaysia**: Certain earnings or proceeds related to previously claimed prospecting expenditure are deemed income and must be included in aggregate income with proper supporting computations.`,
    i18n: {
      ms: {
        title: "Pendapatan Lain",
        description:
          "Gabungan pendapatan daripada faedah, diskaun, royalti, pencen, anuiti atau perolehan lain punca Malaysia.",
        explanatoryNotes: `Sila rujuk [nota penerangan penuh](${ctx.fullNotesPageMs(6)}) pada muka surat 6–7 untuk butiran lanjut bagi setiap perkara.

* **Faedah punca Malaysia**: Pendapatan faedah yang diterima oleh individu bermastautin daripada wang yang didepositkan di bank berlesen, institusi kewangan, Lembaga Tabung Haji, institusi pembiayaan perumahan yang diluluskan dan koperasi berdaftar tertentu adalah dikecualikan cukai.
* **Diskaun punca Malaysia**: Pendapatan daripada urus niaga pendiskaunan yang melibatkan bil perbendaharaan, bil pertukaran atau nota janji hutang dikenakan cukai.
* **Royalti punca Malaysia**: Penerimaan daripada penggunaan hak cipta atau paten hanya dikenakan cukai atas amaun yang melebihi had pengecualian yang ditetapkan mengikut jenis royalti.
* **Pencen punca Malaysia**: Pencen yang dibayar oleh Kerajaan atau skim pencen yang diluluskan dikecualikan cukai jika diterima apabila bersara pada umur 55 tahun, umur persaraan wajib atau atas sebab keuzuran, dan jika menerima lebih daripada satu pencen, hanya pencen yang tertinggi dikecualikan.
* **Anuiti punca Malaysia**: Jumlah yang ditetapkan mengikut syarat wasiat atau pelaburan wang yang melayakkan waris atau pelabur menerima bayaran tahunan, sama ada untuk selama-lamanya atau bagi sesuatu tempoh.
* **Bayaran berkala lain punca Malaysia**: Bayaran yang dibuat berulang kali pada masa-masa tertentu.
* **Apa-apa perolehan atau keuntungan lain punca Malaysia**: Pendapatan lain seperti bayaran sekali sekala untuk penyiaran, syarahan, tulisan atau sebagainya yang terbit daripada usaha atau pekerjaan sampingan atau sambilan.
* **Tambahan mengikut peruntukan perenggan 43(1)(c) punca Malaysia**: Perolehan tertentu berkaitan perbelanjaan operasi mencari gali yang telah dituntut sebelum ini dianggap pendapatan dan perlu diambil kira dalam pendapatan agregat dengan pengiraan sokongan yang teratur.`,
      },
    },
  };
}

const NonMalaysiaIncome: FormBeQuestion = {
  id: INCOME_IDS.NON_MALAYSIA_INCOME,
  icon: "globe-americas",
  title: "Non-Malaysia Income",
  description:
    "Any statutory income received in Malaysia from sources outside the country.",
  allowAttachment: true,
  inputType: {
    type: "number",
    isCurrency: true,
  },
  explanatoryNotes: `This item has to be completed by individual resident that received other statutory income from sources outside Malaysia received in Malaysia that including employment, dividend, interest, discount, rent, royalty, premium and other income.
  
  You will be required to fill in the necessary information in Part E during your tax filing which includes the country, type of income, amount of tax charged in the country of origin and statutory income.`,
  i18n: {
    ms: {
      title: "Pendapatan Luar Malaysia",
      description:
        "Sebarang pendapatan berkanun lain punca luar Malaysia yang diterima di Malaysia.",
      explanatoryNotes: `Ruang ini perlu diisi oleh individu pemastautin yang menerima pendapatan berkanun lain daripada punca luar Malaysia yang diterima di Malaysia termasuk penggajian, dividen, faedah, diskaun, sewa, royalti, premium dan pendapatan lain.

Anda perlu mengisi maklumat yang dikehendaki di Bahagian E semasa pengemukaan borang cukai yang merangkumi negara, jenis pendapatan, jumlah cukai dikenakan di negara asal dan pendapatan berkanun.`,
    },
  },
};

const SpouseIncome: FormBeQuestion = {
  id: INCOME_IDS.SPOUSE_INCOME,
  icon: "people-pulling",
  title: "Spouse Income",
  description: "How much is your spouse's total income? Leave blank if none.",
  allowAttachment: true,
  inputType: {
    type: "number",
    isCurrency: true,
  },
  visibilityCondition: {
    type: "and",
    conditions: [
      {
        type: "string",
        dependsOn: PERSONAL_IDS.CURRENT_STATUS,
        operator: "eq",
        value: CURRENT_STATUS_OPTIONS.MARRIED,
      },
      {
        type: "string",
        dependsOn: PERSONAL_IDS.ASSESSMENT_TYPE,
        operator: "eq",
        value: ASSESSMENT_TYPE_OPTIONS.JOINT,
      },
    ],
  },
  explanatoryNotes: `Transfer the total income of the spouse to be aggregated with the total income of the individual to this item.

This item **NEED NOT** be filled if:
1. the individual’s status is single / a divorcee / a widow / a widower
2. the spouse of the individual has no income, no source of income or has income which is tax exempt
3. the individual elects for separate assessment
4. the individual elects for joint assessment to be raised in the **name of his/her spouse**`,
  i18n: {
    ms: {
      title: "Pendapatan Pasangan",
      description:
        "Berapakah jumlah pendapatan suami / isteri anda? Biarkan kosong jika tiada.",
      explanatoryNotes: `Pindahkan jumlah pendapatan suami / isteri yang ingin disatukan bersama jumlah pendapatan individu ke ruang ini.

Ruang ini **TIDAK PERLU** diisi jika:
1. status individu adalah bujang / janda / balu / duda
2. suami / isteri tiada pendapatan, tiada punca pendapatan atau mempunyai pendapatan yang dikecualikan cukai
3. individu memilih taksiran berasingan
4. individu memilih taksiran bersama dan taksiran dikeluarkan atas **nama suami / isterinya**`,
    },
  },
};

export function createIncomeSection(ctx: FormBeContext): FormBeSection {
  return {
    id: INCOME_IDS.SECTION,
    title: "Income",
    icon: "money-bill-1-wave",
    // TODO: Account for zero employment (income), make minimum 1?
    questions: [
      EmploymentCount,
      createEmploymentIncome(ctx),
      createDividendsIncome(ctx),
      RentalIncome,
      createOtherIncome(ctx),
      NonMalaysiaIncome,
      SpouseIncome,
    ],
    color: "#68b24d",
    i18n: {
      ms: {
        title: "Pendapatan",
      },
    },
  };
}
