type Props = {
  headers: string[];
  value: number;
  onChange: (i: number) => void;
};

export default function ColumnPicker({ headers, value, onChange }: Props) {
  return (
    <label>
      Column:{" "}
      <select value={value} onChange={(e) => onChange(Number(e.target.value))}>
        {headers.map((h, i) => (
          <option key={i} value={i}>
            {h}
          </option>
        ))}
      </select>
    </label>
  );
}
