import { Question, Section } from "@/types/financial-year";
import { QuestionTranslation, YearLocaleBundle } from "@/types/locale";

export type SectionNode = Question | Section;

export type InsertPosition =
  | { before: string }
  | { after: string }
  | { index: number };

interface NodeSlot<T extends SectionNode = SectionNode> {
  parent: SectionNode[];
  index: number;
  node: T;
}

function isSection(node: SectionNode): node is Section {
  return "questions" in node;
}

function isQuestion(node: SectionNode): node is Question {
  return !isSection(node);
}

function isAnyNode(_node: SectionNode): _node is SectionNode {
  return true;
}

function findNodeSlot<T extends SectionNode>(
  nodes: SectionNode[],
  id: string,
  predicate: (node: SectionNode) => node is T
): NodeSlot<T> | null {
  for (let i = 0; i < nodes.length; i++) {
    const node = nodes[i];
    if (node.id === id && predicate(node)) {
      return { parent: nodes, index: i, node };
    }
    if (isSection(node)) {
      const nested = findNodeSlot(node.questions, id, predicate);
      if (nested) return nested;
    }
  }
  return null;
}

export function updateQuestion(
  sections: Section[],
  questionId: string,
  updater: (question: Question) => Question | void
): void {
  const slot = findNodeSlot(sections, questionId, isQuestion);
  if (!slot) {
    throw new Error(`Form BE delta error: question "${questionId}" not found.`);
  }
  const replacement = updater(slot.node);
  if (replacement !== undefined) {
    slot.parent[slot.index] = replacement;
  }
}

export function updateSection(
  sections: Section[],
  sectionId: string,
  updater: (section: Section) => Section | void
): void {
  const slot = findNodeSlot(sections, sectionId, isSection);
  if (!slot) {
    throw new Error(`Form BE delta error: section "${sectionId}" not found.`);
  }
  const replacement = updater(slot.node);
  if (replacement !== undefined) {
    slot.parent[slot.index] = replacement;
  }
}

export function insertIntoSection(
  sections: Section[],
  sectionId: string,
  node: SectionNode,
  position?: InsertPosition
): void {
  const slot = findNodeSlot(sections, sectionId, isSection);
  if (!slot) {
    throw new Error(`Form BE delta error: section "${sectionId}" not found.`);
  }
  const section = slot.node;

  if (!position) {
    section.questions.push(node);
    return;
  }

  if ("index" in position) {
    const idx = Math.max(0, Math.min(position.index, section.questions.length));
    section.questions.splice(idx, 0, node);
    return;
  }

  const targetId = "before" in position ? position.before : position.after;
  const targetIndex = section.questions.findIndex((item) => item.id === targetId);
  if (targetIndex === -1) {
    throw new Error(
      `Form BE delta error: target node "${targetId}" not found in section "${sectionId}".`
    );
  }

  const insertIndex = "before" in position ? targetIndex : targetIndex + 1;
  section.questions.splice(insertIndex, 0, node);
}

export function removeNode(sections: Section[], nodeId: string): void {
  const slot = findNodeSlot(sections, nodeId, isAnyNode);
  if (!slot) {
    throw new Error(`Form BE delta error: node "${nodeId}" not found.`);
  }
  slot.parent.splice(slot.index, 1);
}

export function updateLocaleQuestion(
  bundle: YearLocaleBundle,
  questionId: string,
  updater: (translation: QuestionTranslation) => QuestionTranslation | void
): void {
  const existing = bundle.overlay.questions[questionId];
  if (!existing) {
    throw new Error(
      `Form BE delta error: locale question "${questionId}" not found in locale "${bundle.overlay.locale}".`
    );
  }
  const replacement = updater(existing);
  if (replacement !== undefined) {
    bundle.overlay.questions[questionId] = replacement;
  }
}

export function removeLocaleQuestion(
  bundle: YearLocaleBundle,
  questionId: string
): void {
  if (!(questionId in bundle.overlay.questions)) {
    throw new Error(
      `Form BE delta error: locale question "${questionId}" not found in locale "${bundle.overlay.locale}".`
    );
  }
  delete bundle.overlay.questions[questionId];
  delete bundle.notes[questionId];
}
