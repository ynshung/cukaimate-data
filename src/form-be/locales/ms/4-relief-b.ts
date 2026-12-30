import { LocaleSectionSlice } from "@/types/locale";
import { RELIEF_IDS } from "../../4-relief/constants";
import { FormBeContext } from "../../context";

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

const createResidentialInterestNotesMs = (ctx: FormBeContext): string => `Bagi melayakkan individu menuntut potongan ini, syarat-syarat berikut perlu dipatuhi:
1. Rumah kediaman tersebut hendaklah rumah kediaman pertama yang dibeli oleh individu untuk diduduki sebagai tempat tinggal dan terhad kepada satu unit sahaja;
2. Perjanjian jual beli hendaklah disempurnakan dalam tempoh 1 Januari 2025 hingga 31 Disember 2027; dan
3. Individu tidak memperoleh apa-apa pendapatan atas rumah kediaman pertama tersebut.

Amaun potongan cukai individu ke atas bayaran faedah yang dibenarkan adalah bagi tiga (3) tahun taksiran berturut-turut bermula dari tahun faedah mula dibayar dan individu tidak boleh memilih tahun taksiran yang ingin dituntut potongan.

Lihat contoh dalam [nota penerangan penuh](${ctx.fullNotesPageMs(32)}) pada muka surat 32.`;

