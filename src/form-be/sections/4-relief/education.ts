import { RELIEF_IDS } from "../../ids";
import { FormBeQuestion, FormBeSection } from "../../schema";

const EducationFeesSkills: FormBeQuestion = {
  id: RELIEF_IDS.EDUCATION_FEES_SKILLS,
  title: "Education Fees (Skills)",
  description:
    "Fees for non-degree courses in law, accounting, technical, or vocational skills in Malaysia.",
  inputType: {
    type: "number",
    isCurrency: true,
  },
  allowAttachment: true,
  explanatoryNotes: `Courses of study **other than a degree at Masters or Doctorate level**:

Any course of study up to tertiary level undertaken for the purpose of acquiring law, accounting, Islamic finance approved by Bank Negara Malaysia or Securities Commission, technical, vocational, industrial, scientific or technological skills or qualifications undertaken in any institution or professional body in Malaysia recognized by the Malaysian Government or approved by the Minister of Finance:

Refer to the list of recognized local institutions or approved professional bodies in Malaysia at the official portal of the Ministry of Higher Education Malaysia at [https://www.mohe.gov.my](https://www.mohe.gov.my) for deduction.`,
  i18n: {
    ms: {
      title: "Yuran Pengajian (Kemahiran)",
      description:
        "Yuran kursus selain ijazah Sarjana/Doktor Falsafah dalam bidang undang-undang, perakaunan, teknikal atau vokasional di Malaysia.",
      explanatoryNotes: `Kursus pengajian **selain ijazah di peringkat Sarjana atau Doktor Falsafah**:

Sebarang kursus pengajian sehingga peringkat tertiari bagi tujuan memperoleh kemahiran atau kelayakan dalam bidang undang-undang, perakaunan, kewangan Islam yang diluluskan oleh Bank Negara Malaysia atau Suruhanjaya Sekuriti, teknikal, vokasional, industri, saintifik atau teknologi di mana-mana institusi tempatan atau badan profesional di Malaysia yang diiktiraf oleh Kerajaan Malaysia atau diluluskan oleh Menteri Kewangan.

Sila rujuk senarai institusi tempatan atau badan profesional di Malaysia yang diiktiraf di portal rasmi Kementerian Pendidikan Tinggi Malaysia di [https://www.mohe.gov.my](https://www.mohe.gov.my) bagi potongan ini.`,
    },
  },
};

const EducationFeesDegree: FormBeQuestion = {
  id: RELIEF_IDS.EDUCATION_FEES_DEGREE,
  title: "Education Fees (Degree)",
  description: "Fees for any Masters or Doctorate level course of study.",
  inputType: {
    type: "number",
    isCurrency: true,
  },
  allowAttachment: true,
  explanatoryNotes: `Courses of study of **degree at Masters or Doctorate level**:

  Any course of study undertaken for the purpose of acquiring any skill or qualification undertaken in any institution or professional body in Malaysia recognized by the Malaysian Government or approved by the Minister of Finance:
  
  Refer to the list of recognized local institutions or approved professional bodies in Malaysia at the official portal of the Ministry of Higher Education Malaysia at [https://www.mohe.gov.my](https://www.mohe.gov.my) for deduction.
  `,
  i18n: {
    ms: {
      title: "Yuran Pengajian (Ijazah)",
      description:
        "Yuran bagi sebarang kursus pengajian di peringkat Sarjana atau Doktor Falsafah.",
      explanatoryNotes: `Kursus pengajian **ijazah di peringkat Sarjana atau Doktor Falsafah**:

Sebarang kursus pengajian bagi tujuan memperoleh kemahiran atau kelayakan di mana-mana institusi tempatan atau badan profesional di Malaysia yang diiktiraf oleh Kerajaan Malaysia atau diluluskan oleh Menteri Kewangan.

Sila rujuk senarai institusi tempatan atau badan profesional di Malaysia yang diiktiraf di portal rasmi Kementerian Pendidikan Tinggi Malaysia di [https://www.mohe.gov.my](https://www.mohe.gov.my) bagi potongan ini.`,
    },
  },
};

const UpskillingFees: FormBeQuestion = {
  id: RELIEF_IDS.UPSKILLING_FEES,
  title: "Upskilling Fees",
  description:
    "Fees for upskilling or self-enhancement courses recognized by Department of Skills Development.",
  inputType: {
    type: "number",
    isCurrency: true,
    totalLimit: {
      type: "fixed-limit",
      limit: 2000,
    },
  },
  allowAttachment: true,
  explanatoryNotes: `**Course of study undertaken for the purpose of up-skilling or self-enhancement**:

A deduction **up to RM2,000** can be claimed on any skill area recognized by Director General of Skills Development under National Skills Development Act 2006 [Act 652]. Deduction is allowed for **year of assessment 2024 to 2026**.`,
  i18n: {
    ms: {
      title: "Kursus Peningkatan Kemahiran",
      description:
        "Yuran kursus peningkatan kemahiran atau kemajuan diri yang diiktiraf oleh Jabatan Pembangunan Kemahiran.",
      explanatoryNotes: `**Kursus peningkatan kemahiran atau kemajuan diri**:

Potongan **sehingga RM2,000** dibenarkan ke atas apa-apa bidang kemahiran yang diiktiraf oleh Ketua Pengarah Pembangunan Kemahiran di bawah Akta Pembangunan Kemahiran Kebangsaan 2006 [Akta 652]. Pelepasan dibenarkan bagi **Tahun Taksiran 2024 hingga 2026**.`,
    },
  },
};

export const EducationSection: FormBeSection = {
  id: RELIEF_IDS.EDUCATION_SECTION,
  title: "Education",
  icon: "school",
  questions: [EducationFeesSkills, EducationFeesDegree, UpskillingFees],
  sectionLimit: {
    type: "fixed-limit",
    limit: 7000,
  },
  i18n: {
    ms: {
      title: "Pendidikan",
    },
  },
};
