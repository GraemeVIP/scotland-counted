/**
 * Scottish Index of Multiple Deprivation (SIMD) rank helpers.
 *
 * Scotland is divided into 6,976 small areas called data zones.
 * Rank 1 is the most deprived data zone in Scotland; rank 6,976 is the least
 * deprived. Decile 1 is the most deprived 10%; Quintile 1 is the most
 * deprived 20%.
 *
 * Every score comes from the Scottish Government's own lookup files, built into
 * public/data/simd by scripts/build-simd.py. That script says how to bring in a
 * new edition.
 */

export const SIMD_EDITION = "2020v2";
export const SIMD_TOTAL_DATA_ZONES = 6_976;
/** S01006506 is the first 2011 data zone; the codes run on without a gap. */
const FIRST_ZONE_CODE = 1_006_506;

/** The first data zone number in each council, in code order. */
const COUNCIL_STARTS: [number, string][] = [
  [0, "S12000033"], [283, "S12000034"], [623, "S12000041"], [778, "S12000035"],
  [903, "S12000005"], [975, "S12000006"], [1176, "S12000042"], [1364, "S12000008"],
  [1527, "S12000045"], [1657, "S12000010"], [1789, "S12000011"], [1911, "S12000036"],
  [2508, "S12000013"], [2544, "S12000014"], [2758, "S12000047"], [3252, "S12000049"],
  [3998, "S12000017"], [4310, "S12000018"], [4424, "S12000019"], [4539, "S12000020"],
  [4665, "S12000021"], [4851, "S12000050"], [5298, "S12000023"], [5327, "S12000048"],
  [5513, "S12000038"], [5738, "S12000026"], [5881, "S12000027"], [5911, "S12000028"],
  [6064, "S12000029"], [6495, "S12000030"], [6616, "S12000039"], [6737, "S12000040"],
];

export type SimdSummary = {
  rank: number;
  total: number;
  /** 5% bands, 1 to 20. */
  vigintile: number;
  decile: number;
  quintile: number;
};

/** Which of `parts` equal bands a rank falls in, 1 being the most deprived. */
export function band(rank: number, parts: number): number {
  return Math.min(parts, Math.max(1, Math.ceil((rank / SIMD_TOTAL_DATA_ZONES) * parts)));
}

export function simdFromRank(rawRank: number): SimdSummary | null {
  if (!Number.isFinite(rawRank) || rawRank < 1 || rawRank > SIMD_TOTAL_DATA_ZONES) return null;
  const rank = Math.round(rawRank);
  return {
    rank,
    total: SIMD_TOTAL_DATA_ZONES,
    vigintile: band(rank, 20),
    decile: band(rank, 10),
    quintile: band(rank, 5),
  };
}

/** One sentence placing a rank against the rest of Scotland. */
export function rankSentence(rank: number): string {
  if (rank === 1) return "This is the most deprived area in Scotland.";
  if (rank === SIMD_TOTAL_DATA_ZONES) return "This is the least deprived area in Scotland.";
  const lessThan = (rank - 1) / SIMD_TOTAL_DATA_ZONES;
  const share = lessThan < 0.5 ? 1 - rank / SIMD_TOTAL_DATA_ZONES : lessThan;
  const pct = Math.min(99, Math.max(1, Math.floor(share * 100)));
  return `It is ${lessThan < 0.5 ? "more" : "less"} deprived than ${pct}% of areas in Scotland.`;
}

export const zoneCode = (zone: number) => `S0${FIRST_ZONE_CODE + zone}`;

/** The zone number for a data zone code, or null if it is not a SIMD 2020 zone. */
export function zoneFromCode(code: string): number | null {
  const m = /^S0(\d{7})$/i.exec(code.trim());
  if (!m) return null;
  const zone = Number(m[1]) - FIRST_ZONE_CODE;
  return zone >= 0 && zone < SIMD_TOTAL_DATA_ZONES ? zone : null;
}

export function councilCodeForZone(zone: number): string {
  let found = COUNCIL_STARTS[0][1];
  for (const [start, code] of COUNCIL_STARTS) {
    if (start > zone) break;
    found = code;
  }
  return found;
}

const POSTCODE = /([A-Z]{1,2}\d[A-Z\d]?)\s*(\d[A-Z]{2})/;

/** Splits a full postcode into its two halves, or null if it is not one. */
export function splitPostcode(raw: string): { first: string; second: string; text: string } | null {
  const m = new RegExp(`^${POSTCODE.source}$`).exec(raw.toUpperCase().replace(/[^A-Z0-9]/g, ""));
  return m ? { first: m[1], second: m[2], text: `${m[1]} ${m[2]}` } : null;
}

/**
 * Pulls one postcode from each line of a pasted list or CSV file. Lines with no
 * postcode in them (a heading, a blank) are counted, not guessed at.
 */