export const createReliefBMs = (ctx: FormBeContext): LocaleSectionSlice => ({
  questions: {
    // Parents
    [RELIEF_IDS.PARENT_MEDICAL]: {
      title: "Perubatan Ibu Bapa",
      description:
        "Perbelanjaan rawatan perubatan, rawatan pergigian, keperluan khas atau penjaga untuk ibu bapa atau datuk nenek.",
    },
    [RELIEF_IDS.PARENT_MEDICAL_EXAM]: {
      title: "Pemeriksaan Perubatan Ibu Bapa",
      description:
        "Pemeriksaan perubatan penuh termasuk pemvaksinan untuk ibu bapa atau datuk nenek.",
    },

    // Medical - Expenses
    [RELIEF_IDS.SERIOUS_DISEASES]: {
      title: "Penyakit Serius",
      description:
        "Perbelanjaan perubatan bagi penyakit serius (cth. barah, AIDS) untuk diri sendiri, pasangan atau anak.",
    },
    [RELIEF_IDS.FERTILITY_TREATMENT]: {
      title: "Rawatan Kesuburan",
      description:
        "Kos perubatan bagi rawatan kesuburan (cth. IVF, IUI) untuk diri sendiri atau pasangan.",
    },
    [RELIEF_IDS.VACCINATIONS]: {
      title: "Pemvaksinan",
      description:
        "Perbelanjaan pemvaksinan untuk diri sendiri, pasangan atau anak.",
    },
    [RELIEF_IDS.DENTAL_TREATMENT]: {
      title: "Rawatan Pergigian",
      description:
        "Bayaran pemeriksaan atau rawatan pergigian untuk diri sendiri, pasangan atau anak.",
    },

    // Medical - Exams
    [RELIEF_IDS.MEDICAL_EXAMINATION]: {
      title: "Pemeriksaan Perubatan",
      description:
        "Pemeriksaan perubatan penuh atau ujian pengesanan penyakit untuk diri sendiri, pasangan atau anak.",
    },
    [RELIEF_IDS.COVID_TESTS]: {
      title: "Peralatan Ujian Kendiri",
      description:
        "Kos pembelian peralatan pemeriksaan kesihatan kendiri termasuk kit ujian kendiri.",
    },
    [RELIEF_IDS.MENTAL_HEALTH]: {
      title: "Kesihatan Mental",
      description:
        "Bayaran pemeriksaan atau konsultasi kesihatan mental dengan pakar psikiatri, ahli psikologi klinikal atau kaunselor.",
    },

    // Medical - Child Disability
    [RELIEF_IDS.LEARNING_DISABILITY]: {
      title: "Diagnosis Kurang Upaya Pembelajaran",
      description:
        "Penilaian diagnosis bagi kurang upaya pembelajaran anak (Autisme, ADHD dan sebagainya).",
    },
    [RELIEF_IDS.DISABILITY_INTERVENTION]: {
      title: "Intervensi Kurang Upaya",
      description:
        "Program intervensi awal atau rawatan pemulihan bagi anak kurang upaya pembelajaran.",
    },

    // Lifestyle
    [RELIEF_IDS.BOOKS_PUBLICATIONS]: {
      title: "Buku & Penerbitan",
      description:
        "Pembelian atau langganan buku, jurnal, majalah dan penerbitan lain (fizikal atau digital) untuk diri sendiri, pasangan atau anak.",
    },
    [RELIEF_IDS.TECH_DEVICES]: {
      title: "Peranti Teknologi",
      description:
        "Pembelian komputer peribadi, telefon pintar atau tablet (bukan untuk kegunaan perniagaan).",
    },
    [RELIEF_IDS.INTERNET_SUBSCRIPTION]: {
      title: "Langganan Internet",
      description:
        "Bayaran bil bulanan langganan internet yang didaftarkan atas nama sendiri.",
    },
    [RELIEF_IDS.HOBBY_COURSES]: {
      title: "Kursus Hobi / Umum",
      description:
        "Yuran kursus bukan profesional bagi peningkatan kemahiran atau kemajuan diri seperti hobi, keagamaan atau bahasa.",
    },

    // Sports
    [RELIEF_IDS.SPORTS_EQUIPMENT]: {
      title: "Peralatan Sukan",
      description:
        "Pembelian peralatan sukan bagi aktiviti di bawah Akta Pembangunan Sukan (tidak termasuk basikal bermotor) untuk diri sendiri, pasangan, anak atau ibu bapa (bermastautin di Malaysia).",
    },
    [RELIEF_IDS.SPORTS_FACILITY_FEES]: {
      title: "Sewa / Fi Fasiliti Sukan",
      description:
        "Bayaran sewa atau fi kemasukan fasiliti sukan untuk diri sendiri, pasangan, anak atau ibu bapa (bermastautin di Malaysia).",
    },
    [RELIEF_IDS.COMPETITION_FEES]: {
      title: "Fi Pertandingan Sukan",
      description:
        "Fi pendaftaran bagi menyertai pertandingan sukan berlesen untuk diri sendiri, pasangan, anak atau ibu bapa (bermastautin di Malaysia).",
    },
    [RELIEF_IDS.GYM_SPORTS_TRAINING]: {
      title: "Gimnasium / Latihan Sukan",
      description:
        "Fi keahlian gimnasium atau yuran latihan sukan yang disediakan oleh kelab atau syarikat berdaftar untuk diri sendiri, pasangan, anak atau ibu bapa (bermastautin di Malaysia).",
    },

    // Other - Sustainability & Residential Interest
    [RELIEF_IDS.EV_CHARGING_FACILITY]: {
      title: "Kemudahan Pengecasan EV",
      description:
        "Kos pemasangan, sewaan, pembelian peralatan atau langganan kemudahan pengecasan kenderaan elektrik di rumah (bukan kegunaan perniagaan).",
    },
    [RELIEF_IDS.FOOD_WASTE]: {
      title: "Mesin Kompos Sisa Makanan",
      description:
        "Pembelian mesin kompos sisa makanan bagi kegunaan isi rumah, potongan dibenarkan sekali setiap 3 tahun.",
    },
    [RELIEF_IDS.RESIDENTAL_INTEREST_500000]: {
      title: "Rumah sehingga RM500,000",
      description:
        "Faedah pinjaman rumah kediaman pertama (harga tidak melebihi RM500,000) untuk diduduki sendiri dengan perjanjian jual beli disempurnakan antara 1 Januari 2025 hingga 31 Disember 2027.",
    },
    [RELIEF_IDS.RESIDENTAL_INTEREST_750000]: {
      title: "Rumah sehingga RM750,000",
      description:
        "Faedah pinjaman rumah kediaman pertama (harga melebihi RM500,000 sehingga RM750,000) untuk diduduki sendiri dengan perjanjian jual beli disempurnakan antara 1 Januari 2025 hingga 31 Disember 2027.",
    },
  },
  notes: {
    [RELIEF_IDS.PARENT_MEDICAL]: `Perbelanjaan rawatan perubatan, rawatan pergigian, pemeriksaan perubatan penuh, keperluan khas dan penjaga untuk ibu bapa atau datuk nenek dibenarkan sebagai potongan **sehingga RM8,000**.

Ibu bapa merujuk kepada ibu bapa kandung atau ibu bapa angkat jika individu itu adalah seorang anak angkat. Datuk dan nenek merujuk kepada ibu bapa kepada ibu bapa individu. Ibu bapa atau datuk nenek hendaklah bermastautin di Malaysia.

Perbelanjaan rawatan perubatan ibu bapa yang layak termasuk:
1. **Rawatan perubatan, pemeriksaan perubatan penuh atau keperluan khas** - mesti disokong oleh pengamal perubatan yang berdaftar dengan Majlis Perubatan Malaysia (MPM) yang mengesahkan bahawa keadaan kesihatan ibu bapa atau datuk nenek memerlukan rawatan perubatan, pemeriksaan perubatan penuh atau keperluan khas dan disokong dengan resit rasmi. Rawatan perubatan dan pemeriksaan perubatan penuh hendaklah disediakan di Malaysia. Pemeriksaan perubatan penuh termasuk pemvaksinan.
2. **Penjaga** - mesti disokong oleh pengamal perubatan yang berdaftar dengan Majlis Perubatan Malaysia (MPM) yang mengesahkan bahawa keadaan kesihatan ibu bapa atau datuk nenek memerlukan perkhidmatan penjagaan. Bagi penjaga, mestilah dibuktikan dengan resit atau perakuan bertulis oleh penjaga atau salinan permit kerja penjaga. ‘Penjaga’ tidak termasuk individu, suami / isteri atau anak individu berkenaan. Perkhidmatan penjagaan hendaklah disediakan di Malaysia.
3. **Rawatan pergigian** - mesti disokong oleh pengamal pergigian yang berdaftar dengan Majlis Pergigian Malaysia yang mengesahkan bahawa keadaan kesihatan ibu bapa atau datuk nenek memerlukan rawatan pergigian dan disokong dengan resit rasmi. Rawatan pergigian hendaklah disediakan di Malaysia.`,
    [RELIEF_IDS.PARENT_MEDICAL_EXAM]: `Potongan bagi perbelanjaan pemeriksaan perubatan penuh termasuk pemvaksinan dibenarkan **sehingga RM1,000**.

Ibu bapa merujuk kepada ibu bapa kandung atau ibu bapa angkat jika individu itu adalah seorang anak angkat. Datuk dan nenek merujuk kepada ibu bapa kepada ibu bapa individu. Ibu bapa atau datuk nenek hendaklah bermastautin di Malaysia.`,
    [RELIEF_IDS.SERIOUS_DISEASES]: `Perbelanjaan perubatan bagi penyakit serius termasuk rawatan dibuat ke atas penyakit seperti sindrom Kurang Daya Ketahanan (AIDS), sindrom Parkinson, barah, penyakit buah pinggang, leukemia dan lain-lain penyakit yang serupa.

‘Lain-lain penyakit yang serupa’ termasuk serangan jantung, pulmonari hypertension, penyakit hati kronik, fulminant viral hepatitis, trauma kepala dengan defisit neurologikal, ketumbuhan otak dan kecacatan kepada pembuluh darah, melepuh dan melecur yang keterlaluan, pemindahan organ utama dan pemotongan kaki dan / atau tangan.

Potongan **sehingga RM10,000** dibenarkan ke atas amaun yang dibelanjakan untuk rawatan ke atas diri sendiri, suami / isteri atau anak.

Resit perbelanjaan rawatan dan perakuan yang dikeluarkan oleh pengamal perubatan yang berdaftar dengan Majlis Perubatan Malaysia (MPM) hendaklah disimpan untuk rujukan dan semakan oleh LHDNM, apabila diperlukan kelak.`,
    [RELIEF_IDS.FERTILITY_TREATMENT]: `Perbelanjaan untuk rawatan kesuburan merangkumi rawatan Intrauterine Insemination (IUI), In vitro fertilization (IVF) dan lain-lain jenis rawatan kesuburan yang diperakui termasuk kos konsultasi dan ubat-ubatan ke atas diri sendiri atau pasangan. Syarat tuntutan adalah:

1. tuntutan mestilah dibuktikan melalui resit dan pengesahan daripada pengamal perubatan berdaftar dengan Majlis Perubatan Malaysia (MPM) bahawa individu atau pasangannya telah diberikan rawatan kesuburan tersebut; dan
2. individu telah berkahwin.

Potongan **sehingga RM10,000** dibenarkan ke atas amaun yang dibelanjakan atau disifatkan dibelanjakan untuk menjalani rawatan kesuburan bagi mendapatkan zuriat bagi diri sendiri atau pasangan.

Resit perbelanjaan rawatan dan perakuan yang dikeluarkan oleh pengamal perubatan yang berdaftar dengan MPM hendaklah disimpan untuk rujukan dan semakan oleh LHDNM, apabila diperlukan kelak.

Jika suami atau isteri memilih Taksiran Bersama, potongan yang dibenarkan bagi perbelanjaan yang dilakukan oleh pasangan akan disifatkan dibelanjakan oleh suami / isteri yang mana taksiran dibangkitkan atas namanya terhad kepada **RM10,000**.`,
    [RELIEF_IDS.VACCINATIONS]: `Perbelanjaan pemvaksinan meliputi suntikan vaksin berikut:
1. Pneumococcal;
2. Human papillomavirus (HPV);
3. Influenza;
4. Rotavirus;
5. Varicella;
6. Meningococcal;
7. Kombinasi tetanus-diphtheria-acellular-pertussis (Tdap); dan
8. Coronavirus Disease 2019 (COVID-19)

Potongan **sehingga RM1,000** dibenarkan ke atas amaun yang dibelanjakan untuk pemvaksinan ke atas diri sendiri, pasangan atau anak.`,
    [RELIEF_IDS.DENTAL_TREATMENT]: `Perbelanjaan pemeriksaan dan rawatan pergigian terhad kepada amaun maksimum **RM1,000**.

Tuntutan hendaklah dibuktikan dengan resit yang dikeluarkan oleh pengamal pergigian yang berdaftar dengan Majlis Pergigian Malaysia dan hendaklah disimpan untuk rujukan dan semakan oleh LHDNM, apabila diperlukan kelak.`,
    [RELIEF_IDS.MEDICAL_EXAMINATION]: `Pemeriksaan perubatan penuh atau fi bayaran ujian pengesanan penyakit seperti ujian darah, ultrasound, mamogram dan pap smear termasuk ujian pengesanan penyakit seperti virus COVID-19 dan influenza.

Pemeriksaan hendaklah dijalankan di hospital atau oleh pengamal perubatan yang berdaftar dengan Majlis Perubatan Malaysia dan dibuktikan dengan resit yang dikeluarkan oleh hospital atau pengamal perubatan berkenaan.`,
    [RELIEF_IDS.COVID_TESTS]: `Pembelian peralatan pemeriksaan kesihatan kendiri yang didaftarkan di bawah Akta Peranti Perubatan 2012 [Akta 737] seperti oksimeter nadi, mesin pemantau tekanan darah, termometer termasuk kit pengesanan kendiri bagi virus COVID-19 dan influenza. Pembelian peralatan hendaklah dibuktikan dengan resit dan tidak digunakan bagi tujuan perniagaan individu.`,
    [RELIEF_IDS.MENTAL_HEALTH]: `Pemeriksaan kesihatan mental atau konsultasi hendaklah diperoleh daripada dan dibuktikan dengan resit yang dikeluarkan oleh pihak berikut:
1. Pakar psikiatri dalam erti seksyen 2 di bawah Akta Kesihatan Mental 2001 [Akta 615];
2. Ahli psikologi klinikal yang berdaftar dengan Majlis Profesion Kesihatan Bersekutu Malaysia di bawah Akta Profesion Kesihatan Bersekutu 2016 [Akta 774]; atau
3. Kaunselor yang berdaftar dengan Lembaga Kaunselor di bawah Akta Kaunselor 1998 [Akta 580].`,
    [RELIEF_IDS.LEARNING_DISABILITY]: CHILD_DISABILITY_NOTES_MS,
    [RELIEF_IDS.DISABILITY_INTERVENTION]: CHILD_DISABILITY_NOTES_MS,
    [RELIEF_IDS.BOOKS_PUBLICATIONS]: `Perbelanjaan bagi pembelian atau langganan buku, jurnal, majalah, surat khabar dan lain-lain penerbitan seumpamanya (dalam bentuk fizikal atau elektronik tetapi **TIDAK termasuk bahan bacaan yang terlarang** seperti majalah lucah) untuk kegunaan diri sendiri, pasangan atau anak dibenarkan sebagai potongan.`,
    [RELIEF_IDS.TECH_DEVICES]: `Perbelanjaan bagi pembelian komputer peribadi, telefon pintar atau tablet **[TIDAK termasuk caj tambahan jaminan (warranty)]** untuk kegunaan diri sendiri, pasangan atau anak, dan **BUKAN digunakan untuk tujuan perniagaan**.`,
    [RELIEF_IDS.INTERNET_SUBSCRIPTION]: `Bayaran bil bulanan bagi langganan internet yang didaftarkan atas nama sendiri untuk kegunaan diri sendiri, pasangan atau anak.`,
    [RELIEF_IDS.HOBBY_COURSES]: `Perbelanjaan bagi yuran kursus peningkatan kemahiran diri atau kemajuan diri selain daripada yang tertakluk di bawah seksyen 46(1)(f)(iii) ACP 1967. Kursus tersebut tidak perlu berdaftar atau diiktiraf oleh mana-mana badan Kerajaan.

Perbelanjaan memadai dibuktikan dengan resit yang dikeluarkan oleh penyedia kursus. Kursus yang dimaksudkan adalah kursus yang menggalakkan pembayar cukai mempelajari kemahiran yang tidak berkaitan dengan pekerjaan seperti kursus yang berkaitan hobi, keagamaan atau bahasa.`,
    [RELIEF_IDS.SPORTS_EQUIPMENT]: `Perbelanjaan bagi pembelian peralatan sukan bagi apa-apa aktiviti sukan yang disenaraikan di bawah Akta Pembangunan Sukan 1997 (**TIDAK termasuk basikal roda dua bermotor**) untuk kegunaan diri sendiri, pasangan, anak atau ibu bapa dibenarkan sebagai potongan.`,
    [RELIEF_IDS.COMPETITION_FEES]: `Perbelanjaan bayaran fi pendaftaran bagi penyertaan apa-apa pertandingan sukan yang mana penganjur tersebut diluluskan dan dilesenkan oleh Pesuruhjaya Sukan di bawah Akta Pembangunan Sukan 1997 untuk kegunaan diri sendiri, pasangan atau anak.`,
    [RELIEF_IDS.GYM_SPORTS_TRAINING]: `Perbelanjaan bayaran fi keahlian gimnasium atau yuran latihan sukan yang disediakan oleh persatuan atau kelab sukan yang berdaftar dengan Pesuruhjaya Sukan atau syarikat yang diperbadankan di bawah Akta Syarikat 2016 [Akta 777] untuk menjalankan aktiviti sukan yang disenaraikan di bawah Akta Pembangunan Sukan 1997 [Akta 576].`,
    [RELIEF_IDS.EV_CHARGING_FACILITY]: `Potongan terhad kepada maksimum RM2,500 atas amaun yang dibelanjakan untuk bayaran kemudahan pengecasan kenderaan elektrik seperti berikut:
1. Kos pemasangan alat pengecasan kenderaan elektrik;
2. Pembelian termasuk pembelian secara sewa beli alat pengecasan kenderaan elektrik;
3. Sewaan alat pengecasan kenderaan elektrik; atau
4. Yuran langganan kemudahan pengecasan kenderaan elektrik.

Potongan dibenarkan bagi Tahun Taksiran 2024 hingga 2027.`,
    [RELIEF_IDS.RESIDENTAL_INTEREST_500000]: createResidentialInterestNotesMs(ctx),
    [RELIEF_IDS.RESIDENTAL_INTEREST_750000]: createResidentialInterestNotesMs(ctx),
  },
});
