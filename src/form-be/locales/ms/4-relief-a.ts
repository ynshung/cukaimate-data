import { LocaleSectionSlice } from "@/types/locale";
import { RELIEF_IDS } from "../../4-relief/constants";
import { FormBeContext } from "../../context";

const createLifeInsuranceEpfNotesMs = (ctx: FormBeContext): string => `Helaian Kerja HK-14 boleh digunakan untuk tujuan pengiraan dan rekod.
- Bayaran premium insurans nyawa atau sumbangan takaful atas polisi insurans nyawa yang menjamin nyawa individu, suami atau isteri / isteri-isteri atau caruman sukarela tambahan kepada KWSP dibenarkan potongan.
  - Potongan TIDAK dibenarkan atas bayaran premium insurans nyawa bagi polisi yang menjamin nyawa anak.
- Caruman kepada skim yang diluluskan atau caruman sukarela kepada KWSP (SELAIN daripada skim persaraan swasta) atau caruman di bawah mana-mana undang-undang bertulis. Contoh skim yang diluluskan ialah Kumpulan Wang Simpanan Pekerja (KWSP).
- Caruman secara sukarela yang dibenarkan sebagai potongan adalah bagi:
  - Orang yang bekerja sendiri sepertimana ditakrifkan di bawah Akta Kumpulan Wang Simpanan Pekerja 1991 (Akta 452)
  - Pegawai berpencen dalam erti seksyen 2 Akta Pencen 1980 (Akta 227)
  - Pekerja selain (a) dan (b) di atas.

Lihat contoh pengiraan dalam [nota penerangan penuh](${ctx.fullNotesPageMs(29)}) pada muka surat 29–30.`;

