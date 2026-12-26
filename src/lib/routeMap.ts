/**
 * Exact match addresses.
 *
 * Every page that targets a search phrase carries that phrase, word for word
 * and in order, in its address, its title and its H1. This file maps the old
 * addresses to the new ones. next.config.ts reads it for the permanent
 * redirects, the sitemap reads it, and every internal link goes through the
 * helpers below, so an address is changed in one place.
 *
 * No imports: next.config.ts loads this file directly.
 */

/** Council slug to the place name people actually search with. */
export const COUNCIL_SEARCH_NAMES: Record<string, string> = {
  "aberdeen-city": "Aberdeen",
  aberdeenshire: "Aberdeenshire",
  angus: "Angus",
  "argyll-and-bute": "Argyll and Bute",
  "city-of-edinburgh": "Edinburgh",
  clackmannanshire: "Clackmannanshire",
  "dumfries-and-galloway": "Dumfries and Galloway",
  "dundee-city": "Dundee",
  "east-ayrshire": "East Ayrshire",
  "east-dunbartonshire": "East Dunbartonshire",
  "east-lothian": "East Lothian",
  "east-renfrewshire": "East Renfrewshire",
  falkirk: "Falkirk",
  fife: "Fife",
  "glasgow-city": "Glasgow",
  highland: "Highland",
  inverclyde: "Inverclyde",
  midlothian: "Midlothian",
  moray: "Moray",
  "na-h-eileanan-siar": "Western Isles",
  "north-ayrshire": "North Ayrshire",
  "north-lanarkshire": "North Lanarkshire",
  "orkney-islands": "Orkney",
  "perth-and-kinross": "Perth and Kinross",
  renfrewshire: "Renfrewshire",
  "scottish-borders": "Scottish Borders",
  "shetland-islands": "Shetland",
  "south-ayrshire": "South Ayrshire",
  "south-lanarkshire": "South Lanarkshire",
  stirling: "Stirling",
  "west-dunbartonshire": "West Dunbartonshire",
  "west-lothian": "West Lothian",
};

const slugify = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const BAND_KEYS = ["a", "b", "c", "d", "e", "f", "g", "h"] as const;

/** /glasgow-council-tax-bands: carries "glasgow council tax" and "glasgow council tax bands". */
export function councilTaxPath(councilSlug: string) {
  const name = COUNCIL_SEARCH_NAMES[councilSlug];
  if (!name) throw new Error(`No search name for council ${councilSlug}`);
  return `/${slugify(name)}-council-tax-bands`;
}

/** /council-tax-band-d-scotland */
export function councilTaxBandPath(letter: string) {
  return `/council-tax-band-${letter.toLowerCase()}-scotland`;
}

