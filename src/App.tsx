import "./App.css";
import {
  benfordExpected,
  firstDigit,
  computeDigitStats,
} from "./logic/benford";

function App() {
  const arr: number[] = [123, 4352345234, 433423, 5231231, 64354, 65];
  return (
    <>
      <h1>Benford's law - city population</h1>
      <p>Benford ceka: {benfordExpected(1)}</p>
      <p>prvni cislo cisla 42345435 je {firstDigit(42345435)}</p>
      <ul>
        {computeDigitStats(arr).map((s) => (
          <li key={s.digit}>
            {s.digit}: {(s.actual * 100).toFixed(1)} % (Benford:{" "}
            {(s.expected * 100).toFixed(1)} %)
          </li>
        ))}
      </ul>
    </>
  );
}

export default App;
