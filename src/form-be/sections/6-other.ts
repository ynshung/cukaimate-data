import { GlobalCalculations } from "@/constants/calculations";
import { OTHER_IDS } from "../ids";
import { FormBeQuestion, FormBeSection } from "../schema";

const Section110: FormBeQuestion = {
  id: OTHER_IDS.SECTION_110,
  title: "Section 110 Tax Deduction",
  description:
    "Tax credits for income that already had tax deducted, such as interest or royalties.",
  allowAttachment: true,
  inputType: {
    type: "number",
    isCurrency: true,
  },
  explanatoryNotes: `Compute the tax deducted under section 110 by using Working Sheet HK-6 in respect of other income such as interest, royalties, section 4A income and income from a trust.

  Section 110 tax deduction (others) does NOT include withholding tax payment pursuant to Section 107A of ITA 1967.

You will need to submit Working Sheet HK-6 if entitled to a tax refund.`,
  i18n: {
    ms: {
      title: "Tolakan Cukai Seksyen 110",
      description:
        "Kredit cukai bagi pendapatan yang telah dikenakan tolakan cukai seperti faedah atau royalti.",
      explanatoryNotes: `Gunakan Helaian Kerja HK-6 untuk membuat pengiraan tolakan cukai seksyen 110 ke atas lain-lain pendapatan seperti faedah, royalti, pendapatan seksyen 4A dan pendapatan daripada amanah.

Tolakan cukai di Seksyen 110 (lain-lain) TIDAK termasuk bayaran cukai pegangan yang tertakluk di bawah Seksyen 107A ACP 1967.

Anda perlu mengemukakan Helaian Kerja HK-6 sekiranya layak menuntut bayaran balik cukai.`,
    },
  },
};

const Section132: FormBeQuestion = {
  id: OTHER_IDS.SECTION_132_133,
  title: "Section 132/133 Tax Relief",
  description: "Relief for income that was already taxed in a foreign country.",
  allowAttachment: true,
  inputType: {
    type: "number",
    isCurrency: true,
    totalLimit: {
      type: "item-limit",
      id: GlobalCalculations.TAX_CHARGED,
    },
  },
  explanatoryNotes: `
Tax relief in respect of income as follows:

- Income from sources in Malaysia brought into Malaysia
- Income from sources outside Malaysia received in Malaysia by resident

where:
- **Section 132**: and the income has been taxed in the country of origin that entered into Avoidance of Double Taxation Agreements (DTA) with Malaysia.
- **Section 133**: and the income has been taxed in the country of origin which **does NOT have Avoidance of Double Taxation Agreements (DTA)** with Malaysia.

Use Working Sheet HK-8 or HK-9 to compute the amount of credit.

If the tax credit claimed for a year of assessment exceeds the Malaysian tax payable on income from outside Malaysia received in Malaysia, the excess tax credit shall be disregarded.`,
  i18n: {
    ms: {
      title: "Pelepasan Cukai Seksyen 132/133",
      description:
        "Pelepasan bagi pendapatan yang telah dikenakan cukai di negara asing.",
      explanatoryNotes: `Pelepasan cukai berhubung dengan pendapatan berikut:

- Pendapatan punca Malaysia yang dibawa masuk ke Malaysia
- Pendapatan punca luar Malaysia yang diterima di Malaysia oleh pemastautin

di mana:
- **Seksyen 132**: cukai telah dikenakan di negara asal yang telah memeterai Perjanjian Pengelakan Pencukaian Dua Kali (PPPDK) dengan Malaysia.
- **Seksyen 133**: cukai telah dikenakan di negara asal yang **TIDAK memeterai Perjanjian Pengelakan Pencukaian Dua Kali (PPPDK)** dengan Malaysia.

Gunakan Helaian Kerja HK-8 atau HK-9 untuk membuat pengiraan kredit.

Jika kredit cukai yang dituntut untuk suatu tahun taksiran melebihi bahagian cukai Malaysia yang kena dibayar bagi pendapatan luar negara yang diterima di Malaysia, lebihan kredit cukai tersebut hendaklah diabaikan.`,
    },
  },
};

export const OtherSection: FormBeSection = {
  id: OTHER_IDS.SECTION,
  title: "Other Deductions",
  icon: "receipt",
  questions: [Section110, Section132],
  color: "#58764f",
  i18n: {
    ms: {
      title: "Potongan Lain",
    },
  },
};
