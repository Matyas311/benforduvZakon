import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
} from "recharts";

import type { DigitStat } from "../logic/benford";

type Props = { stats: DigitStat[] };

export default function BenfordChart({ stats }: Props) {
  const data = stats.map((s) => ({
    digit: s.digit,
    actual: Number((s.actual * 100).toFixed(2)),
    expected: Number((s.expected * 100).toFixed(2)),
  }));

  return (
    <ComposedChart width={640} height={360} data={data}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="digit" />
      <YAxis unit="%" />
      <Tooltip />
      <Legend />
      <Bar dataKey="actual" name="Reality" fill="#4f8ef7" />
      <Line
        dataKey="expected"
        name="Benford"
        stroke="#e5484d"
        strokeWidth={2}
      />
    </ComposedChart>
  );
}
