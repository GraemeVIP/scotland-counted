/**
 * What happens when someone challenges a Crisis Grant decision.
 *
 * Stage one, the council looks again: Scottish Government, Scottish Welfare
 * Fund tables to 31 March 2026, Tables 57b, 58d, 59b and 60d. Counts are rounded
 * to the nearest five. "Changed" is all reviews less "Not Revised".
 *
 * Stage two, the Ombudsman: SPSO outcome breakdowns, cases closed at decision
 * stage. Those counts are exact.
 *
 * The government tables warn that some councils have not sent every review.
 * Scottish Borders shows none, yet the Ombudsman decided two cases from there,
 * so a nought here means nothing recorded, not nothing asked.
 */

export const CRISIS_REVIEWS_CSV_URL = "/data/scottish-crisis-grant-reviews-by-council-2025-26.csv";
export const CRISIS_REVIEWS_SOURCE_URL =
  "https://www.gov.scot/publications/scottish-welfare-fund-statistics-update-to-31-march-2026/pages/reviews/";
export const SPSO_STATISTICS_URL = "https://swf.spso.org.uk/statistics-2025-26";

export const crisisReviewsScotland = {
  reviews: 7_930,
  notRevised: 5_100,
  changed: 2_830,
  changedPct: 36,
  newInformation: 1_530,
  late: 1_470,
  ombudsmanDecided: 460,
  ombudsmanChanged: 96,
  ombudsmanPct: 21,
} as const;

/** Share of council reviews that changed the decision, Table 57b. */
export const councilReviewHistory = [
  { year: "2021/22", reviews: 7_465, notRevised: 4_595 },
  { year: "2022/23", reviews: 9_020, notRevised: 6_155 },
  { year: "2023/24", reviews: 7_970, notRevised: 5_175 },
  { year: "2024/25", reviews: 7_890, notRevised: 4_965 },
  { year: "2025/26", reviews: 7_930, notRevised: 5_100 },
] as const;

/** Share of Crisis Grant cases the Ombudsman decided and changed. */
export const ombudsmanHistory = [
  { year: "2017/18", pct: 35 },
  { year: "2018/19", pct: 32 },
  { year: "2019/20", pct: 27 },
  { year: "2020/21", pct: 25 },
  { year: "2021/22", pct: 18 },
  { year: "2022/23", pct: 21 },
  { year: "2023/24", pct: 16 },
  { year: "2024/25", pct: 21 },
  { year: "2025/26", pct: 21 },
] as const;

export type CrisisReviewCouncil = {
  council: string;
  slug: string;
  reviews: number;
  changed: number;
  /** Took three working days or more. The limit is two. */
  late: number;
  ombudsmanChanged: number;
  ombudsmanDecided: number;
};

