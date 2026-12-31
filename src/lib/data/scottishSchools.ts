import rawSchools from "./scottishSchools.json";
import { COUNCIL_SEARCH_NAMES } from "../routeMap";

export type SchoolSector = "Primary" | "Secondary" | "Special" | "Primary & Secondary";

export type ScottishSchool = {
  seed: string;
  slug: string;
  name: string;
  council: string;
  sector: SchoolSector;
  nursery: boolean;
  gaelic: boolean;
  specialUnit: boolean;
  denom: string;
  postcode: string;
  address: string;
  phone: string;
  website: string;
  roll: number | null;
  teachers: number | null;
  ptr: number | null;
  classSize: number | null;
  asnPct: number | null;
  ealPct: number | null;
  fsmPct: number | null;
  /** Share of pupils in each SIMD quintile: [Q1 most deprived, Q2, Q3, Q4, Q5 least deprived]. */
  simd: [number, number, number, number, number] | null;
  urban: string;
};

export const SCHOOLS_DATA_META = {
  contactsDate: "31 October 2026",
  statsYear: "2025",
  contactsSource: {
    publisher: "Scottish Government School Contact Details",
    url: "https://www.gov.scot/publications/school-contact-details/",
  },
  statsSource: {
    publisher: "Scottish Government School Level Summary Statistics 2025",
    url: "https://www.gov.scot/publications/school-level-summary-statistics/",
  },
  inspectionPortal: {
    publisher: "HM Inspectorate of Education (Scotland)",
    url: "https://educationinspectorate.gov.scot/",
  },
} as const;

// The source uses zero for class sizes outside the primary school measure.
// Keep unavailable figures out of search results, rankings and profiles.
export const scottishSchools: ScottishSchool[] = (rawSchools as ScottishSchool[]).map(school =>
  school.classSize === 0 ? { ...school, classSize: null } : school,
);

const bySlug = new Map<string, ScottishSchool>();
const byCouncil = new Map<string, ScottishSchool[]>();

for (const school of scottishSchools) {
  bySlug.set(school.slug, school);
  const list = byCouncil.get(school.council) ?? [];
  list.push(school);
  byCouncil.set(school.council, list);
}

for (const list of byCouncil.values()) {
  list.sort((a, b) => a.name.localeCompare(b.name));
}

export function getSchoolBySlug(slug: string): ScottishSchool | undefined {
  return bySlug.get(slug);
}

export function getSchoolsByCouncil(councilSlug: string): ScottishSchool[] {
  return byCouncil.get(councilSlug) ?? [];
}

export type CouncilSchoolSummary = {
  slug: string;
  name: string;
  total: number;
  primary: number;
  secondary: number;
  special: number;
  combined: number;
  gaelic: number;
  totalPupils: number;
  avgClassSize: number | null;
  avgPtr: number | null;
  avgAsnPct: number | null;
};

function mean(values: Array<number | null>): number | null {
  const clean = values.filter((v): v is number => v !== null && Number.isFinite(v));
  if (!clean.length) return null;
  return Math.round((clean.reduce((a, b) => a + b, 0) / clean.length) * 10) / 10;
}

export function getCouncilSchoolSummary(councilSlug: string): CouncilSchoolSummary | null {
  const name = COUNCIL_SEARCH_NAMES[councilSlug];
  if (!name) return null;
  const list = getSchoolsByCouncil(councilSlug);
  return {
    slug: councilSlug,
    name,
    total: list.length,
    primary: list.filter((s) => s.sector === "Primary").length,
    secondary: list.filter((s) => s.sector === "Secondary").length,
    special: list.filter((s) => s.sector === "Special").length,
    combined: list.filter((s) => s.sector === "Primary & Secondary").length,
    gaelic: list.filter((s) => s.gaelic).length,
    totalPupils: list.reduce((sum, s) => sum + (s.roll ?? 0), 0),
    avgClassSize: mean(list.filter((s) => s.sector === "Primary").map((s) => s.classSize)),
    avgPtr: mean(list.map((s) => s.ptr)),
    avgAsnPct: mean(list.map((s) => s.asnPct)),
  };
}

export const allCouncilSchoolSummaries: CouncilSchoolSummary[] = Object.keys(COUNCIL_SEARCH_NAMES)
  .map((slug) => getCouncilSchoolSummary(slug)!)
  .sort((a, b) => a.name.localeCompare(b.name));

