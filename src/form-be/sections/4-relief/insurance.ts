import { FormBeContext } from "../../context";
import { RELIEF_IDS } from "../../ids";
import { FormBeQuestion, FormBeSection } from "../../schema";

function createLifeInsuranceEpfNotes(ctx: FormBeContext): string {
  return `Working sheet, HK-14 can be used for the purpose of computation and record.
- Payment of life insurance premiums or takaful contribution on life insurance policy contracted on the life of the individual husband or wife / wives or additional voluntary contribution to EPF is deductable.
  - Deduction is NOT allowed on premiums paid for life insurance policy contracted on the life of the child.
- Contribution to an approved scheme or voluntary contribution to EPF (other than private retirement scheme) or contribution under any written law. Example of an approved scheme is the Employees Provident Fund (EPF).
- Voluntary contribution that allowed for deductions are contribution to:
  - Self-employed under the definition of Employees Provident Fund Act 1991 (Act 452)
  - Pensionable officers under definition of section 2 of Pension Act 1980 (Act 227)
  - Employees other than (a) and (b) above.

See examples in [full explanatory notes](${ctx.fullNotesPage(28)}) under page 28.`;
}

function createLifeInsuranceEpfNotesMs(ctx: FormBeContext): string {
  return `Helaian Kerja HK-14 boleh digunakan untuk tujuan pengiraan dan rekod.
- Bayaran premium insurans nyawa atau sumbangan takaful atas polisi insurans nyawa yang menjamin nyawa individu, suami atau isteri / isteri-isteri atau caruman sukarela tambahan kepada KWSP dibenarkan potongan.
  - Potongan TIDAK dibenarkan atas bayaran premium insurans nyawa bagi polisi yang menjamin nyawa anak.
- Caruman kepada skim yang diluluskan atau caruman sukarela kepada KWSP (SELAIN daripada skim persaraan swasta) atau caruman di bawah mana-mana undang-undang bertulis. Contoh skim yang diluluskan ialah Kumpulan Wang Simpanan Pekerja (KWSP).
- Caruman secara sukarela yang dibenarkan sebagai potongan adalah bagi:
  - Orang yang bekerja sendiri sepertimana ditakrifkan di bawah Akta Kumpulan Wang Simpanan Pekerja 1991 (Akta 452)
  - Pegawai berpencen dalam erti seksyen 2 Akta Pencen 1980 (Akta 227)
  - Pekerja selain (a) dan (b) di atas.

Lihat contoh pengiraan dalam [nota penerangan penuh](${ctx.fullNotesPageMs(29)}) pada muka surat 29–30.`;
}

function createLifeInsuranceEPF(ctx: FormBeContext): FormBeQuestion {
  return {
    id: RELIEF_IDS.LIFE_INSURANCE_EPF,
    icon: "shield-heart",
    title: "Life Insurance/EPF",
    description: "Voluntary EPF contributions or life insurance premiums.",
    inputType: {
      type: "number",
      isCurrency: true,
      totalLimit: {
        type: "fixed-limit",
        limit: 3000,
      },
    },
    allowAttachment: true,
    tips: `Life insurance premium payments and takaful contributions or additional voluntary contribution to EPF.`,
    explanatoryNotes: createLifeInsuranceEpfNotes(ctx),
    i18n: {
      ms: {
        title: "Insurans Nyawa / KWSP",
        description:
          "Caruman sukarela tambahan KWSP atau bayaran premium insurans nyawa / takaful.",
        tips: "Bayaran premium insurans nyawa dan sumbangan takaful atau caruman sukarela tambahan kepada KWSP.",
        explanatoryNotes: createLifeInsuranceEpfNotesMs(ctx),
      },
    },
  };
}

