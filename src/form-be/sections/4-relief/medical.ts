import { RELIEF_IDS } from "../../ids";
import { FormBeQuestion, FormBeSection } from "../../schema";

const CHILD_DISABILITY_NOTES = `The claim is evidenced by:
- Receipt issued by a medical practitioner registered with the Malaysian Medical Council (MPM) for initial examination for diagnosis purposes;
- Receipts issued by allied health practitioners registered with the Malaysian Allied Health Professions Council under the Allied Health Professions Act 2016 for early intervention programs or rehabilitation treatment;
- Expenses qualified as deductions for (i) and (ii) are for the following categories:
  - Autism Spectrum Disorder;
  - Attention Deficit Hyperactivity Disorder (ADHD);
  - Global Developmental Delay (GDD);
  - Intellectual Disability,
  - Down Syndrome; and
  - Specific Learning Disabilities.
- Assessment for the purpose of diagnosis, early intervention programme and rehabilitation treatment should be carried out in Malaysia.
- The individual must be a parent of a child who has been certified by a medical practitioner registered with the Malaysian Medical Council as having a learning disability and is aged 18 years and below.`;

const CHILD_DISABILITY_NOTES_MS = `Tuntutan hendaklah dibuktikan seperti berikut:
- Resit yang dikeluarkan oleh pengamal perubatan yang berdaftar dengan Majlis Perubatan Malaysia (MPM) bagi pemeriksaan awal untuk tujuan diagnosis;
- Resit yang dikeluarkan oleh pengamal kesihatan bersekutu yang berdaftar dengan Majlis Profesion Kesihatan Bersekutu Malaysia di bawah Akta Profesion Kesihatan Bersekutu 2016 bagi program intervensi awal atau rawatan pemulihan;
- Perbelanjaan yang layak sebagai potongan bagi (i) dan (ii) adalah bagi kategori berikut:
  - Autism Spectrum Disorder;
  - Attention Deficit Hyperactivity Disorder (ADHD);
  - Global Developmental Delay (GDD);
  - Intellectual Disability;
  - Down Syndrome; dan
  - Specific Learning Disabilities.
- Penilaian untuk tujuan diagnosis, program intervensi awal dan rawatan pemulihan hendaklah dijalankan di Malaysia.
- Individu hendaklah merupakan ibu bapa yang mempunyai anak yang disahkan oleh pengamal perubatan yang berdaftar dengan Majlis Perubatan Malaysia sebagai kurang upaya pembelajaran dan berumur 18 tahun dan ke bawah.`;

const SeriousDiseases: FormBeQuestion = {
  id: RELIEF_IDS.SERIOUS_DISEASES,
  icon: "bed-pulse",
  title: "Serious Diseases",
  description:
    "Medical expenses for serious illnesses (e.g., cancer, AIDS) for yourself, spouse, or child.",
  inputType: {
    type: "number",
    isCurrency: true,
  },
  allowAttachment: true,
  explanatoryNotes: `Medical expenses on serious diseases include the treatment of Acquired Immune Deficiency Syndrome (AIDS), Parkinson’s disease, cancer, renal failure, leukemia and other similar diseases.
  
  “Other Similar Diseases” in relation to serious diseases include heart attack, pulmonary hypertension, chronic liver disease, fulminant viral hepatitis, head trauma with neurological deficit, tumor in brain or vascular malformation, major burns, major organ transplant and major amputation of limbs.

  Amount expended on own self, husband / wife or child is deductible **up to a maximum of RM10,000**.

Receipt of the treatment and a certification issued by a medical practitioner registered with the Malaysian Medical Council (MMC) must be kept for future reference and inspection, if required.`,
  i18n: {
    ms: {
      title: "Penyakit Serius",
      description:
        "Perbelanjaan perubatan bagi penyakit serius (cth. barah, AIDS) untuk diri sendiri, pasangan atau anak.",
      explanatoryNotes: `Perbelanjaan perubatan bagi penyakit serius termasuk rawatan dibuat ke atas penyakit seperti sindrom Kurang Daya Ketahanan (AIDS), sindrom Parkinson, barah, penyakit buah pinggang, leukemia dan lain-lain penyakit yang serupa.

‘Lain-lain penyakit yang serupa’ termasuk serangan jantung, pulmonari hypertension, penyakit hati kronik, fulminant viral hepatitis, trauma kepala dengan defisit neurologikal, ketumbuhan otak dan kecacatan kepada pembuluh darah, melepuh dan melecur yang keterlaluan, pemindahan organ utama dan pemotongan kaki dan / atau tangan.

Potongan **sehingga RM10,000** dibenarkan ke atas amaun yang dibelanjakan untuk rawatan ke atas diri sendiri, suami / isteri atau anak.

Resit perbelanjaan rawatan dan perakuan yang dikeluarkan oleh pengamal perubatan yang berdaftar dengan Majlis Perubatan Malaysia (MPM) hendaklah disimpan untuk rujukan dan semakan oleh LHDNM, apabila diperlukan kelak.`,
    },
  },
};

