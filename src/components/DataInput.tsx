type Props = { onText: (text: string) => void };

export default function DataInput({ onText }: Props) {
  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    onText(text);
  };
  return <input type="file" accept=".csv" onChange={handleFile} />;
}
