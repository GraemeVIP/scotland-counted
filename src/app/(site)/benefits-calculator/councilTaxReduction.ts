// Council Tax Reduction, 2026/27. Pure sums only: check.ts supplies the facts.
// Working age: SSI 2021/249. Pension age: SSI 2012/319. Both carry the amounts
// from SSI 2026/56, in force from 1 April 2026.
export const ctrRates = {
  // SSI 2021/249, sch. 1 para. 1
  young: 75.65,
  single: 95.55,
  couple: 150.15,
  // SSI 2012/319, sch. 1 para. 2
  pensionSingle: 256,
  pensionCouple: 383.35,
  child: 109.85,
  disabledChild: 84.46,
  severeChild: 33.99,
  carer: 48.15,
  disability: { single: 44.85, couple: 64 },
  enhanced: { single: 22, couple: 31.4 },
  // Limited capability for work, and for work related activity
  workRelated: 37.95,
  support: 50.35,
  // Bands E to H, reg. 14(5) and reg. 14A(5)
  bandLimit: { single: 321, family: 479 },
  // Weekly childcare limits for homes on Universal Credit, reg. 42(4)
  childcare: { one: 290, more: 497 },
  // The same limits without Universal Credit, reg. 38(4)
  childcareOutsideUC: { one: 175, more: 300 },
  savingsLimit: 16000,
} as const;
const bandShare: Record<string, number> = {
  E: 1.075,
  F: 1.125,
  G: 1.175,
  H: 1.225,
};
const pence = (n: number) => Math.round(n * 100 + 1e-7) / 100;
export const monthToWeek = (n: number) => pence((n * 12) / 52);

export type CtrLine = { label: string; amount: number };
export type CtrFacts = {
  /** The year's council tax after any discount, without water. */
  bill: number;
  band: string;
  /** Neither in a couple nor responsible for a child. */
  single: boolean;
  level: CtrLine[];
  income: CtrLine[];
};
const sum = (rows: CtrLine[]) =>
  pence(rows.reduce((total, row) => total + row.amount, 0));

export function reductionFor({ bill, band, single, level, income }: CtrFacts) {
  const limit = sum(level),
    counted = Math.max(0, sum(income));
  // 2 6/7 per cent of the weekly excess for each day, which is 20% a week.
  const afterTaper = (most: number, over: number) =>
    Math.max(0, pence(most - (Math.max(0, over) * 365) / 35));
  const main = afterTaper(bill, counted - limit);
  // Reg. 79(2): the part of the bill added to bands E to H in 2017.
  const share = bandShare[band];
  const bandMost = share ? pence(bill - bill / share) : 0;
  const bandLimit = single
    ? ctrRates.bandLimit.single
    : ctrRates.bandLimit.family;
  const relief = afterTaper(bandMost, counted - bandLimit);
  const byBand = relief > main;
  const over = Math.max(0, counted - (byBand ? bandLimit : limit));
  return {
    bill,
    level: limit,
    income: counted,
    yearly: byBand ? relief : main,
    byBand,
    bandMost,
    bandLimit,
    /** What the income over the level takes off, even when that's all of it. */
    taper: pence((over * 365) / 35),
    full: !byBand && main === bill && bill > 0,
    /** Weekly income at which the last penny of help runs out. */
    stopsAt: Math.max(
      pence(limit + (bill * 35) / 365),
      share ? pence(bandLimit + (bandMost * 35) / 365) : 0,
    ),
  };
}
