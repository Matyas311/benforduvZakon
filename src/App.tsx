import "./App.css";
import {
  benfordExpected,
  firstDigit,
  computeDigitStats,
} from "./logic/benford";
import { extractNumbers } from "./logic/csv";

function App() {
  const arr = [["a", "12"], ["b", "3,5"], ["c", ""], ["d", "abc"], ["e"]];
  return (
    <>
      <h1>Benford's law - city population</h1>
      <p>Benford ceka: {benfordExpected(1)}</p>
      <p>prvni cislo cisla 42345435 je {firstDigit(42345435)}</p>
      <p>{JSON.stringify(extractNumbers(arr, 1))}</p>
    </>
  );
}

export default App;
