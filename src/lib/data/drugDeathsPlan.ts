/**
 * Figures behind the drug deaths investigation. Every number is published;
 * nothing here is modelled. The plan costs live with the article text and are
 * marked there as our own estimates.
 */

/** NRS main tables, Table 1. Drug use deaths registered each year. */
export const deathsByYear: readonly (readonly [year: number, deaths: number])[] = [
  [1996, 244], [1997, 224], [1998, 249], [1999, 291], [2000, 292], [2001, 333],
  [2002, 382], [2003, 319], [2004, 356], [2005, 336], [2006, 420], [2007, 455],
  [2008, 574], [2009, 545], [2010, 485], [2011, 584], [2012, 581], [2013, 527],
  [2014, 614], [2015, 706], [2016, 868], [2017, 934], [2018, 1187], [2019, 1280],
  [2020, 1339], [2021, 1330], [2022, 1051], [2023, 1172], [2024, 1017], [2025, 1133],
];

/** What was going on in a few of those years. */
export const yearNotes: Record<number, string> = {
  1996: "The first year in this set of figures.",
  2000: "The average age of the people who died was 32. By 2025 it was 46.",
  2016: "Ministers cut more than a fifth from the main money for local drug and alcohol teams.",
  2019: "The Scottish Government said drug deaths were a public health emergency.",
  2020: "The worst year on record.",
  2021: "The government started a five year plan to cut deaths, with £250 million to spend.",
  2022: "There were 279 fewer deaths than the year before. Then they went back up.",
  2025: "Up by 116 in a year. Cocaine played a part in more than half of the deaths.",
};

/**
 * NRS extra tables, Table 2X, using the European definition: drug induced
 * deaths per million people aged 15 to 64. Scotland is shown for 2024 to line up with
 * most countries (its 2025 rate is 276.9); the rest are their latest year.
 */
export const europeRates: readonly (readonly [country: string, rate: number, year: number])[] = [
  ["Scotland", 246, 2024], ["Estonia", 112, 2024], ["Ireland", 78, 2022], ["Norway", 75, 2024],
  ["Finland", 69, 2024], ["Latvia", 65, 2024], ["Slovenia", 58, 2024], ["Sweden", 55, 2024],
  ["Lithuania", 42, 2024], ["Austria", 42, 2024], ["Spain", 40, 2023], ["Denmark", 38, 2024],
  ["Germany", 35, 2024], ["Greece", 33, 2022], ["Croatia", 28, 2024], ["Malta", 28, 2024],
  ["Netherlands", 28, 2024], ["Luxembourg", 26, 2024], ["Belgium", 21, 2022], ["France", 17, 2023],
  ["Portugal", 15, 2023], ["Poland", 13, 2023], ["Bulgaria", 12, 2024], ["Cyprus", 12, 2024],
  ["Slovakia", 11, 2024], ["Czechia", 10, 2024], ["Türkiye", 7, 2024], ["Italy", 6, 2024],
  ["Hungary", 3, 2024], ["Romania", 3, 2024],
];

/** PHS National Drug Related Deaths Database: 996 people whose deaths were registered in 2022. */
export const lastSixMonths = [
  { id: "any", label: "Treatment, custody or hospital", pct: 65, people: 649, text: "had been seen in their last six months. They’d had drug treatment, been in custody or left hospital.", ask: "Each one was a chance to ask how they were doing. We can’t say how many of the deaths could have been stopped." },
  { id: "treatment", label: "Drug treatment", pct: 53, people: 523, text: "had been in touch with a drug treatment service.", ask: "Who phones when they miss an appointment or don’t pick up their medicine?" },
  { id: "hospital", label: "Hospital", pct: 29, people: 286, text: "had been in hospital and then left.", ask: "Did anyone from drug treatment meet them before they left the ward?" },
  { id: "mind", label: "Mental health", pct: 18, people: 174, text: "had been in touch with a mental health service.", ask: "Did they get help with their mental health and their drug use, or get sent from one place to another?" },
  { id: "police", label: "Police custody", pct: 13, people: 112, text: "had been in police custody.", ask: "Did they walk out with a naloxone kit and a name to call?" },
  { id: "social", label: "Social work", pct: 12, people: 123, text: "had been in touch with social work.", ask: "Did social work and the drug team know about each other?" },
  { id: "prison", label: "Prison", pct: 6, people: 44, text: "had been in prison.", ask: "Was their medicine and a bed sorted before the gate opened?" },
] as const;
