import {
  FormBeNode,
  FormBeQuestion,
  FormBeSection,
  isFormBeSection,
} from "./schema";

export type InsertPosition =
  | { before: string }
  | { after: string }
  | { index: number };

interface NodeSlot<T extends FormBeNode = FormBeNode> {
  parent: FormBeNode[];
  index: number;
  node: T;
}

function isFormBeQuestion(node: FormBeNode): node is FormBeQuestion {
  return !isFormBeSection(node);
}

function isAnyNode(_node: FormBeNode): _node is FormBeNode {
  return true;
}

function findNodeSlot<T extends FormBeNode>(
  nodes: FormBeNode[],
  id: string,
  predicate: (node: FormBeNode) => node is T
): NodeSlot<T> | null {
  for (let i = 0; i < nodes.length; i++) {
    const node = nodes[i];
    if (node.id === id && predicate(node)) {
      return { parent: nodes, index: i, node };
    }
    if (isFormBeSection(node)) {
      const nested = findNodeSlot(node.questions, id, predicate);
      if (nested) return nested;
    }
  }
  return null;
}

function updateNode<T extends FormBeNode>(
  sections: FormBeSection[],
  id: string,
  kind: "question" | "section",
  predicate: (node: FormBeNode) => node is T,
  updater: (node: T) => T | void
): void {
  const slot = findNodeSlot(sections, id, predicate);
  if (!slot) {
    throw new Error(`Form BE delta error: ${kind} "${id}" not found.`);
  }
  const replacement = updater(slot.node);
  if (replacement !== undefined) {
    slot.parent[slot.index] = replacement;
  }
}

export function updateQuestion(
  sections: FormBeSection[],
  questionId: string,
  updater: (question: FormBeQuestion) => FormBeQuestion | void
): void {
  updateNode(sections, questionId, "question", isFormBeQuestion, updater);
}

export function updateSection(
  sections: FormBeSection[],
  sectionId: string,
  updater: (section: FormBeSection) => FormBeSection | void
): void {
  updateNode(sections, sectionId, "section", isFormBeSection, updater);
}

export function insertIntoSection(
  sections: FormBeSection[],
  sectionId: string,
  node: FormBeNode,
  position?: InsertPosition
): void {
  const slot = findNodeSlot(sections, sectionId, isFormBeSection);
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
  const targetIndex = section.questions.findIndex(
    (item) => item.id === targetId
  );
  if (targetIndex === -1) {
    throw new Error(
      `Form BE delta error: target node "${targetId}" not found in section "${sectionId}".`
    );
  }

  const insertIndex = "before" in position ? targetIndex : targetIndex + 1;
  section.questions.splice(insertIndex, 0, node);
}

export function removeNode(sections: FormBeSection[], nodeId: string): void {
  const slot = findNodeSlot(sections, nodeId, isAnyNode);
  if (!slot) {
    throw new Error(`Form BE delta error: node "${nodeId}" not found.`);
  }
  slot.parent.splice(slot.index, 1);
}
