import crypto from "crypto";
import { Announcement } from "@/types/announcement";
import { Calculation } from "@/types/calculation";
import { FinancialYear, Question, Section } from "@/types/financial-year";
import { Limit } from "@/types/input-type";
import {
  QuestionTranslation,
  SUPPORTED_LOCALES,
  SupportedLocale,
  TranslationLocale,
  YearLocaleBundle,
  YearLocaleOverlay,
} from "@/types/locale";
import { VisibilityCondition } from "@/types/visibility-condition";

const TRANSLATION_LOCALES: readonly TranslationLocale[] =
  SUPPORTED_LOCALES.filter(
    (locale): locale is TranslationLocale => locale !== "en"
  );
const TRANSLATION_LOCALE_SET = new Set<string>(TRANSLATION_LOCALES);

export interface CatalogInput {
  years: Record<number, FinancialYear | undefined>;
  yearLocales: Record<
    number,
    Partial<Record<TranslationLocale, YearLocaleBundle>> | undefined
  >;
  announcements: Announcement[];
}

export interface CompileOptions {
  generatedAt?: string;
}

export type ValidationErrorCode =
  | "YEAR_KEY_MISMATCH"
  | "INVALID_YEAR_DATES"
  | "ORPHAN_YEAR_LOCALE"
  | "DUPLICATE_ID"
  | "BLANK_FIELD"
  | "DANGLING_REFERENCE"
  | "INVALID_SELECT_OPTION"
  | "CALCULATION_CYCLE"
  | "MISSING_LOCALE_BUNDLE"
  | "LOCALE_MISMATCH"
  | "MISSING_TRANSLATION"
  | "UNEXPECTED_TRANSLATION"
  | "ORPHAN_TRANSLATION"
  | "DUPLICATE_ANNOUNCEMENT_ID"
  | "INVALID_ANNOUNCEMENT_DATES";

export interface ValidationError {
  code: ValidationErrorCode;
  scope: string;
  message: string;
}

export interface FileMetadata {
  file: string;
  version: string;
  size: number;
}

export interface YearMetadata {
  id: string;
  year: number;
  data: FileMetadata;
  notes: FileMetadata;
}

export interface LocaleArtifacts {
  overlay: FileMetadata;
  notes: FileMetadata;
}

export interface V2YearMetadata extends YearMetadata {
  locales: Partial<Record<TranslationLocale, LocaleArtifacts>>;
}

export interface V1Index {
  availableYears: number[];
  years: Record<number, YearMetadata>;
  generatedAt: string;
}

export interface V2Index {
  schemaVersion: 2;
  defaultLocale: "en";
  supportedLocales: SupportedLocale[];
  availableYears: number[];
  years: Record<number, V2YearMetadata>;
  announcements: Announcement[];
  generatedAt: string;
}

export type CompileResult =
  | {
      ok: true;
      files: Record<string, string>;
      v1Index: V1Index;
      v2Index: V2Index;
    }
  | {
      ok: false;
      errors: ValidationError[];
    };

interface CanonicalYearIndex {
  sectionIds: Set<string>;
  questions: Map<string, Question>;
  notes: Map<string, string>;
  allIds: Set<string>;
  calculationIds: Set<string>;
}

function isSection(item: Question | Section): item is Section {
  return "questions" in item;
}

function isBlank(value?: string): boolean {
  return !value?.trim();
}

function isValidDate(value: Date): boolean {
  return value instanceof Date && !Number.isNaN(value.getTime());
}

function isValidIsoTimestamp(value: string): boolean {
  return !isBlank(value) && !Number.isNaN(Date.parse(value));
}

function sortByKeyAscii<T>(entries: [string, T][]): [string, T][] {
  return entries.sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
}

function sortRecordByKeyAscii<T>(record: Record<string, T>): Record<string, T> {
  return Object.fromEntries(sortByKeyAscii(Object.entries(record)));
}

function computeFileMetadata(
  relativeFile: string,
  content: string
): FileMetadata {
  const hash = crypto.createHash("md5").update(content).digest("hex");
  return {
    file: relativeFile,
    version: hash.substring(0, 10),
    size: Buffer.byteLength(content, "utf8"),
  };
}

function pushError(
  errors: ValidationError[],
  code: ValidationErrorCode,
  scope: string,
  message: string
): void {
  errors.push({ code, scope, message });
}