const FertilityTreatment: FormBeQuestion = {
  id: RELIEF_IDS.FERTILITY_TREATMENT,
  icon: "person-pregnant",
  title: "Fertility Treatment",
  description:
    "Medical costs for fertility treatments (e.g., IVF, IUI) for yourself or your spouse.",
  inputType: {
    type: "number",
    isCurrency: true,
  },
  allowAttachment: true,
  explanatoryNotes: `Expenses for fertility treatment include Intrauterine Insemination (IUI) treatment, In vitro fertilization (IVF) or any other fertility treatments including consultation fees and medicines on yourself or your spouse. Claim conditions are:

1. the claim for medical expenses has to be evidenced by a receipt and certification issued by a  medical  practitioner  registered  with  the
Malaysian Medical Council (MMC) that that the serious disease treatment was provided to  individual, spouse or child; or fertility treatment was provided to the individual or the spouse; and
2. married individual.

Deductions of **up to RM10,000** are allowed on the amount expended or deemed to be expended on fertility treatment for yourself or your spouse.

Receipt of the treatment and a certification issued by a medical practitioner registered with the MMC must be kept for future reference and inspection, if required.

If the husband or wife chooses Joint Assessment, the allowable deduction for expenses incurred by the spouse will be deemed to be spent by the husband / wife whose assessment is raised in his name is limited to **RM10,000**.`,
  i18n: {
    ms: {
      title: "Rawatan Kesuburan",
      description:
        "Kos perubatan bagi rawatan kesuburan (cth. IVF, IUI) untuk diri sendiri atau pasangan.",
      explanatoryNotes: `Perbelanjaan untuk rawatan kesuburan merangkumi rawatan Intrauterine Insemination (IUI), In vitro fertilization (IVF) dan lain-lain jenis rawatan kesuburan yang diperakui termasuk kos konsultasi dan ubat-ubatan ke atas diri sendiri atau pasangan. Syarat tuntutan adalah:

1. tuntutan mestilah dibuktikan melalui resit dan pengesahan daripada pengamal perubatan berdaftar dengan Majlis Perubatan Malaysia (MPM) bahawa individu atau pasangannya telah diberikan rawatan kesuburan tersebut; dan
2. individu telah berkahwin.

Potongan **sehingga RM10,000** dibenarkan ke atas amaun yang dibelanjakan atau disifatkan dibelanjakan untuk menjalani rawatan kesuburan bagi mendapatkan zuriat bagi diri sendiri atau pasangan.

Resit perbelanjaan rawatan dan perakuan yang dikeluarkan oleh pengamal perubatan yang berdaftar dengan MPM hendaklah disimpan untuk rujukan dan semakan oleh LHDNM, apabila diperlukan kelak.

Jika suami atau isteri memilih Taksiran Bersama, potongan yang dibenarkan bagi perbelanjaan yang dilakukan oleh pasangan akan disifatkan dibelanjakan oleh suami / isteri yang mana taksiran dibangkitkan atas namanya terhad kepada **RM10,000**.`,
    },
  },
};

const Vaccinations: FormBeQuestion = {
  id: RELIEF_IDS.VACCINATIONS,
  icon: "syringe",
  title: "Vaccinations",
  description:
    "Medical expenses for vaccinations for yourself, spouse, or child.",
  inputType: {
    type: "number",
    isCurrency: true,
    totalLimit: {
      type: "fixed-limit",
      limit: 1000,
    },
  },
  allowAttachment: true,
  explanatoryNotes: `Vaccination expenses include the following:
1. Pneumococcal;
2. Human papillomavirus (HPV);
3. Influenza;
4. Rotavirus;
5. Varicella;
6. Meningococcal;
7. Combination of tetanus-diphtheria-acellular-pertussis (Tdap);
8. Coronavirus Disease 2019 (COVID-19)
Deduction **up to RM1,000** are allowed on the amount expended on vaccination for own self, spouse or child.`,
  i18n: {
    ms: {
      title: "Pemvaksinan",
      description:
        "Perbelanjaan pemvaksinan untuk diri sendiri, pasangan atau anak.",
      explanatoryNotes: `Perbelanjaan pemvaksinan meliputi suntikan vaksin berikut:
1. Pneumococcal;
2. Human papillomavirus (HPV);
3. Influenza;
4. Rotavirus;
5. Varicella;
6. Meningococcal;
7. Kombinasi tetanus-diphtheria-acellular-pertussis (Tdap); dan
8. Coronavirus Disease 2019 (COVID-19)

Potongan **sehingga RM1,000** dibenarkan ke atas amaun yang dibelanjakan untuk pemvaksinan ke atas diri sendiri, pasangan atau anak.`,
    },
  },
};

