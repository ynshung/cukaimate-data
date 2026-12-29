import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  announcements as repoAnnouncements,
  yearLocales as repoYearLocales,
  years as repoYears,
} from "../index";
import {
  CatalogInput,
  compileCatalog,
  FileMetadata,
  V2YearMetadata,
  ValidationError,
} from "@/compiler";
import { Announcement } from "@/types/announcement";
import { Calculation } from "@/types/calculation";
import { FinancialYear } from "@/types/financial-year";
import { YearLocaleBundle } from "@/types/locale";

function makeValidCatalog(): CatalogInput {
  const calculations = new Map<string, Calculation>([
    ["total-income", { type: "sum", idList: ["salary"] }],
    ["net-taxable", { type: "minus", id1: "total-income", id2: "relief" }],
  ]);

  const fy2026: FinancialYear = {
    type: "BE",
    year: 2026,
    startDate: new Date("2026-01-01"),
    endDate: new Date("2026-12-31"),
    startFilingDate: new Date("2027-03-01"),
    endFilingDate: new Date("2027-04-30"),
    sections: [
      {
        id: "sec-b",
        title: "Personal",
        questions: [
          {
            id: "status",
            title: "Status",
            description: "Marital status — with unicode ’ mark",
            tips: "Choose current status",
            allowAttachment: false,
            inputType: {
              type: "select",
              options: [
                { value: "married", title: "Married" },
                { value: "single", title: "Single" },
              ],
            },
          },
          {
            id: "salary",
            title: "Salary",
            description: "Annual salary",
            explanatoryNotes: "Include **all** employment income.",
            allowAttachment: true,
            inputType: { type: "number", isCurrency: true },
          },
        ],
      },
      {
        id: "sec-a",
        title: "Reliefs",
        questions: [
          {
            id: "relief",
            title: "Spouse Relief",
            description: "Relief for spouse",
            explanatoryNotes: "Eligible if married.",
            allowAttachment: false,
            inputType: {
              type: "number",
              isCurrency: true,
              totalLimit: { type: "fixed-limit", limit: 4000 },
            },
            visibilityCondition: {
              type: "string",
              dependsOn: "status",
              value: "married",
              operator: "eq",
            },
          },
        ],
      },
    ],
    calculations,
  };

  const msBundle: YearLocaleBundle = {
    overlay: {
      locale: "ms",
      sections: {
        "sec-b": { title: "Peribadi" },
        "sec-a": { title: "Pelepasan" },
      },
      questions: {
        status: {
          title: "Status",
          description: "Status perkahwinan",
          tips: "Pilih status semasa",
          options: {
            single: "Bujang",
            married: "Berkahwin",
          },
        },
        salary: {
          title: "Gaji",
          description: "Gaji tahunan",
        },
        relief: {
          title: "Pelepasan Pasangan",
          description: "Pelepasan untuk pasangan",
        },
      },
    },
    notes: {
      salary: "Masukkan **semua** pendapatan penggajian.",
      relief: "Layak jika berkahwin.",
    },
  };

  return {
    years: { 2026: fy2026 },
    yearLocales: { 2026: { ms: msBundle } },
    announcements: [],
  };
}

function errorCodes(errors: ValidationError[]): string[] {
  return errors.map((e) => e.code);
}

