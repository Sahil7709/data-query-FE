// Data table for displaying query results
interface Props {
  data: Record<string, unknown>[];
}

export default function DataTable({ data }: Props) {
  if (!data.length) {
    return (
      <div className="text-center py-8 text-gray-500">
        <p className="text-lg">📭 No data to display</p>
        <p className="text-sm mt-1">Run a query to see results</p>
      </div>
    );
  }

  const columns = Object.keys(data[0]).slice(0, 10); // Limit to 10 columns for readability
  const hasMoreColumns = Object.keys(data[0]).length > 10;

  const renderValue = (value: unknown) => {
    if (value === null || value === undefined) return "—";
    if (typeof value === "object") return JSON.stringify(value).slice(0, 50);
    if (typeof value === "boolean") return value ? "✓" : "✗";
    const str = String(value);
    return str.length > 100 ? str.slice(0, 100) + "..." : str;
  };

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200">
      <table className="w-full text-sm">
        <thead className="bg-gray-100 border-b">
          <tr>
            {columns.map(col => (
              <th key={col} className="px-4 py-3 text-left font-semibold text-gray-700">
                {col}
              </th>
            ))}
            {hasMoreColumns && (
              <th className="px-4 py-3 text-left font-semibold text-gray-700 text-xs">...</th>
            )}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"} title={JSON.stringify(row)}>
              {columns.map(col => (
                <td key={col} className="px-4 py-2 text-gray-800">
                  {renderValue(row[col])}
                </td>
              ))}
              {hasMoreColumns && (
                <td className="px-4 py-2 text-gray-500">+</td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