export const scotlandSchoolTotals = {
  totalSchools: scottishSchools.length,
  primary: scottishSchools.filter((s) => s.sector === "Primary").length,
  secondary: scottishSchools.filter((s) => s.sector === "Secondary").length,
  special: scottishSchools.filter((s) => s.sector === "Special").length,
  combined: scottishSchools.filter((s) => s.sector === "Primary & Secondary").length,
  gaelic: scottishSchools.filter((s) => s.gaelic).length,
  totalPupils: scottishSchools.reduce((sum, s) => sum + (s.roll ?? 0), 0),
  avgPrimaryClassSize: mean(scottishSchools.filter((s) => s.sector === "Primary").map((s) => s.classSize)),
  avgPtr: mean(scottishSchools.map((s) => s.ptr)),
  avgAsnPct: mean(scottishSchools.map((s) => s.asnPct)),
};

/** Compact search across school name, address, postcode, council name, or SEED code. */
export function searchScottishSchools(query: string, opts?: { council?: string; sector?: string; limit?: number }): ScottishSchool[] {
  const q = query.trim().toLowerCase();
  const qCompact = q.replace(/\s+/g, "");
  const limit = opts?.limit ?? 40;
  const pool = opts?.council ? getSchoolsByCouncil(opts.council) : scottishSchools;

  const scored: Array<{ school: ScottishSchool; score: number }> = [];
  for (const s of pool) {
    if (opts?.sector && opts.sector !== "all" && s.sector.toLowerCase() !== opts.sector.toLowerCase()) {
      continue;
    }
    if (!q) {
      scored.push({ school: s, score: 1 });
      continue;
    }
    const nameL = s.name.toLowerCase();
    const pcCompact = s.postcode.toLowerCase().replace(/\s+/g, "");
    const pcOutward = s.postcode.toLowerCase().split(" ")[0] ?? "";
    const addrL = s.address.toLowerCase();
    const councilL = (COUNCIL_SEARCH_NAMES[s.council] ?? s.council).toLowerCase();

    let score = 0;
    if (s.seed === q) score = 100;
    else if (pcCompact === qCompact) score = 95;
    else if (nameL === q) score = 92;
    else if (nameL.startsWith(q)) score = 80;
    else if (pcCompact.startsWith(qCompact) && qCompact.length >= 2) score = 75;
    else if (pcOutward && qCompact.startsWith(pcOutward) && pcOutward.length >= 2) score = 65;
    else if (nameL.includes(q)) score = 60;
    else if (addrL.includes(q)) score = 45;
    else if (councilL.includes(q)) score = 30;

    if (score > 0) scored.push({ school: s, score });
  }

  scored.sort((a, b) => b.score - a.score || (b.school.roll ?? 0) - (a.school.roll ?? 0) || a.school.name.localeCompare(b.school.name));
  return scored.slice(0, limit).map((x) => x.school);
}

/** Rank schools within a council by postcode closeness (same outward code first, then same sector/roll). */
export function nearbySchoolsInCouncil(councilSlug: string, postcode: string, limit = 24): ScottishSchool[] {
  const list = getSchoolsByCouncil(councilSlug);
  const clean = postcode.toUpperCase().trim();
  const compact = clean.replace(/\s+/g, "");
  const outward = clean.includes(" ") ? clean.split(" ")[0] : compact.slice(0, Math.max(2, compact.length - 3));
  const sectorPrefix = compact.slice(0, Math.max(3, compact.length - 2));

  const scored = list.map((s) => {
    const spc = s.postcode.toUpperCase().replace(/\s+/g, "");
    const sout = s.postcode.toUpperCase().split(" ")[0] ?? "";
    let score = 10;
    if (spc === compact) score = 100;
    else if (sectorPrefix && spc.startsWith(sectorPrefix)) score = 85;
    else if (outward && sout === outward) score = 70;
    else if (outward && sout.startsWith(outward.slice(0, 2))) score = 40;
    return { school: s, score };
  });

  scored.sort((a, b) => b.score - a.score || (b.school.roll ?? 0) - (a.school.roll ?? 0) || a.school.name.localeCompare(b.school.name));
  return scored.slice(0, limit).map((x) => x.school);
}

export function schoolPath(slug: string): string {
  return `/schools/${slug}`;
}

export function councilSchoolsPath(councilSlug: string): string {
  return `/schools/council/${councilSlug}`;
}