export function postcodesFromText(text: string): { postcodes: string[]; skipped: number } {
  const postcodes: string[] = [];
  let skipped = 0;
  for (const line of text.toUpperCase().split(/\r?\n/)) {
    if (!line.trim()) continue;
    const m = new RegExp(`(?<![A-Z0-9])${POSTCODE.source}(?![A-Z0-9])`).exec(line);
    if (m) postcodes.push(`${m[1]} ${m[2]}`);
    else skipped += 1;
  }
  return { postcodes, skipped };
}

/** One row of public/data/simd/<edition>/zones/<council>.json, in file order. */
export type ZoneRow = [
  name: string, rank: number,
  income: number, employment: number, health: number, education: number,
  access: number, crime: number, housing: number, people: number,
  incomeRate: number | null, employmentRate: number | null,
  emergencyStays: number | null, noQualifications: number | null,
  driveGp: number | null, transportGp: number | null,
  crimeRate: number | null, overcrowded: number | null,
  near: number[],
];

export type SimdDomain = { name: string; weight: string; decile: number; fact: string };

const pct = (v: number) => `${Math.round(v * 100)}%`;
const minutes = (v: number) => `${Math.max(1, Math.round(v))} minute${Math.max(1, Math.round(v)) === 1 ? "" : "s"}`;

/** Standardised ratios are published with Scotland set at 100. */
function againstScotland(ratio: number): string {
  const gap = Math.round(ratio) - 100;
  if (gap === 0) return "level with the Scottish average";
  return `${Math.abs(gap)}% ${gap > 0 ? "above" : "below"} the Scottish average`;
}

const NO_FIGURE = "The government does not publish the figure behind this one.";

/** The seven scores behind a rank, each with one published figure in plain words. */
export function simdDomains(row: ZoneRow): SimdDomain[] {
  const [, , income, employment, health, education, access, crime, housing, ,
    incomeRate, employmentRate, emergency, noQuals, driveGp, transportGp, crimeRate, overcrowded] = row;
  const d = (name: string, weight: string, rank: number, fact: string | null): SimdDomain =>
    ({ name, weight, decile: band(rank, 10), fact: fact ?? NO_FIGURE });
  return [
    d("Income", "28%", income, incomeRate === null ? null : `${pct(incomeRate)} of people are income deprived. Scotland: 12%.`),
    d("Employment", "28%", employment, employmentRate === null ? null : `${pct(employmentRate)} of working age people are employment deprived. Scotland: 9%.`),
    d("Health", "14%", health, emergency === null ? null : `Emergency hospital stays are ${againstScotland(emergency)}.`),
    d("Education", "14%", education, noQuals === null ? null : `The number of adults with no qualifications is ${againstScotland(noQuals)}.`),
    d("Access to services", "9%", access, driveGp === null || transportGp === null ? null : `About ${minutes(driveGp)} to a GP by car, or ${minutes(transportGp)} by public transport.`),
    d("Crime", "5%", crime, crimeRate === null ? null : `${crimeRate.toLocaleString("en-GB")} recorded crimes a year for every 10,000 people.`),
    d("Housing", "2%", housing, overcrowded === null ? null : `${pct(overcrowded)} of people live in overcrowded homes.`),
  ];
}

/** public/data/simd/<edition>/shapes/<council>.json: a trimmed down TopoJSON. */
export type ZoneShapes = {
  transform: { scale: [number, number]; translate: [number, number] };
  zones: Record<string, [rank: number, polygons: number[][][]]>;
  arcs: [number, number][][];
};

export type ZoneFeature = {
  type: "Feature";
  properties: { zone: number; rank: number; quintile: number };
  geometry: { type: "MultiPolygon"; coordinates: [number, number][][][] };
};

/** Turns the shared boundary lines back into one outline per zone. */
export function zoneFeatures({ transform, zones, arcs }: ZoneShapes): ZoneFeature[] {
  const { scale, translate } = transform;
  const lines = arcs.map((arc) => {
    let x = 0;
    let y = 0;
    return arc.map(([dx, dy]): [number, number] => {
      x += dx;
      y += dy;
      return [x * scale[0] + translate[0], y * scale[1] + translate[1]];
    });
  });
  const ring = (ids: number[]) =>
    ids.flatMap((id, i) => {
      const line = id < 0 ? [...lines[~id]].reverse() : lines[id];
      return i ? line.slice(1) : line;
    });
  return Object.entries(zones).map(([zone, [rank, polygons]]) => ({
    type: "Feature",
    properties: { zone: Number(zone), rank, quintile: band(rank, 5) },
    geometry: { type: "MultiPolygon", coordinates: polygons.map((p) => p.map(ring)) },
  }));
}

/** Orange for the most deprived fifth through to blue for the least. */
export const QUINTILE_COLOURS = ["#b4430a", "#ef9a5d", "#b9c0cc", "#7eb0ea", "#005eb8"];
