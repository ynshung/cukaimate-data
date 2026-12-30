import { GlobalCalculations } from "@/constants/calculations";
import { DONATIONS_IDS } from "../ids";
import { FormBeQuestion, FormBeSection } from "../schema";

const HasDonations: FormBeQuestion = {
  id: DONATIONS_IDS.HAS_DONATIONS,
  icon: "hand-holding-heart",
  title: "Donations",
  description: "Do you have any approved donations / gifts / contributions?",
  inputType: {
    type: "boolean",
  },
  allowAttachment: false,
  i18n: {
    ms: {
      title: "Derma",
      description:
        "Adakah anda mempunyai sebarang derma / hadiah / sumbangan yang diluluskan?",
    },
  },
};

const GovernmentGifts: FormBeQuestion = {
  id: DONATIONS_IDS.GOVERNMENT_GIFTS,
  icon: "building-columns",
  title: "Government Gifts",
  description:
    "Cash gifts made to the Federal Government, State Government, or any local authority.",
  inputType: {
    type: "number",
    isCurrency: true,
  },
  allowAttachment: true,
  i18n: {
    ms: {
      title: "Hadiah kepada Kerajaan",
      description:
        "Hadiah wang kepada Kerajaan Persekutuan, Kerajaan Negeri atau pihak berkuasa tempatan.",
    },
  },
};

const ApprovedInstitutions: FormBeQuestion = {
  id: DONATIONS_IDS.F2_APPROVED_INSTITUTIONS,
  icon: "landmark-flag",
  title: "Approved Institutions",
  description:
    "Cash gifts to institutions, organizations, or funds specifically approved by the Director General of Inland Revenue.",
  inputType: {
    type: "number",
    isCurrency: true,
  },
  allowAttachment: true,
  i18n: {
    ms: {
      title: "Institusi Diluluskan",
      description:
        "Hadiah wang kepada institusi, organisasi atau tabung yang diluluskan oleh Ketua Pengarah Hasil Dalam Negeri.",
    },
  },
};

const SportsActivities: FormBeQuestion = {
  id: DONATIONS_IDS.F2_SPORTS_ACTIVITIES,
  icon: "futbol",
  title: "Sports Activities",
  description:
    "Cash gifts for sports activities approved by the Minister of Finance.",
  inputType: {
    type: "number",
    isCurrency: true,
  },
  allowAttachment: true,
  i18n: {
    ms: {
      title: "Aktiviti Sukan",
      description:
        "Hadiah wang bagi aktiviti sukan yang diluluskan oleh Menteri Kewangan.",
    },
  },
};

const NationalInterestProjects: FormBeQuestion = {
  id: DONATIONS_IDS.F2_NATIONAL_INTEREST_PROJECTS,
  icon: "flag",
  title: "National Interest Projects",
  description:
    'Cash or "in-kind" contributions for projects of national interest approved by the Minister of Finance.',
  inputType: {
    type: "number",
    isCurrency: true,
  },
  allowAttachment: true,
  i18n: {
    ms: {
      title: "Projek Berkepentingan Negara",
      description:
        "Hadiah wang atau kos sumbangan barangan kepada projek berkepentingan negara yang diluluskan oleh Menteri Kewangan.",
    },
  },
};

const WakafOrEndowment: FormBeQuestion = {
  id: DONATIONS_IDS.F2_WAKAF_OR_ENDOWMENT,
  icon: "school",
  title: "Wakaf or Endowment",
  description:
    "Cash gifts in the form of wakaf to religious authorities/bodies or public universities, or endowment gifts to public universities.",
  inputType: {
    type: "number",
    isCurrency: true,
  },
  allowAttachment: true,
  explanatoryNotes: `Gift of money in the form of:

- wakaf made to any appropriate religious authority established under any written law, body established by that appropriate religious authority or public university allowed by that appropriate religious authority to receive wakaf; or
- endowment made to a public university.

The wakaf or endowment must be made for the purpose of achieving the objective of establishment of the appropriate religious authority, body or public university.`,
  i18n: {
    ms: {
      title: "Wakaf atau Endowmen",
      description:
        "Hadiah wang dalam bentuk wakaf kepada pihak berkuasa agama / badan agama / universiti awam atau endowmen kepada universiti awam.",
      explanatoryNotes: `Hadiah wang dalam bentuk:

- wakaf kepada mana-mana pihak berkuasa agama bersesuaian yang ditubuhkan di bawah mana-mana undang-undang bertulis, badan yang ditubuhkan oleh pihak berkuasa agama yang sesuai itu atau universiti awam yang dibenarkan oleh pihak berkuasa agama yang sesuai itu untuk menerima wakaf; atau
- endowmen kepada universiti awam.

Wakaf atau endowmen hendaklah disumbang bagi tujuan mencapai objektif penubuhan pihak berkuasa agama yang sesuai, badan atau universiti awam tersebut.`,
    },
  },
};

