type EqualityOperator = "eq" | "neq";
type ComparisonOperator = EqualityOperator | "lte" | "gte";

interface BooleanCondition {
  type: "boolean";
  dependsOn: string;
  value: boolean;
  operator: EqualityOperator;
}

interface StringCondition {
  type: "string";
  dependsOn: string;
  value: string;
  operator: EqualityOperator;
}

interface NumberCondition {
  type: "number";
  dependsOn: string;
  value: number;
  operator: ComparisonOperator;
}

interface AndCondition {
  type: "and";
  conditions: VisibilityCondition[];
}

interface OrCondition {
  type: "or";
  conditions: VisibilityCondition[];
}

export type VisibilityCondition =
  | AndCondition
  | OrCondition
  | BooleanCondition
  | StringCondition
  | NumberCondition;