const DentalTreatment: FormBeQuestion = {
  id: RELIEF_IDS.DENTAL_TREATMENT,
  icon: "tooth",
  title: "Dental Treatment",
  description:
    "Fees for dental examinations or treatments for self, spouse, or child.",
  inputType: {
    type: "number",
    isCurrency: true,
    totalLimit: {
      type: "fixed-limit",
      limit: 1000,
    },
  },
  allowAttachment: true,
  explanatoryNotes: `Dental examination and treatment expenses are limited to a maximum of **RM1,000**.

Receipt of the treatment and a certification issued by a medical practitioner registered with the Malaysian Dental Council, must be kept for future reference and inspection, if required.`,
  i18n: {
    ms: {
      title: "Rawatan Pergigian",
      description:
        "Bayaran pemeriksaan atau rawatan pergigian untuk diri sendiri, pasangan atau anak.",
      explanatoryNotes: `Perbelanjaan pemeriksaan dan rawatan pergigian terhad kepada amaun maksimum **RM1,000**.

Tuntutan hendaklah dibuktikan dengan resit yang dikeluarkan oleh pengamal pergigian yang berdaftar dengan Majlis Pergigian Malaysia dan hendaklah disimpan untuk rujukan dan semakan oleh LHDNM, apabila diperlukan kelak.`,
    },
  },
};

const MedicalExpenseSection: FormBeSection = {
  id: RELIEF_IDS.MEDICAL_EXPENSE_SECTION,
  title: "Medical Expenses",
  questions: [
    SeriousDiseases,
    FertilityTreatment,
    Vaccinations,
    DentalTreatment,
  ],
  i18n: {
    ms: {
      title: "Perbelanjaan Perubatan",
    },
  },
};

const MedicalExamination: FormBeQuestion = {
  id: RELIEF_IDS.MEDICAL_EXAMINATION,
  icon: "stethoscope",
  title: "Medical Examination",
  description:
    "Complete medical check-ups or disease detection test for yourself, spouse, or child.",
  inputType: {
    type: "number",
    isCurrency: true,
  },
  allowAttachment: true,
  explanatoryNotes: `Complete medical examination or fees for disease screening tests such as blood tests, ultrasound, mammogram and pap smear, including screening tests for diseases such as COVID‑19 and influenza.

The examination must be conducted at a hospital or by a medical practitioner registered with the Malaysian Medical Council, and must be supported by a receipt issued by the hospital or the medical practitioner concerned.`,
  i18n: {
    ms: {
      title: "Pemeriksaan Perubatan",
      description:
        "Pemeriksaan perubatan penuh atau ujian pengesanan penyakit untuk diri sendiri, pasangan atau anak.",
      explanatoryNotes: `Pemeriksaan perubatan penuh atau fi bayaran ujian pengesanan penyakit seperti ujian darah, ultrasound, mamogram dan pap smear termasuk ujian pengesanan penyakit seperti virus COVID-19 dan influenza.

Pemeriksaan hendaklah dijalankan di hospital atau oleh pengamal perubatan yang berdaftar dengan Majlis Perubatan Malaysia dan dibuktikan dengan resit yang dikeluarkan oleh hospital atau pengamal perubatan berkenaan.`,
    },
  },
};

const CovidTests: FormBeQuestion = {
  id: RELIEF_IDS.COVID_TESTS,
  icon: "heart-pulse",
  title: "Self-testing Devices",
  description:
    "Costs for self-testing medical devices including self-test kits.",
  inputType: {
    type: "number",
    isCurrency: true,
  },
  allowAttachment: true,
  explanatoryNotes: `Purchase of self-testing medical device such as pulse oximeters, blood pressure monitors, thermometers, including self‑test kits for COVID‑19 and influenza. The purchase of such equipment must be supported by a receipt and must not be used for the purpose of the individual’s business.`,
  i18n: {
    ms: {
      title: "Peralatan Ujian Kendiri",
      description:
        "Kos pembelian peralatan pemeriksaan kesihatan kendiri termasuk kit ujian kendiri.",
      explanatoryNotes: `Pembelian peralatan pemeriksaan kesihatan kendiri yang didaftarkan di bawah Akta Peranti Perubatan 2012 [Akta 737] seperti oksimeter nadi, mesin pemantau tekanan darah, termometer termasuk kit pengesanan kendiri bagi virus COVID-19 dan influenza. Pembelian peralatan hendaklah dibuktikan dengan resit dan tidak digunakan bagi tujuan perniagaan individu.`,
    },
  },
};