function createEPFApprovedSchemes(ctx: FormBeContext): FormBeQuestion {
  return {
    id: RELIEF_IDS.EPF_APPROVED_SCHEMES,
    icon: "piggy-bank",
    title: "EPF/Approved Schemes",
    description:
      "Compulsory or voluntary contributions to EPF or other approved schemes.",
    inputType: {
      type: "number",
      isCurrency: true,
      totalLimit: {
        type: "fixed-limit",
        limit: 4000,
      },
    },
    allowAttachment: true,
    tips: `Contribution to an approved scheme or voluntary contribution to EPF (NOT including private retirement scheme) or contribution under any written law related to widowers, widows, and orphans under any approved scheme.`,
    explanatoryNotes: createLifeInsuranceEpfNotes(ctx),
    i18n: {
      ms: {
        title: "KWSP / Skim Diluluskan",
        description:
          "Caruman wajib atau sukarela kepada KWSP atau skim lain yang diluluskan.",
        tips: "Caruman kepada skim yang diluluskan atau caruman sukarela kepada KWSP (TIDAK termasuk skim persaraan swasta) atau caruman di bawah mana-mana undang-undang bertulis berkaitan duda, balu dan anak yatim di bawah apa-apa skim yang diluluskan.",
        explanatoryNotes: createLifeInsuranceEpfNotesMs(ctx),
      },
    },
  };
}

const PRSAnnuity: FormBeQuestion = {
  id: RELIEF_IDS.PRS_ANNUITY,
  icon: "vault",
  title: "PRS & Annuity",
  description:
    "Contributions to Private Retirement Schemes or deferred annuity premiums.",
  inputType: {
    type: "number",
    isCurrency: true,
    totalLimit: {
      type: "fixed-limit",
      limit: 3000,
    },
  },
  allowAttachment: true,
  explanatoryNotes: `- This deduction is effective from the **Year of Assessment 2025 until 2030**.
- The deduction allowed shall **not exceed RM3,000** in respect of contributions made to a Private Retirement Scheme (PRS) approved by the Securities Commission and paid premiums for deferred annuity.
- The total deduction for PRS contributions and deferred annuity premiums is **restricted to RM3,000 for an individual and RM3,000 for the spouse who has source of income**. If the husband or wife elects for **joint assessment**, the deduction allowed for the aggregate amount of PRS contributions and deferred annuity premiums is **restricted to RM3,000**.
- Refer to Working Sheet HK-14.`,
  i18n: {
    ms: {
      title: "PRS & Anuiti Tertangguh",
      description:
        "Caruman kepada Skim Persaraan Swasta (PRS) atau bayaran premium anuiti tertangguh.",
      explanatoryNotes: `- Potongan ini berkuat kuasa mulai **Tahun Taksiran 2025 hingga 2030**.
- Potongan **tidak melebihi RM3,000** dibenarkan bagi jumlah caruman yang dibuat kepada Skim Persaraan Swasta (PRS / SPS) yang diluluskan oleh Suruhanjaya Sekuriti dan bayaran premium untuk anuiti tertangguh.
- Jumlah potongan bagi caruman kepada PRS dan bayaran premium untuk anuiti tertangguh adalah **terhad kepada RM3,000 untuk individu dan RM3,000 untuk pasangan yang mempunyai punca pendapatan**. Jika suami atau isteri memilih **taksiran bersama**, potongan yang dibenarkan bagi jumlah caruman kepada PRS dan bayaran premium anuiti tertangguh adalah **terhad kepada RM3,000**.
- Rujuk Helaian Kerja HK-14.`,
    },
  },
};