export const crisisReviewCouncils: CrisisReviewCouncil[] = [
  { council: "Aberdeen City", slug: "aberdeen-city", reviews: 205, changed: 100, late: 0, ombudsmanChanged: 0, ombudsmanDecided: 4 },
  { council: "Aberdeenshire", slug: "aberdeenshire", reviews: 125, changed: 35, late: 5, ombudsmanChanged: 1, ombudsmanDecided: 8 },
  { council: "Angus", slug: "angus", reviews: 10, changed: 0, late: 0, ombudsmanChanged: 0, ombudsmanDecided: 1 },
  { council: "Argyll and Bute", slug: "argyll-and-bute", reviews: 95, changed: 45, late: 0, ombudsmanChanged: 0, ombudsmanDecided: 1 },
  { council: "City of Edinburgh", slug: "city-of-edinburgh", reviews: 1655, changed: 780, late: 45, ombudsmanChanged: 24, ombudsmanDecided: 76 },
  { council: "Clackmannanshire", slug: "clackmannanshire", reviews: 190, changed: 75, late: 5, ombudsmanChanged: 6, ombudsmanDecided: 26 },
  { council: "Dumfries and Galloway", slug: "dumfries-and-galloway", reviews: 180, changed: 95, late: 5, ombudsmanChanged: 0, ombudsmanDecided: 3 },
  { council: "Dundee City", slug: "dundee-city", reviews: 75, changed: 25, late: 10, ombudsmanChanged: 0, ombudsmanDecided: 1 },
  { council: "East Ayrshire", slug: "east-ayrshire", reviews: 45, changed: 10, late: 0, ombudsmanChanged: 0, ombudsmanDecided: 9 },
  { council: "East Dunbartonshire", slug: "east-dunbartonshire", reviews: 140, changed: 10, late: 0, ombudsmanChanged: 2, ombudsmanDecided: 7 },
  { council: "East Lothian", slug: "east-lothian", reviews: 45, changed: 10, late: 0, ombudsmanChanged: 1, ombudsmanDecided: 5 },
  { council: "East Renfrewshire", slug: "east-renfrewshire", reviews: 70, changed: 20, late: 15, ombudsmanChanged: 1, ombudsmanDecided: 8 },
  { council: "Falkirk", slug: "falkirk", reviews: 90, changed: 50, late: 0, ombudsmanChanged: 1, ombudsmanDecided: 5 },
  { council: "Fife", slug: "fife", reviews: 620, changed: 200, late: 5, ombudsmanChanged: 10, ombudsmanDecided: 68 },
  { council: "Glasgow City", slug: "glasgow-city", reviews: 2070, changed: 490, late: 1305, ombudsmanChanged: 27, ombudsmanDecided: 84 },
  { council: "Highland", slug: "highland", reviews: 375, changed: 195, late: 0, ombudsmanChanged: 4, ombudsmanDecided: 11 },
  { council: "Inverclyde", slug: "inverclyde", reviews: 25, changed: 20, late: 0, ombudsmanChanged: 0, ombudsmanDecided: 2 },
  { council: "Midlothian", slug: "midlothian", reviews: 195, changed: 15, late: 5, ombudsmanChanged: 1, ombudsmanDecided: 10 },
  { council: "Moray", slug: "moray", reviews: 15, changed: 5, late: 0, ombudsmanChanged: 0, ombudsmanDecided: 1 },
  { council: "Na h-Eileanan Siar", slug: "na-h-eileanan-siar", reviews: 0, changed: 0, late: 0, ombudsmanChanged: 0, ombudsmanDecided: 1 },
  { council: "North Ayrshire", slug: "north-ayrshire", reviews: 50, changed: 10, late: 10, ombudsmanChanged: 0, ombudsmanDecided: 4 },
  { council: "North Lanarkshire", slug: "north-lanarkshire", reviews: 210, changed: 55, late: 0, ombudsmanChanged: 5, ombudsmanDecided: 17 },
  { council: "Orkney Islands", slug: "orkney-islands", reviews: 0, changed: 0, late: 0, ombudsmanChanged: 0, ombudsmanDecided: 0 },
  { council: "Perth and Kinross", slug: "perth-and-kinross", reviews: 455, changed: 85, late: 35, ombudsmanChanged: 2, ombudsmanDecided: 43 },
  { council: "Renfrewshire", slug: "renfrewshire", reviews: 170, changed: 155, late: 0, ombudsmanChanged: 1, ombudsmanDecided: 17 },
  { council: "Scottish Borders", slug: "scottish-borders", reviews: 0, changed: 0, late: 0, ombudsmanChanged: 0, ombudsmanDecided: 2 },
  { council: "Shetland Islands", slug: "shetland-islands", reviews: 0, changed: 0, late: 0, ombudsmanChanged: 0, ombudsmanDecided: 0 },
  { council: "South Ayrshire", slug: "south-ayrshire", reviews: 120, changed: 75, late: 0, ombudsmanChanged: 2, ombudsmanDecided: 4 },
  { council: "South Lanarkshire", slug: "south-lanarkshire", reviews: 385, changed: 220, late: 5, ombudsmanChanged: 4, ombudsmanDecided: 20 },
  { council: "Stirling", slug: "stirling", reviews: 70, changed: 10, late: 0, ombudsmanChanged: 0, ombudsmanDecided: 8 },
  { council: "West Dunbartonshire", slug: "west-dunbartonshire", reviews: 85, changed: 40, late: 0, ombudsmanChanged: 4, ombudsmanDecided: 6 },
  { council: "West Lothian", slug: "west-lothian", reviews: 165, changed: 15, late: 5, ombudsmanChanged: 0, ombudsmanDecided: 8 },
];

export const changedShare = (row: CrisisReviewCouncil) => Math.round((row.changed / row.reviews) * 100);

/** A rate from a handful of rounded cases says nothing, so compare from 100 up. */
export const comparableReviewCouncils = crisisReviewCouncils
  .filter((row) => row.reviews >= 100)
  .sort((a, b) => b.changed / b.reviews - a.changed / a.reviews);
