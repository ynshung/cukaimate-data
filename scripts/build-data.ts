import fs from "fs-extra";
import path from "path";
import crypto from "crypto";
import { announcements, yearLocales, years } from "../index";
import { FinancialYear, Question, Section } from "../types/financial-year";
import {
  QuestionTranslation,
  SUPPORTED_LOCALES,
  TranslationLocale,
  YearLocaleBundle,
  YearLocaleOverlay,
} from "../types/locale";

const BUILD_DIR = path.join(__dirname, "../build");
const V2_DIR = path.join(BUILD_DIR, "v2");
const TRANSLATION_LOCALES = SUPPORTED_LOCALES.filter(
  (locale): locale is TranslationLocale => locale !== "en"
);

function isSection(item: Question | Section): item is Section {
  return "questions" in item;
}

function collectCanonicalItems(sections: Section[]) {
  const sectionIds = new Set<string>();
  const questions = new Map<string, Question>();

  const walk = (items: (Question | Section)[]) => {
    for (const item of items) {
      if (isSection(item)) {
        sectionIds.add(item.id);
        walk(item.questions);
      } else {
        questions.set(item.id, item);
      }
    }
  };

  walk(sections);
  return { sectionIds, questions };
}

function validateLocaleBundle(
  yearNum: number,
  locale: TranslationLocale,
  data: FinancialYear,
  notesMap: Map<string, string>,
  bundle: YearLocaleBundle | undefined
): string[] {
  const prefix = `[FY${yearNum}:${locale}]`;
  if (!bundle) {
    return [`${prefix} Missing locale bundle in yearLocales`];
  }

  const errors: string[] = [];
  const { overlay, notes } = bundle;

  if (overlay.locale !== locale) {
    errors.push(
      `${prefix} overlay.locale mismatch: expected "${locale}", got "${overlay.locale}"`
    );
  }

  const { sectionIds, questions } = collectCanonicalItems(data.sections);

  // 1. Sections parity
  for (const sectionId of sectionIds) {
    const entry = overlay.sections[sectionId];
    if (!entry || typeof entry.title !== "string" || entry.title.trim().length === 0) {
      errors.push(`${prefix} Missing or empty section translation: "${sectionId}"`);
    }
  }
  for (const sectionId of Object.keys(overlay.sections)) {
    if (!sectionIds.has(sectionId)) {
      errors.push(`${prefix} Extra/orphan section translation: "${sectionId}"`);
    }
  }

  // 2, 3, 4. Questions, tips, and select options parity
  for (const [questionId, question] of questions.entries()) {
    const entry = overlay.questions[questionId];
    if (!entry) {
      errors.push(`${prefix} Missing question translation: "${questionId}"`);
      continue;
    }

    if (typeof entry.title !== "string" || entry.title.trim().length === 0) {
      errors.push(`${prefix} Missing or empty question title: "${questionId}"`);
    }
    if (
      typeof entry.description !== "string" ||
      entry.description.trim().length === 0
    ) {
      errors.push(
        `${prefix} Missing or empty question description: "${questionId}"`
      );
    }

    // Tips parity
    const hasCanonicalTips =
      typeof question.tips === "string" && question.tips.trim().length > 0;
    if (hasCanonicalTips) {
      if (typeof entry.tips !== "string" || entry.tips.trim().length === 0) {
        errors.push(`${prefix} Missing or empty question tips: "${questionId}"`);
      }
    } else if (entry.tips !== undefined) {
      errors.push(
        `${prefix} Unexpected question tips on question without EN tips: "${questionId}"`
      );
    }

    // Select options parity
    if (question.inputType.type === "select") {
      const expectedValues = new Set(
        question.inputType.options.map((opt) => opt.value)
      );
      if (!entry.options) {
        errors.push(
          `${prefix} Missing select options map for question: "${questionId}"`
        );
      } else {
        for (const optValue of expectedValues) {
          const translatedOpt = entry.options[optValue];
          if (
            typeof translatedOpt !== "string" ||
            translatedOpt.trim().length === 0
          ) {
            errors.push(
              `${prefix} Missing or empty select option "${optValue}" for question "${questionId}"`
            );
          }
        }
        for (const optValue of Object.keys(entry.options)) {
          if (!expectedValues.has(optValue)) {
            errors.push(
              `${prefix} Extra/orphan select option "${optValue}" for question "${questionId}"`
            );
          }
        }
      }
    } else if (entry.options !== undefined) {
      errors.push(
        `${prefix} Unexpected select options on non-select question: "${questionId}"`
      );
    }
  }
  for (const questionId of Object.keys(overlay.questions)) {
    if (!questions.has(questionId)) {
      errors.push(`${prefix} Extra/orphan question translation: "${questionId}"`);
    }
  }

  // 5. Explanatory notes parity
  for (const noteId of notesMap.keys()) {
    const translatedNote = notes[noteId];
    if (
      typeof translatedNote !== "string" ||
      translatedNote.trim().length === 0
    ) {
      errors.push(`${prefix} Missing or empty explanatory note: "${noteId}"`);
    }
  }
  for (const noteId of Object.keys(notes)) {
    if (!notesMap.has(noteId)) {
      errors.push(`${prefix} Extra/orphan explanatory note: "${noteId}"`);
    }
  }

  return errors;
}

