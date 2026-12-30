import { LocaleSectionSlice } from "@/types/locale";
import { REBATE_IDS } from "../../5-rebate/constants";
import { OTHER_IDS } from "../../6-other/constants";
import { PAID_IDS } from "../../7-paid/constants";
import { FormBeContext } from "../../context";

export const createRebateOtherPaidMs = (
  ctx: FormBeContext
): LocaleSectionSlice => ({
  questions: {
    // 5. Rebates
    [REBATE_IDS.SELF]: {
      title: "Rebat Sendiri",
      description:
        "Rebat cukai bagi individu dengan pendapatan bercukai tidak melebihi RM35,000.",
    },
    [REBATE_IDS.SPOUSE]: {
      title: "Rebat Suami / Isteri",
      description:
        "Rebat cukai apabila pasangan tiada pendapatan atau memilih taksiran bersama.",
    },
    [REBATE_IDS.ZAKAT_FITRAH]: {
      title: "Zakat & Fitrah",
      description:
        "Rebat bagi bayaran zakat dan fitrah wajib yang dibuat dalam tahun asas.",
    },
    [REBATE_IDS.DEPARTURE_LEVY]: {
      title: "Levi Pelepasan",
      description:
        "Rebat bagi perjalanan udara meninggalkan Malaysia untuk menunaikan umrah atau ziarah keagamaan lain (terhad dua kali seumur hidup).",
    },

    // 6. Other Deductions
    [OTHER_IDS.SECTION_110]: {
      title: "Tolakan Cukai Seksyen 110",
      description:
        "Kredit cukai bagi pendapatan yang telah dikenakan tolakan cukai seperti faedah atau royalti.",
    },
    [OTHER_IDS.SECTION_132_133]: {
      title: "Pelepasan Cukai Seksyen 132/133",
      description:
        "Pelepasan bagi pendapatan yang telah dikenakan cukai di negara asing.",
    },

    // 7. Tax Paid
    [PAID_IDS.MTD]: {
      title: "Potongan Cukai Bulanan (PCB)",
      description:
        "Jumlah potongan cukai bulanan yang telah dibuat oleh majikan dalam tahun taksiran.",
    },
    [PAID_IDS.SECTION_107D]: {
      title: "Seksyen 107D",
      description:
        "Potongan cukai 2% yang dibuat oleh syarikat pembayar atas setiap bayaran tunai kepada ejen, pengedar atau pengagih.",
    },
    [PAID_IDS.SELF_INSTALMENTS]: {
      title: "Ansuran Sendiri / CP500",
      description:
        "Jumlah bayaran sendiri atau ansuran CP500 yang telah dibayar.",
    },
  },
  notes: {
    [REBATE_IDS.DEPARTURE_LEVY]: `Rebat cukai ini diberikan kepada mana-mana individu yang meninggalkan Malaysia melalui udara untuk tujuan menunaikan umrah atau ziarah ke tempat suci untuk tujuan keagamaan agama lain tetapi BUKAN untuk menunaikan haji.

Rebat yang dibenarkan adalah bersamaan **amaun levi pelepasan yang dibayar** tetapi tuntutan adalah **terhad kepada dua (2) kali perjalanan seumur hidup**.

Kelayakan tuntutan hendaklah dibuktikan dengan dokumen berikut:
- pas masuk (boarding pass); dan
- bagi kes:
  - **umrah**: salinan visa yang dikeluarkan oleh kedutaan Arab Saudi
  - **ziarah ke tempat suci bagi tujuan keagamaan agama lain**: pengesahan perjalanan yang sah daripada badan keagamaan yang diiktiraf oleh Jawatankuasa Keharmonian Antara Penganut Agama di Kementerian Perpaduan Negara.

Kadar levi pelepasan:
- **Negara ASEAN**: Kelas ekonomi: RM8, Selain kelas ekonomi: RM50
- **Selain negara ASEAN**: Kelas ekonomi: RM20, Selain kelas ekonomi: RM150

Bagi jenis taksiran berikut:
- taksiran bersama;
- taksiran berasingan; atau
- taksiran diri sendiri di mana pasangan tiada pendapatan, tiada punca pendapatan atau tiada jumlah pendapatan

Individu yang atas namanya taksiran itu dibangkitkan:
- hanya layak menuntut levi pelepasan yang dibayar bagi perjalanan diri sendiri;
- TIDAK layak menuntut levi pelepasan yang dibayar bagi perjalanan pasangannya, ahli keluarga atau orang lain;
- TIDAK layak menuntut levi pelepasan bagi perjalanan sendiri yang dibayar oleh pihak lain.`,
    [OTHER_IDS.SECTION_110]: `Gunakan Helaian Kerja HK-6 untuk membuat pengiraan tolakan cukai seksyen 110 ke atas lain-lain pendapatan seperti faedah, royalti, pendapatan seksyen 4A dan pendapatan daripada amanah.

Tolakan cukai di Seksyen 110 (lain-lain) TIDAK termasuk bayaran cukai pegangan yang tertakluk di bawah Seksyen 107A ACP 1967.

Anda perlu mengemukakan Helaian Kerja HK-6 sekiranya layak menuntut bayaran balik cukai.`,
    [OTHER_IDS.SECTION_132_133]: `Pelepasan cukai berhubung dengan pendapatan berikut:

- Pendapatan punca Malaysia yang dibawa masuk ke Malaysia
- Pendapatan punca luar Malaysia yang diterima di Malaysia oleh pemastautin

di mana:
- **Seksyen 132**: cukai telah dikenakan di negara asal yang telah memeterai Perjanjian Pengelakan Pencukaian Dua Kali (PPPDK) dengan Malaysia.
- **Seksyen 133**: cukai telah dikenakan di negara asal yang **TIDAK memeterai Perjanjian Pengelakan Pencukaian Dua Kali (PPPDK)** dengan Malaysia.

Gunakan Helaian Kerja HK-8 atau HK-9 untuk membuat pengiraan kredit.

Jika kredit cukai yang dituntut untuk suatu tahun taksiran melebihi bahagian cukai Malaysia yang kena dibayar bagi pendapatan luar negara yang diterima di Malaysia, lebihan kredit cukai tersebut hendaklah diabaikan.`,
    [PAID_IDS.MTD]: `Masukkan jumlah potongan yang telah dibuat oleh majikan dalam tahun ${ctx.year} ke atas pendapatan berikut ke dalam ruang ini:

1. Pendapatan tahun ${ctx.year};
2. Pendapatan penggajian bagi tahun-tahun ke belakang (termasuk bonus, fi pengarah, tunggakan dan lain-lain) yang dibayar dalam tahun ${ctx.year}; dan
3. Pendapatan penggajian tahun lain yang dibayar secara pendahuluan dalam tahun ${ctx.year}.

Contoh: Gaji bulan Januari ${ctx.nextYear} dibayar pada bulan Disember ${ctx.year} dan PCB dibayar pada atau sebelum 15 Januari ${ctx.nextYear}.`,
    [PAID_IDS.SECTION_107D]: `Masukkan jumlah potongan cukai 2% yang telah dibuat oleh syarikat pembayar atas setiap bayaran tunai yang dibuat kepada ejen, pengedar atau pengagih dalam tahun ${ctx.year} ke dalam ruang ini.

Sila rujuk: [Soalan Lazim Berkaitan Potongan Cukai 2% Terhadap Pembayaran Oleh Syarikat Pembayar Kepada Ejen, Pengedar atau Pengagih](https://www.hasil.gov.my/media/vp4dn0w0/pindaan-soalan-lazim-seksyen-107d.pdf).`,
    [PAID_IDS.SELF_INSTALMENTS]: `Masukkan jumlah bayaran sendiri / ansuran CP500 (Notis Bayaran Ansuran Di Bawah Seksyen 107B Akta Cukai Pendapatan 1967) yang telah dibuat oleh pembayar cukai bagi Tahun Taksiran ${ctx.year} sahaja ke dalam ruang ini.

Ini **tidak termasuk** bayaran tunggakan cukai bagi tahun-tahun taksiran ke belakang.

Gunakan Helaian Kerja HK-10 untuk membuat pengiraan. Pindahkan amaun E dari Helaian Kerja HK-10 ke ruang ini.

Bagi Taksiran Bersama – Jumlahkan bayaran PCB atau bayaran sendiri / ansuran CP500 yang telah dibayar oleh suami / isteri dan masukkan ke dalam ruang ini.`,
  },
});
