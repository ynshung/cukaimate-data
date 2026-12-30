import { LocaleSectionSlice } from "@/types/locale";
import { PERSONAL_IDS } from "../../1-personal/constants";
import { FormBeContext } from "../../context";

export const createPersonalMs = (ctx: FormBeContext): LocaleSectionSlice => ({
  questions: {
    [PERSONAL_IDS.CURRENT_STATUS]: {
      title: "Status Semasa",
      description: `Apakah status anda pada 31 Disember ${ctx.year}?`,
      options: {
        single: "Bujang",
        married: "Berkahwin",
        "divorced-widowed": "Bercerai / Balu / Duda",
      },
    },
    [PERSONAL_IDS.ASSESSMENT_TYPE]: {
      title: "Jenis Taksiran",
      description:
        "Adakah anda memilih taksiran bersama pasangan, berasingan atau diri sendiri?",
      options: {
        joint: "Bersama",
        separate: "Berasingan",
        "self-spouse-no-income": "Sendiri (pasangan tiada pendapatan)",
      },
      tips: "Cara terbaik untuk menentukan sama ada anda patut memilih taksiran bersama atau berasingan adalah dengan menyediakan pengiraan cukai bagi kedua-dua cara untuk melihat mana yang lebih menguntungkan.",
    },
    [PERSONAL_IDS.TAX_BORNE_EMPLOYER]: {
      title: "Cukai Ditanggung Majikan",
      description: "Adakah majikan menanggung cukai pendapatan bagi pihak anda?",
    },
    [PERSONAL_IDS.ACCOUNT_OUTSIDE_MALAYSIA]: {
      title: "Akaun di Luar Negara",
      description:
        "Adakah anda mempunyai akaun kewangan di institusi kewangan di luar Malaysia?",
    },
    [PERSONAL_IDS.DISPOSAL_PROPERTY]: {
      title: "Pelupusan Harta Tanah",
      description:
        "Adakah anda melupuskan sebarang aset harta tanah dalam tahun taksiran ini?",
    },
  },
  notes: {
    [PERSONAL_IDS.ASSESSMENT_TYPE]: `Pilih ‘Bersama’ jika pasangan memilih taksiran bersama untuk dikeluarkan atas nama suami / isteri. Pasangan tersebut tidak perlu mengisi ruang B11 hingga B28 dan Bahagian G Borang BE.`,
    [PERSONAL_IDS.TAX_BORNE_EMPLOYER]: `Cukai pendapatan pekerja yang ditanggung oleh majikannya merupakan manfaat yang tergolong dalam definisi perkuisit (elaun cukai) dan adalah sebahagian daripada pendapatan kasar daripada penggajian di bawah perenggan 13(1)(a) ACP 1967. Rujuk Ketetapan Umum No. 3/2024.`,
    [PERSONAL_IDS.ACCOUNT_OUTSIDE_MALAYSIA]: `Pengisytiharan ini bertujuan untuk memastikan pematuhan terhadap **undang-undang percukaian Malaysia**, selaras dengan komitmen Malaysia terhadap **Pertukaran Automatik Maklumat Akaun Kewangan** dengan Negara-negara Pejanji. Di bawah komitmen tersebut, Malaysia akan menerima maklumat berkenaan akaun kewangan yang disimpan di luar negara oleh pemastautin cukai Malaysia.

Walau bagaimanapun, status mempunyai akaun kewangan di luar negara bukanlah petunjuk bahawa berlakunya ketidakpatuhan cukai.

**“Akaun Kewangan”** merujuk kepada akaun kewangan yang disenggara oleh institusi kewangan di luar Malaysia yang merangkumi:

### (i) Akaun Depositori
* Akaun simpanan, akaun semasa dan akaun deposit lain.

### (ii) Akaun Jagaan (Custodial)
* Akaun (selain daripada Kontrak Insurans atau Kontrak Anuiti) untuk manfaat orang lain yang memegang sebarang instrumen kewangan atau kontrak untuk pelaburan.

### (iii) Kontrak Insurans Nilai Tunai
* Kontrak Insurans Nilai Tunai ialah satu kontrak insurans yang mana pemegang polisi berhak menerima pembayaran semasa penyerahan atau penamatan kontrak.
* Kontrak insurans juga akan menjadi Kontrak Insurans Nilai Tunai apabila pemegang polisi boleh meminjam di bawah kontrak tersebut.
* Ia adalah produk pelaburan yang mempunyai unsur insurans hayat di dalamnya. Elemen insurans hayat biasanya kecil berbanding dengan elemen pelaburan.

### (iv) Kontrak Anuiti
Suatu kontrak:
* Di mana pihak yang menawarkannya bersetuju untuk membuat pembayaran untuk jangka masa yang ditentukan secara keseluruhan atau sebahagian dengan merujuk kepada jangka hayat satu atau lebih individu; atau
* Yang dianggap sebagai kontrak anuiti di bawah undang-undang, peraturan atau praktis di Malaysia di mana kontrak itu dibuat dan pihak yang menawarkan bersetuju untuk membuat pembayaran dalam satu jangka masa tertentu.

### (v) Kepentingan Ekuiti dan Hutang dalam Entiti Pelaburan`,
    [PERSONAL_IDS.DISPOSAL_PROPERTY]: `Merujuk kepada aset yang boleh dikenakan cukai di bawah Akta Cukai Keuntungan Harta Tanah 1976. Lihat [butiran lanjut](https://www.hasil.gov.my/ckht/).`,
  },
});