function sortByKeyAscii<T>(entries: [string, T][]): [string, T][] {
  return entries.sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
}

function sortOverlay(overlay: YearLocaleOverlay): YearLocaleOverlay {
  const sortedSections = Object.fromEntries(
    sortByKeyAscii(Object.entries(overlay.sections))
  );

  const sortedQuestions: Record<string, QuestionTranslation> = Object.fromEntries(
    sortByKeyAscii(Object.entries(overlay.questions)).map(([id, q]) => {
      const normalized: QuestionTranslation = {
        title: q.title,
        description: q.description,
      };
      if (q.tips !== undefined) {
        normalized.tips = q.tips;
      }
      if (q.options !== undefined) {
        normalized.options = Object.fromEntries(
          sortByKeyAscii(Object.entries(q.options))
        );
      }
      return [id, normalized];
    })
  );

  return {
    locale: overlay.locale,
    sections: sortedSections,
    questions: sortedQuestions,
  };
}

/**
 * Creates a replacer function that:
 * 1. Handles Map serialization
 * 2. Extracts explanatoryNotes to a separate map
 */
function createReplacer(notesMap: Map<string, string>) {
  return function (this: any, key: string, value: any) {
    // Extract explanatoryNotes
    if (key === "explanatoryNotes") {
      if (typeof value === "string" && this && this.id) {
        notesMap.set(this.id, value);
      }
      return undefined; // Exclude from main JSON
    }

    // Handle Map serialization
    if (value instanceof Map) {
      const obj: Record<string, any> = {};
      for (const [k, v] of value) {
        if (typeof k === "string") {
          obj[k] = v;
        } else {
          // Fallback to array of entries if any key is not string
          return Array.from(value.entries());
        }
      }
      return obj;
    }

    return value;
  };
}

