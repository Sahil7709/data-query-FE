import type { QueryCondition, Operator } from "../types/queryDSL";

interface Props {
  filters: QueryCondition[];
  setFilters: React.Dispatch<React.SetStateAction<QueryCondition[]>>;
}

const operators: Operator[] = [
  "eq", "ne", "gt", "gte", "lt", "lte", "contains"
];

export default function FilterBuilder({ filters, setFilters }: Props) {
  const addFilter = () => {
    setFilters([
      ...filters,
      { field: "", op: "eq", value: "" }
    ]);
  };

  const removeFilter = (index: number) => {
    setFilters(filters.filter((_, i) => i !== index));
  };

  const update = (
    index: number,
    key: keyof QueryCondition,
    value: unknown
  ) => {
    const updated = [...filters];
    updated[index] = { ...updated[index], [key]: value };
    setFilters(updated);
  };

  const isFilterValid = (f: QueryCondition) => f.field && f.value;

  return (
    <div className="space-y-3 p-4 bg-gray-50 rounded">
      <h3 className="font-semibold text-gray-700">Filters</h3>
      {filters.map((f, i) => (
        <div key={i} className="flex gap-2 items-center bg-white p-2 rounded border">
          <input
            placeholder="Field name"
            className="flex-1 border p-2 rounded"
            value={f.field}
            onChange={e => update(i, "field", e.target.value)}
          />
          <select
            className="border p-2 rounded"
            value={f.op}
            onChange={e => update(i, "op", e.target.value as Operator)}
          >
            {operators.map(op => (
              <option key={op} value={op}>
                {op}
              </option>
            ))}
          </select>
          <input
            placeholder="Value"
            className="flex-1 border p-2 rounded"
            value={String(f.value)}
            onChange={e => update(i, "value", e.target.value)}
          />
          {!isFilterValid(f) && (
            <span className="text-red-500 text-sm">Invalid</span>
          )}
          <button
            className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded transition"
            onClick={() => removeFilter(i)}
            title="Remove filter"
          >
            ✕
          </button>
        </div>
      ))}

      <button
        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition"
        onClick={addFilter}
      >
        + Add Filter
      </button>
    </div>
  );
}
