import fs from "fs-extra";
import path from "path";
import crypto from "crypto";
import { announcements, AvailableYears, yearLocales, years } from "../index";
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

interface FileMetadata {
  file: string;
  version: string;
  size: number;
}

interface YearMetadata {
  id: string;
  year: number;
  data: FileMetadata;
  notes: FileMetadata;
}

interface LocaleArtifacts {
  overlay: FileMetadata;
  notes: FileMetadata;
}

interface V2YearMetadata extends YearMetadata {
  locales: Partial<Record<TranslationLocale, LocaleArtifacts>>;
}

function isSection(item: Question | Section): item is Section {
  return "questions" in item;
}

function isBlank(value?: string): boolean {
  return !value?.trim();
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

function validateSelectOptions(
  prefix: string,
  questionId: string,
  question: Question,
  entry: QuestionTranslation,
  errors: string[]
) {
  if (question.inputType.type !== "select") {
    if (entry.options !== undefined) {
      errors.push(
        `${prefix} Unexpected select options on non-select question: "${questionId}"`
      );
    }
    return;
  }

  if (!entry.options) {
    errors.push(
      `${prefix} Missing select options map for question: "${questionId}"`
    );
    return;
  }

  const expectedValues = new Set(
    question.inputType.options.map((opt) => opt.value)
  );
  for (const optValue of expectedValues) {
    if (isBlank(entry.options[optValue])) {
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

function validateLocaleBundle(
  prefix: string,
  locale: TranslationLocale,
  data: FinancialYear,
  notesMap: Map<string, string>,
  bundle: YearLocaleBundle
): string[] {
  const errors: string[] = [];
  const { overlay, notes } = bundle;

  if (overlay.locale !== locale) {
    errors.push(
      `${prefix} overlay.locale mismatch: expected "${locale}", got "${overlay.locale}"`
    );
  }

  const { sectionIds, questions } = collectCanonicalItems(data.sections);

  for (const sectionId of sectionIds) {
    if (isBlank(overlay.sections[sectionId]?.title)) {
      errors.push(`${prefix} Missing or empty section translation: "${sectionId}"`);
    }
  }
  for (const sectionId of Object.keys(overlay.sections)) {
    if (!sectionIds.has(sectionId)) {
      errors.push(`${prefix} Extra/orphan section translation: "${sectionId}"`);
    }
  }

  for (const [questionId, question] of questions.entries()) {
    const entry = overlay.questions[questionId];
    if (!entry) {
      errors.push(`${prefix} Missing question translation: "${questionId}"`);
      continue;
    }

    if (isBlank(entry.title)) {
      errors.push(`${prefix} Missing or empty question title: "${questionId}"`);
    }
    if (isBlank(entry.description)) {
      errors.push(
        `${prefix} Missing or empty question description: "${questionId}"`
      );
    }

    if (!isBlank(question.tips)) {
      if (isBlank(entry.tips)) {
        errors.push(`${prefix} Missing or empty question tips: "${questionId}"`);
      }
    } else if (entry.tips !== undefined) {
      errors.push(
        `${prefix} Unexpected question tips on question without EN tips: "${questionId}"`
      );
    }

    validateSelectOptions(prefix, questionId, question, entry, errors);
  }
  for (const questionId of Object.keys(overlay.questions)) {
    if (!questions.has(questionId)) {
      errors.push(`${prefix} Extra/orphan question translation: "${questionId}"`);
    }
  }

  for (const noteId of notesMap.keys()) {
    if (isBlank(notes[noteId])) {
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

async function writeArtifact(
  relativeFile: string,
  content: string
): Promise<FileMetadata> {
  const fullPath = path.join(BUILD_DIR, relativeFile);
  await fs.ensureDir(path.dirname(fullPath));
  await fs.writeFile(fullPath, content);

  const stats = await fs.stat(fullPath);
  const hash = crypto.createHash("md5").update(content).digest("hex");

  console.log(
    `Created ${relativeFile} - Size: ${(stats.size / 1024).toFixed(2)} KB`
  );

  return {
    file: relativeFile,
    version: hash.substring(0, 10),
    size: stats.size,
  };
}

/**
 * Creates a replacer function that:
 * 1. Handles Map serialization
 * 2. Extracts explanatoryNotes to a separate map
 */
function createReplacer(notesMap: Map<string, string>) {
  return function (this: any, key: string, value: any) {
    if (key === "explanatoryNotes") {
      if (typeof value === "string" && this && this.id) {
        notesMap.set(this.id, value);
      }
      return undefined;
    }

    if (value instanceof Map) {
      const obj: Record<string, any> = {};
      for (const [k, v] of value) {
        if (typeof k === "string") {
          obj[k] = v;
        } else {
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

  await fs.emptyDir(BUILD_DIR);
  await fs.ensureDir(V2_DIR);

  const indexMetadata: Record<number, YearMetadata> = {};
  const v2IndexMetadata: Record<number, V2YearMetadata> = {};
  const availableYears: number[] = [];
  const allValidationErrors: string[] = [];

  for (const yearStr in years) {
    const yearNum = Number(yearStr) as AvailableYears;
    const data = years[yearNum];
    if (!data) continue;

    console.log(`Processing FY${yearNum}...`);

    const yearDirName = `FY${yearNum}`;
    const notesMap = new Map<string, string>();
    const replacer = createReplacer(notesMap);

    const dataJsonString = JSON.stringify(data, replacer, 2);
    const sortedNotes = Object.fromEntries([...notesMap.entries()].sort());
    const notesJsonString = JSON.stringify(sortedNotes, null, 2);

    const dataMeta = await writeArtifact(
      `${yearDirName}/index.json`,
      dataJsonString
    );
    const notesMeta = await writeArtifact(
      `${yearDirName}/notes.json`,
      notesJsonString
    );

    availableYears.push(yearNum);

    const baseYearMetadata: YearMetadata = {
      id: yearDirName,
      year: yearNum,
      data: dataMeta,
      notes: notesMeta,
    };
    indexMetadata[yearNum] = baseYearMetadata;

    const yearLocaleEntries: Partial<
      Record<TranslationLocale, LocaleArtifacts>
    > = {};
    const configuredLocales = yearLocales[yearNum] ?? {};

    for (const locale of TRANSLATION_LOCALES) {
      const prefix = `[FY${yearNum}:${locale}]`;
      const bundle = configuredLocales[locale];
      if (!bundle) {
        allValidationErrors.push(`${prefix} Missing locale bundle in yearLocales`);
        continue;
      }

      const validationErrors = validateLocaleBundle(
        prefix,
        locale,
        data,
        notesMap,
        bundle
      );
      if (validationErrors.length > 0) {
        allValidationErrors.push(...validationErrors);
        continue;
      }

      const overlayJson = JSON.stringify(sortOverlay(bundle.overlay), null, 2);
      const localeNotesJson = JSON.stringify(
        Object.fromEntries(sortByKeyAscii(Object.entries(bundle.notes))),
        null,
        2
      );

      yearLocaleEntries[locale] = {
        overlay: await writeArtifact(
          `v2/${yearDirName}/i18n/${locale}.json`,
          overlayJson
        ),
        notes: await writeArtifact(
          `v2/${yearDirName}/notes.${locale}.json`,
          localeNotesJson
        ),
      };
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

  await fs.writeJson(
    path.join(BUILD_DIR, "index.json"),
    {
      availableYears: sortedAvailableYears,
      years: indexMetadata,
      generatedAt,
    },
    { spaces: 2 }
  );
  console.log("Created global index.json");

  await fs.writeJson(
    path.join(V2_DIR, "index.json"),
    {
      schemaVersion: 2,
      defaultLocale: "en",
      supportedLocales: [...SUPPORTED_LOCALES],
      availableYears: sortedAvailableYears,
      years: v2IndexMetadata,
      announcements,
      generatedAt,
    },
    { spaces: 2 }
  );
  console.log("Created v2/index.json");
  console.log("Build complete.");
}

build().catch((err) => {
  console.error("Build failed:", err);
  process.exit(1);
});