/** Posts that moved out of /blog to a top level exact match address. */
export const POST_PATHS: Record<string, string> = {
  "east-vs-west-dunbartonshire": "/east-vs-west-dunbartonshire",
  "minimum-wage-take-home-pay-scotland-2026": "/minimum-wage-scotland",
  "real-living-wage-vs-minimum-wage-scotland": "/real-living-wage-scotland",
  "crisis-grant-scotland-how-to-apply": "/crisis-grant-scotland",
  "council-tax-rises-scotland-2026-27": "/council-tax-increase-scotland",
  "what-is-the-scottish-child-payment": "/scottish-child-payment",
  "energy-price-cap-scotland-2026-explained": "/energy-price-cap-scotland",
  "best-performing-councils-scotland": "/best-council-in-scotland",
  "adult-disability-payment": "/adult-disability-payment",
  "adult-disability-payment-phone-number": "/adult-disability-payment-phone-number",
  "carer-support-payment": "/carer-support-payment",
  "best-start-grant": "/best-start-grant",
  "winter-fuel-payment-scotland": "/winter-fuel-payment-scotland",
  "winter-heating-payment": "/winter-heating-payment",
  "100-energy-payment-scotland": "/100-energy-payment-scotland",
  "social-security-scotland-payment-dates": "/social-security-scotland-payment-dates",
  "young-carers-allowance-scotland": "/young-carers-allowance-scotland",
  "minimum-wage-2027": "/minimum-wage-2027",
  "average-salary-scotland": "/average-salary-scotland",
  "minimum-wage-in-glasgow-scotland": "/minimum-wage-in-glasgow-scotland",
  "minimum-wage-in-edinburgh-scotland": "/minimum-wage-in-edinburgh-scotland",
  "minimum-wage-aberdeen": "/minimum-wage-aberdeen",
  "minimum-wage-dundee": "/minimum-wage-dundee",
  "check-council-tax-band": "/check-council-tax-band",
  "council-tax-reduction-scotland": "/council-tax-reduction-scotland",
  "single-person-discount-council-tax-scotland": "/single-person-discount-council-tax-scotland",
  "water-rates-scotland": "/water-rates-scotland",
  "modern-studies": "/modern-studies",
  "national-5-modern-studies": "/national-5-modern-studies",
  "higher-modern-studies": "/higher-modern-studies",
  "higher-modern-studies-past-papers": "/higher-modern-studies-past-papers",
  "nat-5-modern-studies-past-papers": "/nat-5-modern-studies-past-papers",
  "advanced-higher-modern-studies": "/advanced-higher-modern-studies",
  "causes-of-poverty": "/causes-of-poverty",
  "who-is-my-msp": "/who-is-my-msp",
  "who-is-my-local-councillor-by-postcode": "/who-is-my-local-councillor-by-postcode",
  "life-expectancy-glasgow": "/life-expectancy-glasgow",
  "unemployment-scotland": "/unemployment-scotland",
  "crime-rate-glasgow": "/crime-rate-glasgow",
  "why-is-the-cost-of-living-so-high": "/cost-of-living-scotland",
  "what-does-poverty-mean": "/uk-poverty-line",
  "do-people-in-poverty-work": "/in-work-poverty-scotland",
};

export function postPath(slug: string) {
  return POST_PATHS[slug] ?? `/blog/${slug}`;
}

/** Salary after tax pages, written as people type them: /30000-after-tax-scotland. */
export const SALARIES = [
  15000, 18000, 20000, 22000, 24000, 25000, 26000, 28000, 30000, 32000, 35000, 38000, 40000, 45000, 50000,
  55000, 60000, 65000, 70000, 75000, 80000, 90000, 100000, 120000, 150000,
];

export function salaryPath(amount: number) {
  return `/${amount}-after-tax-scotland`;
}

export function salaryHubPath() {
  return "/take-home-pay-calculator-scotland";
}

/** Whole pages that moved. */
export const PAGE_PATHS: Record<string, string> = {
  "/cost-of-buying-a-house-scotland": "/house-purchase-costs-scotland",
  "/solicitor-fees-buying-house-scotland": "/solicitor-fees-for-buying-a-house-scotland",
  "/first-time-buyer-scotland": "/first-time-buyer-stamp-duty-scotland",
  "/heat-pump-grants-scotland": "/heat-pump-grant-scotland",
  "/insulation-grants-scotland": "/insulation-grant-scotland",
  "/boiler-grants-scotland": "/boiler-replacement-grants-scotland",
  "/crisis-grant-phone-number": "/crisis-grant-scotland#numbers",
  "/blog/crisis-grant-phone-number": "/crisis-grant-scotland#numbers",
  "/poverty": "/poverty-in-scotland",
  "/salary-after-tax-scotland": "/take-home-pay-calculator-scotland",
  "/mp-register-of-interests-scotland": "/mp-expenses-scotland",
  "/msp-reviews": "/representatives/msps",
};

/** Every permanent redirect from an old address to its exact match one. */
export function exactMatchRedirects() {
  return [
    ...Object.keys(COUNCIL_SEARCH_NAMES).map((slug) => ({
      source: `/council-tax-bands-scotland/${slug}`,
      destination: councilTaxPath(slug),
    })),
    ...BAND_KEYS.map((letter) => ({
      source: `/council-tax-bands-scotland/band-${letter}`,
      destination: councilTaxBandPath(letter),
    })),
    ...Object.entries(POST_PATHS).map(([slug, destination]) => ({ source: `/blog/${slug}`, destination })),
    ...Object.entries(PAGE_PATHS).map(([source, destination]) => ({ source, destination })),
  ];
}

