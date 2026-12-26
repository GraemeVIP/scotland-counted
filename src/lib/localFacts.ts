/**
 * The local facts shown the moment a postcode resolves, for all 32 councils.
 *
 * Built on the server and passed down as a prop. Thirty-two rows of this is
 * only a few kilobytes and gives every Scottish postcode an instant local
 * dashboard across money & housing, NHS waiting times, council performance,
 * crime, schools, child poverty and Crisis Grants.
 *
 * Every figure here already appears on a page of its own, with its source.
 */

// Extensions kept explicit so this runs under `node --test` as well as Next.
import { councils, COUNCIL_YEARS, SCOTLAND_PCTS } from "./data/councils.ts";
import { gapFor, NATIONAL } from "./data/councilBudgetMechanics.ts";
import { chargesFor } from "./data/councilTax.ts";
import { councilExtra, SCOTLAND_EXTRA } from "./data/councilExtra.ts";
import { homePrices } from "./data/homePrices.ts";
import { crisisGrantCouncils } from "./data/crisisGrants.ts";
import { councilPerformanceRows } from "./data/councilPerformanceIndex.ts";
import { HEALTH_BOARDS } from "./data/nhsScotland.ts";
import { COMPARE_EXTRA } from "./data/compareAreasData.ts";
import { RESPONSIBILITIES } from "./data/responsibilities.ts";

/** Official mapping from all 32 Scottish councils to Scotland's 14 NHS Health Boards. */
const COUNCIL_HEALTH_BOARD: Record<string, string> = {
  "aberdeen-city": "grampian",
  aberdeenshire: "grampian",
  angus: "tayside",
  "argyll-and-bute": "highland",
  "city-of-edinburgh": "lothian",
  clackmannanshire: "forth-valley",
  "dumfries-and-galloway": "dumfries-and-galloway",
  "dundee-city": "tayside",
  "east-ayrshire": "ayrshire-and-arran",
  "east-dunbartonshire": "greater-glasgow-and-clyde",
  "east-lothian": "lothian",
  "east-renfrewshire": "greater-glasgow-and-clyde",
  falkirk: "forth-valley",
  fife: "fife",
  "glasgow-city": "greater-glasgow-and-clyde",
  highland: "highland",
  inverclyde: "greater-glasgow-and-clyde",
  midlothian: "lothian",
  moray: "grampian",
  "na-h-eileanan-siar": "western-isles",
  "north-ayrshire": "ayrshire-and-arran",
  "north-lanarkshire": "lanarkshire",
  "orkney-islands": "orkney",
  "perth-and-kinross": "tayside",
  renfrewshire: "greater-glasgow-and-clyde",
  "scottish-borders": "borders",
  "shetland-islands": "shetland",
  "south-ayrshire": "ayrshire-and-arran",
  "south-lanarkshire": "lanarkshire",
  stirling: "forth-valley",
  "west-dunbartonshire": "greater-glasgow-and-clyde",
  "west-lothian": "lothian",
};

export type LocalFacts = {
  councilName: string;
  population: number;
  childPovertyPct: number;
  childPovertyCount: number;
  childPovertyYear: string;
  /** The same measure for Scotland, so the local figure has a scale. */
  scotlandPct: number;
  /** Change across the published series, signed. */
  changePoints: number;
  firstYear: string;
  /**
   * 2026/27 budget gap in £m. Negative is a surplus. Absent where the
   * bulletin gives no figure for this council.
   */
  budgetGapM?: number;
  /** All 8 council tax bands (A to H) for 2026/27 with water included. */
  bands: Array<{ band: string; total: number; tax: number; water: number }>;
  bandDRisePct: number;
  /** UK House Price Index average price, October 2026. */
  homePrice: number;
  /** Average monthly private rent (ONS, Sep 2026). */
  monthlyRent: number;
  scotlandMonthlyRent: number;
  /** ONS ASHE median gross full-time weekly pay, 2025. */
  weeklyPay: number | null;
  scotlandWeeklyPay: number;
  /** Scotland Counted council performance index rank out of 32. */
  councilRank: number;
  residentRank: number;
  /** Scottish Welfare Fund Crisis Grant approval rate & average award, 2025/26. */
  crisisRate: number;
  crisisAward: number;
  crisisRank: number;
  /** Police recorded crime per 10,000 people (2025-26) & school leaver positive destinations (2024/25). */
  crimePer10k: number;
  scotlandCrimePer10k: number;
  leaversPositivePct: number;
  scotlandLeaversPositivePct: number;
  /** Local NHS Health Board performance (Public Health Scotland). */
  nhsBoardName: string;
  nhsAe4hPct: number;
  nhsAeOver12h: number;
  nhsTotalWaiting: number;
  nhsOver52w: number;
  nhsCancer62Pct: number | null;
  nhsDelayedBedsDaily: number;
  nhsCancelledOps: number;
};

