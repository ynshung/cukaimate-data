import { Question, Section } from "@/types/financial-year";
import {
  QuestionTranslation,
  SectionTranslation,
  TRANSLATION_LOCALES,
  TranslationLocale,
  YearLocaleBundle,
} from "@/types/locale";

export interface LocalizedQuestionContent extends QuestionTranslation {
  explanatoryNotes?: string;
}

export interface FormBeQuestion extends Question {
  i18n: Record<TranslationLocale, LocalizedQuestionContent>;
}

export interface FormBeSection extends Omit<Section, "questions"> {
  questions: FormBeNode[];
  i18n: Record<TranslationLocale, SectionTranslation>;
}

export type FormBeNode = FormBeQuestion | FormBeSection;

export function isFormBeSection(node: FormBeNode): node is FormBeSection {
  return "questions" in node;
}

function createEmptyLocales(): Record<TranslationLocale, YearLocaleBundle> {
  return Object.fromEntries(
    TRANSLATION_LOCALES.map((locale) => [
      locale,
      {
        overlay: {
          locale,
          sections: {},
          questions: {},
        },
        notes: {},
      },
    ])
  ) as Record<TranslationLocale, YearLocaleBundle>;
}

export function projectFormBeSections(sections: FormBeSection[]): {
  sections: Section[];
  locales: Record<TranslationLocale, YearLocaleBundle>;
} {
  const locales = createEmptyLocales();

  const projectSection = (section: FormBeSection): Section => {
    for (const locale of TRANSLATION_LOCALES) {
      locales[locale].overlay.sections[section.id] = {
        ...section.i18n[locale],
      };
    }
    const { i18n: _omitted, ...rest } = section;
    return {
      ...rest,
      questions: section.questions.map(projectNode),
    };
  };

  const projectNode = (node: FormBeNode): Question | Section => {
    if (isFormBeSection(node)) {
      return projectSection(node);
    }

    for (const locale of TRANSLATION_LOCALES) {
      const { explanatoryNotes, ...translation } = node.i18n[locale];
      locales[locale].overlay.questions[node.id] = translation;
      if (explanatoryNotes !== undefined) {
        locales[locale].notes[node.id] = explanatoryNotes;
      }
    }

    const { i18n: _omitted, ...question } = node;
    return question;
  };

  return {
    sections: sections.map(projectSection),
    locales,
  };
}