describe("compileCatalog", () => {
  it("compiles a valid catalog into deterministic v1 and v2 artifacts", () => {
    const catalog = makeValidCatalog();
    const generatedAt = "2026-12-30T00:00:00.000Z";
    const result = compileCatalog(catalog, { generatedAt });

    assert.equal(result.ok, true);
    assert.deepEqual(result.v1Index.availableYears, [2026]);
    assert.equal(result.v1Index.generatedAt, generatedAt);
    assert.equal(result.v2Index.schemaVersion, 2);
    assert.equal(result.v2Index.defaultLocale, "en");
    assert.deepEqual(result.v2Index.supportedLocales, ["en", "ms"]);

    assert.deepEqual(Object.keys(result.files).sort(), [
      "FY2026/index.json",
      "FY2026/notes.json",
      "index.json",
      "v2/FY2026/i18n/ms.json",
      "v2/FY2026/notes.ms.json",
      "v2/index.json",
    ]);

    const compiledYear = JSON.parse(result.files["FY2026/index.json"]);
    assert.equal(compiledYear.sections[0].questions[1].explanatoryNotes, undefined);
    assert.deepEqual(Object.keys(compiledYear.calculations), [
      "total-income",
      "net-taxable",
    ]);

    const compiledNotes = JSON.parse(result.files["FY2026/notes.json"]);
    assert.deepEqual(Object.keys(compiledNotes), ["relief", "salary"]);

    const compiledOverlay = JSON.parse(result.files["v2/FY2026/i18n/ms.json"]);
    assert.deepEqual(Object.keys(compiledOverlay.sections), ["sec-a", "sec-b"]);
    assert.deepEqual(Object.keys(compiledOverlay.questions), [
      "relief",
      "salary",
      "status",
    ]);
    assert.deepEqual(Object.keys(compiledOverlay.questions.status.options), [
      "married",
      "single",
    ]);
    const compiledMsNotes = JSON.parse(result.files["v2/FY2026/notes.ms.json"]);
    assert.deepEqual(Object.keys(compiledMsNotes), ["relief", "salary"]);

    const dataContent = result.files["FY2026/index.json"];
    const meta = result.v1Index.years[2026].data;
    assert.equal(meta.size, Buffer.byteLength(dataContent, "utf8"));
    assert.ok(meta.size > dataContent.length);
    assert.equal(meta.version.length, 10);

    const v1Parsed = JSON.parse(result.files["index.json"]);
    assert.equal("announcements" in v1Parsed, false);
    const v2Parsed = JSON.parse(result.files["v2/index.json"]);
    assert.deepEqual(v2Parsed.announcements, []);
  });

  it("rejects registry key mismatches, invalid year dates, and orphan yearLocales", () => {
    const catalog = makeValidCatalog();
    catalog.years[2026]!.year = 2025;
    catalog.years[2026]!.startDate = new Date("2026-12-31");
    catalog.years[2026]!.endDate = new Date("2026-01-01");
    catalog.years[2026]!.startFilingDate = new Date("2027-05-01");
    catalog.years[2026]!.endFilingDate = new Date("2027-04-30");
    catalog.yearLocales[2024] = {};

    const result = compileCatalog(catalog);
    assert.equal(result.ok, false);
    const codes = errorCodes(result.errors);
    assert.ok(codes.includes("YEAR_KEY_MISMATCH"));
    assert.ok(codes.includes("INVALID_YEAR_DATES"));
    assert.ok(codes.includes("ORPHAN_YEAR_LOCALE"));
  });

  it("rejects duplicate IDs and blank canonical fields", () => {
    const catalog = makeValidCatalog();
    const secB = catalog.years[2026]!.sections[0];
    secB.title = "   ";
    secB.questions.push({
      id: "salary",
      title: "Duplicate Salary",
      description: "",
      explanatoryNotes: "   ",
      allowAttachment: false,
      inputType: { type: "number", isCurrency: true },
    });

    const result = compileCatalog(catalog);
    assert.equal(result.ok, false);
    const codes = errorCodes(result.errors);
    assert.ok(codes.includes("DUPLICATE_ID"));
    assert.ok(codes.includes("BLANK_FIELD"));
  });

  it("rejects dangling references and invalid select option values", () => {
    const catalog = makeValidCatalog();
    const reliefQuestion = catalog.years[2026]!.sections[1].questions[0];
    if ("questions" in reliefQuestion) throw new Error("expected question");

    reliefQuestion.visibilityCondition = {
      type: "and",
      conditions: [
        {
          type: "string",
          dependsOn: "status",
          value: "non-existent-option",
          operator: "eq",
        },
        {
          type: "boolean",
          dependsOn: "missing-question-id",
          value: true,
          operator: "eq",
        },
      ],
    };
    if (reliefQuestion.inputType.type === "number") {
      reliefQuestion.inputType.totalLimit = {
        type: "item-limit",
        id: "missing-limit-target",
      };
    }
    catalog.years[2026]!.calculations.set("bad-calc", {
      type: "multiply",
      id1: "missing-calc-input",
      multiplier: 0.5,
    });

    const result = compileCatalog(catalog);
    assert.equal(result.ok, false);
    const codes = errorCodes(result.errors);
    assert.ok(codes.includes("INVALID_SELECT_OPTION"));
    assert.equal(
      codes.filter((c) => c === "DANGLING_REFERENCE").length,
      3
    );
  });

  it("rejects cycles in calculation dependencies", () => {
    const catalog = makeValidCatalog();
    catalog.years[2026]!.calculations.set("cycle-a", {
      type: "multiply",
      id1: "cycle-b",
      multiplier: 1,
    });
    catalog.years[2026]!.calculations.set("cycle-b", {
      type: "multiply",
      id1: "cycle-a",
      multiplier: 1,
    });

    const result = compileCatalog(catalog);
    assert.equal(result.ok, false);
    assert.ok(errorCodes(result.errors).includes("CALCULATION_CYCLE"));
  });

  it("rejects locale bundle mismatches, missing translations, unexpected fields, and orphans", () => {
    const catalog = makeValidCatalog();
    const ms = catalog.yearLocales[2026]!.ms!;
    ms.overlay.sections["orphan-sec"] = { title: "Extra" };
    delete ms.overlay.questions.relief;
    ms.overlay.questions.salary.tips = "Unexpected tip";
    ms.overlay.questions.salary.options = { a: "Unexpected option" };
    delete ms.overlay.questions.status.options!.married;
    ms.overlay.questions.status.options!.widowed = "Orphan option";
    delete ms.notes.relief;
    ms.notes["orphan-note"] = "Extra note";

    const result = compileCatalog(catalog);
    assert.equal(result.ok, false);
    const codes = errorCodes(result.errors);
    assert.ok(codes.includes("MISSING_TRANSLATION"));
    assert.ok(codes.includes("UNEXPECTED_TRANSLATION"));
    assert.ok(codes.includes("ORPHAN_TRANSLATION"));
  });

  it("rejects missing locale bundles", () => {
    const catalog = makeValidCatalog();
    catalog.yearLocales[2026] = {};

    const result = compileCatalog(catalog);
    assert.equal(result.ok, false);
    assert.deepEqual(errorCodes(result.errors), ["MISSING_LOCALE_BUNDLE"]);
  });

  it("validates announcements including date windows and required i18n", () => {
    const validAnnouncement: Announcement = {
      id: "fy2026-live",
      title: "YA 2026 is live",
      body: "Start tracking reliefs.",
      startsAt: "2026-01-01T00:00:00+08:00",
      expiresAt: "2026-05-01T00:00:00+08:00",
      actionLabel: "What's new",
      i18n: {
        ms: {
          title: "TT 2026 kini tersedia",
          body: "Mula menjejak pelepasan.",
          actionLabel: "Apa yang baharu",
        },
      },
    };

    const okCatalog = makeValidCatalog();
    okCatalog.announcements = [validAnnouncement];
    const okResult = compileCatalog(okCatalog);
    assert.equal(okResult.ok, true);
    assert.equal(okResult.v2Index.announcements.length, 1);

    const badCatalog = makeValidCatalog();
    badCatalog.announcements = [
      validAnnouncement,
      {
        id: "fy2026-live",
        title: "Duplicate",
        body: "Bad dates and missing ms",
        startsAt: "2026-06-01T00:00:00+08:00",
        expiresAt: "2026-05-01T00:00:00+08:00",
      },
      {
        id: "extra-action",
        title: "No action label",
        body: "Has unexpected translated actionLabel",
        startsAt: "not-a-date",
        i18n: {
          ms: {
            title: "Tiada butang",
            body: "Ada label tambahan",
            actionLabel: "Tidak sepatutnya",
          },
        },
      },
    ];

    const badResult = compileCatalog(badCatalog);
    assert.equal(badResult.ok, false);
    const codes = errorCodes(badResult.errors);
    assert.ok(codes.includes("DUPLICATE_ANNOUNCEMENT_ID"));
    assert.ok(codes.includes("INVALID_ANNOUNCEMENT_DATES"));
    assert.ok(codes.includes("MISSING_TRANSLATION"));
    assert.ok(codes.includes("UNEXPECTED_TRANSLATION"));
  });

  it("compiles the real repository catalog cleanly", () => {
    const result = compileCatalog({
      years: repoYears,
      yearLocales: repoYearLocales,
      announcements: repoAnnouncements,
    });

    assert.equal(result.ok, true);
    assert.deepEqual(result.v1Index.availableYears, [2026, 2025]);
    assert.deepEqual(result.v2Index.availableYears, [2026, 2025]);

    for (const yearNum of result.v2Index.availableYears) {
      const meta: V2YearMetadata = result.v2Index.years[yearNum];
      const ms = meta.locales.ms!;
      const artifacts: FileMetadata[] = [
        meta.data,
        meta.notes,
        ms.overlay,
        ms.notes,
      ];
      for (const artifact of artifacts) {
        const expectedSize = Buffer.byteLength(
          result.files[artifact.file],
          "utf8"
        );
        assert.equal(artifact.size, expectedSize);
      }
    }
  });
});
