import { FormBeContext } from "../context";
import { PAID_IDS } from "../ids";
import { FormBeQuestion, FormBeSection } from "../schema";

function createMTD(ctx: FormBeContext): FormBeQuestion {
  return {
    id: PAID_IDS.MTD,
    title: "Monthly Tax Deductions (MTD)",
    description: "Deductions amount made by the employer in the tax year.",
    allowAttachment: true,
    inputType: {
      type: "number",
      isCurrency: true,
    },
    explanatoryNotes: `Enter the deductions amount made by the employer in the year ${ctx.year} in respect of the following income in this item:

1. Income for the year ${ctx.year};
2. Employment income of preceding years (including bonus, director’s fee, arrears, etc.) paid in the year ${ctx.year}; and
3. Employment income in respect of other year(s) paid in advance in the year ${ctx.year}.

Example: Salary for the month of January ${ctx.nextYear} paid in December ${ctx.year} and MTD is paid on or before 15 January ${ctx.nextYear}.`,
    i18n: {
      ms: {
        title: "Potongan Cukai Bulanan (PCB)",
        description:
          "Jumlah potongan cukai bulanan yang telah dibuat oleh majikan dalam tahun taksiran.",
        explanatoryNotes: `Masukkan jumlah potongan yang telah dibuat oleh majikan dalam tahun ${ctx.year} ke atas pendapatan berikut ke dalam ruang ini:

1. Pendapatan tahun ${ctx.year};
2. Pendapatan penggajian bagi tahun-tahun ke belakang (termasuk bonus, fi pengarah, tunggakan dan lain-lain) yang dibayar dalam tahun ${ctx.year}; dan
3. Pendapatan penggajian tahun lain yang dibayar secara pendahuluan dalam tahun ${ctx.year}.

Contoh: Gaji bulan Januari ${ctx.nextYear} dibayar pada bulan Disember ${ctx.year} dan PCB dibayar pada atau sebelum 15 Januari ${ctx.nextYear}.`,
      },
    },
  };
}

function createSection107D(ctx: FormBeContext): FormBeQuestion {
  return {
    id: PAID_IDS.SECTION_107D,
    title: "Section 107D",
    description:
      "Tax deduction of 2% made by the payer company for each cash payment to agents, dealers or distributors.",
    allowAttachment: true,
    inputType: {
      type: "number",
      isCurrency: true,
    },
    explanatoryNotes: `Enter the total amount of the tax deduction of 2% made by the payer company for each cash payment to agents, dealers or distributors for the year ${ctx.year} in this item.
  
  Please refer to: [Soalan Lazim Berkaitan Potongan Cukai 2% Terhadap Pembayaran Oleh Syarikat Pembayar Kepada Ejen, Pengedar atau Pengagih](https://www.hasil.gov.my/media/vp4dn0w0/pindaan-soalan-lazim-seksyen-107d.pdf).`,
    i18n: {
      ms: {
        title: "Seksyen 107D",
        description:
          "Potongan cukai 2% yang dibuat oleh syarikat pembayar atas setiap bayaran tunai kepada ejen, pengedar atau pengagih.",
        explanatoryNotes: `Masukkan jumlah potongan cukai 2% yang telah dibuat oleh syarikat pembayar atas setiap bayaran tunai yang dibuat kepada ejen, pengedar atau pengagih dalam tahun ${ctx.year} ke dalam ruang ini.

Sila rujuk: [Soalan Lazim Berkaitan Potongan Cukai 2% Terhadap Pembayaran Oleh Syarikat Pembayar Kepada Ejen, Pengedar atau Pengagih](https://www.hasil.gov.my/media/vp4dn0w0/pindaan-soalan-lazim-seksyen-107d.pdf).`,
      },
    },
  };
}

function createSelfInstalments(ctx: FormBeContext): FormBeQuestion {
  return {
    id: PAID_IDS.SELF_INSTALMENTS,
    title: "Self-Instalments / CP500",
    description: "Amount of self-paid instalments or CP500 payment.",
    allowAttachment: true,
    inputType: {
      type: "number",
      isCurrency: true,
    },
    explanatoryNotes: `Enter the amount of self-payment / instalments of CP500 (Notice of Installment Payment Under Section 107B Income Tax Act 1967) that has been made by the taxpayer for the year of assessment ${ctx.year} only into this item.

  This **does not include** payments made in respect of outstanding tax for previous years of assessment.

Use Working Sheet HK-10 for computation. Transfer amount E of Working Sheet HK-10 to this item.

For joint assessment – Total up the MTD or self-payment / installment of CP500 paid by the husband / wife for entry in this item.`,
    i18n: {
      ms: {
        title: "Ansuran Sendiri / CP500",
        description:
          "Jumlah bayaran sendiri atau ansuran CP500 yang telah dibayar.",
        explanatoryNotes: `Masukkan jumlah bayaran sendiri / ansuran CP500 (Notis Bayaran Ansuran Di Bawah Seksyen 107B Akta Cukai Pendapatan 1967) yang telah dibuat oleh pembayar cukai bagi Tahun Taksiran ${ctx.year} sahaja ke dalam ruang ini.

Ini **tidak termasuk** bayaran tunggakan cukai bagi tahun-tahun taksiran ke belakang.

Gunakan Helaian Kerja HK-10 untuk membuat pengiraan. Pindahkan amaun E dari Helaian Kerja HK-10 ke ruang ini.

Bagi Taksiran Bersama – Jumlahkan bayaran PCB atau bayaran sendiri / ansuran CP500 yang telah dibayar oleh suami / isteri dan masukkan ke dalam ruang ini.`,
      },
    },
  };
}

export function createPaidSection(ctx: FormBeContext): FormBeSection {
  return {
    id: PAID_IDS.SECTION,
    title: "Tax Paid",
    icon: "money-bill-transfer",
    questions: [
      createMTD(ctx),
      createSection107D(ctx),
      createSelfInstalments(ctx),
    ],
    color: "#658d40",
    i18n: {
      ms: {
        title: "Cukai Dibayar",
      },
    },
  };
}
