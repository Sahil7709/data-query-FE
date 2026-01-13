import type { QueryDSL, QueryCondition } from "../types/queryDSL";

interface BuildArgs {
  collection: string;
  filters: QueryCondition[];
  page: number;
  limit: number;
}

export function buildQueryDSL({
  collection,
  filters,
  page,
  limit
}: BuildArgs): QueryDSL {
  return {
    collection,
    where: filters,
    page,
    limit
  };
}