export const createReliefAMs = (ctx: FormBeContext): LocaleSectionSlice => ({
  questions: {
    // Items
    [RELIEF_IDS.ANGEL_INVESTOR]: {
      title: "Insentif Pelabur Mangkin",
      description:
        "Adakah anda melabur dalam syarikat di bawah insentif cukai pelabur mangkin atau pendanaan awam ekuiti?",
      tips: "Jika anda tidak pasti maksud perkara ini, kemungkinan besar ia tidak berkaitan dengan anda.",
    },
    [RELIEF_IDS.INDIVIDUAL]: {
      title: "Individu",
      description:
        "Pelepasan automatik standard untuk diri sendiri dan saudara tanggungan.",
    },
    [RELIEF_IDS.SUPPORTING_EQUIPMENT]: {
      title: "Peralatan Sokongan Asas",
      description:
        "Pembelian peralatan sokongan asas (cth. kerusi roda, alat pendengaran) untuk diri sendiri, pasangan, anak atau ibu bapa yang kurang upaya.",
    },
    [RELIEF_IDS.DISABLED_INDIVIDUAL]: {
      title: "Individu Kurang Upaya",
      description:
        "Adakah anda seorang yang kurang upaya berdaftar dengan Jabatan Kebajikan Masyarakat (JKM)?",
    },

    // Education
    [RELIEF_IDS.EDUCATION_FEES_SKILLS]: {
      title: "Yuran Pengajian (Kemahiran)",
      description:
        "Yuran kursus selain ijazah Sarjana/Doktor Falsafah dalam bidang undang-undang, perakaunan, teknikal atau vokasional di Malaysia.",
    },
    [RELIEF_IDS.EDUCATION_FEES_DEGREE]: {
      title: "Yuran Pengajian (Ijazah)",
      description:
        "Yuran bagi sebarang kursus pengajian di peringkat Sarjana atau Doktor Falsafah.",
    },
    [RELIEF_IDS.UPSKILLING_FEES]: {
      title: "Kursus Peningkatan Kemahiran",
      description:
        "Yuran kursus peningkatan kemahiran atau kemajuan diri yang diiktiraf oleh Jabatan Pembangunan Kemahiran.",
    },

    // Family
    [RELIEF_IDS.BREASTFEEDING_EQUIPMENT]: {
      title: "Peralatan Penyusuan Ibu",
      description:
        "Pembelian peralatan penyusuan ibu untuk anak berumur 2 tahun dan ke bawah (Wanita sahaja, sekali setiap 2 tahun).",
    },
    [RELIEF_IDS.CHILD_CARE_FEES]: {
      title: "Yuran Taska / Tadika",
      description:
        "Yuran taman asuhan kanak-kanak atau tadika berdaftar bagi anak berumur 6 tahun dan ke bawah.",
    },
    [RELIEF_IDS.SSPN]: {
      title: "Tabungan Bersih SSPN",
      description:
        "Amaun tabungan bersih yang didepositkan ke dalam Skim Simpanan Pendidikan Nasional (Simpanan tolak Pengeluaran).",
    },
    [RELIEF_IDS.SPOUSE]: {
      title: "Suami / Isteri",
      description:
        "Pelepasan bagi suami / isteri yang tiada pendapatan ATAU memilih taksiran bersama.",
    },
    [RELIEF_IDS.ALIMONY]: {
      title: "Bayaran Alimoni",
      description: "Bayaran alimoni / nafkah kepada bekas isteri.",
    },
    [RELIEF_IDS.DISABLED_SPOUSE]: {
      title: "Pasangan Kurang Upaya",
      description:
        "Adakah suami atau isteri anda disahkan sebagai orang kurang upaya?",
    },
    [RELIEF_IDS.CHILD]: {
      title: "Anak",
      description:
        "Sila rujuk Tip dan Nota Penerangan untuk cara mengira jumlah pelepasan anak.",
      tips: `Bagi setiap anak yang belum berkahwin, pelepasan adalah:
  * Di bawah 18 tahun: RM2,000
  * 18 tahun dan ke atas serta masih belajar: RM2,000
  * 18 tahun dan ke atas serta mengikuti Ijazah/Sarjana/PhD: RM8,000

  ### Anak Kurang Upaya
  * Pelepasan Asas (tanpa mengira umur): RM8,000
  * Tambahan Pengajian Tinggi: RM8,000 (Jumlah RM16,000)

  **Taksiran berasingan atau bercerai**: Boleh menuntut 50% daripada jumlah pelepasan yang dibenarkan.`,
    },

    // Insurance
    [RELIEF_IDS.LIFE_INSURANCE_EPF]: {
      title: "Insurans Nyawa / KWSP",
      description:
        "Caruman sukarela tambahan KWSP atau bayaran premium insurans nyawa / takaful.",
      tips: "Bayaran premium insurans nyawa dan sumbangan takaful atau caruman sukarela tambahan kepada KWSP.",
    },
    [RELIEF_IDS.EPF_APPROVED_SCHEMES]: {
      title: "KWSP / Skim Diluluskan",
      description:
        "Caruman wajib atau sukarela kepada KWSP atau skim lain yang diluluskan.",
      tips: "Caruman kepada skim yang diluluskan atau caruman sukarela kepada KWSP (TIDAK termasuk skim persaraan swasta) atau caruman di bawah mana-mana undang-undang bertulis berkaitan duda, balu dan anak yatim di bawah apa-apa skim yang diluluskan.",
    },
    [RELIEF_IDS.PRS_ANNUITY]: {
      title: "PRS & Anuiti Tertangguh",
      description:
        "Caruman kepada Skim Persaraan Swasta (PRS) atau bayaran premium anuiti tertangguh.",
    },
    [RELIEF_IDS.EDUCATION_MEDICAL_INSURANCE]: {
      title: "Insurans Pendidikan / Perubatan",
      description:
        "Premium insurans bagi manfaat pendidikan atau perubatan untuk diri sendiri, pasangan atau anak.",
    },
    [RELIEF_IDS.SOCSO_EIS]: {
      title: "PERKESO / SIP",
      description:
        "Caruman anda kepada PERKESO atau Sistem Insurans Pekerjaan (SIP).",
    },
  },
  notes: {
    [RELIEF_IDS.ANGEL_INVESTOR]: `## (i) Pelabur Mangkin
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
    [RELIEF_IDS.SUPPORTING_EQUIPMENT]: `Perbelanjaan membeli peralatan sokongan asas dibenarkan potongan **sehingga RM6,000** untuk kegunaan:

1. diri sendiri, jika dia kurang upaya; atau
2. pasangannya, jika pasangan kurang upaya; atau
3. anak, jika anak kurang upaya; atau
4. ibu bapa, jika ibu bapa kurang upaya.

Potongan ini TIDAK dibenarkan jika peralatan sokongan asas dibeli untuk individu kurang upaya yang tidak berdaftar dengan Jabatan Kebajikan Masyarakat (JKM) sebagai orang kurang upaya.

Alat sokongan asas termasuk mesin hemodialisis, kerusi roda, kaki palsu dan alat pendengaran tetapi TIDAK termasuk cermin mata dan kanta lekap.`,
    [RELIEF_IDS.DISABLED_INDIVIDUAL]: `Potongan tambahan sebanyak RM7,000 dibenarkan sekiranya individu itu kurang upaya.

Individu layak menuntut potongan ini sekiranya beliau telah disahkan secara bertulis oleh Jabatan Kebajikan Masyarakat (JKM) sebagai seorang yang kurang upaya.`,
    [RELIEF_IDS.EDUCATION_FEES_SKILLS]: `Kursus pengajian **selain ijazah di peringkat Sarjana atau Doktor Falsafah**:

Sebarang kursus pengajian sehingga peringkat tertiari bagi tujuan memperoleh kemahiran atau kelayakan dalam bidang undang-undang, perakaunan, kewangan Islam yang diluluskan oleh Bank Negara Malaysia atau Suruhanjaya Sekuriti, teknikal, vokasional, industri, saintifik atau teknologi di mana-mana institusi tempatan atau badan profesional di Malaysia yang diiktiraf oleh Kerajaan Malaysia atau diluluskan oleh Menteri Kewangan.

Sila rujuk senarai institusi tempatan atau badan profesional di Malaysia yang diiktiraf di portal rasmi Kementerian Pendidikan Tinggi Malaysia di [https://www.mohe.gov.my](https://www.mohe.gov.my) bagi potongan ini.`,
    [RELIEF_IDS.EDUCATION_FEES_DEGREE]: `Kursus pengajian **ijazah di peringkat Sarjana atau Doktor Falsafah**:

Sebarang kursus pengajian bagi tujuan memperoleh kemahiran atau kelayakan di mana-mana institusi tempatan atau badan profesional di Malaysia yang diiktiraf oleh Kerajaan Malaysia atau diluluskan oleh Menteri Kewangan.

Sila rujuk senarai institusi tempatan atau badan profesional di Malaysia yang diiktiraf di portal rasmi Kementerian Pendidikan Tinggi Malaysia di [https://www.mohe.gov.my](https://www.mohe.gov.my) bagi potongan ini.`,
    [RELIEF_IDS.UPSKILLING_FEES]: `**Kursus peningkatan kemahiran atau kemajuan diri**:

Potongan **sehingga RM2,000** dibenarkan ke atas apa-apa bidang kemahiran yang diiktiraf oleh Ketua Pengarah Pembangunan Kemahiran di bawah Akta Pembangunan Kemahiran Kebangsaan 2006 [Akta 652]. Pelepasan dibenarkan bagi **Tahun Taksiran 2024 hingga 2026**.`,
    [RELIEF_IDS.BREASTFEEDING_EQUIPMENT]: `- Potongan ini dibenarkan khusus untuk **pembayar cukai wanita**, dengan syarat individu:
  - adalah ibu yang menyusukan anak;
  - telah melakukan perbelanjaan atas pembelian peralatan penyusuan ibu untuk kegunaannya bagi menyusukan anaknya yang berumur 2 tahun dan ke bawah; dan
  - membuat tuntutan yang disokong dengan resit atas pembelian.
- **Peralatan penyusuan ibu** yang layak mendapat potongan adalah:
  - set pam susu dan pek ais (breast pump kit dan ice pack);
  - bekas pengumpulan dan penyimpanan susu (breast milk collection and storage equipment); serta
  - set penyejuk atau beg penyejuk (cooler set / cooler bag).
- Amaun potongan adalah **terhad kepada RM1,000** walaupun individu berkenaan mempunyai lebih daripada seorang anak.
- Potongan hanya dibenarkan **SEKALI setiap dua (2) tahun taksiran**.
- Dalam kes **Taksiran Bersama**, potongan ini hanya dibenarkan sekiranya taksiran dibangkitkan **atas nama isteri**.

### Contoh 1: Taksiran Bersama Atas Nama Isteri
Puan Arina telah melahirkan anak pada tahun ${ctx.year} dan telah membeli peralatan penyusuan ibu berjumlah RM1,700. Suaminya yang bukan pemastautin tetapi warganegara Malaysia **telah memilih taksiran bersama atas nama isterinya**.

Puan Arina layak menuntut potongan ini tetapi terhad kepada RM1,000.

### Contoh 2: Taksiran Bersama Atas Nama Suami
Puan Sally telah melahirkan anak pada tahun ${ctx.year} dan telah membeli peralatan penyusuan ibu berjumlah RM1,300. Puan Sally **telah memilih taksiran bersama atas nama suaminya**.

Tuntutan potongan ini TIDAK dibenarkan kerana taksiran dibuat atas nama suami Puan Sally.`,
    [RELIEF_IDS.CHILD_CARE_FEES]: `Potongan ini dibenarkan berhubung **yuran penghantaran anak yang berumur 6 tahun dan ke bawah** ke:
1. **taman asuhan kanak-kanak yang berdaftar** dengan Jabatan Kebajikan Masyarakat (JKM) dan tertakluk pada Akta Taman Asuhan Kanak-Kanak 1984 (Akta 308) di bawah Kementerian Pembangunan Wanita, Keluarga dan Masyarakat; atau
2. **tadika yang berdaftar** dengan Jabatan Pendidikan Negeri di bawah Kementerian Pendidikan Malaysia dan tertakluk pada Akta Pendidikan 1996 (Akta 550).

Potongan ini **terhad kepada RM3,000** walaupun bilangan anak yang memenuhi syarat-syarat tersebut melebihi satu. Sekiranya amaun tuntutan kurang daripada RM3,000, amaun potongan yang dibenarkan adalah **terhad kepada amaun yang dibayar sahaja**.

Sekiranya taksiran suami dan isteri dibuat secara berasingan, potongan cukai di bawah perenggan ini hanya boleh dituntut sama ada oleh suami **ATAU** isteri yang melakukan perbelanjaan tersebut.

Bagi pasangan yang sudah bercerai, potongan cukai ini layak dituntut oleh bekas suami dan bekas isteri dengan syarat kedua-duanya telah membuat pembayaran bagi yuran penjagaan anak dan anak tersebut bukan anak yang sama.

Tuntutan potongan dibenarkan bagi Tahun Taksiran 2025 hingga 2027 dan hendaklah disokong dengan:
- dokumen kelahiran anak (MyKid atau sijil kelahiran); dan
- resit pembayaran yuran bulanan yang dikeluarkan oleh taman asuhan kanak-kanak atau tadika tersebut.

Anda boleh melihat contoh agihan yuran penjagaan anak (pasangan berkahwin atau bercerai) dalam [nota penerangan penuh](${ctx.fullNotesPageMs(24)}) pada muka surat 24–25.`,
    [RELIEF_IDS.SSPN]: `Pelepasan ini dilanjutkan tempoh berkuat kuasa bagi **Tahun Taksiran 2025 hingga 2027**.

Simpanan ke dalam tabung SSPN oleh seseorang individu untuk membiayai pelajaran anak-anak dibenarkan sebagai potongan yang **terhad kepada RM8,000** dengan syarat potongan seperti berikut:

1. Potongan yang dituntut adalah terhad kepada amaun tabungan bersih yang dilakukan dalam tahun asas tersebut sahaja (Simpanan tolak Pengeluaran).

2. Bagi suami atau isteri yang ditaksir secara berasingan bagi suatu tahun taksiran, potongan hanya boleh dituntut sama ada oleh suami atau isteri yang membuat simpanan dalam tabung SSPN. Rujuk Contoh 2.

3. Had tuntutan maksimum adalah sebanyak RM8,000 walaupun bilangan anak melebihi satu.

Lihat contoh agihan pelepasan bagi taksiran berasingan atau bersama dalam [nota penerangan penuh](${ctx.fullNotesPageMs(26)}) pada muka surat 26.`,
    [RELIEF_IDS.SPOUSE]: `**(i) Potongan bagi suami sebanyak RM4,000** diberi kepada isteri jika suami tiada punca pendapatan / tiada jumlah pendapatan; atau suami telah memilih taksiran bersama atas nama isterinya. Potongan ini hanya layak dituntut oleh seorang isteri sahaja walaupun suami mempunyai lebih daripada seorang isteri.

Mulai Tahun Taksiran 2017, potongan bagi suami TIDAK dibenarkan jika suami (bukan suami kurang upaya) menerima pendapatan kasar yang melebihi RM4,000 daripada punca luar Malaysia.

**(ii) Potongan bagi isteri sebanyak RM4,000** diberi kepada individu yang mempunyai isteri yang tinggal bersamanya dalam tahun asas, dan isteri tiada punca pendapatan / jumlah pendapatan; atau isteri telah memilih taksiran bersama atas nama suaminya.

Mulai Tahun Taksiran 2017, potongan bagi isteri TIDAK dibenarkan jika isteri (bukan isteri kurang upaya) menerima pendapatan kasar yang melebihi RM4,000 daripada punca luar Malaysia.`,
    [RELIEF_IDS.ALIMONY]: `Potongan bagi bayaran alimoni / nafkah kepada bekas isteri adalah terhad kepada RM4,000 atau amaun sebenar yang dibayar jika amaun bayaran alimoni / nafkah kurang daripada potongan yang dibenarkan. Jumlah potongan bagi isteri yang tinggal bersama dan potongan bagi bayaran alimoni / nafkah kepada bekas isteri adalah terhad kepada RM4,000.

Bayaran alimoni / nafkah secara sukarela kepada bekas isteri di bawah perjanjian bersama tanpa sebarang perjanjian rasmi tidak layak dituntut sebagai potongan.`,
    [RELIEF_IDS.CHILD]: `## Anak - Di bawah umur 18 tahun
Potongan bagi anak yang belum berkahwin dan berumur di bawah 18 tahun pada bila-bila masa dalam tahun semasa adalah sebanyak RM2,000 seorang.

## Anak - 18 tahun dan ke atas yang masih belajar
(i) Pelepasan sebanyak RM2,000 seorang dibenarkan jika anak belum berkahwin, berumur 18 tahun dan ke atas pada bila-bila masa dalam tahun semasa, serta menerima pendidikan sepenuh masa.

ATAU

(ii) Pelepasan sebanyak RM8,000 dibenarkan jika anak belum berkahwin, berumur 18 tahun dan ke atas pada bila-bila masa dalam tahun semasa, serta mematuhi syarat-syarat berikut:
- mengikuti pengajian tinggi sepenuh masa (tidak termasuk kursus matrikulasi / pra ijazah / A-Level) di universiti, kolej atau institut pelajaran lain yang serupa dengannya di Malaysia; atau
- berkhidmat di bawah satu ikatan artikel atau indentur untuk memperoleh kelayakan perdagangan atau profesion di Malaysia; atau
- mengikuti kursus sepenuh masa di luar Malaysia di peringkat ijazah (termasuk ijazah di peringkat sarjana atau kedoktoran) atau yang setaraf dengannya.

## Anak - Kurang upaya
(i) Pelepasan anak kurang upaya yang belum berkahwin dibenarkan sebanyak RM8,000.

(ii) Pelepasan tambahan sebanyak RM8,000 bagi anak kurang upaya yang belum berkahwin, berumur 18 tahun dan ke atas serta mematuhi syarat-syarat berikut:
- mengikuti pengajian tinggi sepenuh masa (tidak termasuk kursus matrikulasi / pra ijazah / A-Level) di universiti, kolej atau institut pelajaran lain yang serupa dengannya di Malaysia; atau
- berkhidmat di bawah satu ikatan artikel atau indentur untuk memperoleh kelayakan perdagangan atau profesion di Malaysia; atau
- mengikuti kursus sepenuh masa di luar Malaysia di peringkat ijazah (termasuk ijazah di peringkat sarjana atau kedoktoran) atau yang setaraf dengannya.

Individu layak mendapat pelepasan anak sebanyak RM16,000 sekiranya syarat-syarat di atas dipatuhi.

## Kelayakan

- **Kelayakan 100%**: Ruang ini untuk diisi oleh individu yang layak menuntut pelepasan anak sepenuhnya.
- **Kelayakan 50%**: Ruang ini hanya berkenaan jika dua atau lebih individu (bukan suami isteri yang tinggal bersama) layak menuntut potongan berhubung bayaran yang dibuat ke atas anak yang sama, dan setiap individu tersebut layak menuntut 50% daripada pelepasan yang dibenarkan sebagai potongan. Contohnya, apabila berlaku perceraian dan terdapat dua atau lebih individu yang layak menuntut potongan ke atas anak yang sama.
Bagi Taksiran Berasingan, individu dan suami / isteri perlu memilih pelepasan ke atas setiap anak yang ingin dituntut masing-masing.`,
    [RELIEF_IDS.LIFE_INSURANCE_EPF]: createLifeInsuranceEpfNotesMs(ctx),
    [RELIEF_IDS.EPF_APPROVED_SCHEMES]: createLifeInsuranceEpfNotesMs(ctx),
    [RELIEF_IDS.PRS_ANNUITY]: `- Potongan ini berkuat kuasa mulai **Tahun Taksiran 2025 hingga 2030**.
- Potongan **tidak melebihi RM3,000** dibenarkan bagi jumlah caruman yang dibuat kepada Skim Persaraan Swasta (PRS / SPS) yang diluluskan oleh Suruhanjaya Sekuriti dan bayaran premium untuk anuiti tertangguh.
- Jumlah potongan bagi caruman kepada PRS dan bayaran premium untuk anuiti tertangguh adalah **terhad kepada RM3,000 untuk individu dan RM3,000 untuk pasangan yang mempunyai punca pendapatan**. Jika suami atau isteri memilih **taksiran bersama**, potongan yang dibenarkan bagi jumlah caruman kepada PRS dan bayaran premium anuiti tertangguh adalah **terhad kepada RM3,000**.
- Rujuk Helaian Kerja HK-14.`,
    [RELIEF_IDS.EDUCATION_MEDICAL_INSURANCE]: `Potongan **tidak melebihi RM4,000** bagi premium insurans yang dibayar atas polisi pendidikan atau manfaat perubatan untuk individu, suami, isteri atau anak.

### Polisi pendidikan hendaklah mempunyai kriteria berikut:
1. polisi yang diambil adalah untuk diri sendiri, pasangan atau anak;
2. benefisiari polisi adalah anak;
3. jika orang yang diinsuranskan adalah ibu atau bapa, manfaat insurans hendaklah hak milik anak sebagai nomini polisi;
4. jika orang yang diinsuranskan adalah anak:
  - adalah wajib nyawa orang yang membayar premium (ibu atau bapa) dilindungi (payor benefit rider);
  - jangka masa rider mestilah sama dengan polisi asas;
  - sekiranya rider dipakej bersama dengan polisi asas dengan hanya satu premium, kesemua premium yang dibayar dibenarkan sebagai potongan; dan
  - sekiranya ibu atau bapa tidak layak untuk payor benefit rider, premium yang dibayar untuk polisi asas tidak layak mendapat potongan;
5. untuk polisi takaful, peserta adalah ibu atau bapa dan manfaat polisi mestilah dihibahkan kepada anak;
6. jumlah matang untuk polisi konvensional dan polisi takaful mestilah dijadualkan untuk bayaran semasa umur anak di antara 13 dan 25 tahun.

### Polisi perubatan hendaklah mempunyai kriteria berikut:
1. perbelanjaan mestilah berkaitan dengan rawatan perubatan yang disebabkan oleh penyakit atau kemalangan atau ketidakupayaan;
2. perlindungan polisi adalah untuk tempoh 12 bulan atau lebih;
3. polisi boleh diperoleh secara berasingan atau sebagai rider kepada polisi insurans hayat atau takaful keluarga. Sekiranya sebagai rider, hanya premium/sumbangan rider yang layak dituntut sebagai potongan;
4. di mana perlindungan penyakit berat digandingkan dengan polisi asas, jumlah keseluruhan premium/sumbangan rider yang dibayar layak dituntut sebagai potongan;
5. di mana perlindungan penyakit berat dipakej bersama perlindungan nyawa/kemalangan persendirian, 60% daripada premium/sumbangan layak dituntut sebagai potongan;
6. pekerja yang membayar premium/sumbangan dalam polisi perubatan berkelompok layak mendapat potongan; dan
7. premium/sumbangan waiver benefit rider dan insurans/takaful untuk perbelanjaan perubatan dan perjalanan tidak layak mendapat potongan.

Potongan bagi jumlah bayaran premium insurans pendidikan dan premium insurans perubatan adalah **terhad kepada RM4,000** untuk individu dan **RM4,000 untuk pasangan yang mempunyai punca pendapatan**. Jika suami atau isteri memilih **Taksiran Bersama**, potongan yang dibenarkan bagi jumlah bayaran premium insurans pendidikan dan premium insurans perubatan adalah terhad kepada **RM4,000**.

Rujuk Helaian Kerja HK-14.`,
    [RELIEF_IDS.SOCSO_EIS]: `Potongan **tidak melebihi RM350** dibenarkan bagi sumbangan dalam tahun asas kepada Pertubuhan Keselamatan Sosial (PERKESO) yang dibuat atau ditanggung oleh individu mengikut akta berikut:
1. Akta Keselamatan Sosial Pekerja 1969
2. Akta Sistem Insurans Pekerjaan 2017 bagi Sistem Insurans Pekerjaan (SIP)`,
  },
});