function collectAndValidateCanonicalYear(
  scope: string,
  data: FinancialYear,
  errors: ValidationError[]
): CanonicalYearIndex {
  const sectionIds = new Set<string>();
  const questions = new Map<string, Question>();
  const notes = new Map<string, string>();
  const allIds = new Set<string>();
  const calculationIds = new Set<string>();

  if (
    !isValidDate(data.startDate) ||
    !isValidDate(data.endDate) ||
    data.startDate >= data.endDate
  ) {
    pushError(
      errors,
      "INVALID_YEAR_DATES",
      scope,
      "Invalid assessment period: startDate must be before endDate"
    );
  }

  if (
    !isValidDate(data.startFilingDate) ||
    !isValidDate(data.endFilingDate) ||
    data.startFilingDate >= data.endFilingDate
  ) {
    pushError(
      errors,
      "INVALID_YEAR_DATES",
      scope,
      "Invalid filing period: startFilingDate must be before endFilingDate"
    );
  }

  const registerId = (id: string, kind: string) => {
    if (isBlank(id)) {
      pushError(errors, "BLANK_FIELD", scope, `Blank ${kind} id`);
      return false;
    }
    if (allIds.has(id)) {
      pushError(
        errors,
        "DUPLICATE_ID",
        scope,
        `Duplicate ${kind} id: "${id}"`
      );
      return false;
    }
    allIds.add(id);
    return true;
  };

  const walk = (items: (Question | Section)[]) => {
    for (const item of items) {
      if (isSection(item)) {
        if (registerId(item.id, "section")) {
          sectionIds.add(item.id);
        }
        if (isBlank(item.title)) {
          pushError(
            errors,
            "BLANK_FIELD",
            scope,
            `Blank section title: "${item.id}"`
          );
        }
        walk(item.questions);
        continue;
      }

      if (registerId(item.id, "question")) {
        questions.set(item.id, item);
      }
      if (isBlank(item.title)) {
        pushError(
          errors,
          "BLANK_FIELD",
          scope,
          `Blank question title: "${item.id}"`
        );
      }
      if (isBlank(item.description)) {
        pushError(
          errors,
          "BLANK_FIELD",
          scope,
          `Blank question description: "${item.id}"`
        );
      }
      if (item.tips !== undefined && isBlank(item.tips)) {
        pushError(
          errors,
          "BLANK_FIELD",
          scope,
          `Blank question tips: "${item.id}"`
        );
      }
      if (item.explanatoryNotes !== undefined) {
        if (isBlank(item.explanatoryNotes)) {
          pushError(
            errors,
            "BLANK_FIELD",
            scope,
            `Blank explanatoryNotes: "${item.id}"`
          );
        } else if (!notes.has(item.id)) {
          notes.set(item.id, item.explanatoryNotes);
        }
      }
      if (item.inputType.type !== "select") continue;

      if (item.inputType.options.length === 0) {
        pushError(
          errors,
          "BLANK_FIELD",
          scope,
          `Select question has no options: "${item.id}"`
        );
      }
      const optionValues = new Set<string>();
      for (const opt of item.inputType.options) {
        if (isBlank(opt.value)) {
          pushError(
            errors,
            "BLANK_FIELD",
            scope,
            `Blank select option value on question "${item.id}"`
          );
        } else if (optionValues.has(opt.value)) {
          pushError(
            errors,
            "DUPLICATE_ID",
            scope,
            `Duplicate select option value "${opt.value}" on question "${item.id}"`
          );
        } else {
          optionValues.add(opt.value);
        }
        if (isBlank(opt.title)) {
          pushError(
            errors,
            "BLANK_FIELD",
            scope,
            `Blank select option title for "${opt.value}" on question "${item.id}"`
          );
        }
      }
    }
  };

  walk(data.sections);

  for (const calcId of data.calculations.keys()) {
    if (registerId(calcId, "calculation")) {
      calculationIds.add(calcId);
    }
  }

  return { sectionIds, questions, notes, allIds, calculationIds };
}

function getCalculationRefs(calc: Calculation): string[] {
  switch (calc.type) {
    case "sum":
      return calc.idList;
    case "minus":
      return [calc.id1, calc.id2];
    case "multiply":
    case "tiered-tax":
      return [calc.id1];
  }
}

