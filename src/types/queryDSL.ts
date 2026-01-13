export type Operator =
  | "eq"
  | "ne"
  | "gt"
  | "gte"
  | "lt"
  | "lte"
  | "contains";

export interface QueryCondition {
  field: string;
  op: Operator;
  value: string | number | boolean;
}

export interface QueryDSL {
  collection: string;
  where?: QueryCondition[];
  page?: number;
  limit?: number;
}
