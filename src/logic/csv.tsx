export type ParsedCsv = {
  headers: string[];
  rows: string[][];
};

function detectDelimiter(line: string): string {
  if (line.includes(";")) return ";";
  if (line.includes("\t")) return "\t";
  return ",";
}

export function parseCsv(text: string): ParsedCsv {
  const lines = text.split(/\r?\n/).filter((line) => line.trim() !== "");
  if (lines.length === 0) return { headers: [], rows: [] };

  const delim = detectDelimiter(lines[0]);
  const table = lines.map((line) => line.split(delim).map((s) => s.trim()));

  return { headers: table[0], rows: table.slice(1) };
}

export function extractNumbers(rows: string[][], colIndex: number): number[] {
  const numbers: number[] = [];

  for (const row of rows) {
    const text = (row[colIndex] ?? "").replace(/\s/g, "").replace(",", ".");
    if (text === "") continue;

    const n = Number(text);
    if (!Number.isNaN(n)) numbers.push(n);
  }

  return numbers;
}
