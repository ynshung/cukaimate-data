import { RELIEF_IDS } from "../../ids";
import { FormBeQuestion, FormBeSection } from "../../schema";

const ParentMedical: FormBeQuestion = {
  id: RELIEF_IDS.PARENT_MEDICAL,
  title: "Parent Medical Expenses",
  description:
    "Expenses for medical/dental treatment, special needs, or a carer for parents or grandparents.",
  inputType: {
    type: "number",
    isCurrency: true,
  },
  allowAttachment: true,
  explanatoryNotes: `Medical treatment, dental treatment, complete medical examination, special needs or carer expenses incurred on parents or grandparents are allowed as a deduction **up to RM8,000**.

Parents refer to natural parents or foster parents where the individual is an adopted child. Grandparents refer to the parents of an individual’s parents. The parents or grandparents must be resident in Malaysia

Expenses on medical treatment for parents which qualify for deduction include:
1. **Medical treatment, complete medical examination or special needs** - must be evidenced by a medical practitioner registered with Malaysian Medical Council (MMC) certifying that the medical condition of parents or grandparents requires medical treatment, complete medical examination or special needs and is supported by an official receipt. Medical treatment and complete medical examination must be provided in Malaysia. Complete medical examination shall include any vaccination.
2. **Carer** - must be evidenced by a medical practitioner registered with Malaysian Medical Council (MMC) certifying that the medical condition of parents or grandparents requires a carer. For carer, it must be proven with a receipt or a written certification by the carer or a copy of the carer's work permit. 'Guardian' does not include individuals, spouses, or children of the individual concerned. Care services must be provided in Malaysia.
3. **Dental treatment** - must be evidenced by a medical practitioner registered with Malaysian Dental Council (MDC) certifying that the medical condition of parents or grandparents requires dental treatment and is supported by an official receipt. Dental treatment must be provided in Malaysia.`,
  i18n: {
    ms: {
      title: "Perubatan Ibu Bapa",
      description:
        "Perbelanjaan rawatan perubatan, rawatan pergigian, keperluan khas atau penjaga untuk ibu bapa atau datuk nenek.",
      explanatoryNotes: `Perbelanjaan rawatan perubatan, rawatan pergigian, pemeriksaan perubatan penuh, keperluan khas dan penjaga untuk ibu bapa atau datuk nenek dibenarkan sebagai potongan **sehingga RM8,000**.

Ibu bapa merujuk kepada ibu bapa kandung atau ibu bapa angkat jika individu itu adalah seorang anak angkat. Datuk dan nenek merujuk kepada ibu bapa kepada ibu bapa individu. Ibu bapa atau datuk nenek hendaklah bermastautin di Malaysia.

Perbelanjaan rawatan perubatan ibu bapa yang layak termasuk:
1. **Rawatan perubatan, pemeriksaan perubatan penuh atau keperluan khas** - mesti disokong oleh pengamal perubatan yang berdaftar dengan Majlis Perubatan Malaysia (MPM) yang mengesahkan bahawa keadaan kesihatan ibu bapa atau datuk nenek memerlukan rawatan perubatan, pemeriksaan perubatan penuh atau keperluan khas dan disokong dengan resit rasmi. Rawatan perubatan dan pemeriksaan perubatan penuh hendaklah disediakan di Malaysia. Pemeriksaan perubatan penuh termasuk pemvaksinan.
2. **Penjaga** - mesti disokong oleh pengamal perubatan yang berdaftar dengan Majlis Perubatan Malaysia (MPM) yang mengesahkan bahawa keadaan kesihatan ibu bapa atau datuk nenek memerlukan perkhidmatan penjagaan. Bagi penjaga, mestilah dibuktikan dengan resit atau perakuan bertulis oleh penjaga atau salinan permit kerja penjaga. ‘Penjaga’ tidak termasuk individu, suami / isteri atau anak individu berkenaan. Perkhidmatan penjagaan hendaklah disediakan di Malaysia.
3. **Rawatan pergigian** - mesti disokong oleh pengamal pergigian yang berdaftar dengan Majlis Pergigian Malaysia yang mengesahkan bahawa keadaan kesihatan ibu bapa atau datuk nenek memerlukan rawatan pergigian dan disokong dengan resit rasmi. Rawatan pergigian hendaklah disediakan di Malaysia.`,
    },
  },
};

const ParentMedicalExam: FormBeQuestion = {
  id: RELIEF_IDS.PARENT_MEDICAL_EXAM,
  title: "Parent Medical Exam",
  description:
    "Complete medical examination including vaccinations for parents or grandparents.",
  inputType: {
    type: "number",
    isCurrency: true,
  },
  allowAttachment: true,
  explanatoryNotes: `Complete medical examination expenses include any vaccination are allowed as a deduction **up to RM1,000**.

Parents refer to natural parents or foster parents where the individual is an adopted child. Grandparents refer to the parents of an individual’s parents. The parents or grandparents must be resident in Malaysia.`,
  i18n: {
    ms: {
      title: "Pemeriksaan Perubatan Ibu Bapa",
      description:
        "Pemeriksaan perubatan penuh termasuk pemvaksinan untuk ibu bapa atau datuk nenek.",
      explanatoryNotes: `Potongan bagi perbelanjaan pemeriksaan perubatan penuh termasuk pemvaksinan dibenarkan **sehingga RM1,000**.

Ibu bapa merujuk kepada ibu bapa kandung atau ibu bapa angkat jika individu itu adalah seorang anak angkat. Datuk dan nenek merujuk kepada ibu bapa kepada ibu bapa individu. Ibu bapa atau datuk nenek hendaklah bermastautin di Malaysia.`,
    },
  },
};

export const ParentsSection: FormBeSection = {
  id: RELIEF_IDS.PARENT_SECTION,
  title: "Parents & Grandparents",
  icon: "person-cane",
  questions: [ParentMedical, ParentMedicalExam],
  sectionLimit: {
    type: "fixed-limit",
    limit: 8000,
  },
  i18n: {
    ms: {
      title: "Ibu Bapa & Datuk Nenek",
    },
  },
};