/** Keyed by council slug, which is also the slug of every page it links to. */
export function buildLocalFacts(): Record<string, LocalFacts> {
  const latestYear = COUNCIL_YEARS[COUNCIL_YEARS.length - 1];
  const scotlandPct = SCOTLAND_PCTS[SCOTLAND_PCTS.length - 1];
  const scotlandWeeklyPay = SCOTLAND_EXTRA.pay[SCOTLAND_EXTRA.pay.length - 1] ?? 775.6;

  const extraById = Object.fromEntries(COMPARE_EXTRA.map((m) => [m.id, m]));
  const rentMetric = extraById.rent;
  const crimeMetric = extraById.crime_total;
  const leaversMetric = extraById.leavers_positive;
  const popMetric = extraById.population;
  const boardsBySlug = Object.fromEntries(HEALTH_BOARDS.map((b) => [b.slug, b]));

  const out: Record<string, LocalFacts> = {};
  for (const council of councils) {
    const slug = council.slug;
    const gap = gapFor(slug);
    const allBands = chargesFor(slug) ?? [];
    const bandD = allBands.find((row) => row.band === "D");
    const perf = councilPerformanceRows.find((row) => row.slug === slug);
    const crisis = crisisGrantCouncils.find((row) => row.slug === slug);
    const extra = councilExtra[slug];
    const weeklyPay = extra?.pay[extra.pay.length - 1] ?? null;
    const board = boardsBySlug[COUNCIL_HEALTH_BOARD[slug]];

    out[slug] = {
      councilName: council.name.replace(/ Council$/, ""),
      population: Math.round(popMetric?.values?.[slug] ?? 0),
      childPovertyPct: council.pcts[council.pcts.length - 1],
      childPovertyCount: council.counts[council.counts.length - 1],
      childPovertyYear: latestYear,
      scotlandPct,
      changePoints: council.change,
      firstYear: COUNCIL_YEARS[0],
      ...(gap === undefined ? {} : { budgetGapM: gap }),
      bands: allBands.map((row) => ({
        band: row.band,
        total: Math.round(row.total),
        tax: Math.round(row.councilTax),
        water: Math.round(row.water + row.wasteWater),
      })),
      bandDRisePct: bandD ? Math.round(bandD.councilTaxRisePct * 10) / 10 : 0,
      homePrice: homePrices[slug] ?? 0,
      monthlyRent: Math.round(rentMetric?.values?.[slug] ?? 0),
      scotlandMonthlyRent: Math.round(rentMetric?.scotland ?? 1011),
      weeklyPay: weeklyPay === null ? null : Math.round(weeklyPay),
      scotlandWeeklyPay: Math.round(scotlandWeeklyPay),
      councilRank: perf?.overallRank ?? 0,
      residentRank: perf?.residentVerdict.rank ?? 0,
      crisisRate: crisis?.acceptanceRate ?? 0,
      crisisAward: crisis?.averageAward ?? 0,
      crisisRank: crisis?.rank ?? 0,
      crimePer10k: Math.round(crimeMetric?.values?.[slug] ?? 0),
      scotlandCrimePer10k: Math.round(crimeMetric?.scotland ?? 569),
      leaversPositivePct: Math.round((leaversMetric?.values?.[slug] ?? 0) * 10) / 10,
      scotlandLeaversPositivePct: Math.round((leaversMetric?.scotland ?? 95.7) * 10) / 10,
      nhsBoardName: board?.name ?? "NHS Scotland",
      nhsAe4hPct: board?.aeWithin4hPct ?? 0,
      nhsAeOver12h: board?.aeOver12h12m ?? 0,
      nhsTotalWaiting: board ? board.inpatientWaiting + board.outpatientWaiting : 0,
      nhsOver52w: board ? board.inpatientOver52w + board.outpatientOver52w : 0,
      nhsCancer62Pct: board?.cancer62Pct ?? null,
      nhsDelayedBedsDaily: board?.delayedBedsDaily ?? 0,
      nhsCancelledOps: board?.opsCancelledTotal12m ?? 0,
    };
  }
  return out;
}

export type ResponsibilitySplit = {
  uk: number;
  scotland: number;
  council: number;
  total: number;
};

/**
 * How the tracked issues split between the three levels of government.
 *
 * Counted from the data rather than written out, so the homepage cannot claim
 * a split the /who-decides page does not show.
 */
export function responsibilitySplit(): ResponsibilitySplit {
  const count = (level: string) => RESPONSIBILITIES.filter((r) => r.level === level).length;
  return {
    uk: count("uk"),
    scotland: count("scotland"),
    council: count("council"),
    total: RESPONSIBILITIES.length,
  };
}

/** The national line that gives one council's gap its context. */
export const NATIONAL_GAP_CONTEXT = {
  councilsWithGap: NATIONAL.councilsWithGap,
  councilsTotal: NATIONAL.councilsTotal,
  gapTotal: NATIONAL.gapTotal,
} as const;