const F2: FormBeSection = {
  id: DONATIONS_IDS.F2_SECTION,
  title: "Selected Donations",
  questions: [
    ApprovedInstitutions,
    SportsActivities,
    NationalInterestProjects,
    WakafOrEndowment,
  ],
  sectionLimit: {
    type: "calculation-limit",
    calculation: {
      type: "multiply",
      id1: GlobalCalculations.AGGREGATE_INCOME,
      multiplier: 0.1,
    },
  },
  i18n: {
    ms: {
      title: "Derma Terpilih",
    },
  },
};

const ArtefactsPaintings: FormBeQuestion = {
  id: DONATIONS_IDS.ARTEFACTS_AND_PAINTINGS,
  icon: "building-columns",
  title: "Artefacts and Paintings",
  description:
    "Gifts of artefacts, manuscripts, or paintings made to the Government or State Government (value determined by relevant museums/archives).",
  inputType: {
    type: "number",
    isCurrency: true,
  },
  allowAttachment: true,
  i18n: {
    ms: {
      title: "Artifak & Lukisan",
      description:
        "Hadiah artifak, manuskrip atau lukisan kepada Kerajaan Persekutuan atau Kerajaan Negeri (nilai ditentukan oleh Jabatan Muzium / Arkib Negara).",
    },
  },
};

const LibraryFacilities: FormBeQuestion = {
  id: DONATIONS_IDS.LIBRARY_FACILITIES,
  icon: "book",
  title: "Library Facilities",
  description:
    "Cash gifts for providing library facilities to public libraries or those in schools and higher education institutions.",
  inputType: {
    type: "number",
    isCurrency: true,
    totalLimit: {
      type: "fixed-limit",
      limit: 20000,
    },
  },
  allowAttachment: true,
  i18n: {
    ms: {
      title: "Kemudahan Perpustakaan",
      description:
        "Hadiah wang untuk menyediakan kemudahan perpustakaan awam serta perpustakaan sekolah dan institusi pendidikan tinggi.",
    },
  },
};

const DisabilityFacilities: FormBeQuestion = {
  id: DONATIONS_IDS.DISABILITY_FACILITIES,
  icon: "wheelchair",
  title: "Disability Facilities",
  description:
    'Cash or "in-kind" gifts for providing public facilities specifically for the benefit of disabled persons.',
  inputType: {
    type: "number",
    isCurrency: true,
  },
  allowAttachment: true,
  i18n: {
    ms: {
      title: "Kemudahan OKU",
      description:
        "Hadiah wang atau sumbangan barangan bagi menyediakan kemudahan di tempat awam untuk manfaat orang kurang upaya.",
    },
  },
};

const MedicalEquipment: FormBeQuestion = {
  id: DONATIONS_IDS.MEDICAL_EQUIPMENT,
  icon: "hospital",
  title: "Medical Equipment",
  description:
    "Cash or value of medical equipment gifted to healthcare facilities approved by the Ministry of Health.",
  inputType: {
    type: "number",
    isCurrency: true,
    totalLimit: {
      type: "fixed-limit",
      limit: 20000,
    },
  },
  allowAttachment: true,
  i18n: {
    ms: {
      title: "Peralatan Perubatan",
      description:
        "Hadiah wang atau nilai peralatan perubatan kepada kemudahan jagaan kesihatan yang diluluskan oleh Kementerian Kesihatan.",
    },
  },
};

const ArtGalleryPaintings: FormBeQuestion = {
  id: DONATIONS_IDS.NATIONAL_STATE_ART_GALLERY,
  icon: "paintbrush",
  title: "National/State Art Gallery",
  description:
    "Gifts of paintings where the value is determined by the National Art Gallery or a state art gallery.",
  inputType: {
    type: "number",
    isCurrency: true,
  },
  allowAttachment: true,
  i18n: {
    ms: {
      title: "Balai Seni Lukis Negara / Negeri",
      description:
        "Hadiah lukisan yang nilainya ditentukan oleh Balai Seni Lukis Negara atau mana-mana balai seni lukis negeri.",
    },
  },
};

const DonationsDetails: FormBeSection = {
  id: DONATIONS_IDS.SECTION_DETAILS,
  title: "Donations",
  icon: "gift",
  questions: [
    GovernmentGifts,
    F2,
    ArtefactsPaintings,
    LibraryFacilities,
    DisabilityFacilities,
    MedicalEquipment,
    ArtGalleryPaintings,
  ],
  visibilityCondition: {
    type: "boolean",
    dependsOn: DONATIONS_IDS.HAS_DONATIONS,
    operator: "eq",
    value: true,
  },
  noSubsectionDisplay: true,
  i18n: {
    ms: {
      title: "Derma",
    },
  },
};

export const DonationsSection: FormBeSection = {
  id: DONATIONS_IDS.SECTION,
  title: "Donations",
  icon: "gift",
  questions: [HasDonations, DonationsDetails],
  color: "#e24d48",
  i18n: {
    ms: {
      title: "Derma",
    },
  },
};