function validateReferencesAndCycles(
  scope: string,
  data: FinancialYear,
  index: CanonicalYearIndex,
  errors: ValidationError[]
): void {
  const { allIds, questions, calculationIds } = index;

  const checkCalculation = (owner: string, calc: Calculation) => {
    for (const refId of getCalculationRefs(calc)) {
      if (!allIds.has(refId)) {
        pushError(
          errors,
          "DANGLING_REFERENCE",
          scope,
          `${owner} references unknown id "${refId}"`
        );
      }
    }
  };

  const checkLimit = (owner: string, limit?: Limit) => {
    if (!limit) return;
    if (limit.type === "item-limit") {
      if (!allIds.has(limit.id)) {
        pushError(
          errors,
          "DANGLING_REFERENCE",
          scope,
          `${owner} references unknown limit id "${limit.id}"`
        );
      }
    } else if (limit.type === "calculation-limit") {
      checkCalculation(owner, limit.calculation);
    }
  };

  const checkCondition = (owner: string, condition?: VisibilityCondition) => {
    if (!condition) return;
    if (condition.type === "and" || condition.type === "or") {
      for (const child of condition.conditions) {
        checkCondition(owner, child);
      }
      return;
    }

    if (!allIds.has(condition.dependsOn)) {
      pushError(
        errors,
        "DANGLING_REFERENCE",
        scope,
        `${owner} visibilityCondition dependsOn unknown id "${condition.dependsOn}"`
      );
      return;
    }

    if (condition.type !== "string") return;

    const target = questions.get(condition.dependsOn);
    if (!target || target.inputType.type !== "select") return;

    const validOptions = new Set(
      target.inputType.options.map((opt) => opt.value)
    );
    if (!validOptions.has(condition.value)) {
      pushError(
        errors,
        "INVALID_SELECT_OPTION",
        scope,
        `${owner} visibilityCondition checks invalid option "${condition.value}" on select question "${condition.dependsOn}"`
      );
    }
  };

  const walkRefs = (items: (Question | Section)[]) => {
    for (const item of items) {
      checkCondition(item.id, item.visibilityCondition);
      if (isSection(item)) {
        checkLimit(`${item.id}.sectionLimit`, item.sectionLimit);
        walkRefs(item.questions);
        continue;
      }
      if (item.inputType.type === "number") {
        checkLimit(`${item.id}.totalLimit`, item.inputType.totalLimit);
      }
    }
  };

  walkRefs(data.sections);

  for (const [calcId, calc] of data.calculations.entries()) {
    checkCalculation(`calculation:${calcId}`, calc);
  }

  const state = new Map<string, "visiting" | "visited">();
  const stack: string[] = [];

  const visit = (calcId: string) => {
    state.set(calcId, "visiting");
    stack.push(calcId);

    for (const dep of getCalculationRefs(data.calculations.get(calcId)!)) {
      if (!calculationIds.has(dep)) continue;
      const depState = state.get(dep);
      if (depState === "visiting") {
        const cycleStart = stack.indexOf(dep);
        const cyclePath = [...stack.slice(cycleStart), dep].join(" -> ");
        pushError(
          errors,
          "CALCULATION_CYCLE",
          scope,
          `Circular calculation dependency: ${cyclePath}`
        );
      } else if (depState === undefined) {
        visit(dep);
      }
    }

    stack.pop();
    state.set(calcId, "visited");
  };

  for (const calcId of calculationIds) {
    if (state.get(calcId) === undefined) {
      visit(calcId);
    }
  }
}

function validateSelectOptions(
  scope: string,
  questionId: string,
  question: Question,
  entry: QuestionTranslation,
  errors: ValidationError[]
): void {
  if (question.inputType.type !== "select") {
    if (entry.options !== undefined) {
      pushError(
        errors,
        "UNEXPECTED_TRANSLATION",
        scope,
        `Unexpected select options on non-select question: "${questionId}"`
      );
    }
    return;
  }

  if (!entry.options) {
    pushError(
      errors,
      "MISSING_TRANSLATION",
      scope,
      `Missing select options map for question: "${questionId}"`
    );
    return;
  }

  const expectedValues = new Set(
    question.inputType.options.map((opt) => opt.value)
  );
  for (const optValue of expectedValues) {
    if (isBlank(entry.options[optValue])) {
      pushError(
        errors,
        "MISSING_TRANSLATION",
        scope,
        `Missing or empty select option "${optValue}" for question "${questionId}"`
      );
    }
  }
  for (const optValue of Object.keys(entry.options)) {
    if (!expectedValues.has(optValue)) {
      pushError(
        errors,
        "ORPHAN_TRANSLATION",
        scope,
        `Extra/orphan select option "${optValue}" for question "${questionId}"`
      );
    }
  }
}