async function build() {
  console.log("Starting build process...");

  // Ensure build directory exists
  await fs.ensureDir(BUILD_DIR);

  // Clear files
  await fs.emptyDir(BUILD_DIR);
  await fs.ensureDir(V2_DIR);

  const indexMetadata: Record<string, any> = {};
  const v2IndexMetadata: Record<string, any> = {};
  const availableYears: number[] = [];
  const allValidationErrors: string[] = [];

  for (const yearStr in years) {
    const yearNum = Number(yearStr);
    const data = years[yearNum as keyof typeof years];

    if (!data) continue;

    console.log(`Processing FY${yearNum}...`);

    const yearDirName = `FY${yearNum}`;
    const yearDirPath = path.join(BUILD_DIR, yearDirName);
    await fs.ensureDir(yearDirPath);

    const notesMap = new Map<string, string>();
    const replacer = createReplacer(notesMap);

    // Serialize generic data (excludes notes)
    const dataJsonString = JSON.stringify(data, replacer, 2);
    const dataFileName = "index.json";
    const dataFilePath = path.join(yearDirPath, dataFileName);

    await fs.writeFile(dataFilePath, dataJsonString);

    // Serialize notes
    // Sort keys for deterministic output
    const sortedNotes = Object.fromEntries([...notesMap.entries()].sort());
    const notesJsonString = JSON.stringify(sortedNotes, null, 2);
    const notesFileName = "notes.json";
    const notesFilePath = path.join(yearDirPath, notesFileName);

    await fs.writeFile(notesFilePath, notesJsonString);

    // Get stats for data file
    const dataStats = await fs.stat(dataFilePath);
    const dataHash = crypto
      .createHash("md5")
      .update(dataJsonString)
      .digest("hex");

    // Get stats for notes file
    const notesStats = await fs.stat(notesFilePath);
    const notesHash = crypto
      .createHash("md5")
      .update(notesJsonString)
      .digest("hex");

    availableYears.push(yearNum);

    const baseYearMetadata = {
      id: yearDirName,
      year: yearNum,
      data: {
        file: `${yearDirName}/${dataFileName}`,
        version: dataHash.substring(0, 10),
        size: dataStats.size,
      },
      notes: {
        file: `${yearDirName}/${notesFileName}`,
        version: notesHash.substring(0, 10),
        size: notesStats.size,
      },
    };

    indexMetadata[yearNum] = baseYearMetadata;

    console.log(
      `Created ${yearDirName}/${dataFileName} - Size: ${(dataStats.size / 1024).toFixed(2)} KB`
    );
    console.log(
      `Created ${yearDirName}/${notesFileName} - Size: ${(notesStats.size / 1024).toFixed(2)} KB`
    );

    // Process v2 locales for this financial year
    const yearLocaleEntries: Record<string, any> = {};
    const configuredLocales =
      yearLocales[yearNum as keyof typeof yearLocales] ?? {};

    for (const locale of TRANSLATION_LOCALES) {
      const bundle = configuredLocales[locale];
      const validationErrors = validateLocaleBundle(
        yearNum,
        locale,
        data,
        notesMap,
        bundle
      );

      if (validationErrors.length > 0) {
        allValidationErrors.push(...validationErrors);
        continue;
      }

      if (!bundle) continue;

      const v2YearDirPath = path.join(V2_DIR, yearDirName);
      const v2I18nDirPath = path.join(v2YearDirPath, "i18n");
      await fs.ensureDir(v2I18nDirPath);

      const overlayJsonString = JSON.stringify(
        sortOverlay(bundle.overlay),
        null,
        2
      );
      const overlayFilePath = path.join(v2I18nDirPath, `${locale}.json`);
      await fs.writeFile(overlayFilePath, overlayJsonString);

      const sortedLocaleNotes = Object.fromEntries(
        sortByKeyAscii(Object.entries(bundle.notes))
      );
      const localeNotesJsonString = JSON.stringify(sortedLocaleNotes, null, 2);
      const localeNotesFilePath = path.join(
        v2YearDirPath,
        `notes.${locale}.json`
      );
      await fs.writeFile(localeNotesFilePath, localeNotesJsonString);

      const overlayStats = await fs.stat(overlayFilePath);
      const overlayHash = crypto
        .createHash("md5")
        .update(overlayJsonString)
        .digest("hex");

      const localeNotesStats = await fs.stat(localeNotesFilePath);
      const localeNotesHash = crypto
        .createHash("md5")
        .update(localeNotesJsonString)
        .digest("hex");

      yearLocaleEntries[locale] = {
        overlay: {
          file: `v2/${yearDirName}/i18n/${locale}.json`,
          version: overlayHash.substring(0, 10),
          size: overlayStats.size,
        },
        notes: {
          file: `v2/${yearDirName}/notes.${locale}.json`,
          version: localeNotesHash.substring(0, 10),
          size: localeNotesStats.size,
        },
      };

      console.log(
        `Created v2/${yearDirName}/i18n/${locale}.json - Size: ${(overlayStats.size / 1024).toFixed(2)} KB`
      );
      console.log(
        `Created v2/${yearDirName}/notes.${locale}.json - Size: ${(localeNotesStats.size / 1024).toFixed(2)} KB`
      );
    }

    v2IndexMetadata[yearNum] = {
      ...baseYearMetadata,
      locales: yearLocaleEntries,
    };
  }

  if (allValidationErrors.length > 0) {
    console.error(
      `\nLocale completeness validation failed (${allValidationErrors.length} errors):`
    );
    for (const err of allValidationErrors) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }

  const sortedAvailableYears = availableYears.sort((a, b) => b - a);
  const generatedAt = new Date().toISOString();

  // Create global v1 index.json (strip i18n from announcements for <=1.1.0 compatibility)
  const v1Announcements = announcements.map(({ i18n, ...rest }) => rest);
  const indexData = {
    availableYears: sortedAvailableYears, // Descending
    years: indexMetadata,
    announcements: v1Announcements,
    generatedAt,
  };

  await fs.writeJson(path.join(BUILD_DIR, "index.json"), indexData, {
    spaces: 2,
  });
  console.log("Created global index.json");

  // Create global v2/index.json
  const v2IndexData = {
    schemaVersion: 2,
    defaultLocale: "en",
    supportedLocales: [...SUPPORTED_LOCALES],
    availableYears: sortedAvailableYears,
    years: v2IndexMetadata,
    announcements,
    generatedAt,
  };

  await fs.writeJson(path.join(V2_DIR, "index.json"), v2IndexData, {
    spaces: 2,
  });
  console.log("Created v2/index.json");
  console.log("Build complete.");
}

build().catch((err) => {
  console.error("Build failed:", err);
  process.exit(1);
});
