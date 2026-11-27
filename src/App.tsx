import { useMemo, useState } from "react";
import DataInput from "./components/DataInput";
import ColumnPicker from "./components/ColumnPicker";
import BenfordChart from "./components/BenfordChart";
import { parseCsv, extractNumbers } from "./logic/csv";
import { computeDigitStats } from "./logic/benford";

import { Lightbulb } from "lucide-react";

function App() {
  const [text, setText] = useState("");
  const [col, setCol] = useState(13);

  const csv = useMemo(() => parseCsv(text), [text]);
  const stats = useMemo(
    () => computeDigitStats(extractNumbers(csv.rows, col)),
    [csv, col],
  );
  return (
    <main>
      <div className="headingRow">
        <h1>Benford's law</h1>
        <a
          href="https://en.wikipedia.org/wiki/Benford%27s_law"
          className="iconLink"
          target="_blank"
        >
          <Lightbulb size={28} />
        </a>
      </div>

      <DataInput onText={setText} />
      {csv.headers.length > 0 && (
        <>
          <ColumnPicker headers={csv.headers} value={col} onChange={setCol} />
          <BenfordChart stats={stats} />
        </>
      )}
    </main>
  );
}

export default App;