function validateLocaleBundle(
  scope: string,
  locale: TranslationLocale,
  index: CanonicalYearIndex,
  bundle: YearLocaleBundle,
  errors: ValidationError[]
): void {
  const { overlay, notes } = bundle;
  const { sectionIds, questions, notes: canonicalNotes } = index;

  if (overlay.locale !== locale) {
    pushError(
      errors,
      "LOCALE_MISMATCH",
      scope,
      `overlay.locale mismatch: expected "${locale}", got "${overlay.locale}"`
    );
  }

  for (const sectionId of sectionIds) {
    if (isBlank(overlay.sections[sectionId]?.title)) {
      pushError(
        errors,
        "MISSING_TRANSLATION",
        scope,
        `Missing or empty section translation: "${sectionId}"`
      );
    }
  }
  for (const sectionId of Object.keys(overlay.sections)) {
    if (!sectionIds.has(sectionId)) {
      pushError(
        errors,
        "ORPHAN_TRANSLATION",
        scope,
        `Extra/orphan section translation: "${sectionId}"`
      );
    }
  }

  for (const [questionId, question] of questions.entries()) {
    const entry = overlay.questions[questionId];
    if (!entry) {
      pushError(
        errors,
        "MISSING_TRANSLATION",
        scope,
        `Missing question translation: "${questionId}"`
      );
      continue;
    }

    if (isBlank(entry.title)) {
      pushError(
        errors,
        "MISSING_TRANSLATION",
        scope,
        `Missing or empty question title: "${questionId}"`
      );
    }
    if (isBlank(entry.description)) {
      pushError(
        errors,
        "MISSING_TRANSLATION",
        scope,
        `Missing or empty question description: "${questionId}"`
      );
    }

    if (!isBlank(question.tips)) {
      if (isBlank(entry.tips)) {
        pushError(
          errors,
          "MISSING_TRANSLATION",
          scope,
          `Missing or empty question tips: "${questionId}"`
        );
      }
    } else if (entry.tips !== undefined) {
      pushError(
        errors,
        "UNEXPECTED_TRANSLATION",
        scope,
        `Unexpected question tips on question without EN tips: "${questionId}"`
      );
    }

    validateSelectOptions(scope, questionId, question, entry, errors);
  }
  for (const questionId of Object.keys(overlay.questions)) {
    if (!questions.has(questionId)) {
      pushError(
        errors,
        "ORPHAN_TRANSLATION",
        scope,
        `Extra/orphan question translation: "${questionId}"`
      );
    }
  }

  for (const noteId of canonicalNotes.keys()) {
    if (isBlank(notes[noteId])) {
      pushError(
        errors,
        "MISSING_TRANSLATION",
        scope,
        `Missing or empty explanatory note: "${noteId}"`
      );
    }
  }
  for (const noteId of Object.keys(notes)) {
    if (!canonicalNotes.has(noteId)) {
      pushError(
        errors,
        "ORPHAN_TRANSLATION",
        scope,
        `Extra/orphan explanatory note: "${noteId}"`
      );
    }
  }
}

