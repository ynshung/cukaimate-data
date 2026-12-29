import { DONATIONS_IDS } from "../../3-donations/constants";
import { LocaleSectionSlice } from "@/types/locale";

export const donationsMs: LocaleSectionSlice = {
  questions: {
    [DONATIONS_IDS.HAS_DONATIONS]: {
      title: "Derma",
      description:
        "Adakah anda mempunyai sebarang derma / hadiah / sumbangan yang diluluskan?",
    },
    [DONATIONS_IDS.GOVERNMENT_GIFTS]: {
      title: "Hadiah kepada Kerajaan",
      description:
        "Hadiah wang kepada Kerajaan Persekutuan, Kerajaan Negeri atau pihak berkuasa tempatan.",
    },
    [DONATIONS_IDS.F2_APPROVED_INSTITUTIONS]: {
      title: "Institusi Diluluskan",
      description:
        "Hadiah wang kepada institusi, organisasi atau tabung yang diluluskan oleh Ketua Pengarah Hasil Dalam Negeri.",
    },
    [DONATIONS_IDS.F2_SPORTS_ACTIVITIES]: {
      title: "Aktiviti Sukan",
      description:
        "Hadiah wang bagi aktiviti sukan yang diluluskan oleh Menteri Kewangan.",
    },
    [DONATIONS_IDS.F2_NATIONAL_INTEREST_PROJECTS]: {
      title: "Projek Berkepentingan Negara",
      description:
        "Hadiah wang atau kos sumbangan barangan kepada projek berkepentingan negara yang diluluskan oleh Menteri Kewangan.",
    },
    [DONATIONS_IDS.F2_WAKAF_OR_ENDOWMENT]: {
      title: "Wakaf atau Endowmen",
      description:
        "Hadiah wang dalam bentuk wakaf kepada pihak berkuasa agama / badan agama / universiti awam atau endowmen kepada universiti awam.",
    },
    [DONATIONS_IDS.ARTEFACTS_AND_PAINTINGS]: {
      title: "Artifak & Lukisan",
      description:
        "Hadiah artifak, manuskrip atau lukisan kepada Kerajaan Persekutuan atau Kerajaan Negeri (nilai ditentukan oleh Jabatan Muzium / Arkib Negara).",
    },
    [DONATIONS_IDS.LIBRARY_FACILITIES]: {
      title: "Kemudahan Perpustakaan",
      description:
        "Hadiah wang untuk menyediakan kemudahan perpustakaan awam serta perpustakaan sekolah dan institusi pendidikan tinggi.",
    },
    [DONATIONS_IDS.DISABILITY_FACILITIES]: {
      title: "Kemudahan OKU",
      description:
        "Hadiah wang atau sumbangan barangan bagi menyediakan kemudahan di tempat awam untuk manfaat orang kurang upaya.",
    },
    [DONATIONS_IDS.MEDICAL_EQUIPMENT]: {
      title: "Peralatan Perubatan",
      description:
        "Hadiah wang atau nilai peralatan perubatan kepada kemudahan jagaan kesihatan yang diluluskan oleh Kementerian Kesihatan.",
    },
    [DONATIONS_IDS.NATIONAL_STATE_ART_GALLERY]: {
      title: "Balai Seni Lukis Negara / Negeri",
      description:
        "Hadiah lukisan yang nilainya ditentukan oleh Balai Seni Lukis Negara atau mana-mana balai seni lukis negeri.",
    },
  },
  notes: {
    [DONATIONS_IDS.F2_WAKAF_OR_ENDOWMENT]: `Hadiah wang dalam bentuk:

- wakaf kepada mana-mana pihak berkuasa agama bersesuaian yang ditubuhkan di bawah mana-mana undang-undang bertulis, badan yang ditubuhkan oleh pihak berkuasa agama yang sesuai itu atau universiti awam yang dibenarkan oleh pihak berkuasa agama yang sesuai itu untuk menerima wakaf; atau
- endowmen kepada universiti awam.

Wakaf atau endowmen hendaklah disumbang bagi tujuan mencapai objektif penubuhan pihak berkuasa agama yang sesuai, badan atau universiti awam tersebut.`,
  },
};
