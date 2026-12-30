import { LocaleSectionSlice } from "@/types/locale";
import { INCOME_IDS } from "../../2-income/constants";
import { FormBeContext } from "../../context";

export const createIncomeMs = (ctx: FormBeContext): LocaleSectionSlice => ({
  questions: {
    [INCOME_IDS.EMPLOYMENT_COUNT]: {
      title: "Bilangan Penggajian",
      description:
        "Jumlah bilangan majikan atau syarikat yang mana anda menerima pendapatan penggajian.",
    },
    [INCOME_IDS.EMPLOYMENT_INCOME]: {
      title: "Pendapatan Penggajian",
      description:
        "Jumlah pendapatan daripada pekerjaan di Malaysia termasuk gaji, bonus dan elaun. Rujuk penyata EA daripada majikan anda.",
    },
    [INCOME_IDS.DIVIDENDS_INCOME]: {
      title: "Pendapatan Dividen",
      description:
        "Pendapatan berkanun dividen punca Malaysia daripada saham tersenarai dan tidak tersenarai (melebihi RM100,000 tertakluk kepada Cukai Dividen 2%).",
    },
    [INCOME_IDS.RENTAL_INCOME]: {
      title: "Pendapatan Sewa",
      description:
        "Pendapatan daripada sewaan harta seperti rumah, rumah kedai, tanah dan sebagainya di Malaysia.",
    },
    [INCOME_IDS.OTHER_INCOME]: {
      title: "Pendapatan Lain",
      description:
        "Gabungan pendapatan daripada faedah, diskaun, royalti, pencen, anuiti atau perolehan lain punca Malaysia.",
    },
    [INCOME_IDS.NON_MALAYSIA_INCOME]: {
      title: "Pendapatan Luar Malaysia",
      description:
        "Sebarang pendapatan berkanun lain punca luar Malaysia yang diterima di Malaysia.",
    },
    [INCOME_IDS.SPOUSE_INCOME]: {
      title: "Pendapatan Pasangan",
      description:
        "Berapakah jumlah pendapatan suami / isteri anda? Biarkan kosong jika tiada.",
    },
  },
  notes: {
    [INCOME_IDS.EMPLOYMENT_INCOME]: `Gaji, bonus, yuran pengarah, komisen dan apa-apa perkuisit [seperti skim opsyen saham (Ketetapan Umum No. 11/2012 [Asal dan pindaan]), premium insurans / yuran sekolah dan tuisyen yang dibayar oleh majikan] hendaklah dilaporkan. Perbelanjaan keraian dan perjalanan adalah potongan yang dibenarkan dengan syarat perbelanjaan dilakukan dalam menghasilkan pendapatan penggajian dan dalam menjalankan tugas rasmi. Tuntutan perbelanjaan keraian dihadkan kepada jumlah elaun keraian yang dimasukkan sebagai pendapatan kasar daripada penggajian. Sekiranya perbelanjaan dibayar ganti oleh majikan, ia tidak merupakan perbelanjaan yang boleh dituntut sebagai potongan dan juga tidak dikenakan cukai. Rujuk amaun N4 dari Helaian Kerja HK-2.

Sila rujuk [nota penerangan penuh](${ctx.fullNotesPageMs(4)}) pada muka surat 4–5 mengenai layanan cukai bagi Ganjaran, Elaun Cukai, Manfaat Berupa Barangan (MBB), Nilai Tempat Kediaman, Bayaran Balik Daripada Skim Pencen Yang Tidak Diluluskan dan Pampasan Kehilangan Pekerjaan.`,
    [INCOME_IDS.DIVIDENDS_INCOME]: `Pengenaan cukai ini dikenali sebagai Cukai Dividen. Skop pengenaan Cukai Dividen adalah seperti berikut:

1. Pendapatan dividen yang diterima oleh pemegang saham individu daripada pendapatan yang dibayar, dikreditkan atau diagihkan daripada keuntungan syarikat meliputi saham tersenarai dan saham tidak tersenarai di Malaysia. Pendapatan dividen meliputi pembayaran dalam bentuk kewangan atau selainnya;
2. Pemegang saham individu terdiri daripada individu pemastautin dan bukan pemastautin; dan
3. Individu yang memegang saham melalui nomini. Pengenaan cukai ke atas individu bagi pendapatan dividen yang melebihi RM100,000 tersebut adalah pada kadar 2% atas pendapatan bercukai yang berkaitan dengan pendapatan dividen di bawah Bahagian XXII Jadual 1 ACP.

Penentuan pendapatan bercukai dividen ini adalah berdasarkan Kaedah-Kaedah Cukai Pendapatan (Penentuan Pendapatan Kena Cukai Individu Berkenaan Dengan Dividen) 2025 [P.U. (A) 148/2025] yang diwartakan pada 7 Mei 2025.

Contoh:
- Encik Razif, seorang pemastautin di Malaysia, menerima agihan dividen daripada pemegangan saham dalam Syarikat Harmoni Sdn Bhd, sebuah syarikat terkawal, berjumlah RM2,500,000 dalam tahun ${ctx.year}.
- Pendapatan dividen yang diterima oleh Encik Razif adalah tertakluk kepada Cukai Dividen kerana melebihi nilai ambang RM100,000 yang ditetapkan. Amaun RM100,000 tersebut hendaklah ditolak daripada pendapatan berkanun dividen.
- Oleh itu, pendapatan berkanun dividen yang perlu dilaporkan oleh Encik Razif bagi Tahun Taksiran ${ctx.year} ialah RM2,400,000.`,
    [INCOME_IDS.RENTAL_INCOME]: `Penerimaan daripada sewaan rumah, rumah kedai, tanah, loji, mesin, perabot dan aset lain yang seumpamanya.`,
    [INCOME_IDS.OTHER_INCOME]: `Sila rujuk [nota penerangan penuh](${ctx.fullNotesPageMs(6)}) pada muka surat 6–7 untuk butiran lanjut bagi setiap perkara.

* **Faedah punca Malaysia**: Pendapatan faedah yang diterima oleh individu bermastautin daripada wang yang didepositkan di bank berlesen, institusi kewangan, Lembaga Tabung Haji, institusi pembiayaan perumahan yang diluluskan dan koperasi berdaftar tertentu adalah dikecualikan cukai.
* **Diskaun punca Malaysia**: Pendapatan daripada urus niaga pendiskaunan yang melibatkan bil perbendaharaan, bil pertukaran atau nota janji hutang dikenakan cukai.
* **Royalti punca Malaysia**: Penerimaan daripada penggunaan hak cipta atau paten hanya dikenakan cukai atas amaun yang melebihi had pengecualian yang ditetapkan mengikut jenis royalti.
* **Pencen punca Malaysia**: Pencen yang dibayar oleh Kerajaan atau skim pencen yang diluluskan dikecualikan cukai jika diterima apabila bersara pada umur 55 tahun, umur persaraan wajib atau atas sebab keuzuran, dan jika menerima lebih daripada satu pencen, hanya pencen yang tertinggi dikecualikan.
* **Anuiti punca Malaysia**: Jumlah yang ditetapkan mengikut syarat wasiat atau pelaburan wang yang melayakkan waris atau pelabur menerima bayaran tahunan, sama ada untuk selama-lamanya atau bagi sesuatu tempoh.
* **Bayaran berkala lain punca Malaysia**: Bayaran yang dibuat berulang kali pada masa-masa tertentu.
* **Apa-apa perolehan atau keuntungan lain punca Malaysia**: Pendapatan lain seperti bayaran sekali sekala untuk penyiaran, syarahan, tulisan atau sebagainya yang terbit daripada usaha atau pekerjaan sampingan atau sambilan.
* **Tambahan mengikut peruntukan perenggan 43(1)(c) punca Malaysia**: Perolehan tertentu berkaitan perbelanjaan operasi mencari gali yang telah dituntut sebelum ini dianggap pendapatan dan perlu diambil kira dalam pendapatan agregat dengan pengiraan sokongan yang teratur.`,
    [INCOME_IDS.NON_MALAYSIA_INCOME]: `Ruang ini perlu diisi oleh individu pemastautin yang menerima pendapatan berkanun lain daripada punca luar Malaysia yang diterima di Malaysia termasuk penggajian, dividen, faedah, diskaun, sewa, royalti, premium dan pendapatan lain.

Anda perlu mengisi maklumat yang dikehendaki di Bahagian E semasa pengemukaan borang cukai yang merangkumi negara, jenis pendapatan, jumlah cukai dikenakan di negara asal dan pendapatan berkanun.`,
    [INCOME_IDS.SPOUSE_INCOME]: `Pindahkan jumlah pendapatan suami / isteri yang ingin disatukan bersama jumlah pendapatan individu ke ruang ini.

Ruang ini **TIDAK PERLU** diisi jika:
1. status individu adalah bujang / janda / balu / duda
2. suami / isteri tiada pendapatan, tiada punca pendapatan atau mempunyai pendapatan yang dikecualikan cukai
3. individu memilih taksiran berasingan
4. individu memilih taksiran bersama dan taksiran dikeluarkan atas **nama suami / isterinya**`,
  },
});