function validateAnnouncements(
  announcements: Announcement[],
  errors: ValidationError[]
): void {
  const scope = "announcements";
  const seenIds = new Set<string>();

  for (const announcement of announcements) {
    const label = isBlank(announcement.id) ? "(unnamed)" : announcement.id;

    if (isBlank(announcement.id)) {
      pushError(errors, "BLANK_FIELD", scope, "Announcement has blank id");
    } else if (seenIds.has(announcement.id)) {
      pushError(
        errors,
        "DUPLICATE_ANNOUNCEMENT_ID",
        scope,
        `Duplicate announcement id: "${announcement.id}"`
      );
    } else {
      seenIds.add(announcement.id);
    }

    if (isBlank(announcement.title)) {
      pushError(
        errors,
        "BLANK_FIELD",
        scope,
        `Blank announcement title: "${label}"`
      );
    }
    if (isBlank(announcement.body)) {
      pushError(
        errors,
        "BLANK_FIELD",
        scope,
        `Blank announcement body: "${label}"`
      );
    }
    if (
      announcement.actionLabel !== undefined &&
      isBlank(announcement.actionLabel)
    ) {
      pushError(
        errors,
        "BLANK_FIELD",
        scope,
        `Blank announcement actionLabel: "${label}"`
      );
    }

    let startsMs: number | undefined;
    let expiresMs: number | undefined;

    if (announcement.startsAt !== undefined) {
      if (!isValidIsoTimestamp(announcement.startsAt)) {
        pushError(
          errors,
          "INVALID_ANNOUNCEMENT_DATES",
          scope,
          `Invalid startsAt timestamp on announcement "${label}"`
        );
      } else {
        startsMs = Date.parse(announcement.startsAt);
      }
    }

    if (announcement.expiresAt !== undefined) {
      if (!isValidIsoTimestamp(announcement.expiresAt)) {
        pushError(
          errors,
          "INVALID_ANNOUNCEMENT_DATES",
          scope,
          `Invalid expiresAt timestamp on announcement "${label}"`
        );
      } else {
        expiresMs = Date.parse(announcement.expiresAt);
      }
    }

    if (
      startsMs !== undefined &&
      expiresMs !== undefined &&
      startsMs >= expiresMs
    ) {
      pushError(
        errors,
        "INVALID_ANNOUNCEMENT_DATES",
        scope,
        `Announcement "${label}" startsAt must be before expiresAt`
      );
    }

    const i18n = announcement.i18n ?? {};
    for (const locale of TRANSLATION_LOCALES) {
      const localeScope = `announcements:${locale}`;
      const translation = i18n[locale];
      if (!translation) {
        pushError(
          errors,
          "MISSING_TRANSLATION",
          localeScope,
          `Missing translation for announcement "${label}"`
        );
        continue;
      }
      if (isBlank(translation.title)) {
        pushError(
          errors,
          "MISSING_TRANSLATION",
          localeScope,
          `Missing or empty title for announcement "${label}"`
        );
      }
      if (isBlank(translation.body)) {
        pushError(
          errors,
          "MISSING_TRANSLATION",
          localeScope,
          `Missing or empty body for announcement "${label}"`
        );
      }
      if (!isBlank(announcement.actionLabel)) {
        if (isBlank(translation.actionLabel)) {
          pushError(
            errors,
            "MISSING_TRANSLATION",
            localeScope,
            `Missing or empty actionLabel for announcement "${label}"`
          );
        }
      } else if (translation.actionLabel !== undefined) {
        pushError(
          errors,
          "UNEXPECTED_TRANSLATION",
          localeScope,
          `Unexpected actionLabel on announcement without EN actionLabel: "${label}"`
        );
      }
    }

    for (const localeKey of Object.keys(i18n)) {
      if (!TRANSLATION_LOCALE_SET.has(localeKey)) {
        pushError(
          errors,
          "ORPHAN_TRANSLATION",
          scope,
          `Unsupported locale "${localeKey}" on announcement "${label}"`
        );
      }
    }
  }
}