const EducationMedicalInsurance: FormBeQuestion = {
  id: RELIEF_IDS.EDUCATION_MEDICAL_INSURANCE,
  icon: "user-injured",
  title: "Education/Medical Ins.",
  description:
    "Insurance premiums for education or medical benefits for self, spouse, or child.",
  inputType: {
    type: "number",
    isCurrency: true,
    totalLimit: {
      type: "fixed-limit",
      limit: 4000,
    },
  },
  allowAttachment: true,
  explanatoryNotes: `A deduction **not exceeding RM4,000** is available on insurance premiums in respect of education or medical benefits for an individual, husband, wife, or child.

### An education policy must satisfy the following criteria:
1. the policy must be contracted by the individual for himself or herself, his or her spouse or child;
2. the beneficiary should be the child;
3. where the insured is the parent, the child must be the nominee;
4. where the child is the insured:-
  - it is compulsory that the life of the person paying the premium (parent) must be covered (payor benefit rider);
  - the rider must also have the same duration as the basic policy;
  - where the rider is packaged together with the basic policy in a single premium, the whole premium paid will qualify for deduction; and
  - where the parent does not qualify for payor benefit rider, the premium paid for the basic policy will not qualify for deduction;
5. in respect of a takaful policy, the participant is the parent and proceeds of the policy must be made “hibah” (gift) to the child;
6. the maturity amount in respect of both conventional or takaful policy must be scheduled to be payable when the child is between the ages of 13 and 25.

### A medical policy must satisfy the following criteria:
1. the expenses should be related to the medical treatment resulting from a disease or an accident or a disability;
2. the policy coverage should be for a period of 12 months or more;
3. the policy can be a stand-alone policy or as a rider to a life insurance or family takaful policy. If it is a rider, only the rider premium/contribution can qualify for deduction;
4. where a dreadful disease cover is attached to a basic policy, the whole amount of the rider premium/contribution paid is allowed as a deduction;
5. where a dreadful disease cover is packaged together with a term life/personal accident cover, 60% of the package premium/contribution is allowed as a deduction;
6. group medical policy where the employee pays the premium/contribution for the medical benefit also qualifies for deduction; and
7. premium/contribution for waiver benefit rider and travel and medical expenses insurance are not allowable as a deduction.

The total deduction in respect of premiums paid for insurance on education and medical benefits is **restricted to RM4,000** for an individual and **RM4,000 for the wife who has source of income**. If the husband or wife elects for **joint assessment**, the deduction allowed for the total of premiums paid for insurance on education and medical benefits is restricted to **RM4,000**.

Refer to Working Sheet HK-14.`,
  i18n: {
    ms: {
      title: "Insurans Pendidikan / Perubatan",
      description:
        "Premium insurans bagi manfaat pendidikan atau perubatan untuk diri sendiri, pasangan atau anak.",
      explanatoryNotes: `Potongan **tidak melebihi RM4,000** bagi premium insurans yang dibayar atas polisi pendidikan atau manfaat perubatan untuk individu, suami, isteri atau anak.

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
    },
  },
};

const SOCSOEIS: FormBeQuestion = {
  id: RELIEF_IDS.SOCSO_EIS,
  icon: "briefcase",
  title: "SOCSO/EIS",
  description:
    "Your contributions to SOCSO or the Employment Insurance System.",
  inputType: {
    type: "number",
    isCurrency: true,
    totalLimit: {
      type: "fixed-limit",
      limit: 350,
    },
  },
  allowAttachment: true,
  explanatoryNotes: `A deduction **not exceeding RM350** is allowed in respect of contribution to the Social Security Organization (SOCSO) made or incurred by the individual in the basis year that contribution in accordance to the following act:
1. Employees Social Security Act 1969
2. Employment Insurance System Act 2017 for Employment Insurance System (EIS)`,
  i18n: {
    ms: {
      title: "PERKESO / SIP",
      description:
        "Caruman anda kepada PERKESO atau Sistem Insurans Pekerjaan (SIP).",
      explanatoryNotes: `Potongan **tidak melebihi RM350** dibenarkan bagi sumbangan dalam tahun asas kepada Pertubuhan Keselamatan Sosial (PERKESO) yang dibuat atau ditanggung oleh individu mengikut akta berikut:
1. Akta Keselamatan Sosial Pekerja 1969
2. Akta Sistem Insurans Pekerjaan 2017 bagi Sistem Insurans Pekerjaan (SIP)`,
    },
  },
};

export function createInsuranceSection(ctx: FormBeContext): FormBeSection {
  return {
    id: RELIEF_IDS.INSURANCE_SECTION,
    title: "Insurance",
    icon: "shield",
    questions: [
      createLifeInsuranceEPF(ctx),
      createEPFApprovedSchemes(ctx),
      PRSAnnuity,
      EducationMedicalInsurance,
      SOCSOEIS,
    ],
    i18n: {
      ms: {
        title: "Insurans",
      },
    },
  };
}
