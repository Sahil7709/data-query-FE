// Collection selector dropdown
interface Props {
  value: string;
  onChange: (value: string) => void;
}

const collections = ["customers", "products", "invoices"];

export default function CollectionSelect({ value, onChange }: Props) {
  return (
    <select
      className="border p-2 rounded"
      value={value}
      onChange={e => onChange(e.target.value)}
    >
      <option value="">Select Collection</option>
      {collections.map(col => (
        <option key={col} value={col}>
          {col}
        </option>
      ))}
    </select>
  );
}
