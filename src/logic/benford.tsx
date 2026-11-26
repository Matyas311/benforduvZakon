export type DigitStat = {
  digit: number;
  count: number;
  actual: number;
  expected: number;
};

export function benfordExpected(d: number): number {
  return Math.log10(1 + 1 / d);
}

export function firstDigit(n: number): number | null {
  const text = String(Math.abs(n));
  for (const ch of text) {
    if (ch >= "1" && ch <= "9") {
      return Number(ch);
    }
  }
  return null;
}

export function computeDigitStats(values: number[]): DigitStat[] {
  const counts = new Array(10).fill(0);
  let total = 0;

  for (const v of values) {
    const d = firstDigit(v);
    if (d !== null) {
      counts[d]++;
      total++;
    }
  }
  const stats: DigitStat[] = [];
  for (let digit = 1; digit <= 9; digit++) {
    stats.push({
      digit,
      count: counts[digit],
      actual: total ? counts[digit] / total : 0,
      expected: benfordExpected(digit),
    });
  }
  return stats;
}
