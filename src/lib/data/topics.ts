/**
 * The subjects articles are sorted into for readers.
 *
 * The four post categories are web addresses, and they are broad: "Money and
 * bills" and "Investigations" hold almost everything. Listing those by date
 * put a homelessness story beside a bank refund guide beside an MP's expenses.
 * These topics do the sorting on the page instead, so nothing about the
 * addresses (or what search engines already know) has to change.
 *
 * Every article belongs to exactly one topic. topics.test.ts fails if a new
 * post is not listed here.
 *
 * No imports, so client components and the test runner can both use it.
 */
export type Topic = {
  /** Also the #anchor on /blog. */
  id: string;
  name: string;
  /** One plain line under the heading. */
  line: string;
  /** Which of the site's section colours it borrows. */
  hue: "money" | "benefits" | "homes" | "tax" | "area" | "reps" | "schools" | "investigations";
  slugs: string[];
};

/** Reading order on every page: help with money first, then services, then politicians. */
export const topics: Topic[] = [
  {
    id: "benefits-and-grants",
    name: "Benefits and grants",
    line: "What you can claim, how much it pays and what to do if you are turned down.",
    hue: "benefits",
    slugs: [
      "crisis-grant-refused-review-scotland",
      "crisis-grant-acceptance-rates-scotland-councils",
      "crisis-grant-scotland-how-to-apply",
      "free-school-meals-clothing-grant-scotland",
      "what-is-the-scottish-child-payment",
      "adult-disability-payment",
      "adult-disability-payment-phone-number",
      "carer-support-payment",
      "best-start-grant",
      "winter-fuel-payment-scotland",
      "winter-heating-payment",
      "social-security-scotland-payment-dates",
      "young-carers-allowance-scotland",
      "universal-credit-when-you-work-more-hours",
    ],
  },
  {
    id: "bills-banks-and-scams",
    name: "Bills, banks and scams",
    line: "Energy, food and getting your money back when something goes wrong.",
    hue: "money",
    slugs: [
      "scammed-bank-refund-scotland",
      "energy-price-cap-scotland-2026-explained",
      "100-energy-payment-scotland",
      "why-food-prices-stay-high-when-inflation-falls",
      "why-is-the-cost-of-living-so-high",
    ],
  },
  {
    id: "pay-and-work",
    name: "Pay and work",
    line: "The minimum wage, average pay and what is left after tax.",
    hue: "schools",
    slugs: [
      "minimum-wage-take-home-pay-scotland-2026",
      "real-living-wage-vs-minimum-wage-scotland",
      "minimum-wage-2027",
      "average-salary-scotland",
      "minimum-wage-in-glasgow-scotland",
      "minimum-wage-in-edinburgh-scotland",
      "minimum-wage-aberdeen",
      "minimum-wage-dundee",
      "unemployment-scotland",
    ],
  },
  {
    id: "councils-and-council-tax",
    name: "Councils and council tax",
    line: "What your council charges, what it spends and how to pay less.",
    hue: "tax",
    slugs: [
      "glasgow-city-council-dmarc-email-spoofing",
      "scottish-councils-school-taxi-spending",
      "best-performing-councils-scotland",
      "how-council-tax-works-scotland",
      "council-tax-rises-scotland-2026-27",
      "check-council-tax-band",
      "council-tax-reduction-scotland",
      "single-person-discount-council-tax-scotland",
      "water-rates-scotland",
    ],
  },
  {
    id: "housing-and-homelessness",
    name: "Housing and homelessness",
    line: "Rent, help with housing costs and people without a home.",
    hue: "homes",
    slugs: [
      "scottish-government-homelessness-statistics-error",
      "how-to-cut-homelessness-in-scotland",
      "rough-sleeping-scotland-christmas",
      "scotland-rent-gap-investigation",
      "local-housing-allowance-rent-shortfall-scotland",
      "discretionary-housing-payment-scotland",
      "buchanan-galleries-man-council-houses",
    ],
  },
  {
    id: "poverty",
    name: "Poverty in Scotland",
    line: "What poverty means, what causes it and who it affects.",
    hue: "area",
    slugs: ["do-people-in-poverty-work", "what-does-poverty-mean", "causes-of-poverty", "east-vs-west-dunbartonshire"],
  },
  {
    id: "nhs-and-health",
    name: "NHS and health",
    line: "Hospital waits, patient safety and how long people live.",
    hue: "investigations",
    slugs: [
      "scottish-government-nhs-grampian-redaction-failure",
      "scotland-drug-deaths-worst-in-europe",
      "scotland-ae-waiting-times",
      "nhs-grampian-cancer-surgery",
      "christmas-suicide-myth-new-years-day-scotland",
      "drug-deaths-scotland-deprivation",
      "life-expectancy-glasgow",
    ],
  },
  {
    id: "crime",
    name: "Crime and policing",
    line: "What the recorded crime figures show, and what they leave out.",
    hue: "money",
    slugs: [
      "north-ayrshire-crime-fell-scotland",
      "shoplifting-scotland-record-high",
      "glasgow-sex-crime-rise-migrants",
      "crime-rate-glasgow",
    ],
  },
  {
    id: "mp-expenses",
    name: "MP and MSP expenses",
    line: "What our politicians claimed, what taxpayers paid and who gave them gifts.",
    hue: "reps",
    slugs: [
      "scottish-mps-flights-climate-expenses",
      "zubir-ahmed-mp-london-hotels-glasgow",
      "torcuil-crichton-mp-coaching-expenses-western-isles",
      "christine-jardine-mp-christmas-lunch-expenses",
      "gregor-poynton-mp-four-tv-licences-livingston",
      "euan-stainbank-mp-billboard-expenses-falkirk",
      "chris-law-mp-3090-broadband-expenses-dundee",
      "angus-macdonald-mp-speech-coach-drains-expenses",
      "pamela-nash-mp-furniture-expenses-motherwell",
      "john-lamont-mp-iphone-expenses-borders",
      "graeme-downie-mp-dinner-expenses-dunfermline",
      "scottish-mp-msp-expenses-what-it-could-buy",
      "energy-minister-michael-shanks-flights-rutherglen",
      "scottish-mps-london-homes-152-sitting-days",
      "kilmarnock-mp-23437-electricity-bill",
      "scottish-mps-tv-licence-expenses",
      "worst-scottish-mp-expenses",
      "scottish-mp-expenses-and-freebies-investigation",
      "maree-todd-miami-car-hire",
      "snp-ministerial-cars-scotland",
      "meghan-gallacher-msp-low-expenses",
      "msp-edinburgh-flats-commuter-belt",
      "msp-expenses-scotland-investigation",
      "operation-branchform-snp-money-timeline",
    ],
  },
  {
    id: "contact-your-politicians",
    name: "Contact your politicians",
    line: "Find your MP, MSP or councillor and write to them.",
    hue: "tax",
    slugs: ["who-is-my-msp", "who-is-my-local-councillor-by-postcode", "how-to-contact-your-mp-or-msp"],
  },
  {
    id: "schools-and-modern-studies",
    name: "Schools and Modern Studies",
    line: "Past papers, course guides and who gets to university.",
    hue: "schools",
    slugs: [
      "simd-university-entry-scotland",
      "modern-studies",
      "national-5-modern-studies",
      "higher-modern-studies",
      "higher-modern-studies-past-papers",
      "nat-5-modern-studies-past-papers",
      "advanced-higher-modern-studies",
    ],
  },
];

const bySlug = new Map(topics.flatMap((topic) => topic.slugs.map((slug) => [slug, topic] as const)));

export function articleTopic(slug: string): Topic | undefined {
  return bySlug.get(slug);
}

/** The colour itself, for bars and dots. */
export const topicColor = (topic: Topic) => `var(--hub-${topic.hue})`;
/** The same colour darkened toward the ink, so it is readable as small text in both themes. */
export const topicTextColor = (topic: Topic) => `color-mix(in srgb, var(--hub-${topic.hue}) 80%, var(--ink))`;
/** For text on the navy panels. */
export const topicColorOnDark = (topic: Topic) => `var(--hub-${topic.hue}-bar)`;

/** Sort a list into topics, keeping the list's own order inside each. Empty topics are left out. */
export function groupByTopic<T extends { slug: string }>(items: T[]): Array<{ topic: Topic; items: T[] }> {
  return topics
    .map((topic) => ({ topic, items: items.filter((item) => articleTopic(item.slug) === topic) }))
    .filter((group) => group.items.length > 0);
}