// Primary local bin search terms in Catchment, Scotland, Dec 2025 to Nov 2026.
export const BIN_PATHS: Record<string, string> = {
  "aberdeen-city": "/aberdeen-bin-collection",
  "aberdeenshire": "/aberdeenshire-bin-collection",
  "angus": "/angus-council-bins",
  "argyll-and-bute": "/argyll-and-bute-bins",
  "city-of-edinburgh": "/edinburgh-bin-collection",
  "clackmannanshire": "/clackmannanshire-council-bins",
  "dumfries-and-galloway": "/dumfries-and-galloway-bin-collection",
  "dundee-city": "/dundee-bin-collection",
  "east-ayrshire": "/east-ayrshire-bin-collection",
  "east-dunbartonshire": "/east-dunbartonshire-bin-collection",
  "east-lothian": "/east-lothian-bin-collection",
  "east-renfrewshire": "/east-renfrewshire-bins",
  "falkirk": "/falkirk-council-bins",
  "fife": "/fife-bin-calendar",
  "glasgow-city": "/glasgow-bin-collection",
  "highland": "/highland-council-bin-collection",
  "inverclyde": "/inverclyde-bin-collection",
  "midlothian": "/midlothian-bin-collection",
  "moray": "/moray-council-bins",
  "na-h-eileanan-siar": "/western-isles-bin-collection-dates",
  "north-ayrshire": "/north-ayrshire-bin-collection",
  "north-lanarkshire": "/north-lanarkshire-bins",
  "orkney-islands": "/orkney-bin-collection",
  "perth-and-kinross": "/pkc-bin-collection",
  "renfrewshire": "/renfrewshire-bin-collection",
  "scottish-borders": "/sbc-bin-collection",
  "shetland-islands": "/shetland-refuse-collection",
  "south-ayrshire": "/south-ayrshire-bins",
  "south-lanarkshire": "/south-lanarkshire-bin-collection",
  "stirling": "/stirling-council-bins",
  "west-dunbartonshire": "/west-dunbartonshire-bin-collection",
  "west-lothian": "/west-lothian-bin-collection"
};

export function binPath(slug: string) {
  return BIN_PATHS[slug];
}

/** What a top level exact match address resolves to. */
export type TopLevel =
  | { kind: "bins"; councilSlug: string }
  | { kind: "council-tax"; councilSlug: string }
  | { kind: "council-tax-band"; letter: string }
  | { kind: "post"; postSlug: string }
  | { kind: "salary"; amount: number };

export function resolveTopLevel(segment: string): TopLevel | null {
  const path = `/${segment}`;
  for (const slug of Object.keys(COUNCIL_SEARCH_NAMES)) {
    if (binPath(slug) === path) return { kind: "bins", councilSlug: slug };
    if (councilTaxPath(slug) === path) return { kind: "council-tax", councilSlug: slug };
  }
  const band = /^\/council-tax-band-([a-h])-scotland$/.exec(path);
  if (band) return { kind: "council-tax-band", letter: band[1] };
  for (const [postSlug, target] of Object.entries(POST_PATHS)) {
    if (target === path) return { kind: "post", postSlug };
  }
  const salary = /^\/(\d+)-after-tax-scotland$/.exec(path);
  if (salary && SALARIES.includes(Number(salary[1]))) return { kind: "salary", amount: Number(salary[1]) };
  return null;
}

export function topLevelSegments() {
  return [
    // North Ayrshire has its own route for server-rendered street links.
    ...Object.entries(BIN_PATHS).filter(([slug]) => slug !== "north-ayrshire").map(([, path]) => path.slice(1)),
    ...Object.keys(COUNCIL_SEARCH_NAMES).map((slug) => councilTaxPath(slug).slice(1)),
    ...BAND_KEYS.map((letter) => councilTaxBandPath(letter).slice(1)),
    ...Object.values(POST_PATHS).map((path) => path.slice(1)),
    ...SALARIES.map((amount) => salaryPath(amount).slice(1)),
  ];
}
