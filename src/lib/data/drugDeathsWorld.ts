import { europeRates } from "./drugDeathsPlan.ts";

/**
 * Drug poisoning deaths registered in 2024: NRS main tables, Table 12. This is the wider UK count, so
 * Scotland's 1,156 is higher than the 1,017 drug use deaths. Rates are per 100,000 people, adjusted for age.
 * Populations are ONS mid 2024 estimates, in millions.
 */
export const ukNations = [
  { name: "Scotland", deaths: 1156, rate: 21.6, people: 5.5 },
  { name: "Wales", deaths: 417, rate: 14.0, people: 3.2 },
  { name: "Northern Ireland", deaths: 251, rate: 13.5, people: 1.9 },
  { name: "England", deaths: 5129, rate: 9.1, people: 58.6 },
] as const;

/** Public Health Scotland, 2022/23: 43,400 people, 1.23% of those aged 15 to 64. */
export const scotlandOpioid = 12.3;

/**
 * Seven clues for each country, for testing against its drug death rate. Same order in every row:
 * people at risk of poverty (%), gap between rich and poor (Gini, 0 to 100), GDP per person (EU average = 100),
 * unemployment (%), adults aged 15 to 34 who used cocaine in the last year (%), people with an opioid problem per
 * 1,000 aged 15 to 64 (middle of the official range), and people on opioid medicine for every 100 with an opioid problem.
 * The first four are Eurostat's newest year. The last three are the European Drug Report 2026 annex tables 1a, 1d and 2a.
 * null means no figure was published. Estimates over 100 in the last column are held at 100.
 */
export const countryClues: Record<string, readonly (number | null)[]> = {
  Estonia: [19.5, 30.9, 81, 7.5, 4.6, null, null],
  Ireland: [13, 27.2, 219, 4.7, 5, 6.35, 50],
  Norway: [11.3, 23.7, 153, 4.5, 5.6, 3.1, 76],
  Finland: [13.4, 27.1, 102, 9.7, 3.1, 7.8, 37],
  Latvia: [22, 35.6, 70, 6.9, 2.2, 5.85, 10],
  Slovenia: [14.3, 24.6, 91, 3.9, 2, 3.35, 64],
  Sweden: [15.6, 28.6, 111, 8.8, 2.8, null, null],
  Lithuania: [22.6, 35.5, 87, 6.9, 0.8, 4.6, 11],
  Austria: [15.9, 27.4, 118, 5.7, 2.2, 6.1, 57],
  Spain: [19.5, 30.8, 93, 10.5, 3.1, 1.65, 100],
  Denmark: [11.8, 28.2, 128, 6.4, 4.2, 6.8, 24],
  Germany: [16.1, 30.1, 117, 3.8, 2.2, 1.65, 92],
  Greece: [19.6, 31.6, 71, 8.9, 0.6, 1, 100],
  Croatia: [19.5, 28.5, 79, 4.9, 3.9, 3.25, 55],
  Malta: [16.9, 29.2, 108, 2.9, 0.1, 4.1, 52],
  Netherlands: [13.4, 25.9, 131, 3.9, 5.3, 1.15, 26],
  Luxembourg: [14.8, 30.5, 242, 6.5, 0.9, 3.3, 78],
  Belgium: [10.9, 23.4, 114, 6.2, 2.2, null, null],
  France: [16.3, 30.4, 96, 7.7, 4.4, 5.95, 68],
  Portugal: [15.4, 30.9, 82, 6, 0.5, 4.35, 52],
  Poland: [13.2, 24.9, 80, 3.1, 0.5, 0.55, 33],
  Bulgaria: [21.2, 37.7, 70, 3.5, 2.2, null, null],
  Cyprus: [14.9, 31.2, 102, 4.4, 1.1, 1.5, 30],
  Slovakia: [12.2, 23, 75, 5.4, 1.1, 1, 17],
  Czechia: [9.6, 24, 92, 2.8, 0.9, 1.35, 58],
  "Türkiye": [23.4, 43.9, 67, 8.4, 0.1, 0.35, 17],
  Italy: [18.6, 31, 96, 6.1, 2.1, 3.45, 59],
  Hungary: [14, 29.5, 75, 4.4, 0.2, 0.45, 19],
  Romania: [18.4, 27.3, 79, 6.1, 1.3, 1.35, 10],
};

/** The year of each opioid estimate above. Some are old. */
export const opioidYear: Record<string, number> = { Ireland: 2022, Norway: 2013, Finland: 2022, Latvia: 2017, Slovenia: 2024, Lithuania: 2016, Austria: 2023, Spain: 2023, Denmark: 2016, Germany: 2023, Greece: 2024, Croatia: 2015, Malta: 2024, Netherlands: 2024, Luxembourg: 2024, France: 2023, Portugal: 2022, Poland: 2014, Cyprus: 2024, Slovakia: 2024, Czechia: 2024, "Türkiye": 2011, Italy: 2024, Hungary: 2010, Romania: 2020 };

export const clues = [
  { id: "poverty", label: "Poverty", axis: "People in poverty, out of every 100" },
  { id: "gap", label: "The gap between rich and poor", axis: "Gap between rich and poor (0 to 100)" },
  { id: "income", label: "How rich a country is", axis: "What each country makes per person (EU average is 100)" },
  { id: "jobs", label: "People out of work", axis: "People out of work, out of every 100" },
  { id: "cocaine", label: "Cocaine use", axis: "Young adults who used cocaine in the last year, out of every 100" },
  { id: "opioids", label: "Heroin and other opioids", axis: "People with an opioid problem, out of every 1,000" },
  { id: "medicine", label: "How many get medicine", axis: "People on opioid medicine, for every 100 with an opioid problem" },
] as const;

export type CluePoint = { country: string; x: number; y: number };

/** Every country that has both numbers. Scotland is left out because we are testing what explains it. */
export function cluePoints(index: number): CluePoint[] {
  return europeRates.flatMap(([country, y]) => {
    const x = countryClues[country]?.[index];
    return typeof x === "number" ? [{ country, x, y }] : [];
  });
}

const ranks = (values: number[]) => {
  const sorted = [...values].sort((a, b) => a - b);
  return values.map((v) => (sorted.indexOf(v) + sorted.lastIndexOf(v)) / 2);
};

/** Spearman's rank correlation: 0 means no link, 1 means the two always rise together. */
export function linkStrength(points: CluePoint[]): number {
  const a = ranks(points.map((p) => p.x));
  const b = ranks(points.map((p) => p.y));
  const mean = (points.length - 1) / 2;
  const sum = (f: (i: number) => number) => points.reduce((total, _, i) => total + f(i), 0);
  return sum((i) => (a[i] - mean) * (b[i] - mean)) / Math.sqrt(sum((i) => (a[i] - mean) ** 2) * sum((i) => (b[i] - mean) ** 2));
}