function sortOverlay(overlay: YearLocaleOverlay): YearLocaleOverlay {
  const sortedSections = sortRecordByKeyAscii(overlay.sections);
  const sortedQuestions: Record<string, QuestionTranslation> =
    Object.fromEntries(
      sortByKeyAscii(Object.entries(overlay.questions)).map(([id, q]) => {
        const normalized: QuestionTranslation = {
          title: q.title,
          description: q.description,
        };
        if (q.tips !== undefined) {
          normalized.tips = q.tips;
        }
        if (q.options !== undefined) {
          normalized.options = sortRecordByKeyAscii(q.options);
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

type SerializedItem =
  | Omit<Question, "explanatoryNotes">
  | (Omit<Section, "questions"> & { questions: SerializedItem[] });

function stripNotesFromItems(items: (Question | Section)[]): SerializedItem[] {
  return items.map((item) => {
    if (isSection(item)) {
      return {
        ...item,
        questions: stripNotesFromItems(item.questions),
      };
    }
    const { explanatoryNotes: _omitted, ...rest } = item;
    return rest;
  });
}

function serializeFinancialYear(data: FinancialYear): Record<string, unknown> {
  return {
    ...data,
    sections: stripNotesFromItems(data.sections),
    calculations: Object.fromEntries(data.calculations),
  };
}

export function compileCatalog(
  catalog: CatalogInput,
  options: CompileOptions = {}
): CompileResult {
  const errors: ValidationError[] = [];
  const activeYears: Array<{
    yearNum: number;
    data: FinancialYear;
    index: CanonicalYearIndex;
  }> = [];
  const activeYearSet = new Set<number>();

  for (const [yearStr, data] of Object.entries(catalog.years)) {
    if (!data) continue;

    const yearNum = Number(yearStr);
    const scope = `FY${yearStr}`;

    if (
      !Number.isInteger(yearNum) ||
      String(yearNum) !== yearStr ||
      data.year !== yearNum
    ) {
      pushError(
        errors,
        "YEAR_KEY_MISMATCH",
        scope,
        `Registry key "${yearStr}" does not match FinancialYear.year (${data.year})`
      );
    }

    activeYearSet.add(yearNum);

    const index = collectAndValidateCanonicalYear(scope, data, errors);
    validateReferencesAndCycles(scope, data, index, errors);

    const configuredLocales = catalog.yearLocales[yearNum] ?? {};
    for (const locale of TRANSLATION_LOCALES) {
      const localeScope = `${scope}:${locale}`;
      const bundle = configuredLocales[locale];
      if (!bundle) {
        pushError(
          errors,
          "MISSING_LOCALE_BUNDLE",
          localeScope,
          "Missing locale bundle in yearLocales"
        );
        continue;
      }
      validateLocaleBundle(localeScope, locale, index, bundle, errors);
    }

    for (const localeKey of Object.keys(configuredLocales)) {
      if (!TRANSLATION_LOCALE_SET.has(localeKey)) {
        pushError(
          errors,
          "ORPHAN_TRANSLATION",
          scope,
          `Unsupported locale "${localeKey}" in yearLocales`
        );
      }
    }

    activeYears.push({ yearNum, data, index });
  }

  for (const [yearStr, locales] of Object.entries(catalog.yearLocales)) {
    if (!locales) continue;
    const yearNum = Number(yearStr);
    if (!activeYearSet.has(yearNum)) {
      pushError(
        errors,
        "ORPHAN_YEAR_LOCALE",
        `FY${yearStr}`,
        `yearLocales entry "${yearStr}" has no matching year in years`
      );
    }
  }

  validateAnnouncements(catalog.announcements, errors);

  if (errors.length > 0) {
    return { ok: false, errors };
  }

  const files: Record<string, string> = {};
  const indexMetadata: Record<number, YearMetadata> = {};
  const v2IndexMetadata: Record<number, V2YearMetadata> = {};
  const availableYears: number[] = [];

  const recordArtifact = (relativeFile: string, content: string) => {
    files[relativeFile] = content;
    return computeFileMetadata(relativeFile, content);
  };

  for (const { yearNum, data, index } of activeYears) {
    const yearDirName = `FY${yearNum}`;

    const dataJson = JSON.stringify(serializeFinancialYear(data), null, 2);
    const sortedNotes = Object.fromEntries(
      sortByKeyAscii([...index.notes.entries()])
    );
    const notesJson = JSON.stringify(sortedNotes, null, 2);

    const dataMeta = recordArtifact(`${yearDirName}/index.json`, dataJson);
    const notesMeta = recordArtifact(`${yearDirName}/notes.json`, notesJson);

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
    const configuredLocales = catalog.yearLocales[yearNum]!;

    for (const locale of TRANSLATION_LOCALES) {
      const bundle = configuredLocales[locale]!;
      const overlayJson = JSON.stringify(sortOverlay(bundle.overlay), null, 2);
      const localeNotesJson = JSON.stringify(
        sortRecordByKeyAscii(bundle.notes),
        null,
        2
      );

      yearLocaleEntries[locale] = {
        overlay: recordArtifact(
          `v2/${yearDirName}/i18n/${locale}.json`,
          overlayJson
        ),
        notes: recordArtifact(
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

  const sortedAvailableYears = availableYears.sort((a, b) => b - a);
  const generatedAt = options.generatedAt ?? new Date().toISOString();

  const v1Index: V1Index = {
    availableYears: sortedAvailableYears,
    years: indexMetadata,
    generatedAt,
  };

  const v2Index: V2Index = {
    schemaVersion: 2,
    defaultLocale: "en",
    supportedLocales: [...SUPPORTED_LOCALES],
    availableYears: sortedAvailableYears,
    years: v2IndexMetadata,
    announcements: catalog.announcements,
    generatedAt,
  };

  files["index.json"] = `${JSON.stringify(v1Index, null, 2)}\n`;
  files["v2/index.json"] = `${JSON.stringify(v2Index, null, 2)}\n`;

  return {
    ok: true,
    files,
    v1Index,
    v2Index,
  };
}