const MentalHealth: FormBeQuestion = {
  id: RELIEF_IDS.MENTAL_HEALTH,
  icon: "brain",
  title: "Mental Health",
  description:
    "Consultation or examination fees with a psychiatrist, clinical psychologist, or counselor.",
  inputType: {
    type: "number",
    isCurrency: true,
  },
  allowAttachment: true,
  explanatoryNotes: `Mental health examination or consultation as evidenced by receipts issued by the following:
1. Psychiatrist within the meaning of section 2 of Mental Health Act 2001 [Act 615];
2. Clinical psychologist registered with Malaysia Allied Health Professions Council under the Allied Health Professions Act 2016 [Act 774]; or
3. Kaunselor	Counsellor registered woith Board of Counsellors under the Counsellors Act 1998 [Act 580].`,
  i18n: {
    ms: {
      title: "Kesihatan Mental",
      description:
        "Bayaran pemeriksaan atau konsultasi kesihatan mental dengan pakar psikiatri, ahli psikologi klinikal atau kaunselor.",
      explanatoryNotes: `Pemeriksaan kesihatan mental atau konsultasi hendaklah diperoleh daripada dan dibuktikan dengan resit yang dikeluarkan oleh pihak berikut:
1. Pakar psikiatri dalam erti seksyen 2 di bawah Akta Kesihatan Mental 2001 [Akta 615];
2. Ahli psikologi klinikal yang berdaftar dengan Majlis Profesion Kesihatan Bersekutu Malaysia di bawah Akta Profesion Kesihatan Bersekutu 2016 [Akta 774]; atau
3. Kaunselor yang berdaftar dengan Lembaga Kaunselor di bawah Akta Kaunselor 1998 [Akta 580].`,
    },
  },
};

const MedicalExamSection: FormBeSection = {
  id: RELIEF_IDS.MEDICAL_EXAM_SECTION,
  title: "Medical Examination",
  questions: [MedicalExamination, CovidTests, MentalHealth],
  sectionLimit: {
    type: "fixed-limit",
    limit: 1000,
  },
  i18n: {
    ms: {
      title: "Pemeriksaan Perubatan",
    },
  },
};

const LearningDisability: FormBeQuestion = {
  id: RELIEF_IDS.LEARNING_DISABILITY,
  icon: "child-reaching",
  title: "Learning Disability Diag.",
  description:
    "Diagnosis assessment for learning disabilities in children (Autism, ADHD, etc.).",
  inputType: {
    type: "number",
    isCurrency: true,
  },
  allowAttachment: true,
  explanatoryNotes: CHILD_DISABILITY_NOTES,
  i18n: {
    ms: {
      title: "Diagnosis Kurang Upaya Pembelajaran",
      description:
        "Penilaian diagnosis bagi kurang upaya pembelajaran anak (Autisme, ADHD dan sebagainya).",
      explanatoryNotes: CHILD_DISABILITY_NOTES_MS,
    },
  },
};

const DisabilityIntervention: FormBeQuestion = {
  id: RELIEF_IDS.DISABILITY_INTERVENTION,
  icon: "hands-holding-child",
  title: "Disability Intervention",
  description:
    "Early intervention or rehabilitation treatments for children with learning disabilities.",
  inputType: {
    type: "number",
    isCurrency: true,
  },
  allowAttachment: true,
  explanatoryNotes: CHILD_DISABILITY_NOTES,
  i18n: {
    ms: {
      title: "Intervensi Kurang Upaya",
      description:
        "Program intervensi awal atau rawatan pemulihan bagi anak kurang upaya pembelajaran.",
      explanatoryNotes: CHILD_DISABILITY_NOTES_MS,
    },
  },
};

const ChildDisabilitySection: FormBeSection = {
  id: RELIEF_IDS.CHILD_DISABILITY_SECTION,
  title: "Child Disability",
  questions: [LearningDisability, DisabilityIntervention],
  sectionLimit: {
    type: "fixed-limit",
    limit: 6000,
  },
  i18n: {
    ms: {
      title: "Anak Kurang Upaya",
    },
  },
};

export const MedicalSection: FormBeSection = {
  id: RELIEF_IDS.MEDICAL_SECTION,
  title: "Medical",
  icon: "staff-snake",
  questions: [
    MedicalExpenseSection,
    MedicalExamSection,
    ChildDisabilitySection,
  ],
  sectionLimit: {
    type: "fixed-limit",
    limit: 10000,
  },
  i18n: {
    ms: {
      title: "Perubatan",
    },
  },
};
