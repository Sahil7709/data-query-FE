import axios from "axios";
import type { QueryDSL } from "../types/queryDSL";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  timeout: 10000
});

export interface QueryResponse {
  data: Record<string, unknown>[];
  pagination?: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
  message?: string;
  error?: string;
}

export const runQuery = async (dsl: QueryDSL): Promise<QueryResponse> => {
  try {
    if (!dsl.collection) {
      throw new Error("Collection must be selected");
    }

    const validFilters = dsl.where?.filter(f => f.field && f.value);
    const validatedDsl = {
      ...dsl,
      where: validFilters && validFilters.length > 0 ? validFilters : undefined
    };

    const response = await api.post<QueryResponse>("/query", validatedDsl);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const message = error.response?.data?.error || error.message;
      throw new Error(`Query failed: ${message}`);
    }
    throw error;
  }
};
