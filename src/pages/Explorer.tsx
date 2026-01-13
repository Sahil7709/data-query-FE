import { useState } from "react";
import CollectionSelect from "../components/CollectionSelect";
import FilterBuilder from "../components/FilterBuilder";
import DataTable from "../components/DataTable";
import { buildQueryDSL } from "../hooks/useQueryBuilder";
import { runQuery } from "../services/api";
import type { QueryResponse } from "../services/api";
import type { QueryCondition } from "../types/queryDSL";

export default function Explorer() {
  const [collection, setCollection] = useState("");
  const [filters, setFilters] = useState<QueryCondition[]>([]);
  const [data, setData] = useState<Record<string, unknown>[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState<{page: number; limit: number; total: number; pages: number} | null>(null);
  const [page, setPage] = useState(1);
  const [limit] = useState(10);

  const run = async (pageNum: number = 1) => {
    if (!collection) {
      setError("Please select a collection");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const dsl = buildQueryDSL({
        collection,
        filters,
        page: pageNum,
        limit
      });

      const res = await runQuery(dsl) as QueryResponse;
      setData(res.data || []);
      setPagination(res.pagination || null);
      setPage(pageNum);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Unknown error";
      setError(errorMessage);
      setData([]);
      setPagination(null);
    } finally {
      setLoading(false);
    }
  };

  const validFilters = filters.filter(f => f.field && f.value);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">📊 Data Explorer</h1>
          <p className="text-gray-600 mt-2">Query and analyze your MongoDB collections</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 space-y-4">
            <div className="bg-white p-4 rounded-lg shadow">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Collection</label>
              <CollectionSelect value={collection} onChange={setCollection} />
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white p-4 rounded-lg shadow">
              <FilterBuilder filters={filters} setFilters={setFilters} />
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          <button
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={() => run(1)}
            disabled={loading || !collection}
          >
            {loading ? "⏳ Running..." : "▶ Run Query"}
          </button>
          <button
            className="bg-gray-400 hover:bg-gray-500 text-white px-6 py-3 rounded-lg font-semibold transition"
            onClick={() => {
              setFilters([]);
              setData([]);
              setError(null);
              setPagination(null);
            }}
          >
            🔄 Reset
          </button>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-800 p-4 rounded-lg flex items-start gap-3">
            <span className="text-xl">⚠️</span>
            <div>
              <p className="font-semibold">Error</p>
              <p className="text-sm mt-1">{error}</p>
            </div>
          </div>
        )}

        {data.length > 0 && (
          <div className="bg-white p-4 rounded-lg shadow">
            <div className="mb-4 flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-600">
                  Results: <span className="font-semibold">{pagination?.total || data.length}</span> found
                  {validFilters.length > 0 && ` (${validFilters.length} filter${validFilters.length > 1 ? 's' : ''})`}
                </p>
              </div>
              {pagination && (
                <div className="text-sm text-gray-600">
                  Page <span className="font-semibold">{pagination.page}</span> of <span className="font-semibold">{pagination.pages}</span>
                </div>
              )}
            </div>
            <DataTable data={data} />
            {pagination && pagination.pages > 1 && (
              <div className="mt-4 flex justify-center gap-2">
                <button
                  className="px-4 py-2 border rounded disabled:opacity-50"
                  onClick={() => run(page - 1)}
                  disabled={page === 1 || loading}
                >
                  ← Previous
                </button>
                {Array.from({ length: pagination.pages }).map((_, i) => (
                  <button
                    key={i + 1}
                    className={`px-4 py-2 rounded ${
                      page === i + 1
                        ? "bg-blue-600 text-white"
                        : "border hover:bg-gray-100"
                    }`}
                    onClick={() => run(i + 1)}
                    disabled={loading}
                  >
                    {i + 1}
                  </button>
                ))}
                <button
                  className="px-4 py-2 border rounded disabled:opacity-50"
                  onClick={() => run(page + 1)}
                  disabled={page === pagination.pages || loading}
                >
                  Next →
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
