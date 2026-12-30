import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { compileCatalog } from "@/compiler";
import {
  buildFormBeYear,
  insertIntoSection,
  removeLocaleQuestion,
  removeNode,
  updateLocaleQuestion,
  updateQuestion,
  updateSection,
} from "@/form-be";
import { PERSONAL_IDS } from "@/form-be/1-personal/constants";
import { INCOME_IDS } from "@/form-be/2-income/constants";
import { RELIEF_IDS } from "@/form-be/4-relief/constants";
import { PAID_IDS } from "@/form-be/7-paid/constants";
import { Question, Section } from "@/types/financial-year";

const TEST_URLS = {
  en: "https://example.com/be2027-en.pdf",
  ms: "https://example.com/be2027-ms.pdf",
};

function tryFindQuestion(sections: Section[], id: string): Question | null {
  for (const section of sections) {
    for (const node of section.questions) {
      if ("questions" in node) {
        const nested = tryFindQuestion([node], id);
        if (nested) return nested;
      } else if (node.id === id) {
        return node;
      }
    }
  }
  return null;
}

function findQuestion(sections: Section[], id: string): Question {
  const found = tryFindQuestion(sections, id);
  if (!found) {
    throw new Error(`Question "${id}" not found`);
  }
  return found;
}

describe("buildFormBeYear", () => {
  it("parameterizes year-relative copy, default dates, and PDF URLs for future years", () => {
    const customEndFilingDate = new Date("2028-05-15");
    const pkg = buildFormBeYear({
      year: 2027,
      explanatoryNotesUrls: TEST_URLS,
      endFilingDate: customEndFilingDate,
    });

    const { financialYear, locales } = pkg;
    assert.equal(financialYear.year, 2027);
    assert.equal(
      financialYear.startDate.toISOString(),
      new Date("2027-01-01").toISOString()
    );
    assert.equal(
      financialYear.endDate.toISOString(),
      new Date("2027-12-31").toISOString()
    );
    assert.equal(
      financialYear.startFilingDate.toISOString(),
      new Date("2028-03-01").toISOString()
    );
    assert.equal(
      financialYear.endFilingDate.toISOString(),
      customEndFilingDate.toISOString()
    );

    const currentStatus = findQuestion(
      financialYear.sections,
      PERSONAL_IDS.CURRENT_STATUS
    );
    assert.match(currentStatus.description, /31 December 2027/);
    assert.match(
      locales.ms.overlay.questions[PERSONAL_IDS.CURRENT_STATUS].description,
      /31 Disember 2027/
    );

    const mtd = findQuestion(financialYear.sections, PAID_IDS.MTD);
    assert.match(mtd.explanatoryNotes ?? "", /in the year 2027/);
    assert.match(
      mtd.explanatoryNotes ?? "",
      /January 2028 paid in December 2027 and MTD is paid on or before 15 January 2028/
    );
    assert.match(
      locales.ms.notes[PAID_IDS.MTD],
      /Januari 2028 dibayar pada bulan Disember 2027 dan PCB dibayar pada atau sebelum 15 Januari 2028/
    );

    const employmentIncome = findQuestion(
      financialYear.sections,
      INCOME_IDS.EMPLOYMENT_INCOME
    );
    assert.match(
      employmentIncome.explanatoryNotes ?? "",
      /https:\/\/example\.com\/be2027-en\.pdf#page=4/
    );
    assert.match(
      locales.ms.notes[INCOME_IDS.EMPLOYMENT_INCOME],
      /https:\/\/example\.com\/be2027-ms\.pdf#page=4/
    );

    const compiled = compileCatalog({
      years: { 2027: financialYear },
      yearLocales: { 2027: locales },
      announcements: [],
    });
    assert.equal(compiled.ok, true);
  });

  it("keeps fixed statutory relief windows immutable across assessment years", () => {
    const pkg = buildFormBeYear({
      year: 2027,
      explanatoryNotesUrls: TEST_URLS,
    });
    const { sections } = pkg.financialYear;
    const ms = pkg.locales.ms;

    assert.match(
      findQuestion(sections, RELIEF_IDS.CHILD_CARE_FEES).explanatoryNotes ?? "",
      /years of assessment 2025 to 2027/
    );
    assert.match(
      ms.notes[RELIEF_IDS.CHILD_CARE_FEES],
      /Tahun Taksiran 2025 hingga 2027/
    );

    assert.match(
      findQuestion(sections, RELIEF_IDS.SSPN).explanatoryNotes ?? "",
      /years of assessment 2025 to 2027/
    );
    assert.match(ms.notes[RELIEF_IDS.SSPN], /Tahun Taksiran 2025 hingga 2027/);

    assert.match(
      findQuestion(sections, RELIEF_IDS.PRS_ANNUITY).explanatoryNotes ?? "",
      /Year of Assessment 2025 until 2030/
    );
    assert.match(
      ms.notes[RELIEF_IDS.PRS_ANNUITY],
      /Tahun Taksiran 2025 hingga 2030/
    );

    assert.match(
      findQuestion(sections, RELIEF_IDS.RESIDENTAL_INTEREST_500000).description,
      /January 1, 2025, and December 31, 2027/
    );
    assert.match(
      ms.overlay.questions[RELIEF_IDS.RESIDENTAL_INTEREST_500000].description,
      /1 Januari 2025 hingga 31 Disember 2027/
    );

    assert.match(
      findQuestion(sections, RELIEF_IDS.EV_CHARGING_FACILITY)
        .explanatoryNotes ?? "",
      /Year of Assessment 2024 and 2027/
    );
    assert.match(
      ms.notes[RELIEF_IDS.EV_CHARGING_FACILITY],
      /Tahun Taksiran 2024 hingga 2027/
    );
  });

  it("supports typed deltas for editing, inserting, and removing nodes cleanly", () => {
    const pkg = buildFormBeYear({
      year: 2027,
      explanatoryNotesUrls: TEST_URLS,
      applyDelta: ({ financialYear, locales }) => {
        updateQuestion(
          financialYear.sections,
          RELIEF_IDS.LEARNING_DISABILITY,
          (q) => {
            if (q.inputType.type === "number") {
              q.inputType.totalLimit = { type: "fixed-limit", limit: 10000 };
            }
          }
        );

        updateSection(financialYear.sections, RELIEF_IDS.FAMILY_SECTION, (s) => {
          s.title = "Family & Dependents";
        });

        insertIntoSection(
          financialYear.sections,
          RELIEF_IDS.OTHER_SECTION,
          {
            id: "solar-panel-relief",
            title: "Domestic Solar Panels",
            description: "Installation of residential solar panels.",
            explanatoryNotes: "Allowed up to RM2,500.",
            allowAttachment: true,
            inputType: {
              type: "number",
              isCurrency: true,
              totalLimit: { type: "fixed-limit", limit: 2500 },
            },
          },
          { before: RELIEF_IDS.RESIDENTAL_INTEREST }
        );
        locales.ms.overlay.questions["solar-panel-relief"] = {
          title: "Panel Solar Domestik",
          description: "Pemasangan panel solar kediaman.",
        };
        locales.ms.notes["solar-panel-relief"] = "Dibenarkan sehingga RM2,500.";

        removeNode(financialYear.sections, RELIEF_IDS.FOOD_WASTE);
        removeLocaleQuestion(locales.ms, RELIEF_IDS.FOOD_WASTE);

        updateLocaleQuestion(
          locales.ms,
          RELIEF_IDS.LEARNING_DISABILITY,
          (entry) => {
            entry.title = "Diagnosis Kurang Upaya (Dikemas Kini)";
          }
        );
      },
    });

    const learning = findQuestion(
      pkg.financialYear.sections,
      RELIEF_IDS.LEARNING_DISABILITY
    );
    assert.equal(learning.inputType.type, "number");
    if (learning.inputType.type === "number") {
      assert.deepEqual(learning.inputType.totalLimit, {
        type: "fixed-limit",
        limit: 10000,
      });
    }
    assert.equal(
      tryFindQuestion(pkg.financialYear.sections, RELIEF_IDS.FOOD_WASTE),
      null
    );
    assert.equal(
      tryFindQuestion(pkg.financialYear.sections, "solar-panel-relief")?.title,
      "Domestic Solar Panels"
    );
    assert.equal(
      pkg.locales.ms.overlay.questions[RELIEF_IDS.LEARNING_DISABILITY].title,
      "Diagnosis Kurang Upaya (Dikemas Kini)"
    );

    const compiled = compileCatalog({
      years: { 2027: pkg.financialYear },
      yearLocales: { 2027: pkg.locales },
      announcements: [],
    });
    assert.equal(compiled.ok, true);
  });

  it("throws fast when delta helpers target non-existent IDs", () => {
    const pkg = buildFormBeYear({
      year: 2027,
      explanatoryNotesUrls: TEST_URLS,
    });

    assert.throws(
      () => updateQuestion(pkg.financialYear.sections, "no-such-q", () => {}),
      /not found/
    );
    assert.throws(
      () => updateSection(pkg.financialYear.sections, "no-such-sec", () => {}),
      /not found/
    );
    assert.throws(
      () =>
        insertIntoSection(
          pkg.financialYear.sections,
          RELIEF_IDS.FAMILY_SECTION,
          {
            id: "x",
            title: "X",
            description: "X",
            allowAttachment: false,
            inputType: { type: "boolean" },
          },
          { after: "no-such-anchor" }
        ),
      /not found/
    );
    assert.throws(
      () => removeNode(pkg.financialYear.sections, "no-such-node"),
      /not found/
    );
    assert.throws(
      () => updateLocaleQuestion(pkg.locales.ms, "no-such-q", () => {}),
      /not found/
    );
    assert.throws(
      () => removeLocaleQuestion(pkg.locales.ms, "no-such-q"),
      /not found/
    );
  });

  it("isolates built years so mutations in one year never leak into another", () => {
    const baseYear = buildFormBeYear({
      year: 2025,
      explanatoryNotesUrls: TEST_URLS,
    });
    const mutatedYear = buildFormBeYear({
      year: 2026,
      explanatoryNotesUrls: TEST_URLS,
      applyDelta: ({ financialYear, locales }) => {
        updateQuestion(
          financialYear.sections,
          RELIEF_IDS.SUPPORTING_EQUIPMENT,
          (q) => {
            q.title = "Mutated Supporting Equipment";
            if (
              q.inputType.type === "number" &&
              q.inputType.totalLimit?.type === "fixed-limit"
            ) {
              q.inputType.totalLimit.limit = 12000;
            }
          }
        );
        financialYear.calculations.delete("total-relief");
        updateLocaleQuestion(
          locales.ms,
          RELIEF_IDS.SUPPORTING_EQUIPMENT,
          (entry) => {
            entry.title = "Peralatan Diubah";
          }
        );
      },
    });

    const baseEquipment = findQuestion(
      baseYear.financialYear.sections,
      RELIEF_IDS.SUPPORTING_EQUIPMENT
    );
    const mutatedEquipment = findQuestion(
      mutatedYear.financialYear.sections,
      RELIEF_IDS.SUPPORTING_EQUIPMENT
    );

    assert.equal(baseEquipment.title, "Supporting Equipment");
    assert.equal(mutatedEquipment.title, "Mutated Supporting Equipment");
    assert.equal(baseEquipment.inputType.type, "number");
    assert.equal(mutatedEquipment.inputType.type, "number");
    if (
      baseEquipment.inputType.type === "number" &&
      mutatedEquipment.inputType.type === "number"
    ) {
      assert.deepEqual(baseEquipment.inputType.totalLimit, {
        type: "fixed-limit",
        limit: 6000,
      });
      assert.deepEqual(mutatedEquipment.inputType.totalLimit, {
        type: "fixed-limit",
        limit: 12000,
      });
    }
    assert.equal(baseYear.financialYear.calculations.has("total-relief"), true);
    assert.equal(
      mutatedYear.financialYear.calculations.has("total-relief"),
      false
    );
    assert.equal(
      baseYear.locales.ms.overlay.questions[RELIEF_IDS.SUPPORTING_EQUIPMENT]
        .title,
      "Peralatan Sokongan Asas"
    );
    assert.equal(
      mutatedYear.locales.ms.overlay.questions[RELIEF_IDS.SUPPORTING_EQUIPMENT]
        .title,
      "Peralatan Diubah"
    );
  });
});
