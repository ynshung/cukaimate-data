import { RELIEF_IDS } from "../../ids";
import { FormBeQuestion, FormBeSection } from "../../schema";

const BooksPublications: FormBeQuestion = {
  id: RELIEF_IDS.BOOKS_PUBLICATIONS,
  icon: "book",
  title: "Books & Publications",
  description:
    "Purchase of books, journals, magazines, etc. (hardcopy or digital) for self, spouse, or child.",
  inputType: {
    type: "number",
    isCurrency: true,
  },
  allowAttachment: true,
  explanatoryNotes: `Expenditure for the purchase or subscription of books, journals, magazines, newspapers and other similar publications (in the form of hardcopy or electronic but **EXCLUDING banned reading materials** such as morally offensive magazines) for the use by own self, spouse or child.`,
  i18n: {
    ms: {
      title: "Buku & Penerbitan",
      description:
        "Pembelian atau langganan buku, jurnal, majalah dan penerbitan lain (fizikal atau digital) untuk diri sendiri, pasangan atau anak.",
      explanatoryNotes: `Perbelanjaan bagi pembelian atau langganan buku, jurnal, majalah, surat khabar dan lain-lain penerbitan seumpamanya (dalam bentuk fizikal atau elektronik tetapi **TIDAK termasuk bahan bacaan yang terlarang** seperti majalah lucah) untuk kegunaan diri sendiri, pasangan atau anak dibenarkan sebagai potongan.`,
    },
  },
};

const TechDevices: FormBeQuestion = {
  id: RELIEF_IDS.TECH_DEVICES,
  icon: "laptop",
  title: "Tech Devices",
  description:
    "Purchase of a personal computer, smartphone, or tablet (not for business use).",
  inputType: {
    type: "number",
    isCurrency: true,
  },
  allowAttachment: true,
  explanatoryNotes: `Expenditure for the purchase of personal computer, smartphone or tablet **[Does NOT include additional charge for warranty]** for own use or for the use by own husband / wife or child, and **NOT being used for the purpose of own business**.`,
  i18n: {
    ms: {
      title: "Peranti Teknologi",
      description:
        "Pembelian komputer peribadi, telefon pintar atau tablet (bukan untuk kegunaan perniagaan).",
      explanatoryNotes: `Perbelanjaan bagi pembelian komputer peribadi, telefon pintar atau tablet **[TIDAK termasuk caj tambahan jaminan (warranty)]** untuk kegunaan diri sendiri, pasangan atau anak, dan **BUKAN digunakan untuk tujuan perniagaan**.`,
    },
  },
};

const InternetSubscription: FormBeQuestion = {
  id: RELIEF_IDS.INTERNET_SUBSCRIPTION,
  icon: "house-signal",
  title: "Internet Subscription",
  description: "Monthly internet bills registered under your own name.",
  inputType: {
    type: "number",
    isCurrency: true,
  },
  allowAttachment: true,
  explanatoryNotes: `Payment of monthly bill for internet subscription registered under own name for the use by own self, spouse or child.`,
  i18n: {
    ms: {
      title: "Langganan Internet",
      description:
        "Bayaran bil bulanan langganan internet yang didaftarkan atas nama sendiri.",
      explanatoryNotes: `Bayaran bil bulanan bagi langganan internet yang didaftarkan atas nama sendiri untuk kegunaan diri sendiri, pasangan atau anak.`,
    },
  },
};

const HobbyCourses: FormBeQuestion = {
  id: RELIEF_IDS.HOBBY_COURSES,
  icon: "chalkboard-user",
  title: "Hobby/General Courses",
  description:
    "Fees for non-professional courses for the purpose of upskilling or self enhancement such as hobbies, religion, or language.",
  inputType: {
    type: "number",
    isCurrency: true,
  },
  allowAttachment: true,
  explanatoryNotes: `Payment for upskilling or self-enhancement course fees other than those subject to section 46(1)(f)(iii) ACP 1967. The course does not need to be registered or recognized by any government body.
  
Adequate expenses are proven with receipts issued by the course provider. The course in question is one that encourages taxpayers to learn skills unrelated to their jobs, such as courses related to hobbies, religion, or languages.`,
  i18n: {
    ms: {
      title: "Kursus Hobi / Umum",
      description:
        "Yuran kursus bukan profesional bagi peningkatan kemahiran atau kemajuan diri seperti hobi, keagamaan atau bahasa.",
      explanatoryNotes: `Perbelanjaan bagi yuran kursus peningkatan kemahiran diri atau kemajuan diri selain daripada yang tertakluk di bawah seksyen 46(1)(f)(iii) ACP 1967. Kursus tersebut tidak perlu berdaftar atau diiktiraf oleh mana-mana badan Kerajaan.

Perbelanjaan memadai dibuktikan dengan resit yang dikeluarkan oleh penyedia kursus. Kursus yang dimaksudkan adalah kursus yang menggalakkan pembayar cukai mempelajari kemahiran yang tidak berkaitan dengan pekerjaan seperti kursus yang berkaitan hobi, keagamaan atau bahasa.`,
    },
  },
};

export const LifestyleSection: FormBeSection = {
  id: RELIEF_IDS.LIFESTYLE_SECTION,
  title: "Lifestyle",
  icon: "book-open",
  questions: [
    BooksPublications,
    TechDevices,
    InternetSubscription,
    HobbyCourses,
  ],
  sectionLimit: {
    type: "fixed-limit",
    limit: 2500,
  },
  i18n: {
    ms: {
      title: "Gaya Hidup",
    },
  },
};
