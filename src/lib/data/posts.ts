import { snpMoneyTimelineSources } from "@/lib/data/snpMoneyTimeline";
import type { QuickAnswerData } from "@/components/QuickAnswer";
import { MINIMUM_WAGE, REAL_LIVING_WAGE, bandFor, pounds } from "@/lib/data/quickAnswers";
import {
  ADULT_DISABILITY_PAYMENT,
  BANK_HOLIDAY_SOURCE,
  BEST_START,
  CARER_SUPPORT_PAYMENT,
  PENSION_AGE_WINTER_HEATING,
  SOCIAL_SECURITY_SCOTLAND,
  SSS_SOURCE,
  WINTER_HEATING_PAYMENT,
  YOUNG_CARER_GRANT,
} from "@/lib/data/benefits";
import { ASHE_2026, CITY_PAY, PRIVATE_RENTS, SCOTLAND_JOBS_HOURLY, asheCouncil, cityBudget, minimumWageNext, minimumWageNow } from "@/lib/data/money";
import { waterCharges2026, BAND_LETTERS } from "@/lib/data/councilTax";
import { COUNCIL_SEARCH_NAMES } from "@/lib/routeMap";
import { BAND_PROPOSALS, COUNCIL_TAX_REDUCTION, LOTHIAN_VJB_SOURCE, SCOTTISH_WATER, SECOND_ADULT_REBATE, SINGLE_PERSON_DISCOUNT, WATER_CHARGES_REDUCTION, bandValueLabel } from "@/lib/data/councilTaxHelp";
import { scotlandPoverty } from "@/lib/data/scotland";
import { ADVANCED_HIGHER_MODERN_STUDIES, HIGHER_MODERN_STUDIES, JRF_SCOTLAND_2026, MODERN_STUDIES_EXAMS_2027, MODERN_STUDIES_LINKS, MODERN_STUDIES_PAST_PAPERS, N5_MODERN_STUDIES, QS_REPLACED_SQA, QS_SOURCE, plainPeriod } from "@/lib/data/schools";
import { ANNUAL_POPULATION_SURVEY, COUNCILLOR_SOURCE, COUNCILLOR_TOTALS, COUNCIL_UNEMPLOYMENT, GLASGOW_CRIME, GLASGOW_CRIME_PREVIOUS, LABOUR_MARKET, LABOUR_MARKET_LATEST, LIFE_EXPECTANCY, LIFE_EXPECTANCY_LATEST, LOCAL_ELECTION_2027, SCOTTISH_PARLIAMENT, TOTAL_MSPS, changePct, councilSearchName, pct, pointsChange, years } from "@/lib/data/local";

/**
 * Plain-English articles and their search/wayfinding metadata.
 *
 * The first screen gives a normal reader the answer. The same article then
 * exposes the dates, definitions and original sources that a journalist or
 * representative may need to check it.
 */

/*
 * Each category carries two colours, because one cannot serve both backgrounds.
 *
 * `color` is tuned for the light index. Moved onto a dark slab it stops being
 * legible: --brand manages 3.14:1 on --deep and --warn-text 2.77:1, against the
 * 4.5:1 this size of text needs. "Politics explained" was close to unreadable
 * on the blog hero and on the homepage rail.
 *
 * `colorOnDark` is the same idea in a light key, and every value is measured at
 * 7:1 or better on --deep. Two of them were already in use in
 * blog/[slug]/opengraph-image.tsx, which had run into this first and fixed it
 * locally with a ternary; that now reads from here instead.
 */
export const postCategories = [
  {
    slug: "money-and-bills",
    name: "Money and bills",
    description: "Why food, rent, energy and wages no longer add up in Scotland. See what each one costs now and who controls the rules that set the price.",
    color: "var(--action-text)",
    colorOnDark: "#8bb8ff",
  },
  {
    slug: "poverty-explained",
    name: "Poverty explained",
    description: "The words and the numbers stripped of jargon: what poverty officially means, how it is measured in Scotland, and the proof under every figure.",
    color: "var(--brand)",
    colorOnDark: "#8fa8ff",
  },
  {
    slug: "take-action",
    name: "Take action",
    description: "Simple ways to make the people with power answer for what they decide: who to write to, what to ask and what happens after you press send.",
    color: "var(--good-text)",
    colorOnDark: "#3ddc9a",
  },
  {
    /*
     * The slug stays "politics-explained" while the label reads
     * "Investigations". A slug change would move a live category URL for the
     * sake of tidiness, and this one has a real page behind it. If this
     * section ever holds more than the Branchform timeline, migrate the slug
     * properly with a redirect rather than quietly breaking the old one.
     */
    slug: "politics-explained",
    name: "Investigations",
    description: "What the records reveal about Scotland’s NHS, housing, councils and politicians.",
    color: "var(--warn-text)",
    colorOnDark: "#f5b53d",
  },
] as const;

export type PostCategorySlug = (typeof postCategories)[number]["slug"];

export type Post = {
  slug: string;
  title: string;
  /** Optional search/social title when the natural on-page H1 should read differently. */
  seoTitle?: string;
  newsArticle?: boolean;
  exclusiveAnalysis?: boolean;
  /** Meta description and card text. Written for a search result, not a headline. */
  description: string;
  /** The opening line on the post itself. */
  standfirst: string;
  /** ISO date published. */
  date: string;
  /** ISO date the content was last revised. Shown as "Last updated". */
  updated?: string;
  /**
   * ISO date of a source check. For a partial review, name exactly what was
   * verified in checkedScope. Never reuse the publication date as a check.
   */
  checked?: string;
  checkedScope?: string;
  category: PostCategorySlug;
  tags: string[];
  readingMinutes: number;
  /** The answer box that opens the page. Money, council tax and benefit guides have one. */
  quickAnswer?: QuickAnswerData;
  quickTake?: { lead: string; detail: string; section: string }[];
  /** Preserve guide placement when it has an editorial image. */
  guideImage?: boolean;
  /** Optional: a guide without a photograph gets the Saltire cover instead. */
  image?: {
    src: string;
    alt: string;
    caption: string;
    aspect?: "landscape" | "wide" | "video";
    objectPosition?: string;
    /** Optional credit, e.g. for a data graphic. */
    creditLabel?: string;
    /**
     * Optional version for listing cards, which crop to anything from square
     * to about 2:1. A wide data graphic loses its title and labels in that
     * crop, so it can supply one composed to survive it. Falls back to src.
     */
    cardSrc?: string;
  };
  /** Optional direct Open Graph image. Falls back to the generated post card. */
  shareImage?: {
    src: string;
    width: number;
    height: number;
    type: string;
    /** For a card with words on it. Falls back to the hero photo's alt text. */
    alt?: string;
  };
  /** Explicit headings keep the contents list honest and stable. */
  toc: { id: string; label: string }[];
  /** Feeds FAQPage structured data and the questions block at the foot. */
  faq: { q: string; a: string }[];
  /** Source ids from src/lib/data/sources.ts. */
  sourceIds: string[];
};

export const featuredInvestigation = "nhs-grampian-cancer-surgery";

export const posts: Post[] = [
  {
    slug: "glasgow-city-council-dmarc-email-spoofing",
    exclusiveAnalysis: true,
    newsArticle: true,
    title: "Glasgow City Council is the only council in Scotland that still leaves the door open to fake emails",
    seoTitle: "Glasgow City Council: Only council not blocking fake emails",
    description: "We checked all 32 Scottish councils. Thirty one block fake emails or send them to spam. Only Glasgow City Council leaves them unblocked.",
    standfirst: "We checked every council in Scotland. Thirty one tell Gmail and Outlook to block or junk fake emails sent in their name. Only Glasgow City Council does not. We sent ourselves a fake Council Tax demand from @glasgow.gov.uk to prove it.",
    date: "2027-01-01",
    updated: "2027-01-02",
    checked: "2027-01-01",
    checkedScope: "live DNS DMARC and SPF records for all 32 Scottish councils",
    category: "politics-explained",
    tags: ["Glasgow City Council", "Scams", "DMARC", "Email security", "Council Tax", "Cyber security"],
    readingMinutes: 8,
    quickTake: [
      { lead: "31 of 32 councils", detail: "in Scotland block fake emails or send them to spam. Only Glasgow leaves them unblocked across 297,021 homes.", section: "only-one" },
      { lead: "We proved it on video", detail: "We sent a fake @glasgow.gov.uk Council Tax demand to our own inbox and filmed it live so you know it is not AI.", section: "proof" },
      { lead: "Warned about scammers after 2025 cyber attack", detail: "In June 2025, a cyber attack knocked services offline and Glasgow warned residents about scammers pretending to be the council. Yet 18 months on, it still leaves fake council emails unblocked.", section: "cyber-attack" },
      { lead: "Protect yourself now", detail: "Jump to our five scam rules, the 32 council checker, or a 10 second check for business owners.", section: "protect" },
    ],
    image: {
      src: "/images/editorial/glasgow-city-council-dmarc-email-spoofing.webp",
      alt: "A Glasgow resident sitting at a kitchen table in a tenement flat looks concerned while reading a message on a smartphone beside an unopened brown envelope.",
      aspect: "wide",
      caption: "Without email blocking switched on, scammers can send fake payment demands that appear to come from @glasgow.gov.uk.",
      creditLabel: "AI-generated image.",
    },
    shareImage: {
      src: "/images/share/glasgow-city-council-dmarc-email-spoofing.jpg",
      width: 1200,
      height: 630,
      type: "image/jpeg",
    },
    toc: [
      { id: "proof", label: "Watch the fake email video" },
      { id: "only-one", label: "How it works and scammer risk" },
      { id: "cyber-attack", label: "2025 cyber attack and scam warning" },
      { id: "unfinished", label: "Test mode, dead tool and 5 min fix" },
      { id: "all-32", label: "Check all 32 Scottish councils" },
      { id: "protect", label: "Stay safe and check your company" },
      { id: "who-is-responsible", label: "Who runs the council’s IT" },
      { id: "questions", label: "Six questions for the council" },
      { id: "author-and-proof", label: "Who ran this and press proof" },
      { id: "check-and-press", label: "Check it live and keep pressing" },
      { id: "part-2", label: "Coming next: Part 2" },
      { id: "why-publish", label: "Legal note and why we published" },
      { id: "method", label: "How we checked all 32 councils" },
    ],
    faq: [],
    sourceIds: [
      "dmarc-glasgow-dns",
      "dmarc-ncsc-guidance",
      "dmarc-ncsc-report",
      "dmarc-ncsc-mail-check-retired",
      "glasgow-cyber-incident-council",
      "glasgow-cyber-incident-futurescot",
      "glasgow-cyber-incident-stv",
      "dmarc-saa-dwellings",
    ],
  },
  {
    slug: "scottish-government-homelessness-statistics-error",
    exclusiveAnalysis: true,
    newsArticle: true,
    title: "Scottish Government quietly fixed five years of wrong homelessness percentages and told nobody",
    seoTitle: "Scottish Government silently fixed five years of wrong homelessness stats",
    description: "We caught ten wrong rough sleeping percentages in an official Scottish Government spreadsheet, up to six times too high. Officials fixed the file quietly with zero correction notice.",
    standfirst: "Nine days before pulling eight NHS Grampian files over botched redactions, Scottish Government statisticians quietly swapped out a spreadsheet filled with five years of bad maths. How many other official figures are wrong?",
    date: "2027-01-01",
    checked: "2027-01-01",
    checkedScope: "original and live Scottish Government homelessness workbooks and gov.scot publication pages",
    category: "politics-explained",
    tags: ["Scottish Government", "Homelessness", "Official statistics", "Rough sleeping", "NHS Grampian", "Data quality"],
    readingMinutes: 6,
    quickTake: [
      { lead: "Up to 6x too high.", detail: "Every percentage in sheet RT2 was wrong for 90 days. In 2022/23 the table printed 18.5% instead of 3.0%.", section: "the-error" },
      { lead: "Silent fix.", detail: "We emailed on 20 December. Officials swapped the file at 9.07am the next day with zero correction notice on gov.scot.", section: "silent-fix" },
      { lead: "Still sloppy.", detail: "Nine of ten data sheets still have zero formulas, typos remain live, and 2024/25 counts still clash.", section: "inside-the-file" },
      { lead: "A wider pattern.", detail: "Nine days later came the NHS Grampian redaction failure. How many more Scottish figures are wrong?", section: "pattern" },
    ],
    image: {
      src: "/images/editorial/scottish-government-homelessness-statistics-error.webp",
      alt: "Printed statistical tables, grey folders, a laptop displaying blurred spreadsheet columns, a brass ruler and a red pen on a desk beside an Edinburgh window.",
      aspect: "wide",
      caption: "None of the ten data sheets in the original refugee homelessness workbook contained a single Excel formula.",
      creditLabel: "AI-generated image.",
    },
    shareImage: {
      src: "/images/share/scottish-government-homelessness-statistics-error.jpg",
      width: 1200,
      height: 630,
      type: "image/jpeg",
    },
    toc: [
      { id: "the-error", label: "Five years of bad maths" },
      { id: "silent-fix", label: "Fixed quietly without notice" },
      { id: "timeline", label: "How the error played out" },
      { id: "inside-the-file", label: "Inside a shocking spreadsheet" },
      { id: "pattern", label: "Homelessness, then NHS Grampian" },
      { id: "questions", label: "Five questions for ministers and OSR" },
      { id: "method", label: "How we checked the files" },
    ],
    faq: [],
    sourceIds: [
      "stats-homeless-docs",
      "stats-homeless-main",
      "stats-revisions-policy",
      "stats-osr-code",
      "grampian-redact-notice",
    ],
  },
  {
    slug: "scottish-government-nhs-grampian-redaction-failure",
    exclusiveAnalysis: true,
    newsArticle: true,
    title: "Scottish Government redacted a patient’s medical details twice and published them in full in the same document",
    seoTitle: "NHS Grampian patient details redacted twice and published in the same file",
    description: "Scotland Counted found the same sentence about an NHS Grampian patient in three places in one government file. Two copies were redacted. The third was printed in full.",
    standfirst: "The Scottish Government took eight NHS Grampian files down. At 6.35pm on 30 December we could still read the same details on its own website and NHS Grampian’s.",
    date: "2026-12-30",
    checked: "2026-12-30",
    category: "politics-explained",
    tags: ["NHS Grampian", "Scottish Government", "Patient privacy", "Patient safety", "FOI", "Aberdeen Royal Infirmary"],
    readingMinutes: 6,
    quickTake: [
      { lead: "One file", detail: "contained three copies of the same report. Two left out a sentence. One printed it in full.", section: "still-live" },
      { lead: "NHS Grampian", detail: "said it had redacted the report to protect families.", section: "assurance" },
      { lead: "A letter about a death", detail: "appeared twice. Only one copy gave the date and the injury.", section: "deaths" },
      { lead: "Nine mobile numbers", detail: "appeared in staff emails. We found four of them redacted elsewhere in the same file.", section: "mobiles" },
    ],
    image: {
      src: "/images/editorial/nhs-grampian-redaction-failure-scotland.webp",
      alt: "St Andrew's House in Edinburgh, headquarters of the Scottish Government, seen from above with Saltire flags flying outside.",
      aspect: "wide",
      caption: "St Andrew’s House in Edinburgh, the headquarters of the Scottish Government.",
      creditLabel: "ozz13x, Wikimedia Commons. CC BY 2.0.",
    },
    shareImage: {
      src: "/images/share/nhs-grampian-redaction-failure-scotland.jpg",
      width: 1200,
      height: 630,
      type: "image/jpeg",
    },
    toc: [
      { id: "still-live", label: "What was online and for how long?" },
      { id: "assurance", label: "What NHS Grampian told families" },
      { id: "deaths", label: "What the papers disclosed about deaths" },
      { id: "mobiles", label: "Nine mobile numbers" },
      { id: "timeline", label: "When the files came down" },
      { id: "wrong-section", label: "The wrong section of the law" },
      { id: "questions", label: "Five questions for the government and NHS Grampian" },
      { id: "action", label: "Ask your MSP to follow up" },
      { id: "method", label: "How we checked the documents" },
    ],
    faq: [],
    sourceIds: [
      "grampian-redact-notice",
      "grampian-redact-assurance",
      "grampian-redact-ico",
      "grampian-redact-foisa-s38",
      "grampian-redact-foisa-s28",
      "grampian-redact-st-andrews-photo",
    ],
  },
  {
    slug: "scotland-drug-deaths-worst-in-europe",
    title: "Scotland’s drug death rate is the worst of 30 countries. Here’s what’s going wrong and how we’d fix it",
    seoTitle: "Scotland has the highest recorded drug death rate of 30 countries",
    description: "Drugs like heroin killed 201 people in a year after their NHS treatment stopped. See how Scotland’s test hides dropouts, why MSPs left out dealers, and what we’d change.",
    standfirst: "A drug team can lose every new patient and still score full marks. MSPs agreed how to stop drug deaths and didn’t mention dealers once. We compared 30 countries, traced the drugs back to where they start and wrote a plan to stop people dying.",
    date: "2026-12-25",
    checked: "2026-12-25",
    category: "politics-explained",
    tags: ["Drug deaths", "Naloxone", "NHS Scotland", "Mental health", "Prevention", "Maree Todd"],
    readingMinutes: 24,
    quickTake: [
      { lead: "Four deaths a week after treatment.", detail: "In one year, drugs like heroin killed 201 people whose NHS treatment had stopped. The test only counts people still there. Lose new patients, and the score goes up.", section: "gone" },
      { lead: "Party games beat common sense.", detail: "MSPs voted to use every lever available to stop drug deaths, yet voted down every amendment on drug gangs, justice and death targets. Dealers aren’t in the final motion once.", section: "vote" },
      { lead: "Only in Scotland.", detail: "We checked 30 countries. Scotland is the only one where drugs kill more people in a year than are in prison for drug crimes.", section: "vote" },
      { lead: "15,000 tips into a black hole.", detail: "Crimestoppers got 15,000 reports about making and selling drugs here in a year. We couldn’t find out how many dealers were caught.", section: "report" },
      { lead: "Two rules we want changed.", detail: "Make chemists tell drug teams if someone misses three days. Make police decide on every dealer report in 28 days.", section: "plan" },
    ],
    image: {
      src: "/images/editorial/drug-deaths-who-knocks.webp",
      alt: "A support worker with a rucksack and a yellow medical case knocks on a flat door in a tiled tenement stairwell.",
      aspect: "video",
      caption: "When someone stops coming for their medicine, who goes and finds them?",
      creditLabel: "AI-generated image.",
    },
    toc: [
      { id: "gone", label: "The test that hides dropouts" },
      { id: "vote", label: "What MSPs left out" },
      { id: "supply", label: "Dealers, cocaine and police" },
      { id: "report", label: "Reporting a dealer safely" },
      { id: "uk", label: "Scotland, the UK and Europe" },
      { id: "why", label: "Why Scotland, and why Poland" },
      { id: "wrong", label: "What Scotland gets wrong" },
      { id: "abroad", label: "Prevention and what works abroad" },
      { id: "rehab", label: "The Thistle and NHS rehab" },
      { id: "plan", label: "Our plan, costs and impact" },
      { id: "act", label: "Ask your MSP and get help" },
    ],
    faq: [],
    sourceIds: [
      "nrs-drug-deaths-2025", "drugs-uk-people", "drugs-europe", "drugs-eurostat", "drugs-edr", "drugs-opioid-numbers", "drugs-poverty",
      "drugs-france", "drugs-us-hospital", "drugs-massachusetts", "drugs-england-prison", "drugs-rewards", "drugs-rewards-guide", "drugs-vancouver", "drugs-zurich", "drugs-iceland", "drugs-portugal", "drugs-rooms-world", "drugs-rooms-rand", "drugs-rooms-use", "drugs-rooms-detox", "drugs-thistle-neighbours", "drugs-thistle-business", "drugs-thistle-needles", "drugs-thistle-study", "drugs-thistle-cost", "drugs-rehab-beds", "drugs-rehab-results", "drugs-rehab-leap", "drugs-rehab-leaving", "drugs-us-rehab", "drugs-us-deaths", "drugs-force-law", "drugs-force-sweden-law", "drugs-force-review", "drugs-force-old-review", "drugs-force-sweden", "drugs-force-medicine", "drugs-database", "drugs-mat", "drugs-mat24", "drugs-mat23", "drugs-mat26", "drugs-lost-deaths", "drugs-lost-fife", "drugs-lost-fife-project", "drugs-lost-forth", "drugs-lost-count", "drugs-lost-weeks", "drugs-lost-back", "drugs-lost-newyork", "drugs-lost-phoenix", "drugs-lost-promise", "drugs-lost-missed", "drugs-outreach", "drugs-final",
      "drugs-audit", "drugs-audit-2022", "drugs-plan", "drugs-next", "drugs-money", "drugs-planet", "drugs-radar",
      "drugs-oat", "drugs-treatment", "drugs-cocaine", "drugs-cohort", "drugs-why-uk", "drugs-why-tablets", "drugs-why-heroin", "drugs-why-glasgow", "drugs-why-childhood", "drugs-aces", "drugs-flip-motion", "drugs-flip-debate", "drugs-flip-labour", "drugs-flip-con", "drugs-flip-green", "drugs-flip-ni", "drugs-flip-ministers", "drugs-flip-courts", "drugs-supply-nca", "drugs-supply-shed", "drugs-supply-nitazenes", "drugs-supply-school", "drugs-supply-sewage", "drugs-supply-one-drug", "drugs-supply-heart", "drugs-supply-counted", "drugs-supply-survey", "drugs-supply-hair", "drugs-supply-italy", "drugs-supply-italy-first", "drugs-supply-police-europe", "drugs-supply-police", "drugs-supply-gangs", "drugs-supply-prison", "drugs-supply-crimes", "drugs-supply-courts", "drugs-supply-warnings", "drugs-supply-class-a", "drugs-supply-australia", "drugs-supply-canada", "drugs-supply-raids", "drugs-supply-press", "drugs-supply-seized", "drugs-supply-poland-courts", "drugs-supply-poland-law", "drugs-supply-poland-police", "drugs-supply-premises", "drugs-supply-life", "drugs-supply-easy", "drugs-supply-short", "drugs-supply-close", "drugs-supply-street", "drugs-supply-silence", "drugs-supply-tips", "drugs-supply-watchdog", "drugs-supply-confidence", "drugs-supply-visits", "drugs-supply-dutch", "drugs-school", "drugs-education", "drugs-thistle",
      "drugs-checking-asked", "drugs-checking-open", "drugs-nhs-overdose", "drugs-naloxone-post", "drugs-find", "drugs-emergency-2019",
    ],
  },
  {
    slug: "maree-todd-miami-car-hire",
    title: "Taxpayers paid £5,458 for car hire on Maree Todd’s World Cup visit. Flights for all five people cost just £27 more",
    description: "Maree Todd’s Miami trip cost taxpayers £14,303 for five people. More than a third went on car hire. See the bill, her car journeys at home and her Edinburgh flat.",
    standfirst: "The Scottish Government tells us what each person spent on flights and hotels. For more than a third of the Miami bill, all we get is a price for car hire.",
    date: "2026-12-23",
    checked: "2026-12-23",
    seoTitle: "Maree Todd’s £5,458 World Cup Car Hire Bill in Miami",
    category: "politics-explained",
    tags: [
      "Maree Todd",
      "MSP expenses",
      "Ministerial cars",
      "World Cup"
    ],
    readingMinutes: 3,
    image: {
      src: "/images/editorial/maree-todd-expenses.jpg",
      alt: "Maree Todd MSP",
      caption: "Maree Todd attended Scotland’s match against Brazil in Miami on 24 June 2026.",
      creditLabel: "© Scottish Parliament."
    },
    toc: [
      {
        id: "miami",
        label: "What taxpayers got for £5,458"
      },
      {
        id: "cars",
        label: "Her government cars back home"
      },
      {
        id: "flat",
        label: "Council tax on the Edinburgh flat"
      },
      {
        id: "records",
        label: "Check the numbers"
      }
    ],
    faq: [],
    sourceIds: [
      "sp-allowances-open-data",
      "sc-car-files",
      "sc-car-rules",
      "sc-nov-travel",
      "sc-miami",
      "sc-miami-tickets",
      "sc-flat-uplift"
    ]
  },
  {
    slug: "scammed-bank-refund-scotland",
    title: "I’ve been scammed in Scotland. Does my bank have to give me my money back?",
    seoTitle: "Scammed in Scotland? Get Your Money Back From the Bank",
    description: "What to do after a scam in Scotland. When your bank must refund you, how to report it to Police Scotland and using the sheriff court. Free complaint letter.",
    standfirst: "You can still be entitled to a refund even if you sent the money yourself. Here’s what to say on the first call, how to fight a refusal and where Scots law works differently from the English advice you’ll find online.",
    date: "2026-12-23",
    checked: "2026-12-23",
    category: "money-and-bills",
    tags: ["Scams", "Bank refunds", "Police Scotland", "Scots law", "Sheriff court", "Chargeback", "Financial Ombudsman"],
    readingMinutes: 13,
    quickAnswer: {
      label: "If it’s just happened",
      detail: "Call your bank now on the number printed on your card or statement. Ask it to secure the account and try to stop the money. You can gather the paperwork afterwards.",
      rows: [
        { label: "Report fraud to Police Scotland", value: "101" },
        { label: "Emergency", value: "999" },
        { label: "Advice Direct Scotland", value: "0808 164 6000" },
      ],
      nextStep: { label: "What to say to your bank", href: "#now" },
    },
    image: {
      src: "/images/editorial/scam-bank-refund-scotland.webp",
      alt: "A woman on the phone at her kitchen table takes notes beside her bank card.",
      caption: "Write down when you first called the bank and ask for a claim reference. Keep the complaint reference separately if you need to challenge the decision.",
      creditLabel: "AI-generated image.",
      aspect: "video",
    },
    toc: [
      { id: "now", label: "What to say on the first call" },
      { id: "police", label: "Call 101 and get a crime reference" },
      { id: "which", label: "Find your type of payment" },
      { id: "transfer", label: "I sent a bank transfer" },
      { id: "unauthorised", label: "Someone else took the money" },
      { id: "direct-debit", label: "A Direct Debit I didn’t agree to" },
      { id: "card", label: "I paid by card" },
      { id: "dispute", label: "The bank says it’s a civil dispute" },
      { id: "complaint", label: "Challenge a refusal and write your letter" },
      { id: "court", label: "Taking it to court in Scotland" },
      { id: "scotland", label: "Help in Scotland" },
    ],
    faq: [
      { q: "Do I need a police reference before I phone my bank?", a: "Phone the bank immediately. Report the fraud to Police Scotland on 101 and pass on the reference when you have it. In an emergency call 999." },
      { q: "Can I still claim if the money has left the scammer’s account?", a: "Yes. Ask the bank to assess your right to reimbursement even if it couldn’t recover the original transfer." },
      { q: "Do I report a scam to Action Fraud if I live in Scotland?", a: "No. Call Police Scotland on 101, or 999 in an emergency. Action Fraud was replaced by Report Fraud, which covers England, Wales and Northern Ireland." },
      { q: "How long do I have to go to court over a scam in Scotland?", a: "Most claims for money run out after five years in Scotland. In England it’s usually six. Claims of £5,000 or less use simple procedure at the sheriff court." },
      { q: "Do I have to pay someone to challenge my bank’s decision?", a: "No. You can complain to your bank and take the complaint to the Financial Ombudsman Service yourself for free." },
    ],
    sourceIds: ["refund-scots", "refund-police", "refund-crn", "refund-clearup", "refund-enquiries", "refund-fca", "refund-app", "refund-policy", "refund-warnings", "refund-fosapp", "refund-law", "refund-rbs", "refund-dd", "refund-cards", "refund-75", "refund-car", "refund-disp", "refund-limits", "refund-contact", "refund-review", "refund-local", "refund-recorded", "refund-fraud-act", "refund-copfs", "refund-compensation-order", "refund-simple-procedure", "refund-court-fees", "refund-prescription", "refund-fsma", "refund-asp", "refund-opg"],
  },
  {
    slug: "scotland-ae-waiting-times",
    title: "Five Scottish hospitals recorded 14,439 A&E stays over 12 hours. Here’s where we’d start",
    seoTitle: "Scotland’s A&E waits over 12 hours by hospital and a £2.5m plan",
    description: "Compare A&E waits at all 30 major Scottish departments. Five recorded 14,439 stays over 12 hours in 13 weeks. Here’s where we’d spend £2.5 million and why.",
    standfirst: "That’s nearly half the total at Scotland’s 30 major A&Es in just 13 weeks. Two of the five had fewer visits than last year, yet their long stays rose by 65% between them. Here’s what we’d do with £2.5 million and how you could tell if it worked.",
    date: "2026-12-23",
    checked: "2026-12-23",
    category: "politics-explained",
    tags: ["A&E waiting times", "NHS Scotland", "Hospitals", "Social care", "Delayed discharge"],
    readingMinutes: 11,
    image: {
      src: "/images/editorial/scotland-ae-waiting-times.webp",
      alt: "An older man in an orange waterproof sits alone beneath a hospital wall clock, with an ambulance outside the rain streaked window.",
      caption: "The clock runs from arrival until the patient goes home, moves to a ward or is transferred. It includes time spent getting care.",
      creditLabel: "AI-generated image.",
      aspect: "video",
    },
    toc: [
      { id: "five", label: "Where the long waits are" },
      { id: "hospital", label: "Find your hospital" },
      { id: "beds", label: "What Lanarkshire tells us" },
      { id: "shift", label: "Which shift would you buy?" },
      { id: "cost", label: "How we’d spend £2.5 million" },
      { id: "test", label: "What would count as success?" },
      { id: "numbers", label: "Check the figures" },
    ],
    faq: [
      {
        q: "Does a 12 hour stay mean nobody saw the patient for 12 hours?",
        a: "No. It includes assessment, tests, treatment and time waiting to leave A&E. The weekly figures don’t tell us how much of each visit was spent waiting for a bed.",
      },
      {
        q: "Is the £2.5 million plan NHS policy?",
        a: "No. It’s a Scotland Counted proposal for a trial. The budget and targets are ours. The hospital figures come from Public Health Scotland.",
      },
    ],
    sourceIds: ["phs-ae-weekly-dec26", "phs-ae-site-list", "phs-ae-month-oct26", "phs-ae-standard", "phs-ae-comparison", "phs-delays-oct26", "sg-flow-2026", "audit-nhs-2026", "homecare-price-scotland", "nhs24-urgent-care"],
  },
  {
    slug: "how-to-cut-homelessness-in-scotland",
    title: "How to cut homelessness in Scotland: step in before the last safe night",
    seoTitle: "How to cut homelessness in Scotland before it starts",
    description: "Who knows first that someone is about to lose their home? See the 19 reasons people asked for help, six ways it falls through and what we’d try first.",
    standfirst: "It could be the friend with the sofa, the boss cutting shifts or the landlord thinking of selling. We looked at 41,443 applications to see who could step in sooner.",
    date: "2026-12-20",
    updated: "2026-12-24",
    checked: "2026-12-24",
    category: "politics-explained",
    tags: ["Homelessness", "Rough sleeping", "Housing Options", "Edinburgh", "Glasgow", "Aberdeen", "Scottish Budget"],
    readingMinutes: 8,
    quickTake: [
      { lead: "43% of applications", detail: "gave being asked to leave, or a dispute or split with no violence recorded, as the main reason.", section: "causes" },
      { lead: "21,800 times", detail: "councils failed to offer a place in a year. Glasgow and Edinburgh made up 97% of them.", section: "bill" },
      { lead: "237 days", detail: "was the average time spent in temporary homes. We need more homes and earlier help.", section: "homes" },
      { lead: "Start with 180 cases", detail: "in Glasgow, Edinburgh and Aberdeen. Find out who knew first and what got in the way.", section: "test" },
    ],
    image: {
      src: "/images/editorial/homelessness-last-safe-night.webp",
      alt: "A woman on the phone sits outside a closed flat door with a suitcase, a bag of clothes and a duvet.",
      aspect: "video",
      caption: "Being asked to leave was the main reason given in 10,382 homeless applications in Scotland in 2025/26. Who could have helped before the bags were packed?",
    },
    toc: [
      { id: "causes", label: "Why people applied" },
      { id: "early", label: "Who could call first?" },
      { id: "missed", label: "Six ways help falls through" },
      { id: "bill", label: "When help comes too late" },
      { id: "homes", label: "Don’t we need more homes?" },
      { id: "cities", label: "Check your council" },
      { id: "money", label: "Would we save £86.6 million?" },
      { id: "test", label: "Start with 180 cases" },
      { id: "action", label: "What to ask your MSPs" },
    ],
    faq: [],
    sourceIds: [
      "homes-hostel-bill", "homes-promise", "homes-stays", "homes-hidden", "homes-emergency",
      "homes-refusal", "homes-safety", "homes-tables", "homes-why", "homes-case", "homes-stigma",
      "homes-prevention", "homes-field", "homes-housing-first", "homes-prevention-note", "homes-empty-table",
      "homes-alma", "homes-statute", "homes-duty", "homes-gov", "homes-stages", "homes-committee",
    ],
  },
  {
    slug: "rough-sleeping-scotland-christmas",
    title: "Rough sleeping claims more than doubled in Scotland. We found five years of errors in one official table",
    seoTitle: "Part 1 of 2: Scotland’s rough sleeping claims more than doubled",
    description: "A Scottish Government table shows 29% where the counts give 15.7%. We checked five years of figures and traced Reform’s claims about spending on refugees and veterans.",
    standfirst: "John Swinney gave no figure when asked how many Scots would sleep rough at Christmas. We checked what the records do show and tried to trace the £6.7 million and £4.6 million quoted by Reform.",
    date: "2026-12-17",
    updated: "2026-12-20",
    checked: "2026-12-20",
    category: "politics-explained",
    tags: ["Rough sleeping", "Homelessness", "Veterans", "Refugees", "John Swinney", "Malcolm Offord", "Thomas Kerr", "Reform UK"],
    readingMinutes: 6,
    quickTake: [
      { lead: "2,949 applications", detail: "reported someone sleeping rough the night before in 2025/26. Four years earlier it was 1,307.", section: "councils" },
      { lead: "No Christmas count", detail: "from John Swinney. We checked the figures street teams gave officials.", section: "briefing" },
      { lead: "29% or 15.7%?", detail: "The refugee table gives one rate. Its own counts give another. See all five years.", section: "veterans" },
      { lead: "£6.7m and £4.6m", detail: "are the sums Reform quoted. We traced the bills and tested how the figures might have been reached.", section: "claim" },
    ],
    image: {
      src: "/images/editorial/glasgow-rough-sleeping-at-christmas.webp",
      alt: "A man sleeps on cardboard in a Glasgow shop doorway as people walk past under Christmas lights.",
      aspect: "video",
      caption: "In Glasgow, about 1,260 homeless applications in 2025/26 reported that someone had slept rough the night before. A year earlier it was 1,050.",
    },
    toc: [
      { id: "briefing", label: "The missing Christmas count" },
      { id: "councils", label: "Where claims rose most" },
      { id: "veterans", label: "Five years of figures that don’t match" },
      { id: "claim", label: "What Reform said" },
      { id: "sums", label: "Three checks on the figures" },
    ],
    faq: [],
    sourceIds: ["rough-kerr", "rough-party", "rough-beresford", "rough-fmqs", "rough-kerr-answer", "rough-grants", "rough-payments", "rough-lines", "rough-revision", "rough-policy", "rough-health", "rough-nhs", "rough-unit", "rough-fund", "rough-budget", "rough-evaluation", "rough-fares", "rough-pilot", "rough-vh", "rough-tables", "rough-vquestion", "rough-question", "rough-winter", "rough-glasgow"],
  },
  {
    slug: "nhs-grampian-cancer-surgery",
    title: "Why were so many patients dying after cancer surgery in Aberdeen?",
    seoTitle: "NHS Grampian cancer surgery deaths in Aberdeen explained",
    description: "NHS Grampian had 11.5% of Scotland’s cases but 38.9% of deaths within 90 days of surgery for cancer of the pancreas or nearby organs from 2016 to 2024.",
    standfirst: "Between 2016 and 2024, 14 of 79 patients in Grampian died within 90 days of surgery for cancer of the pancreas or nearby organs. That was nearly five times the rate in the rest of Scotland.",
    date: "2026-12-19",
    checked: "2026-12-18",
    category: "politics-explained",
    tags: ["NHS Grampian", "Aberdeen Royal Infirmary", "Cancer surgery", "Patient safety", "Mohammed Habib", "NHS Tayside", "NHS Highland"],
    readingMinutes: 12,
    newsArticle: true,
    image: {
      src: "/images/editorial/aberdeen-royal-infirmary-cancer-surgery.jpg",
      alt: "The main entrance of Aberdeen Royal Infirmary on a wet winter day.",
      aspect: "wide",
      objectPosition: "50% 64%",
      caption: "Aberdeen Royal Infirmary in December 2025, a month before NHS Grampian stopped operations to remove parts of the liver or pancreas.",
      creditLabel: "Éimívici, Wikimedia Commons. CC BY-SA 4.0.",
    },
    shareImage: {
      src: "/images/editorial/aberdeen-royal-infirmary-cancer-surgery.jpg",
      width: 2000,
      height: 1506,
      type: "image/jpeg",
    },
    toc: [
      { id: "start", label: "The story in 60 seconds" },
      { id: "why", label: "Why did patients die?" },
      { id: "aberdeen", label: "Grampian and the rest of Scotland" },
      { id: "north", label: "Was it just Aberdeen?" },
      { id: "boards", label: "Compare the health boards" },
      { id: "timeline", label: "Who knew what and when?" },
      { id: "promise", label: "Scotland’s safety promise" },
      { id: "letters", label: "What the emails reveal" },
      { id: "answers", label: "What families still need to know" },
      { id: "help", label: "Help for patients and families" },
    ],
    faq: [],
    sourceIds: [
      "grampian-report", "grampian-liver-study", "grampian-pancreas-study", "grampian-nov-review", "grampian-expert", "grampian-nine-years", "grampian-action", "grampian-progress",
      "hpb-release", "hpb-first", "grampian-2024", "hpb-emails", "hpb-update", "grampian-wigmore", "grampian-later-deaths",
      "grampian-hiscox", "hpb-hearing", "grampian-board", "grampian-release", "grampian-later", "grampian-public",
      "grampian-statement", "hpb-letter", "hpb-debate", "hpb-his", "hpb-wider", "grampian-entrance", "grampian-anatomy",
    ],
  },
  {
    slug: "snp-ministerial-cars-scotland",
    exclusiveAnalysis: true,
    title: "280 government car trips between private addresses. Kate Forbes, Gillian Martin, Siobhian Brown and Maree Todd made 244 of them",
    seoTitle: "280 trips between private addresses. Forbes, Martin, Brown and Todd made 244",
    description: "Exclusive Scotland Counted analysis found four SNP ministers made 244 of the 280 government car trips between private addresses in 2024 and 2025.",
    standfirst: "Scottish ministers can book a car and driver to get to work. Taxpayers foot the bill. Who checks the trips between private addresses?",
    date: "2026-12-17",
    checked: "2026-12-17",
    category: "politics-explained",
    tags: ["SNP", "Ministerial cars", "Scottish Government", "Kate Forbes", "Gillian Martin", "Siobhian Brown", "Maree Todd", "Neil Gray", "Angela Constance"],
    readingMinutes: 6,
    quickTake: [
      { lead: "9,968 trips", detail: "were logged for 31 ministers in 2024 and 2025.", section: "ranking" },
      { lead: "280 trips", detail: "began and ended at private addresses.", section: "rules" },
      { lead: "Forbes, Martin, Brown and Todd", detail: "made 244 of those trips (87%).", section: "addresses" },
      { lead: "Angela Constance", detail: "led the list with 199 trips from January to August 2026.", section: "constance" },
      { lead: "Booking requests", detail: "aren’t routinely kept, the government says.", section: "oversight" },
      { lead: "£1,447,243", detail: "was the cost of the whole service in 2024/25.", section: "bill" },
    ],
    image: {
      src: "/images/editorial/scottish-car-service-model-3.jpg",
      alt: "A dark Tesla Model 3 parked at the kerb on a residential street",
      aspect: "landscape",
      caption: "The Scottish Government had nine Tesla Model 3s in October 2024. This photo shows the same model. We can’t link this particular car to the government fleet.",
      creditLabel: "Calreyn88 via Wikimedia Commons, CC BY-SA 4.0.",
    },
    shareImage: {
      src: "/images/share/snp-ministerial-cars-scotland-photo.jpg",
      width: 1200,
      height: 630,
      type: "image/jpeg",
    },
    toc: [
      { id: "addresses", label: "The four ministers behind 244 trips" },
      { id: "constance", label: "Angela Constance tops the 2026 car logs with 199 trips in eight months" },
      { id: "rules", label: "When taxpayers should pay" },
      { id: "alternatives", label: "The train alternative" },
      { id: "oversight", label: "The government doesn’t routinely keep requests for ministerial cars" },
      { id: "booking", label: "How Neil Gray’s office booked a week’s trips" },
      { id: "bill", label: "The cost of the whole service" },
      { id: "questions", label: "Four questions for the Scottish Government" },
      { id: "gray", label: "Neil Gray led the list in 2024 and 2025" },
      { id: "ranking", label: "All 31 ministers ranked by trips in 2024 and 2025" },
      { id: "check", label: "Check the figures" },
    ],
    faq: [],
    sourceIds: [
      "sc-car-files", "sc-car-bookings", "sc-cars-2026", "sc-car-fleet-2024", "sc-car-photo", "sc-car-policy", "sc-car-rules", "sc-car-costs",
      "sc-car-costs-earlier", "sc-gray-statement", "sc-cars-foi", "sc-member-parties",
    ],
  },
  {
    slug: "scotland-rent-gap-investigation",
    title: "Even cheaper rents are above the benefit limit in 15 of Scotland’s 18 rental areas",
    seoTitle: "Scotland’s rent gap | Two bedroom rents and benefits by area",
    description: "Two bedroom rents at the cheaper end of the market exceed the Universal Credit limit in 15 of 18 Scottish areas. Check 90 comparisons and your own rent.",
    standfirst: "We compared two bedroom rents with the most Universal Credit can pay towards them. Even a cheaper home leaves a £180 monthly gap in Lothian, £60 in Fife and £50 in Greater Glasgow.",
    date: "2026-12-16",
    checked: "2026-12-16",
    category: "politics-explained",
    tags: ["Rent", "Local Housing Allowance", "Universal Credit", "Fife", "Housing"],
    readingMinutes: 5,
    image: {
      src: "/images/editorial/edinburgh-rental-listings.webp",
      alt: "A woman in a red raincoat looking at flats in a letting agent’s window.",
      caption: "In Lothian, even a two bedroom flat at the cheaper end of the market leaves a £180 monthly gap.",
      creditLabel: "AI-generated image.",
      aspect: "video",
    },
    toc: [
      { id: "cheaper", label: "The cheaper end of the market" },
      { id: "all-areas", label: "All 18 areas" },
      { id: "fife", label: "Fife, Lothian and Glasgow" },
      { id: "your-rent", label: "Check your own rent" },
      { id: "method", label: "How we did the sums" },
    ],
    faq: [
      { q: "How much is the two bedroom rent gap in Fife?", a: "The average rent in the year to September 2026 was £885.65 a month. The Universal Credit limit was £590. That leaves £295.65 a month at that rent." },
      { q: "Does this mean every tenant has a shortfall?", a: "No. We compare local rent figures with the limits. Your own rent and the rate you qualify for can differ." },
    ],
    sourceIds: ["sg-rent-open-2026", "sg-rent-method-2026", "lha-uc-monthly-scotland-2026", "lha-2026"],
  },
  {
    slug: "christmas-suicide-myth-new-years-day-scotland",
    title: "The Christmas suicide myth: why risk drops on 25 December and jumps on New Year's Day",
    seoTitle: "Christmas Suicide Myth: Why Risk Spikes on New Year's Day in Scotland",
    description: "Big studies show suicide risk falls 17% on Christmas Day and jumps 33% on New Year's Day. See what Scottish data shows, why it happens, and how to get help.",
    standfirst: "Most people think suicide peaks at Christmas. Big studies show the opposite. Risk drops 17% on Christmas Day, then jumps 33% on New Year's Day. Here is what the Scottish data shows and what helps.",
    date: "2026-12-16",
    updated: "2026-12-16",
    checked: "2026-12-16",
    category: "poverty-explained",
    tags: ["Suicide Scotland", "Mental health Scotland", "Christmas", "New Year", "NRS data", "Support"],
    readingMinutes: 5,
    image: {
      src: "/images/editorial/christmas-suicide-myth-new-years-day-scotland.webp",
      alt: "Quiet Scottish stone street at pale winter dawn with soft amber morning light and warm light glowing in home windows",
      caption: "Large studies show risk dips on Christmas Day and rises on 1 January, once festive visits end.",
      aspect: "wide",
    },
    shareImage: {
      src: "/images/share/christmas-suicide-myth-new-years-day-scotland.jpg",
      width: 1200,
      height: 630,
      type: "image/jpeg",
    },
    toc: [
      { id: "what-the-data-shows", label: "What the big data shows" },
      { id: "scotland-data-quirks", label: "What Scotland's own numbers show" },
      { id: "why-new-year-hits-hard", label: "Why Christmas dips and New Year hits hard" },
      { id: "step-off-the-calendar", label: "Step off the calendar" },
      { id: "if-you-are-at-risk", label: "If you are struggling right now" },
      { id: "worried-about-a-friend", label: "If you are worried about a friend" },
    ],
    faq: [
      {
        q: "Does suicide really peak on Christmas Day?",
        a: "No. A 2025 review of 28 studies found risk was 17% lower on Christmas Day. Risk jumps 33% above normal on New Year's Day.",
      },
      {
        q: "Why do Scottish January counts sometimes look higher?",
        a: "Official monthly charts count when a death was logged, not when it took place. Offices shut over Christmas and Hogmanay. Late December deaths often roll into January counts.",
      },
      {
        q: "Who can I call for free in Scotland tonight?",
        a: "Call Samaritans free 24/7 on 116 123, or Breathing Space on 0800 83 85 87. You can also call NHS 24 on 111 or text SHOUT to 85258. In danger right now, call 999.",
      },
      {
        q: "Does asking a friend about suicide put the idea in their head?",
        a: "No. Studies show asking a calm, plain question does not plant the idea. It often brings relief and opens the door to help.",
      },
    ],
    sourceIds: [
      "frontiers-holiday-suicide-2025",
      "bmj-weekday-holiday-suicide-2024",
      "nrs-probable-suicides-2025",
      "ncish-uk-suicide-safety",
      "nhs-tayside-suicide-review-2020-2024",
    ],
  },
  {
    slug: "simd-university-entry-scotland",
    title: "Could your postcode change the grades you need for university?",
    seoTitle: "SIMD20 and SIMD40 University Offers in Scotland | 2027",
    description: "Check what your SIMD postcode means for university entry. Compare 18 Scottish institutions, their entry rules and links to their own checks.",
    standfirst: "You can put the same postcode on five UCAS choices and get five different answers. Here’s how to check which grades matter for your course.",
    date: "2026-12-14",
    category: "take-action",
    tags: ["SIMD20", "SIMD40", "UCAS", "Scottish universities"],
    readingMinutes: 5,
    image: {
      src: "/images/editorial/university-open-day.webp",
      alt: "Two young people looking up at the sandstone buildings around a university courtyard.",
      caption: "Two universities can look at the same postcode and offer different entry grades.",
      creditLabel: "AI-generated image.",
      aspect: "video",
    },
    toc: [
      { id: "decile", label: "Check your postcode" },
      { id: "choices", label: "Compare 18 institutions" },
      { id: "apply", label: "What to check before you apply" },
    ],
    faq: [
      { q: "Do I need to put my SIMD rank on UCAS?", a: "Use your correct home address. Follow each university’s instructions if it asks for evidence or a separate form." },
      { q: "Can I still get help outside SIMD40?", a: "Yes. Your school, time in care, caring duties or a university access programme can also count. Each university has its own rules." },
    ],
    sourceIds: ["simd-2020", "ucas-january-2027"],
  },
  {
    slug: "north-ayrshire-crime-fell-scotland",
    title: "Only three Scottish councils cut crime last year. North Ayrshire led the country.",
    seoTitle: "North Ayrshire Crime Fell 4.1% While 29 Scottish Councils Rose",
    description: "Police recorded crime rose in 29 of Scotland's 32 councils in 2025-26. North Ayrshire saw the biggest drop (-4.1%). See what fell, how it beat peer councils and what others can learn.",
    standfirst: "Police recorded crime rose in 29 of Scotland's 32 councils in 2025-26. It fell in just three, and North Ayrshire led the country at -4.1%. Here is what changed in the data and what other councils can learn.",
    date: "2026-11-24",
    updated: "2026-11-24",
    checked: "2026-11-24",
    category: "politics-explained",
    tags: ["North Ayrshire Council", "Crime in Scotland", "Safest places in Scotland", "Police Scotland", "Shoplifting", "Council performance"],
    readingMinutes: 6,
    image: {
      src: "/images/editorial/seafront-police-patrol.webp",
      alt: "Two police officers walking along a seafront shopping street at dusk.",
      caption: "North Ayrshire recorded a 4.1% fall in crime in 2025/26. Across Scotland, recorded crime rose by 5.4%.",
      creditLabel: "AI-generated image.",
      aspect: "video",
    },
    toc: [
      { id: "three-councils", label: "Only three councils fell" },
      { id: "what-dropped", label: "What dropped in North Ayrshire" },
      { id: "peer-councils", label: "How it beat similar councils" },
      { id: "reasons", label: "What seems to be behind it" },
      { id: "learn", label: "What other councils can learn" },
    ],
    faq: [
      {
        q: "Which three Scottish councils saw recorded crime fall in 2025-26?",
        a: "North Ayrshire (-4.1%, down 314 crimes to 7,284), East Renfrewshire (-3.0%, down 78 crimes to 2,524) and Highland (-0.5%, down 54 crimes to 10,202). Recorded crime rose in all 29 other councils and rose 5.4% across Scotland.",
      },
      {
        q: "What crimes fell in North Ayrshire in 2025-26?",
        a: "Non-sexual violent crime fell 7.2% (common assault down 118, serious assault down 16.2%), damage and vandalism fell 5.3%, crimes against society fell 4.7% (drug supply down 14.5%) and crimes of dishonesty fell 2.9% (housebreaking down 10.6%, fraud down 14.4%). Only sexual crimes (+10.4%) and shoplifting (+7.3%) rose.",
      },
      {
        q: "How does North Ayrshire compare with similar Scottish councils?",
        a: "North Ayrshire is in the official Most Deprived group of eight councils. All seven other councils in that group saw crime rise in 2025-26, from +1.6% in East Ayrshire to +18.3% in Dundee City. North Ayrshire also cleared up 64.5% of recorded crimes, the seventh highest rate in Scotland.",
      },
    ],
    sourceIds: [
      "sg-recorded-crime-2025-26",
      "nac-cctv-safety-2025",
      "snap-north-ayrshire",
    ],
  },
  {
    slug: "scottish-councils-school-taxi-spending",
    title: "£94 million on taxis: how Scottish council taxi bills tripled in ten years",
    seoTitle: "Scottish Councils Spend £94m on Taxis: All 32 Councils Ranked",
    description:
      "Taxpayers paid at least £94.2m for Scottish council taxis in 2024/25, with 5 councils giving no figure. Search all 32 councils, check the rules, and see what is missing.",
    standfirst:
      "Taxpayers funded at least £94.2 million in Scottish council taxi bills in one year. That is over three times the bill ten years ago. North Lanarkshire beat Glasgow and Edinburgh. £10.2 million had nothing to do with school runs. And five councils gave no number at all.",
    date: "2026-11-24",
    updated: "2026-11-24",
    checked: "2026-11-24",
    category: "politics-explained",
    tags: ["Scottish councils", "School transport", "School taxi spending", "Council spending", "Council tax"],
    readingMinutes: 8,
    image: {
      src: "/images/editorial/scottish-councils-school-taxis-2026.webp",
      alt: "A line of Scottish private hire taxis and people carriers waiting outside a stone Scottish school gate on a misty morning",
      caption:
        "Across 27 Scottish councils, taxi bills reached £94.2 million in 2024/25, with five councils unable or unwilling to give a figure.",
      aspect: "wide",
      objectPosition: "center",
    },
    shareImage: {
      src: "/images/share/scottish-councils-school-taxis-2026.jpg",
      width: 1200,
      height: 630,
      type: "image/jpeg",
    },
    toc: [
      { id: "north-lanarkshire-shocker", label: "North Lanarkshire beats Glasgow" },
      { id: "check-your-council", label: "Check your own council" },
      { id: "postcode-lottery", label: "The postcode lottery" },
      { id: "the-rules", label: "Who qualifies and who pays" },
      { id: "excuses-tested", label: "What the data shows" },
      { id: "non-school-taxis", label: "The £10.2m non-school bill" },
      { id: "missing-councils", label: "The five missing councils" },
      { id: "paper-trail", label: "Where the paper trail stops" },
      { id: "five-questions", label: "Five questions for councillors" },
      { id: "how-to-check", label: "How to check your council" },
    ],
    faq: [
      {
        q: "How much did Scottish councils spend on taxis in 2024/25?",
        a: "Across 27 councils, the taxi bill hit £94.24 million in 2024/25. Five councils gave no number, so the real total is likely past £100 million.",
      },
      {
        q: "Which Scottish council spent the most on taxis?",
        a: "North Lanarkshire spent £12.25 million, the most in Scotland. Edinburgh (£10.60m), Aberdeenshire (£9.34m) and Glasgow (£9.23m) came next. Per pupil, East Ayrshire was top at £256.",
      },
      {
        q: "Does higher ASN explain why some councils spend so much more?",
        a: "No. Across 25 councils, there is almost no link between ASN share and taxi spend per pupil. Glasgow has a 51.7% ASN rate and spends £210 per ASN pupil. East Ayrshire has 30.9% ASN and spends £827.",
      },
      {
        q: "Which Scottish councils did not share their taxi bill?",
        a: "Highland, Perth and Kinross, and Shetland said they do not log taxi spend on its own. Angus and Na h-Eileanan Siar did not reply. East Dunbartonshire and East Lothian gave a total with no school split.",
      },
    ],
    sourceIds: [
      "school-taxi-foi-reporting-2024-25",
      "sg-pupil-census-2024-school-taxis",
      "sg-asn-counts-2024-school-taxis",
      "sg-pobe-2026-north-ayrshire",
      "nac-school-transport-policy",
      "nac-statutory-transport-tender",
      "nac-statutory-transport-award",
      "nac-contracts-register",
      "nac-supplier-payments",
    ],
  },
  {
    slug: "scottish-mps-flights-climate-expenses",
    title:
      "Scottish MPs claimed £868,378 for London flights while MPs in the same city took the train",
    seoTitle: "Scottish MPs Flight Expenses: £868,378 on Planes vs £150,170 Rail",
    description:
      "Scottish MPs billed £868,378 for London flights against £150,170 on trains in 2025/26, 85% of their London travel money on planes, even when MPs in the same city took the train.",
    standfirst:
      "Christine Jardine told MPs she has consistently raised opposition to a bigger Heathrow, while claiming £20,789 for London flights. Tracy Gilbert, in the same city, claimed £529 on planes and £10,481 on trains. Across Scotland, 55 current MPs put £868,378 on planes and £150,170 on trains. That is 85% of their London travel money on planes.",
    date: "2026-11-23",
    updated: "2026-11-23",
    checked: "2026-11-23",
    category: "politics-explained",
    tags: ["MP expenses Scotland", "Flights", "Climate", "IPSA", "Hansard"],
    readingMinutes: 4,
    image: {
      src: "/images/editorial/scottish-mps-flights-climate-hypocrisy.webp",
      alt: "View from an aircraft engine taking off from Edinburgh Airport bound for London Heathrow over the M9 motorway and Central Scotland fields",
      caption:
        "Taking off from Edinburgh Airport bound for London Heathrow. Photo: Mike McBey (CC BY 2.0, Wikimedia Commons).",
      creditLabel: "Mike McBey (CC BY 2.0)",
      aspect: "wide",
      objectPosition: "center",
    },
    shareImage: {
      src: "/images/share/scottish-mps-flights-climate-hypocrisy.jpg",
      width: 1200,
      height: 630,
      type: "image/jpeg",
    },
    toc: [
      { id: "edinburgh-split", label: "Same city, 40 times the flight bill" },
      { id: "glasgow-split", label: "Glasgow: John Grady £9,270 on trains, Patricia Ferguson £0" },
      { id: "scotland-total", label: "85% of their London travel money went on planes" },
      { id: "minister-and-zero-rail", label: "The Energy Minister and the MPs who spent £0 on trains" },
    ],
    faq: [
      {
        q: "How much did Scottish MPs spend on London flights versus trains in 2025/26?",
        a: "Across 55 current Scottish MPs in IPSA's 2025/26 files, London flights cost £868,378 and trains cost £150,170. That is 85% of their London plane and train money spent on planes.",
      },
      {
        q: "How do Edinburgh MPs compare with each other?",
        a: "In 2025/26 London travel, Tracy Gilbert spent £529 on planes and £10,481 on trains, and Dr Scott Arthur spent £680 on planes and £8,908 on trains. Christine Jardine spent £20,789 on planes and £871 on trains.",
      },
      {
        q: "Which Scottish MPs spent nothing on London trains?",
        a: "Three, in 2025/26: Patricia Ferguson (Glasgow West), Kirsteen Sullivan (Bathgate and Linlithgow) and Brendan O'Hara (Argyll, Bute and South Lochaber). UK Energy Minister Michael Shanks spent £11,753 on planes and £955 on trains.",
      },
      {
        q: "Do IPSA files show the number of flights or exact dates?",
        a: "No. For MP safety, IPSA hides single UK flight dates and publishes yearly ticket costs rather than a count of trips.",
      },
    ],
    sourceIds: ["ipsa-claims-2022-2027", "uk-parliament-register-interests-2026", "hansard-2025-01-28-airport-expansion"],
  },
  {
    slug: "zubir-ahmed-mp-london-hotels-glasgow",
    title:
      "Glasgow MP Dr Zubir Ahmed’s £67,519 London bill: how it compares with MPs who rent",
    seoTitle: "Dr Zubir Ahmed MP London expenses | £67,519 bill checked",
    description:
      "IPSA listed £67,519 under London hotels for Dr Zubir Ahmed. After he told The Bell he booked flats by the month, we checked how his 2025/26 bill compares with MPs who rent.",
    standfirst:
      "IPSA listed £67,519 under London hotels for the Glasgow South West MP across 25 claims. He told The Bell he booked flats through Airbnb by the month. We checked his 2025/26 bill against 56 MPs who rented on the same budget, and he came in £499 above their average.",
    date: "2026-11-23",
    updated: "2026-12-29",
    checked: "2026-12-29",
    category: "politics-explained",
    tags: ["MP expenses Scotland", "Dr Zubir Ahmed", "Glasgow South West", "London hotels", "IPSA", "Scottish Labour"],
    readingMinutes: 5,
    image: {
      src: "/images/editorial/zubir-ahmed-mp-london-hotels-glasgow.webp",
      alt: "London townhouses at dusk with wet pavements and the Elizabeth Tower in the distance",
      caption:
        "Checked across IPSA's published expense files (2024/25 to 2026/27) for all 57 Scottish seats.",
      aspect: "wide",
      objectPosition: "center",
    },
    shareImage: {
      src: "/images/share/zubir-ahmed-mp-london-hotels-glasgow.jpg",
      width: 1200,
      height: 630,
      type: "image/jpeg",
    },
    toc: [
      { id: "the-bills", label: "£67,519 across 25 London claims" },
      { id: "sitting-days", label: "What the 295 nights show" },
      { id: "staff-travel", label: "£25,897 on staff travel" },
      { id: "other-claims", label: "His Glasgow office costs" },
    ],
    faq: [
      {
        q: "Was the £67,519 all for hotel rooms?",
        a: "No. IPSA lists all 25 claims under London hotels, including blocks of nights in flats. Dr Ahmed told The Bell he booked flats through Airbnb by the month.",
      },
      {
        q: "How did his London costs compare with MPs who rented?",
        a: "In 2025/26 he claimed £37,358.58. The 56 MPs who claimed rent on the same London budget spent £36,859.11 on average, including bills. Four of the eight Scottish MPs in that group spent more than him and four spent less.",
      },
      {
        q: "Did Dr Ahmed spend 295 nights in London?",
        a: "The 14 claims for 2025/26 covered 295 nights. The records do not show how many nights he stayed in London.",
      },
      {
        q: "How much did his staff spend on travel?",
        a: "IPSA paid £25,897.36 for staff travel in 2025/26, the second highest bill in the UK. Dr Ahmed’s own travel came to £8,769.97.",
      },
    ],
    sourceIds: ["ipsa-claims-2022-2027", "uk-parliament-register-interests-2026"],
  },
  {
    slug: "torcuil-crichton-mp-coaching-expenses-western-isles",
    title:
      "Western Isles MP Torcuil Crichton claimed £2,400 for coaching from a former IPSA official",
    seoTitle: "Torcuil Crichton MP Expenses: £2,400 for an Ex IPSA Coach",
    description:
      "Taxpayers paid £2,400 for coaching for Western Isles MP Torcuil Crichton and his staff. The coach used to work at IPSA, which signed off every bill.",
    standfirst:
      "Form a coaching company in March 2025, bill MPs £16,800 through IPSA between September 2025 and June 2026. Western Isles MP Torcuil Crichton is the only Scottish MP on the client list, with 16 bills in eight months.",
    date: "2026-11-22",
    updated: "2026-11-22",
    checked: "2026-11-22",
    category: "politics-explained",
    tags: ["MP expenses Scotland", "Torcuil Crichton", "Western Isles", "Na h-Eileanan an Iar", "IPSA", "Scottish Labour"],
    readingMinutes: 5,
    image: {
      src: "/images/editorial/torcuil-crichton-coaching-western-isles.webp",
      alt: "A Scottish coastal office desk at dusk overlooking a misty sea loch with an open notebook, headset and laptop",
      caption:
        "Checked across five years of IPSA expense files (2022/23 to 2026/27) for all 650 UK seats.",
      aspect: "wide",
      objectPosition: "center",
    },
    shareImage: {
      src: "/images/share/torcuil-crichton-coaching-western-isles.jpg",
      width: 1200,
      height: 630,
      type: "image/jpeg",
    },
    toc: [
      { id: "the-receipts", label: "What the 16 coaching bills show" },
      { id: "uk-list", label: "12 MPs, £16,800, and he is the only Scot" },
      { id: "other-claims", label: "His other IPSA claims" },
      { id: "why-ipsa-paid", label: "The revolving door, and why IPSA paid it" },
    ],
    faq: [
      {
        q: "How much did Torcuil Crichton claim for coaching?",
        a: "£2,400 in 16 bills to LARA LLOYD COACHING, from 21 October 2025 to 16 June 2026. Five bills of £175 (£875, October 2025 to June 2026) were filed as training for him. The other 11 (£1,525) were filed as staff training. IPSA paid them all.",
      },
      {
        q: "Who is the coach, and why does it matter?",
        a: "Her business website says she worked in a House of Commons team that helps MPs and their staff, then worked at IPSA as a Stakeholder Engagement Lead. Her company was set up on 19 March 2025. Since September 2025, 12 MPs have billed IPSA £16,800 of public money for it.",
      },
      {
        q: "Did he break the rules?",
        a: "Nothing in the public files says so. MPs may claim for training, and IPSA paid every bill in full. The rules allowed it. That is the problem.",
      },
    ],
    sourceIds: ["ipsa-claims-2022-2027", "uk-parliament-register-interests-2026"],
  },
  {
    slug: "christine-jardine-mp-christmas-lunch-expenses",
    title:
      "Edinburgh West MP Christine Jardine's office claimed £510 for a Christmas lunch and team event",
    seoTitle: "Christine Jardine MP Expenses: £510 Office Christmas Lunch",
    description:
      "Taxpayers paid £510 for Edinburgh West MP Christine Jardine's office Christmas lunch and team event. IPSA refused another MP's festive meal a year before.",
    standfirst:
      "Most people in Edinburgh pay for their own work Christmas lunch. Six days before Christmas, Christine Jardine's office put £510.11 on taxpayers under \"training\" and \"team building\".",
    date: "2026-11-22",
    updated: "2026-11-22",
    checked: "2026-11-22",
    category: "politics-explained",
    tags: ["MP expenses Scotland", "Christine Jardine", "Edinburgh West", "Christmas", "IPSA", "Scottish Liberal Democrats"],
    readingMinutes: 5,
    image: {
      src: "/images/editorial/christine-jardine-christmas-lunch-edinburgh.webp",
      alt: "A warmly lit Edinburgh pub dining table laid with Christmas crackers, glasses and evergreen sprigs",
      caption:
        "Checked across five years of IPSA expense files (2022/23 to 2026/27) for all 650 UK seats.",
      aspect: "wide",
      objectPosition: "center",
    },
    shareImage: {
      src: "/images/share/christine-jardine-christmas-lunch-edinburgh.jpg",
      width: 1200,
      height: 630,
      type: "image/jpeg",
    },
    toc: [
      { id: "christmas-lunch", label: "A Christmas lunch, billed as training" },
      { id: "uk-christmas", label: "One MP was refused. She was paid." },
      { id: "other-claims", label: "Her other IPSA claims" },
      { id: "who-stops-this", label: "Why IPSA paid it, and who stops this" },
    ],
    faq: [
      {
        q: "What did Christine Jardine claim on 19 December 2025?",
        a: "Two hospitality bills: £250.80 for \"lunch staff team training Christmas\" and £259.31 for a \"team building event\". That is £510.11. IPSA paid both in full.",
      },
      {
        q: "Have other MPs claimed for a staff Christmas meal?",
        a: "A few have. IPSA paid six other staff Christmas or festive meals from 2022 to 2027, from £58.06 to £300. On 19 December 2024 it refused one MP's £204.95 \"Festive team meal\" as \"Not claimable\".",
      },
      {
        q: "How much has she billed for TV licences?",
        a: "£842 for five office TV licences, one each year from April 2022 to May 2026. All 605 of her claim lines since 2022 were paid in full, with £0 paid back.",
      },
    ],
    sourceIds: ["ipsa-claims-2022-2027", "uk-parliament-register-interests-2026"],
  },
  {
    slug: "gregor-poynton-mp-four-tv-licences-livingston",
    title:
      "Livingston MP Gregor Poynton claimed £688 for four TV licences in 11 months: the most of any UK MP",
    seoTitle: "Gregor Poynton MP Expenses: 4 TV Licences in 11 Months",
    description:
      "Taxpayers paid for four TV licences in 11 months for Livingston MP Gregor Poynton. No other UK MP has billed four in a year. Plus £5,059 on taxis.",
    standfirst:
      "A TV licence lasts a full year. Livingston MP Gregor Poynton claimed four of them in 11 months through IPSA. No other MP in the UK has claimed four in a year.",
    date: "2026-11-22",
    updated: "2026-11-22",
    checked: "2026-11-22",
    category: "politics-explained",
    tags: ["MP expenses Scotland", "Gregor Poynton", "Livingston", "TV licence", "IPSA", "Scottish Labour"],
    readingMinutes: 5,
    image: {
      src: "/images/editorial/gregor-poynton-four-tv-licences-livingston.webp",
      alt: "A wall mounted flatscreen television in a plain Scottish office room with official envelopes stacked underneath",
      caption:
        "Checked across five years of IPSA expense files (2022/23 to 2026/27) for all 650 UK seats.",
      aspect: "wide",
      objectPosition: "center",
    },
    shareImage: {
      src: "/images/share/gregor-poynton-four-tv-licences-livingston.jpg",
      width: 1200,
      height: 630,
      type: "image/jpeg",
    },
    toc: [
      { id: "four-licences", label: "Four licences in 11 months" },
      { id: "uk-number-one", label: "Top of all 650 MPs in the UK" },
      { id: "other-claims", label: "Scotland's biggest taxi bill, plus family flights and Pickfords" },
      { id: "why-ipsa-paid", label: "How did four licences slip past IPSA?" },
    ],
    faq: [
      {
        q: "How many TV licences did Gregor Poynton claim?",
        a: "Four in 11 months: £169.50 on 18 December 2024, £169.50 on 14 February 2025, then £174.50 on 4 November and £174.50 on 26 November 2025. That is £688. IPSA paid each November licence in two parts.",
      },
      {
        q: "Is four TV licences in a year really a UK record?",
        a: "Yes, in IPSA's files from 2022 to 2027. 406 MPs billed for at least one licence. Counting full licence payments, 12 others managed three in a year. Nobody else managed four.",
      },
      {
        q: "What else did he claim?",
        a: "In 2025/26: £5,059 on taxis (the most of any Scottish MP), £6,232 on family flights and £3,630 council tax on his IPSA funded home. In January 2025, £4,223 to removal firm Pickfords.",
      },
    ],
    sourceIds: ["ipsa-claims-2022-2027", "uk-parliament-register-interests-2026"],
  },
  {
    slug: "euan-stainbank-mp-billboard-expenses-falkirk",
    title:
      "Falkirk MP Euan Stainbank claimed £3,300 for a billboard advert: the largest MP ad board claim in the UK",
    seoTitle: "Euan Stainbank MP Expenses: £3,300 Board Advertising Himself",
    description:
      "Taxpayers paid £3,300 for a board advertising Falkirk MP Euan Stainbank for a year. It is the biggest advertising board claim of any of the 650 UK MPs.",
    standfirst:
      "Four months after winning Falkirk, Euan Stainbank billed taxpayers £3,300 for a year of adverts telling locals who he is. No other MP in the UK has billed more for one ad board.",
    date: "2026-11-22",
    updated: "2026-11-22",
    checked: "2026-11-22",
    category: "politics-explained",
    tags: ["MP expenses Scotland", "Euan Stainbank", "Falkirk", "IPSA", "Scottish Labour"],
    readingMinutes: 5,
    image: {
      src: "/images/editorial/euan-stainbank-billboard-falkirk.webp",
      alt: "A large blank roadside advertising hoarding beside a wet Scottish town road under grey clouds",
      caption:
        "Checked across five years of IPSA expense files (2022/23 to 2026/27) for all 650 UK MPs.",
      aspect: "wide",
      objectPosition: "center",
    },
    shareImage: {
      src: "/images/share/euan-stainbank-billboard-falkirk.jpg",
      width: 1200,
      height: 630,
      type: "image/jpeg",
    },
    toc: [
      { id: "the-billboard", label: "What the IPSA record shows" },
      { id: "uk-number-one", label: "The biggest advertising board of all 650 UK MPs" },
      { id: "his-other-claims", label: "His other IPSA claims" },
      { id: "why-ipsa-paid", label: "Why IPSA said yes" },
    ],
    faq: [
      {
        q: "How much did Euan Stainbank claim for an advertising board?",
        a: "£3,300. The claim is dated 31 October 2024. The record says: \"Advertising board to advertise Euan as local MP and contact details. To be advertised for 1 year.\" It is marked Paid. £0 has been paid back.",
      },
      {
        q: "Is it really the biggest advertising board claim of any MP?",
        a: "Yes. We checked over 350,000 IPSA claim lines for all 650 UK MPs from 2022/23 to 2026/27. We found 139 claims for advertising boards or hoardings by 63 MPs. His £3,300 is the biggest. The next was £2,160, for ad boards at Chasetown FC booked by Lichfield MP Dave Robertson.",
      },
      {
        q: "Was it against the rules?",
        a: "No. IPSA lets MPs pay to tell local people how to contact them, as long as there is no party badge. That is the problem. The rules let an MP advertise himself for a year with public money.",
      },
    ],
    sourceIds: ["ipsa-claims-2022-2027"],
  },
  {
    slug: "chris-law-mp-3090-broadband-expenses-dundee",
    title:
      "Dundee MP Chris Law claimed £3,090 to set up home broadband: the largest home internet claim of any UK MP",
    seoTitle: "Chris Law MP Expenses: £3,090 Home 5G Broadband (UK #1)",
    description:
      "Taxpayers paid £3,090 to set up home 5G broadband for Dundee MP Chris Law. A typical MP setup claim is £90. He also tops the UK for parking.",
    standfirst:
      "A 5G router plugs straight into a wall socket, and a typical MP setup claim is £90. Dundee SNP MP Chris Law billed taxpayers £3,090, more than seven times any other MP's home internet claim in the UK.",
    date: "2026-11-22",
    updated: "2026-11-22",
    checked: "2026-11-22",
    category: "politics-explained",
    tags: ["MP expenses Scotland", "Chris Law", "Dundee", "Broadband", "IPSA", "SNP"],
    readingMinutes: 5,
    image: {
      src: "/images/editorial/chris-law-broadband-dundee.webp",
      alt: "A compact white wireless broadband router plugged into a UK three pin wall socket beside a window over a misty Scottish city",
      caption:
        "Checked across five years of IPSA expense files (2022/23 to 2026/27) for all 650 UK MPs.",
      aspect: "wide",
      objectPosition: "center",
    },
    shareImage: {
      src: "/images/share/chris-law-broadband-dundee.jpg",
      width: 1200,
      height: 630,
      type: "image/jpeg",
    },
    toc: [
      { id: "the-broadband", label: "£3,090 to set up broadband at home" },
      { id: "uk-number-one", label: "Seven times any other MP's home internet claim in the UK" },
      { id: "parking-and-travel", label: "Top of the UK for parking and European hotels" },
      { id: "why-ipsa-paid", label: "Why IPSA paid it all" },
    ],
    faq: [
      {
        q: "How much did Chris Law claim for broadband?",
        a: "£3,090. The claim is dated 25 July 2022, when he was MP for Dundee West. The record says: \"Home 5G mobile broadband installation\". It is marked Paid. £0 has been paid back.",
      },
      {
        q: "How does £3,090 compare with other MPs?",
        a: "A typical phone or internet setup claim by an MP is £90. We checked all 650 UK MPs from 2022/23 to 2026/27. His is the biggest home internet claim by far. The next biggest was £430.64.",
      },
      {
        q: "How much does Chris Law claim for parking?",
        a: "£6,292.29 in 2025/26, mostly on trips between Dundee and London. That is about £121 a week and the most of any UK MP. The next highest was £3,587.",
      },
    ],
    sourceIds: ["ipsa-claims-2022-2027", "ofcom-connected-nations-2022", "ispreview-starlink-2022"],
  },
  {
    slug: "angus-macdonald-mp-speech-coach-drains-expenses",
    title:
      "Highland MP Angus MacDonald claimed £3,000 for speech workshops and £546 for London drain cleaning",
    seoTitle: "Angus MacDonald MP Expenses: £3,000 Speech Coach + Drains",
    description:
      "Taxpayers paid £3,000 for a speech skills workshop for Highland MP Angus MacDonald, from his staff budget, plus £546 to clean drains at his London flat.",
    standfirst:
      "Highland Lib Dem MP Angus MacDonald claimed £3,000 from his staff budget for a speech workshop, plus £546 to clear drains at his London second home.",
    date: "2026-11-22",
    updated: "2026-11-22",
    checked: "2026-11-22",
    category: "politics-explained",
    tags: ["MP expenses Scotland", "Angus MacDonald", "Inverness", "Highlands", "IPSA", "Scottish Lib Dems"],
    readingMinutes: 5,
    image: {
      src: "/images/editorial/angus-macdonald-speech-coach-highlands.webp",
      alt: "A studio condenser microphone on a brass desk stand beside a leather notebook inside a wood panelled study",
      caption:
        "Checked across five years of IPSA expense files (2022/23 to 2026/27) for all 650 UK MPs.",
      aspect: "wide",
      objectPosition: "center",
    },
    shareImage: {
      src: "/images/share/angus-macdonald-speech-coach-highlands.jpg",
      width: 1200,
      height: 630,
      type: "image/jpeg",
    },
    toc: [
      { id: "the-speech-coach", label: "£3,000 for lessons in giving speeches" },
      { id: "uk-comparison", label: "How it compares across all 650 UK MPs" },
      { id: "second-home", label: "£546 to clean the drains at his second home" },
      { id: "why-ipsa-paid", label: "The rest of his bills, and why IPSA said yes" },
    ],
    faq: [
      {
        q: "What was Angus MacDonald's £3,000 speech claim?",
        a: "A claim dated 17 July 2025 billed £3,000 for a \"personalised presentation and speech skills workshop\" to help him speak in Parliament. IPSA allowed it from his staff budget, the same pot that pays staff who help local people. £0 has been paid back.",
      },
      {
        q: "Did taxpayers really pay to clean his drains?",
        a: "Yes. Two claims dated 24 and 27 March 2026 billed £234 and £312 for drain cleaning at his second home, £546 in all. No other UK MP has a second home drain cleaning claim in IPSA's files since 2022.",
      },
      {
        q: "Does he claim rent on his second home?",
        a: "No. But in 2025/26 he billed £3,314 for its energy and water, £939 in service charges and £746 for buildings insurance. His energy and water bill was the highest of any Scottish MP.",
      },
    ],
    sourceIds: ["ipsa-claims-2022-2027", "uk-parliament-register-interests-2026"],
  },
  {
    slug: "pamela-nash-mp-furniture-expenses-motherwell",
    title:
      "Motherwell MP Pamela Nash claimed £3,182 for IKEA and DFS furniture in the final days of the budget year",
    seoTitle:
      "Pamela Nash MP Expenses: £3,182 IKEA and DFS Furniture",
    description:
      "Taxpayers paid £3,182 for Motherwell MP Pamela Nash's IKEA and DFS furniture, plus £5,000 for a carpet and works. Most landed in the last week of March.",
    standfirst:
      "Motherwell MP Pamela Nash put £7,203 through in the last seven days of the budget year, from DFS to a new carpet. She still had £15,445 of her office budget left.",
    date: "2026-11-22",
    updated: "2026-11-22",
    checked: "2026-11-22",
    category: "politics-explained",
    tags: ["MP expenses Scotland", "Pamela Nash", "Motherwell", "Office furniture", "IPSA", "Scottish Labour"],
    readingMinutes: 5,
    image: {
      src: "/images/editorial/pamela-nash-furniture-motherwell.webp",
      alt: "A furniture showroom floor with a neutral sofa, rolled new carpets and stacked flatpack boxes",
      caption:
        "Checked across five years of IPSA expense files (2022/23 to 2026/27) for all 650 UK MPs.",
      aspect: "wide",
      objectPosition: "center",
    },
    shareImage: {
      src: "/images/share/pamela-nash-furniture-motherwell.jpg",
      width: 1200,
      height: 630,
      type: "image/jpeg",
    },
    toc: [
      { id: "the-receipts", label: "Seven bills in the last seven days" },
      { id: "end-of-year-rush", label: "The last week of March, when MPs go shopping" },
      { id: "the-rest", label: "Her other IPSA claims" },
      { id: "why-ipsa-paid", label: "Why IPSA said yes" },
    ],
    faq: [
      {
        q: "How much did taxpayers pay for Pamela Nash's IKEA and DFS furniture?",
        a: "£3,182 across four bills: IKEA £1,334 (5 April 2025), IKEA £395 (30 March 2026), DFS £1,208 (31 March 2026) and IKEA £245 (31 March 2026). The £245 was refunded on 17 April 2026, so £2,937 stayed on the public bill.",
      },
      {
        q: "What else did she bill in the last week of March 2026?",
        a: "£2,750 for a new office carpet on 26 March and £2,250 for building works on 30 March, plus IKEA, DFS and Amazon. Her seven bills that week came to £7,202.80. Only one MP in the UK billed more that week.",
      },
      {
        q: "Do MPs spend more at the end of the budget year?",
        a: "Yes. In the last seven days of March 2026, all MPs billed £138,464 for office kit, furniture and repairs. A normal week in 2025/26 was about £18,900. That is over seven times as much.",
      },
    ],
    sourceIds: ["ipsa-claims-2022-2027", "ipsa-annual-2025-26", "uk-parliament-register-interests-2026"],
  },
  {
    slug: "john-lamont-mp-iphone-expenses-borders",
    title:
      "Borders MP John Lamont claimed two iPhones through IPSA: £1,098 in 2022 and £1,248 in 2025",
    seoTitle:
      "John Lamont MP Expenses: Two iPhones Paid by You (£2,346)",
    description:
      "Taxpayers bought Borders MP John Lamont two iPhones: £1,098 in 2022 and £1,248 in 2025. He also spent more on adverts than any other UK MP: £49,568.",
    standfirst:
      "Taxpayers bought Borders MP John Lamont two £1,000+ iPhones in under three years. He also spent £49,568 on local adverts over five years, the highest total of any UK MP.",
    date: "2026-11-22",
    updated: "2026-11-22",
    checked: "2026-11-22",
    category: "politics-explained",
    tags: ["MP expenses Scotland", "John Lamont", "Scottish Borders", "Hawick", "iPhone", "IPSA", "Scottish Conservatives"],
    readingMinutes: 6,
    image: {
      src: "/images/editorial/john-lamont-iphones-borders.webp",
      alt: "Two modern dark smartphones lying side by side on a weathered oak desk beside printed expense receipts",
      caption:
        "Checked across five years of IPSA expense files (2022/23 to 2026/27) for all 650 UK MPs.",
      aspect: "wide",
      objectPosition: "center",
    },
    shareImage: {
      src: "/images/share/john-lamont-iphones-borders.jpg",
      width: 1200,
      height: 630,
      type: "image/jpeg",
    },
    toc: [
      { id: "the-phones", label: "Two iPhones, both paid by you" },
      { id: "uk-iphones", label: "How his iPhones compare with all 650 MPs" },
      { id: "the-rest", label: "A PR firm, adverts and leaflets" },
      { id: "why-ipsa-paid", label: "What IPSA rules allow" },
    ],
    faq: [
      {
        q: "How many iPhones has John Lamont claimed on expenses?",
        a: "Two. A claim dated 9 August 2022 billed £1,098 for \"iPhone purchase - John Lamont\", and a claim dated 12 June 2025 billed £1,248 for an \"Iphone and protection case\". The two come to £2,346. £0 has been paid back.",
      },
      {
        q: "Is John Lamont the top claimant among Scottish MPs?",
        a: "In our Receipt Finder, yes. His bills shown one by one from 2022 to 2026 add up to £165,521 across 690 bills, more than any other Scottish MP. Most of it went on a PR firm and adverts.",
      },
      {
        q: "How much has John Lamont spent on adverts?",
        a: "£49,567.90 over five years, mostly adverts for his surgeries in local papers. That is the most of any of the 650 UK MPs, and nearly double the next MP.",
      },
    ],
    sourceIds: ["ipsa-claims-2022-2027", "ipsa-annual-2025-26", "commons-votes-two-child-limit-2026"],
  },
  {
    slug: "graeme-downie-mp-dinner-expenses-dunfermline",
    title:
      "Dunfermline MP Graeme Downie's £963 business dinner claim, and the UK's highest total MP expense bill",
    seoTitle:
      "Graeme Downie MP Expenses: £963 Dinner, UK's Biggest Bill",
    description:
      "Taxpayers paid £963 for a business dinner in Dunfermline MP Graeme Downie's name, the biggest such bill of any UK MP. In 2025/26 he cost £410,253 with staff wages, the most in the UK.",
    standfirst:
      "The typical MP food bill is £11.60. Dunfermline MP Graeme Downie put through a £963 business dinner in his name with no guest list, then ran up the single biggest MP expense bill in the UK in 2025/26.",
    date: "2026-11-22",
    updated: "2026-12-10",
    checked: "2026-12-10",
    category: "politics-explained",
    tags: ["MP expenses Scotland", "Graeme Downie", "Dunfermline", "Fife", "IPSA", "Scottish Labour"],
    readingMinutes: 5,
    image: {
      src: "/images/editorial/graeme-downie-dinner-dunfermline.webp",
      alt: "A formal banquet dining table with white linen tablecloth, silver cutlery and glasses in a Scottish hall at dusk",
      caption:
        "Checked across five years of IPSA expense files (2022/23 to 2026/27) for all 650 UK MPs.",
      aspect: "wide",
      objectPosition: "center",
    },
    shareImage: {
      src: "/images/share/graeme-downie-dinner-dunfermline.jpg",
      width: 1200,
      height: 630,
      type: "image/jpeg",
    },
    toc: [
      { id: "the-dinner", label: "The £963 dinner" },
      { id: "uk-number-one", label: "Number one in the UK, five times over" },
      { id: "staff-travel-and-more", label: "£31,098 for staff travel, and the rest" },
      { id: "why-ipsa-paid", label: "Why IPSA paid it all" },
    ],
    faq: [
      {
        q: "What was Graeme Downie's £963 dinner?",
        a: "IPSA's line says \"Fife College hosted business dinner on behalf of Graeme Downie\". It is dated 13 March 2025 and cost £962.65 from his office budget. The file does not say who came or why. £0 has been paid back.",
      },
      {
        q: "Is Graeme Downie the most expensive MP in the UK?",
        a: "In 2025/26, yes. IPSA's figures show he cost £410,253 with staff, and £151,954 not counting staff wages. Both are the highest of all 650 MPs.",
      },
      {
        q: "How much did his London flat and travel cost?",
        a: "£84,992 in 2025/26, the most of any UK MP. That was £43,805 for his London flat, £39,216 for his own travel (including £29,820 on flights) and £1,972 for family travel.",
      },
    ],
    sourceIds: ["ipsa-claims-2022-2027", "ipsa-annual-2025-26", "uk-parliament-register-interests-2026"],
  },
  {
    slug: "scottish-mp-msp-expenses-what-it-could-buy",
    title:
      "£6.64 million a year on flats, flights, leaflets and extras: Scottish MPs and MSPs spent more than Glasgow, Edinburgh and Dundee's Crisis Grant budgets combined",
    seoTitle:
      "Scottish MP & MSP Expenses Combined (£6.64m/yr): What It Could Buy Instead",
    description:
      "184 Scottish MPs and MSPs spent £6.64m in one year on second homes, hotels, travel, leaflets, PR firms and papers, more than Glasgow, Edinburgh and Dundee spent on Crisis Grants all year combined.",
    standfirst:
      "We added up every MP and MSP expense claim for a full year. Even after taking out staff pay and local office rent, 184 Scottish politicians spent £6.64 million. That beat what Glasgow, Edinburgh and Dundee spent on Crisis Grants all year combined (£6.41m). It is enough to hire 207 NHS nurses.",
    date: "2026-11-22",
    updated: "2026-11-22",
    checked: "2026-11-22",
    category: "politics-explained",
    tags: [
      "MP expenses Scotland",
      "MSP expenses Scotland",
      "Crisis Grants",
      "NHS Scotland",
      "Holyrood",
      "Westminster",
      "IPSA",
    ],
    readingMinutes: 6,
    image: {
      src: "/images/editorial/mp-msp-expenses-what-it-could-buy.webp",
      alt: "Split oak table contrasting glossy political leaflets and a brass townhouse key against an NHS stethoscope, school dinner plate and household electricity meter key",
      caption:
        "Combined from IPSA 2025/26 MP claims and Holyrood 2024/25 MSP claims. Compared with official Scottish Government and NHS costs.",
      aspect: "wide",
      objectPosition: "center",
    },
    shareImage: {
      src: "/images/share/mp-msp-expenses-what-it-could-buy.jpg",
      width: 1200,
      height: 630,
      type: "image/jpeg",
    },
    toc: [
      { id: "the-receipts-proof", label: "Real receipts priced up in school meals & nurses" },
      { id: "nhs-and-schools", label: "Calculator: 207 nurses or 51,087 Crisis Grants" },
      { id: "the-665m-bill", label: "Where the £6.64m goes" },
      { id: "crisis-grants-bombshell", label: "More than three cities' Crisis Grants" },
      { id: "zero-excuse-pot", label: "The £2.80m a year outside flats, offices and MP travel" },
    ],
    faq: [
      {
        q: "How much do Scottish MPs and MSPs cost in expenses combined?",
        a: "In one full year (2025/26 for the 55 Scottish MPs still in Parliament who served all of that year, and 2024/25 for 129 MSPs), total bills hit £45.78 million. Take out staff pay and local office rent and bills. That leaves £6,641,316 spent on second homes, hotels, travel, leaflets, PR firms and papers.",
      },
      {
        q: "How does £6.64 million compare to Crisis Grants in Scotland?",
        a: "In 2025/26, the average Crisis Grant for a home with no food or heat cash was £130. Glasgow (£3.95m), Edinburgh (£2.12m) and Dundee (£0.34m) spent £6.41 million on Crisis Grants all year combined. One year of MP and MSP non-staff expenses (£6.64m) beats all three cities put together.",
      },
      {
        q: "How much goes on things other than flats, offices, staff and MP travel?",
        a: "Even if they keep their flats and their own flights and trains, they still spent £2,803,948 in one year. That went on leaflets and calendars (£1.56m), staff travel (£566k), second home council tax (£243k), PR firms and consultants (£172k), taxis and parking (£97k), family trips (£89k) and papers (£45k). That £2.80m pays for 87 NHS nurses.",
      },
    ],
    sourceIds: [
      "ipsa-claims-2022-2027",
      "sp-allowances-open-data",
      "sp-total-costs-2024-25",
      "swf-crisis-grants-2025-26",
      "nhs-scotland-afc-pay-2025-26",
    ],
  },
  {
    slug: "energy-minister-michael-shanks-flights-rutherglen",
    title:
      "Energy Minister Michael Shanks put 92% of his London travel claims on flights",
    seoTitle: "Michael Shanks MP Flights: Energy Minister Flies, Staff Take the Train",
    description:
      "Taxpayers paid £11,753 for Energy Minister Michael Shanks's London flights in 2025/26 and £955 for trains, while his staff mostly took the train. Kirsteen Sullivan spent £0 on trains.",
    standfirst:
      "Michael Shanks is the UK's Energy Minister. In 2025/26 public funds paid £11,753 for his London flights and £955 for his trains. His own staff mostly took the train. Bathgate and Linlithgow MP Kirsteen Sullivan put £18,342 on planes and nothing on trains.",
    date: "2026-11-23",
    updated: "2026-11-23",
    checked: "2026-11-23",
    category: "politics-explained",
    tags: ["MP expenses Scotland", "Flights", "Climate", "IPSA", "Scottish Labour", "Rutherglen", "Linlithgow"],
    readingMinutes: 3,
    image: {
      src: "/images/editorial/domestic-flight-takeoff.webp",
      alt: "A passenger plane taking off from a wet runway against a dark sky.",
      caption: "Michael Shanks claimed £11,753 for flights to and from London in 2025/26 and £955 for trains.",
      creditLabel: "AI-generated image.",
      aspect: "video",
    },
    shareImage: {
      src: "/images/share/energy-minister-shanks-flights-photo.jpg",
      width: 1200,
      height: 630,
      type: "image/jpeg",
    },
    toc: [
      { id: "the-job", label: "What the Energy Minister is there to do" },
      { id: "energy-minister", label: "The Energy Minister's travel bill" },
      { id: "sullivan", label: "Bathgate and Linlithgow's MP: £0 on trains" },
      { id: "neighbours", label: "Their neighbours take the train" },
      { id: "why-nobody-saw-it", label: "Why nobody spotted this until now" },
    ],
    faq: [
      {
        q: "How much did Michael Shanks MP spend on London flights?",
        a: "IPSA's files show £11,752.87 on air travel and £955.04 on rail for his own trips between London and home in 2025/26. That is 92% of his plane and train money on planes. His staff spent £1,879.05 on rail and £665.78 on air for the same journeys.",
      },
      {
        q: "Did Kirsteen Sullivan MP take the train to London?",
        a: "Not on expenses in 2025/26. IPSA shows £18,342.27 on air travel and £0 on rail for her own London trips. In 2024/25 it was £15,190 on planes and £192 on trains.",
      },
      {
        q: "Do other Scottish MPs take the train?",
        a: "Yes. In 2025/26 Tracy Gilbert (Edinburgh North and Leith) spent £10,481 on trains and £529 on planes, and John Grady (Glasgow East) spent £9,270 on trains and £2,782 on planes.",
      },
    ],
    sourceIds: ["ipsa-claims-2022-2027"],
  },
  {
    slug: "meghan-gallacher-msp-low-expenses",
    title:
      "Meghan Gallacher MSP cost taxpayers less than half the typical MSP, and has never claimed a penny for travel",
    seoTitle: "Meghan Gallacher MSP Expenses: £15,764, Half the Typical MSP",
    description:
      "Taxpayers paid £15,764 for Meghan Gallacher MSP in 2024/25, less than half the typical £33,693. She has claimed £0 for travel since 2021 and never billed for an Edinburgh flat.",
    standfirst:
      "Most of our expenses stories are about MSPs who cost you too much. This one is the other way round. In 2024/25 Meghan Gallacher cost taxpayers £15,764, second lowest of 63 MSPs. She hasn't claimed a penny for travel in four years.",
    date: "2026-11-23",
    updated: "2026-11-23",
    checked: "2026-11-23",
    category: "politics-explained",
    tags: ["MSP expenses Scotland", "Holyrood", "Scottish Parliament", "Scottish Conservatives", "Lanarkshire"],
    readingMinutes: 4,
    image: {
      src: "/images/editorial/meghan-gallacher-portrait.jpg",
      alt: "Official portrait of Meghan Gallacher MSP.",
      caption: "Meghan Gallacher claimed no travel expenses between May 2021 and June 2025.",
      creditLabel: "Photograph by the Scottish Parliament.",
      aspect: "landscape",
    },
    shareImage: {
      src: "/images/share/meghan-gallacher-msp-low-expenses-photo.jpg",
      width: 1200,
      height: 630,
      type: "image/jpeg",
    },
    toc: [
      { id: "lowest", label: "Second lowest of 63 MSPs" },
      { id: "no-travel", label: "Not a penny on travel in four years" },
      { id: "same-region", label: "Same region, very different bill" },
    ],
    faq: [
      {
        q: "How much did Meghan Gallacher MSP cost taxpayers?",
        a: "£15,764 in 2024/25 and £15,504 in 2023/24, not counting staff pay. The typical MSP cost £33,693 in 2024/25. Of the 63 MSPs who sat before 2026 and still sit, only Lorna Slater cost less in 2024/25.",
      },
      {
        q: "Does Meghan Gallacher claim travel expenses?",
        a: "No. Holyrood's expense files show no travel or mileage claims from her between May 2021 and June 2025. The typical MSP we checked claimed £9,517 for travel for themselves and their staff over the same four years, or £6,710 for their own trips alone.",
      },
      {
        q: "How does she compare with Graham Simpson?",
        a: "Both cover the same region. In 2024/25 Graham Simpson cost £34,416, including an Edinburgh flat, against her £15,764. He claimed for 22,544 car miles over four years. She claimed none.",
      },
    ],
    sourceIds: ["sp-allowances-open-data", "sp-members-expenses-scheme-s7", "sp-official-report-2026-11-11"],
  },
  {
    slug: "msp-edinburgh-flats-commuter-belt",
    title:
      "Public funds paid £623,696 to rent Edinburgh flats for 36 MSPs, some living 50 miles away",
    seoTitle: "MSP Edinburgh Flats: 36 MSPs, £623,696 and the 90 Minute Rule",
    description:
      "Taxpayers rented Edinburgh flats for 36 MSPs in 2024/25 at £623,696. A 90 minute rule puts East Kilbride, 50 miles away, on the flat list while Glasgow gets hotels.",
    standfirst:
      "Public funds paid £623,696 in a year to rent Edinburgh flats for 36 MSPs. Holyrood sits Tuesday to Thursday. Some of those MSPs live in East Kilbride, 50 miles away. Parliament's own sums show two hotel nights a week would cost less.",
    date: "2026-11-23",
    updated: "2026-11-23",
    checked: "2026-11-23",
    category: "politics-explained",
    tags: ["MSP expenses Scotland", "Holyrood", "Scottish Parliament", "Edinburgh flats", "SNP", "Reform UK"],
    readingMinutes: 5,
    image: {
      src: "/images/editorial/msp-edinburgh-flats-holyrood.webp",
      alt: "Old Town rooftops and flats in front of the Scottish Parliament building at Holyrood, with Arthur's Seat and Salisbury Crags behind",
      caption:
        "The Scottish Parliament at Holyrood, seen over Old Town rooftops. Photo: Brian McNeil (CC BY 3.0, Wikimedia Commons).",
      creditLabel: "Brian McNeil (CC BY 3.0)",
      aspect: "wide",
      objectPosition: "center bottom",
    },
    shareImage: {
      src: "/images/share/msp-edinburgh-flats-holyrood.jpg",
      width: 1200,
      height: 630,
      type: "image/jpeg",
    },
    toc: [
      { id: "the-rule", label: "The 90 minute rule that hands out the flats" },
      { id: "east-kilbride", label: "East Kilbride: 50 miles, two MSPs, two flats" },
      { id: "commuter-belt", label: "The commuter belt flats" },
      { id: "the-limit", label: "The limit that isn't a limit" },
      { id: "hotels-vs-flats", label: "Parliament's own sums say hotels can be cheaper" },
    ],
    faq: [
      {
        q: "How many MSPs had taxpayers rent them an Edinburgh flat?",
        a: "36 MSPs claimed rent for an Edinburgh flat in 2024/25. Rent, council tax and bills for those flats came to £623,696, of which £454,525 was rent.",
      },
      {
        q: "Who can claim for an Edinburgh flat?",
        a: "MSPs whose home area is more than 90 minutes from Holyrood (Group 3) can rent a flat, up to £22,400 a year from 2026/27. Under 90 minutes (Group 2) gets hotel nights only. Edinburgh and nearby areas (Group 1) get nothing.",
      },
      {
        q: "Is a flat cheaper than a hotel for MSPs?",
        a: "Parliament's own September 2025 review put the average flat at £16,678 a year. Two hotel nights a week over 36 sitting weeks would cost £11,880, which is £4,798 less. Three nights a week would cost £17,820.",
      },
      {
        q: "Will taxpayers pay Edinburgh's 300% second home council tax for MSPs?",
        a: "City of Edinburgh Council raises its second home premium from 100% to 300% from 1 January 2027, four times normal council tax. Councillors rejected a request to let MSPs off. As the MSP expenses rules are written (paragraph 2.1.5), the premium is added on top of the flat limit with no cap, so taxpayers would cover it.",
      },
    ],
    sourceIds: [
      "sp-allowances-open-data",
      "sp-members-expenses-scheme-s7",
      "spcb-2026-paper-60",
      "sp-allowances-rates",
      "sp-expenses-review-2025",
      "sp-official-report-2026-11-11",
      "holyrood-collette-stevenson-2026",
      "kenneth-gibson-about",
      "edinburgh-second-home-premium-2027",
      "holyrood-msp-premium-exemption-2026",
      "sp-allowances-rates-2023-24-archive",
      "sp-allowances-rates-2024-25-archive",
    ],
  },
  {
    slug: "msp-expenses-scotland-investigation",
    title:
      "The Holyrood Party Tally: Scottish Greens top leaflet spend, double council tax billed to taxpayers, and £127k on newspapers",
    seoTitle:
      "MSP Expenses Scotland Party Tally: Greens, SNP, Tories & Labour Ranked",
    description:
      "Scottish Greens spent more per MSP than Tories, SNP and Labour in 2024/25 and spent 77.8% of their year's leaflet budget in March, while MSPs billed £161k in council tax after it doubled.",
    standfirst:
      "We checked all 242,844 MSP expense receipts and the 2026 Register of Interests. The Scottish Greens spent more per MSP than the Tories, SNP and Labour. They also spent 77.8% of their year's leaflet budget in March. MSPs billed £161k in council tax after it doubled, £127k on papers, and £19,800 to an ex Labour boss.",
    date: "2026-11-22",
    updated: "2026-11-22",
    checked: "2026-11-22",
    category: "politics-explained",
    tags: [
      "MSP expenses Scotland",
      "Holyrood",
      "Scottish Parliament",
      "Scottish Greens",
      "SNP",
      "Scottish Labour",
      "Scottish Conservatives",
      "Reform UK",
    ],
    readingMinutes: 7,
    image: {
      src: "/images/editorial/msp-expenses-holyrood-party-tally.webp",
      alt: "Stacks of colourful mailshot leaflets, newspaper bundles and an archival ledger on an oak desk overlooking the Scottish Parliament at Holyrood",
      caption:
        "Every claim comes from the Scottish Parliament's public expense files (242,844 lines up to June 2025) and the 2026 Register of Interests.",
      aspect: "wide",
      objectPosition: "center",
    },
    shareImage: {
      src: "/images/share/msp-expenses-holyrood-party-tally.jpg",
      width: 1200,
      height: 630,
      type: "image/jpeg",
    },
    toc: [
      { id: "labour-firm-and-calendars", label: "£19,800 to an ex Labour boss & £39,480 on calendars" },
      { id: "top-claimers", label: "The 10 MSPs who claimed the most" },
      { id: "party-tally", label: "The Holyrood Party Tally (2024/25 per MSP)" },
      { id: "greens-scorecard", label: "The Scottish Greens' £852k four year scorecard" },
      { id: "double-council-tax", label: "Double council tax billed straight to taxpayers (+99%)" },
      { id: "newspaper-racket", label: "The £127,627 newspaper bill & duplicate claim" },
      { id: "commuter-belt-hotels", label: "Edinburgh flats & £10k hotel tabs 35 to 50 miles away" },
      { id: "landlords-and-double-jobs", label: "19 landlords & 15 double jobbing councillors" },
    ],
    faq: [
      {
        q: "Which party claimed the most per MSP at Holyrood?",
        a: "In 2024/25, the four Lib Dems topped the list at £41,738 per MSP, driven by island flights. Next came the seven Scottish Greens at £35,974 per MSP. That beat the Tories (£35,677), the SNP (£35,364) and Labour (£31,906). The Greens also came first for leaflets at £15,412 per MSP and made 77.8% of their year's leaflet spending in March.",
      },
      {
        q: "Did taxpayers pay the doubled council tax on MSPs' Edinburgh flats?",
        a: "Yes. Holyrood let councils charge double council tax on second homes from April 2024. MSPs billed taxpayers £161,374 in 2024/25, against £72,822 the year before. £16,442 of that was next year's tax paid early, so the 2024/25 bill itself was £144,932: nearly double (up 99%). Another £116,901 was billed in just the first three months of 2025/26.",
      },
      {
        q: "How much did MSPs spend on newspapers?",
        a: "Between May 2021 and June 2025, MSPs billed taxpayers £127,627 for papers and magazines. Kate Forbes topped the list at £7,707. Murdo Fraser billed £5,762 and Lorna Slater billed £3,430, with two £144 New Statesman entries three days apart.",
      },
    ],
    sourceIds: [
      "sp-allowances-open-data",
      "sp-register-of-interest-s7",
      "sp-total-costs-2024-25",
      "companies-house-craigview",
    ],
  },
  {
    slug: "scottish-mps-london-homes-152-sitting-days",
    title:
      "£2.91 million in London homes and travel for 55 Scottish MPs across 152 sitting days",
    seoTitle:
      "£2.91m to Shuttle Scottish MPs to London for 152 Open Days (Cost Per Day Spoken)",
    description:
      "Parliament only opened for 152 days in 2025/26, yet taxpayers spent £2.91m housing and shuttling the 55 Scottish MPs still in Parliament who served all year to London (£19,173 a day), up to £3,007 per day spoken.",
    standfirst:
      "The House of Commons was shut for 213 days in 2025/26. Yet taxpayers paid £2.91 million to house and fly the 55 Scottish MPs still in Parliament who served all of 2025/26 to London. That is £19,173 a day, and up to £3,007 for each day an ordinary MP stood up to speak.",
    date: "2026-11-22",
    updated: "2026-11-22",
    checked: "2026-11-22",
    category: "politics-explained",
    tags: ["MP expenses Scotland", "Westminster", "London flats", "IPSA", "Scottish Labour", "SNP"],
    readingMinutes: 6,
    image: {
      src: "/images/editorial/scottish-mps-london-homes-152-days.webp",
      alt: "Brass townhouse key, leather travel wallet with boarding passes and a pocket calendar before a central London Georgian townhouse entrance",
      caption:
        "Every number comes from 2025/26 IPSA expense files, Hansard speech logs and Commons vote records.",
      aspect: "wide",
      objectPosition: "center",
    },
    shareImage: {
      src: "/images/share/scottish-mps-london-homes-152-days.jpg",
      width: 1200,
      height: 630,
      type: "image/jpeg",
    },
    toc: [
      { id: "the-shuttle-bill", label: "What the £2.91 million actually pays for" },
      { id: "price-of-presence", label: "Up to £3,007 every day an MP speaks" },
      { id: "paid-when-shut", label: "London rent runs all year, even when Parliament is shut" },
      { id: "why-not-remote", label: "They proved remote voting works, then binned it" },
    ],
    faq: [
      {
        q: "How many days was the House of Commons open in 2025/26?",
        a: "It was open for 152 sitting days between April 2025 and March 2026. It was shut for 213 days across weekends and recess breaks.",
      },
      {
        q: "How much did it cost to house and fly Scottish MPs to London?",
        a: "Taxpayers paid £2,914,349 for the 55 Scottish MPs still in Parliament who served all of 2025/26. That breaks down to £1.56 million on flats and hotels, £1.27 million on MP travel, and £89,111 on family trips. It works out at £19,173 for each open day. Stephen Flynn (£74,101) and Stephen Gethins (£76,714) are left out because they have since left the Commons. With them, the 57 seats cost £3,065,164 (£20,166 a day).",
      },
      {
        q: "Which MPs cost the most per day they spoke?",
        a: "Leaving out ministers, whips and unpaid PPS aides (opposition spokespeople stay in), Elaine Stewart cost £3,007 per day she spoke (£57,135 across 19 days). Chris Kane cost £2,732 a day (£68,303 across 25 days). Joani Reid cost £2,561 a day (£48,655 across 19 days).",
      },
    ],
    sourceIds: ["ipsa-claims-2022-2027"],
  },
  {
    slug: "kilmarnock-mp-23437-electricity-bill",
    title:
      "Kilmarnock MP Lillian Jones’s £23,437 power bill: how one £20,385 payment took 84% of Scotland’s MP other costs",
    seoTitle:
      "Lillian Jones £23,437 Power Bill: £20,385 Took 84% of Other Costs",
    description:
      "Public cash paid £23,437 to Yu Energy for Kilmarnock MP Lillian Jones, equal to over nine years of her office power bills. The £20,385 entry alone took 84% of Scotland's MP other costs.",
    standfirst:
      "Taxpayers paid £23,437 to Yu Energy for Kilmarnock MP Lillian Jones on 19 May 2026. That buys over nine years of power at her old office rate. The £20,385 line is the biggest single MP power claim in the UK since 2022. Her office pot had only £4,260 left. IPSA put £20,385 in its uncapped other costs pot instead, taking 84p of every £1 across all 57 Scottish MPs.",
    date: "2026-11-22",
    updated: "2026-12-21",
    checked: "2026-12-21",
    category: "politics-explained",
    tags: ["MP expenses Scotland", "Lillian Jones", "Kilmarnock", "Energy bills", "IPSA", "Scottish Labour"],
    readingMinutes: 7,
    image: {
      src: "/images/editorial/kilmarnock-mp-23437-electricity-bill.webp",
      alt: "Commercial grey metal electricity meter cabinet and heavy power cables mounted on a red sandstone Scottish high street building in winter rain",
      caption:
        "Checked across five years of IPSA expense files (2022/23 to 2026/27) for all 650 UK MPs.",
      aspect: "wide",
      objectPosition: "center",
    },
    shareImage: {
      src: "/images/share/kilmarnock-mp-23437-electricity-bill.jpg",
      width: 1200,
      height: 630,
      type: "image/jpeg",
    },
    toc: [
      { id: "lillian-jones-reply", label: "Update: Lillian Jones's response" },
      { id: "the-receipts", label: "Nine years of power on one date" },
      { id: "how-ipsa-paid-it", label: "How one £20,385 payment took 84% of Scotland's MP other costs" },
      { id: "uk-number-one", label: "Number one of every UK MP since 2022" },
      { id: "warm-home-contrast", label: "Equal to 156 Warm Home Discounts" },
      { id: "office-costs", label: "What filled up her office pot (and all 233 entries)" },
    ],
    faq: [
      {
        q: "Has Lillian Jones responded to this investigation?",
        a: "Yes. On 21 December 2026 she posted a reply on Facebook blaming high standing charges, a supplier transfer, and a past meter error. We have published her full statement word for word on this page. We are now checking her claims and will update this article shortly.",
      },
      {
        q: "How much went to Yu Energy for Lillian Jones?",
        a: "Two claims dated 19 May 2026 came to £23,436.95 on Yu Energy account 2000294348. One was £20,384.74 for 2025/26, and the next was £3,052.21 for 2026/27. Both are marked Paid, with £0 paid back.",
      },
      {
        q: "Why did £20,385 take 84% of Scotland's MP other costs?",
        a: "Across all 57 Scottish MPs in 2025/26, total spending under Other costs (uncapped) was £24,307.69. Forty nine Scottish MPs spent £0.00. Lillian Jones alone spent £20,384.74, which is 83.86% of that category across Scotland.",
      },
      {
        q: "Why did it not come out of her office budget?",
        a: "Her office cap for 2025/26 was £40,209.63 and she had already spent £35,949.28, leaving £4,260.35. Booking £20,384.74 there would have burst her cap by £16,124.39. IPSA placed both Yu Energy entries outside her office pot. The public files do not explain why, so Scotland Counted has filed an FOI request.",
      },
    ],
    sourceIds: ["ipsa-claims-2022-2027", "ipsa-jones-annual-totals"],
  },
  {
    slug: "scottish-mps-tv-licence-expenses",
    title:
      "29 Scottish MPs billed taxpayers £10,754 for their TV licences (including one who claimed 4 in a year)",
    seoTitle:
      "Scottish MPs Claimed £10,754 in TV Licences on Expenses (Full List of All 29 MPs)",
    description:
      "More than half of Scotland's MPs put their TV licence on public expenses between 2022 and 2026, totalling £10,754 across 84 claims. See the full list of all 29 MPs.",
    standfirst:
      "Scots pay £180 a year for a TV licence out of their own pocket. Yet 29 Scottish MPs on £98,599 a year put their TV licence on expenses. That cost taxpayers £10,754 across 84 claims. One MP claimed four in a year. Another claimed two in nine months, one online and one at a Co-op.",
    date: "2026-11-21",
    updated: "2026-11-21",
    checked: "2026-11-21",
    category: "politics-explained",
    tags: ["MP expenses Scotland", "TV licence", "IPSA", "Scottish Labour", "Westminster"],
    readingMinutes: 5,
    image: {
      src: "/images/editorial/scottish-mps-tv-licence-expenses.webp",
      alt: "Flatscreen television mounted on a wood-panelled MP office wall with a TV remote control resting on an official envelope on the desk below",
      caption:
        "Every TV licence claim comes straight from IPSA expense files for 2022/23 to 2026/27.",
      aspect: "wide",
      objectPosition: "center",
    },
    shareImage: {
      src: "/images/share/scottish-mps-tv-licence-expenses.jpg",
      width: 1200,
      height: 630,
      type: "image/jpeg",
    },
    toc: [
      { id: "why-tv-licence", label: "Why taxpayers buy MPs a TV licence" },
      { id: "standout-claims", label: "The claims that jump off the page" },
      { id: "party-breakdown", label: "By party: Labour accounts for 63%" },
      { id: "full-list", label: "All 29 Scottish MPs who claimed one" },
    ],
    faq: [
      {
        q: "Can MPs claim a TV licence on expenses?",
        a: "Yes, for a local office. IPSA lets MPs bill taxpayers for an office TV licence. They cannot claim one for a London second home or their own home.",
      },
      {
        q: "How many Scottish MPs claimed a TV licence?",
        a: "29 of Scotland's 57 MPs made 84 claims between 2022 and 2026. That cost £10,754 in public cash. The other 28 Scottish MPs claimed £0.",
      },
      {
        q: "Who claimed the most for TV licences?",
        a: "Alistair Carmichael claimed £1,080.25 across two island offices and paid back £246.25. Christine Jardine claimed £842 over five years. Gregor Poynton claimed £688 for four licences in under a year.",
      },
    ],
    sourceIds: ["ipsa-claims-2022-2027"],
  },
  {
    slug: "worst-scottish-mp-expenses",
    title:
      "Scottish MP expenses: £23,437 for power, £3,090 broadband and a Christmas lunch billed to taxpayers",
    seoTitle: "Scottish MP Expenses: £23,437 Power Bill, £3,090 Broadband & More",
    description:
      "£3,090 to set up home broadband, £3,000 for a speech coach, £13,117 for a glossy report about the MP. The biggest and most unusual Scottish MP expense claims in IPSA's files.",
    standfirst:
      "We read all 20,879 expense claims by Scotland's MPs since 2022. These are the ones that stand out most. IPSA paid every one from public money.",
    date: "2026-11-21",
    updated: "2026-11-21",
    checked: "2026-11-21",
    category: "politics-explained",
    tags: ["MP expenses Scotland", "IPSA", "Westminster", "Scottish Labour", "SNP"],
    readingMinutes: 5,
    image: {
      src: "/images/editorial/worst-scottish-mp-expenses.webp",
      alt: "Plug-in 5G home broadband router, speech coaching microphone on a brass stand, smartphone in a case and paper receipts on a dark mahogany desk",
      caption:
        "Every claim in this article comes from IPSA's own published records, 2022/23 to 2026/27.",
      aspect: "wide",
      objectPosition: "center",
    },
    shareImage: {
      src: "/images/share/worst-scottish-mp-expenses.jpg",
      width: 1200,
      height: 630,
      type: "image/jpeg",
    },
    toc: [
      { id: "power-bill", label: "£23,437 for power in one day" },
      { id: "broadband", label: "£3,090 to set up broadband" },
      { id: "speech-coach", label: "Torcuil Crichton's coach and Angus MacDonald's speech lessons" },
      { id: "perks", label: "Christine Jardine's Christmas lunch and Graeme Downie's dinner" },
      { id: "self-promotion", label: "Paying to promote themselves" },
      { id: "tv-licences", label: "29 MPs' TV licences" },
      { id: "phones", label: "iPhones and a £24,515 phone tab" },
      { id: "furniture", label: "Sofas, IKEA and new carpet" },
      { id: "consultants", label: "Consultants and PR firms" },
      { id: "hotel-nights", label: "295 London hotel nights" },
      { id: "biggest-tabs", label: "The biggest yearly tabs" },
      { id: "why-hidden", label: "Why you've never heard about this" },
      { id: "check-your-mp", label: "Check your own MP" },
    ],
    faq: [
      {
        q: "Which Scottish MP claimed £3,090 for broadband?",
        a: "Chris Law, then the SNP MP for Dundee West (his seat has been Dundee Central since 2024), claimed £3,090 in July 2022 for a \"Home 5G mobile broadband installation\", according to IPSA's records. A typical phone or internet setup claim by a Scottish MP is £90. The record does not say which home it was for or who was paid.",
      },
      {
        q: "Were these expense claims allowed?",
        a: "Yes. IPSA, the body that runs MPs' expenses, approved and paid every claim in this article. We found no broken rules. The question is whether the rules should allow them.",
      },
      {
        q: "Where do these figures come from?",
        a: "From IPSA's own published claim files for 2022/23 to 2026/27. We read all 20,879 claims filed by Scotland's current MPs. Descriptions in quotes are IPSA's own wording.",
      },
    ],
    sourceIds: [
      "ipsa-claims-2022-2027",
      "ofcom-connected-nations-2022",
      "ispreview-starlink-2022",
    ],
  },
  {
    slug: "scottish-mp-expenses-and-freebies-investigation",
    title:
      "F1 tickets, Qatar trips and £205,242 from donors: the gifts and trips Scottish MPs declared",
    seoTitle:
      "Scottish MP Gifts & Donations: F1 Tickets, Qatar Trips & Donor Cash",
    description:
      "Scotland's MPs declared £296,895 in gifts, VIP tickets, foreign trips and donations, on top of their pay (£93,904 in 2025/26). F1 tickets, Qatar trips and £205,242 from donors.",
    standfirst:
      "MPs were paid £93,904 in 2025/26. On top, firms, donors and foreign governments gave Scotland's MPs £296,895 in gifts, VIP tickets, trips and donations. Here are the names.",
    date: "2026-11-21",
    updated: "2026-11-21",
    checked: "2026-11-21",
    category: "politics-explained",
    tags: [
      "MP expenses Scotland",
      "MP register of interests",
      "Scottish Labour",
      "SNP",
      "Scottish Conservatives",
      "Cost of living",
      "Westminster",
    ],
    readingMinutes: 9,
    image: {
      src: "/images/editorial/scottish-mp-expenses-and-freebies.webp",
      alt: "VIP hospitality passes, passport with boarding passes, champagne flute and financial ledgers on a dark leather desk beside a rainy window",
      caption:
        "Scotland's MPs declared £296,895 in gifts, VIP tickets, trips abroad and donations on Parliament's Register of Interests.",
      aspect: "wide",
      objectPosition: "center",
    },
    shareImage: {
      src: "/images/share/scottish-mp-expenses-and-freebies.jpg",
      width: 1200,
      height: 630,
      type: "image/jpeg",
    },
    toc: [
      { id: "freebies", label: "F1, golf and football tickets" },
      { id: "voting-against-help", label: "Voting against child support while claiming £523k" },
      { id: "foreign-trips", label: "Free trips abroad" },
      { id: "donations", label: "£205,242 from donors" },
      { id: "party-tally", label: "The Party Tally: Labour vs SNP vs Tories vs Lib Dems" },
      { id: "expense-claims", label: "The expense claims" },
      { id: "ask-your-mp", label: "Put it to your own MP" },
    ],
    faq: [
      {
        q: "How much did Scottish MPs get in gifts, trips and donations?",
        a: "Scotland's MPs declared £296,895 in gifts, VIP tickets, trips abroad and donations on Parliament's Register of Interests. £205,242 of that came from donors.",
      },
      {
        q: "Which Scottish MP got the biggest free gift?",
        a: "Dave Doogan declared two free tickets to the F1 Sprint Race at Silverstone, with hospitality, worth £1,860. It is the biggest single gift any Scottish MP has on the Register.",
      },
      {
        q: "Which party took the most in gifts, trips and donations?",
        a: "Scottish Labour MPs took £169,931 in all: £105,589 from donors, £57,288 for 19 trips abroad and £7,054 in gifts. Labour holds 37 of Scotland's 57 seats.",
      },
    ],
    sourceIds: [
      "ipsa-annual-2025-26",
      "uk-parliament-register-interests-2026",
      "commons-votes-two-child-limit-2026",
      "ecp",
    ],
  },
  {
    slug: "shoplifting-scotland-record-high",
    title: "Shoplifting in Scotland: the rate overtakes England and Wales as convictions nearly halve",
    seoTitle: "Shoplifting in Scotland: Record High Figures Explained",
    description: "Shoplifting in Scotland hit a record 53,369 crimes in 2025/26: 9.6 per 1,000 people against 8.2 in England and Wales. Convictions nearly halved.",
    standfirst:
      "Shoplifting in Scotland is at its highest since 1971 and now higher per person than in England and Wales. Convictions have nearly halved. Food prices explain much of the surge, but not the last two years.",
    date: "2026-09-28",
    category: "politics-explained",
    tags: [
      "Shoplifting Scotland",
      "Shoplifting statistics",
      "Crime in Scotland",
      "Cost of living",
      "Police Scotland",
      "Edinburgh",
      "Glasgow",
    ],
    readingMinutes: 13,
    image: {
      src: "/images/editorial/refresh-shoplifting.webp",
      alt: "An empty grocery shop aisle with everyday goods on the shelves",
      caption:
        "Scotland had less shoplifting per person than England and Wales before Covid. In 2025-26 it had 17% more.",
      aspect: "wide",
      objectPosition: "center",
    },
    shareImage: {
      src: "/images/share/refresh-shoplifting.jpg",
      width: 1200,
      height: 630,
      type: "image/jpeg",
    },
    toc: [
      { id: "short-answer", label: "Four key figures" },
      { id: "uk", label: "Scotland has overtaken England and Wales" },
      { id: "record", label: "A record, and almost all shoplifting" },
      { id: "caught", label: "Fewer shoplifters convicted" },
      { id: "councils", label: "Shoplifting by council" },
      { id: "food-prices", label: "Food prices, up to a point" },
      { id: "reporting", label: "Are shops reporting more?" },
      { id: "who-is-in-charge", label: "Who is responsible?" },
      { id: "verdict", label: "What is driving it" },
      { id: "limits", label: "What the data cannot prove" },
    ],
    faq: [
      {
        q: "Is shoplifting in Scotland at a record high?",
        a: "Yes. Police Scotland recorded 53,369 shoplifting crimes in 2025-26, the highest since comparable records began in 1971. That is 19% more than in 2024-25 and 74% more than in 2019-20, the last year before Covid.",
      },
      {
        q: "Does Scotland have more shoplifting than England?",
        a: "Per person, yes. In 2025-26 Scotland recorded 9.6 shoplifting crimes per 1,000 people, against 8.2 in England and Wales. Scotland was lower before Covid. Shoplifting fell 4% in England and Wales in 2025-26 but rose 19% in Scotland.",
      },
      {
        q: "Are fewer shoplifters being convicted in Scotland?",
        a: "Yes. 5,422 people were convicted with shoplifting as their main crime in 2019-20, and 2,854 in 2023-24, the latest year published. Police solved 50.6% of recorded shoplifting in 2025-26, down from 66.3% in 2019-20. People who are convicted are not sentenced more lightly: the share jailed rose.",
      },
      {
        q: "Is the cost of living crisis causing more shoplifting?",
        a: "It fits the timing of the biggest rises. Shoplifting grew fastest in 2022-23 and 2023-24, when food prices were rising fastest. Since 2024 it has grown faster than food prices alone would predict, while Crisis Grant applications and food bank parcels fell, so other causes such as lower detection, more reporting and organised theft are likely to play a part.",
      },
      {
        q: "Which council area in Scotland has the most shoplifting?",
        a: "Edinburgh recorded the most shoplifting crimes in 2025-26, 10,595, ahead of Glasgow on 9,722. Dundee City had the highest rate for its size, 211.8 crimes per 10,000 people.",
      },
    ],
    sourceIds: [
      "recorded-crime-2025-26-dishonesty",
      "recorded-crime-2025-26-tables",
      "sgs-recorded-crime",
      "criminal-proceedings-2023-24",
      "ons-cpi-food-index",
      "ons-crime-england-wales-2026",
      "swf-tables-2025-26",
      "sgs-scottish-welfare-fund",
      "ecp",
      "trussell-parcels-2025",
      "spa-retail-crime-2024",
      "retail-non-intervention",
      "slr-retail-crime-taskforce",
      "police-scotland-retail-taskforce",
      "chalfin-mccrary-2017",
      "sentencing-presumption-2019",
      "sg-prison-population-2025",
      "prisoners-early-release-act-2025",
      "sps-early-release",
      "short-term-prisoner-release-2026",
      "spa-proportionate-response",
      "judiciary-shoplifting-case-management",
      "scottish-parliament-devolved-powers",
      "crime-policing-act-2026-retail",
      "protection-of-workers-scotland-2021",
    ],
  },
  {
    slug: "glasgow-sex-crime-rise-migrants",
    title: "Glasgow sexual assaults went up 28%. Was it migrants?",
    seoTitle: "Glasgow Sexual Assault Rise: Were Migrants Behind the 28%?",
    description: "Recorded sexual assaults in Glasgow rose 28% and rapes 41% in April to December 2024. The public data checked here do not establish who caused it.",
    standfirst:
      "A social media post says Glasgow's 30% rise in sexual assaults was driven by migrants. The rise is real. Here is what the police records, the census and the Home Office files say about who was behind it.",
    date: "2026-09-06",
    category: "politics-explained",
    tags: [
      "Glasgow sexual assault",
      "Glasgow rape statistics",
      "Migrants and crime Scotland",
      "Asylum seekers Glasgow",
      "Police Scotland recorded crime",
      "Glasgow crime 2024",
      "Fact check",
    ],
    readingMinutes: 13,
    image: {
      src: "/images/editorial/refresh-glasgow-investigation.webp",
      alt: "Paper documents and a magnifying glass beside a window overlooking a Scottish street",
      caption:
        "The 28.1% figure is for recorded sexual assaults in Glasgow City: 499 in April–December 2023 and 639 in the same months of 2024.",
      aspect: "video",
      objectPosition: "center",
    },
    shareImage: {
      src: "/images/share/refresh-glasgow-investigation.jpg",
      width: 1200,
      height: 630,
      type: "image/jpeg",
    },
    toc: [
      { id: "number", label: "The number is real" },
      { id: "changed", label: "Two things changed in April 2024" },
      { id: "kind", label: "What kind of crimes went up" },
      { id: "caught", label: "What the accused records show" },
      { id: "arrivals", label: "Could new arrivals have done it?" },
      { id: "last-year", label: "The last 12 months" },
      { id: "england", label: "The England test" },
      { id: "sums", label: "How we did the sums" },
      { id: "unknown", label: "What we still do not know" },
      { id: "download", label: "Check every number" },
      { id: "ask", label: "The request we are sending" },
    ],
    faq: [
      {
        q: "Did sexual assaults in Glasgow really rise by 30%?",
        a: "Recorded sexual assaults in Glasgow City rose 28%, from 499 to 639, in April to December 2024 compared with the same months in 2023. Rapes rose 41% in the same police report. Across the rest of Scotland, sexual assaults fell 4%.",
      },
      {
        q: "Were migrants behind Glasgow's rise in sexual assaults?",
        a: "The public data checked here do not establish who caused the increase. The police reports discuss an evidence rule change for domestic abuse and reporting for rape, but do not explain the sexual assault rise. Of 117 accused entries in a Greater Glasgow disclosure for 2025, 43 were British, 12 had named non British nationalities and 62 had unknown nationality. Across 276 English and Welsh councils, the comparisons are mixed: a small positive association between places and an uncertain result within councils over time. Neither identifies a Glasgow cause.",
      },
      {
        q: "What changed in April 2024?",
        a: "Police Scotland links a domestic abuse increase to corroboration guidance introduced in April 2024. UNIFI was fully rolled out by 5 December 2023, and the Scottish Police Authority says all crime data came from the common system from April 2024. Those changes are relevant context, but their contribution to Glasgow's sexual assault increase has not been measured.",
      },
      {
        q: "How many asylum seekers live in Glasgow?",
        a: "Home Office figures show between about 3,800 and 4,200 people supported in Glasgow at any point from 2023 to June 2026. The rising group is refugees who have been granted the right to stay and then apply to the council as homeless: about 3,500 households in 2025/26.",
      },
      {
        q: "Has sexual crime in Glasgow gone up in the past year?",
        a: "In the year to June 2026, rape and attempted rape in Glasgow fell 1%, sexual assault rose 3% (the same as Scotland) and all sexual crimes rose 9%, driven by online offences such as sending indecent images.",
      },
    ],
    sourceIds: [
      "ps-glasgow-q3-2024-25",
      "ps-glasgow-q2-2025-26",
      "ps-management-information-2025-26",
      "recorded-crime-scotland-2025-26",
      "sg-recorded-crime-ye-june-2026",
      "spa-performance-q4-2024-25",
      "spa-rape-deep-dive-2025",
      "ps-foi-24-0634",
      "ps-foi-26-0040",
      "ps-foi-25-0272",
      "ps-foi-25-1795",
      "ps-foi-24-1614",
      "ps-foi-26-0373",
      "ps-foi-25-3132",
      "census-2022-uv204-uv206",
      "nrs-mid-year-2025",
      "ho-asylum-support-la-jun-2026",
      "glasgow-hscp-annual-2024-25",
      "glasgow-hscp-strategic-monitoring-apr-2026",
      "glasgow-hscp-chief-officer-mar-2026",
      "nrs-international-migration-2025",
      "dwp-nino-mar-2026",
      "ho-irregular-migration-jun-2026",
      "ho-prc-csp-open-data-2026",
      "mygov-when-arrested",
    ],
  },
  {
    slug: "best-performing-councils-scotland",
    title: "Best council in Scotland: all 32 ranked",
    seoTitle: "Best Council in Scotland 2026: All 32 Ranked",
    description: "The best council in Scotland is East Renfrewshire on our 2026 ranking of 53 official figures. See all 32 councils, the like for like list and every number.",
    standfirst:
      "East Renfrewshire comes first in our new ranking of all 32 Scottish councils. East Lothian is second and Edinburgh third. But the like for like list and resident survey tell a more surprising story.",
    date: "2026-08-16",
    updated: "2026-10-29",
    category: "politics-explained",
    tags: [
      "Best council in Scotland",
      "Scottish council rankings",
      "Council performance",
      "Local Government Benchmarking Framework",
      "Best places to live in Scotland",
      "Scottish local government",
      "Council services",
    ],
    readingMinutes: 14,
    image: {
      src: "/images/editorial/refresh-councils.webp",
      alt: "A civic building with an accessible entrance and a tree-lined street",
      caption:
        "East Renfrewshire is the clear leader. But the exact order moves when we change the rules, so we show the usual range for every council.",
      objectPosition: "center",
    },
    shareImage: {
      src: "/images/share/refresh-councils.jpg",
      width: 1200,
      height: 630,
      type: "image/jpeg",
    },
    toc: [
      { id: "answer", label: "The answer in four numbers" },
      { id: "winner", label: "Why East Renfrewshire wins" },
      { id: "uncertainty", label: "Does the winner change?" },
      { id: "all-councils", label: "Every council ranked" },
      { id: "cities", label: "How the cities compare" },
      { id: "different-winners", label: "Five ways to be good" },
      { id: "peer-groups", label: "The like for like list" },
      { id: "residents", label: "Residents disagree" },
      { id: "surprises", label: "The biggest contradiction" },
      { id: "not-in-score", label: "What was left out" },
      { id: "method", label: "How we worked it out" },
      { id: "download", label: "Check every number" },
      { id: "questions", label: "What councils must answer" },
    ],
    faq: [
      { q: "What is the best council in Scotland?", a: "East Renfrewshire comes first in Scotland Counted's 2026 council ranking. It is number one for services and results and stayed first in all ten extra checks. We built the ranking from 53 official figures. It is not a government award." },
      { q: "Which Scottish council do residents rate most highly?", a: "Shetland Islands comes first in the separate resident survey, averaging 52.1% across five questions in the 2024 Scottish Household Survey. Only a few hundred people answered in each area, so tiny gaps may be down to chance." },
      { q: "Does the ranking measure the best place to live in Scotland?", a: "No. It measures how councils perform, not every reason a place is good to live. Poverty, crime, health, housing and loneliness are shown separately. That stops richer areas automatically looking like better run councils." },
      { q: "How were Scottish councils ranked?", a: "We used 53 official figures, grouped into 29 topics. Services and results count for 40%, what residents said 25%, how the council is run 20%, value for money 10% and council emissions 5%. We then changed the rules 10,000 sensible ways to see how much the order moved." },
      { q: "Which council performs best against similar councils?", a: "East Renfrewshire stays first and East Lothian second in the like for like list. Inverclyde jumps from 12th across Scotland to third against councils facing similar conditions." },
      { q: "Which council comes last in Scotland?", a: "Dundee comes last in our 2026 main ranking. That does not mean Dundee is Scotland's worst place to live, or that the council caused the city's poverty or health problems. It had the weakest overall result in the latest council figures we could compare fairly." },
    ],
    sourceIds: [
      "lgbf-performance-2026",
      "lgbf-family-groups",
      "shs-council-perceptions-2024",
      "shs-methodology-2024",
      "shs-neighbourhoods-2024",
      "shcs-local-authority-2022-24",
      "recorded-crime-scotland-2025-26",
      "oecd-composite-indicators",
      "jrc-composite-normalisation",
      "ecp",
      "nrs-drug-deaths-2024",
      "swf-statistics-2025-26",
    ],
  },
  {
    slug: "operation-branchform-snp-money-timeline",
    title: "Operation Branchform timeline: the full SNP money story",
    seoTitle: "Operation Branchform Timeline: SNP Money Case Explained",
    description: "Operation Branchform: Peter Murrell admitted embezzling £400,310.65 from the SNP. Nicola Sturgeon and Colin Beattie were investigated but not charged.",
    standfirst:
      "Use this Operation Branchform timeline to follow every major event from the SNP fundraisers to Peter Murrell's conviction. Nicola Sturgeon and Colin Beattie were not charged.",
    date: "2026-08-02",
    checked: "2026-11-19",
    updated: "2026-11-19",
    category: "politics-explained",
    tags: [
      "Operation Branchform",
      "Operation Branchform timeline",
      "Nicola Sturgeon",
      "Peter Murrell",
      "Proceeds of Crime",
      "SNP finances",
      "Scottish politics",
      "Indyref2 fundraiser",
    ],
    readingMinutes: 27,
    image: {
      src: "/images/editorial/refresh-snp-finances.webp",
      alt: "Edinburgh Old Town sandstone rooftops, spires and Arthur's Seat at twilight for the Operation Branchform timeline",
      caption:
        "The story began with questions about referendum donations. The court case ultimately proved a different, 12 year course of embezzlement from the SNP's main account.",
      objectPosition: "center 48%",
    },
    shareImage: {
      src: "/images/share/refresh-snp-finances.jpg",
      width: 1200,
      height: 630,
      type: "image/jpeg",
    },
    toc: [
      { id: "short-answer", label: "The whole story in one minute" },
      { id: "money", label: "Three money figures" },
      { id: "timeline", label: "The full timeline" },
      { id: "court-proved", label: "What the court proved" },
      { id: "investigation", label: "How the case worked" },
      { id: "what-is-live", label: "What is still live" },
      { id: "updates", label: "Bookmark and follow updates" },
    ],
    faq: [
      {
        q: "Was Nicola Sturgeon charged over the SNP finances?",
        a: "No. Police arrested Sturgeon in June 2023 but did not charge her. On 20 March 2025, Police Scotland said she was no longer under investigation in Operation Branchform. Prosecutors later said two separate senior counsel reviews agreed that no charge or further inquiry was required.",
      },
      {
        q: "How much did Peter Murrell steal from the SNP?",
        a: "The final amount established by his guilty plea and the agreed court narrative was £400,310.65, embezzled between August 2010 and October 2022. Earlier figures above £459,000 were allegations at earlier stages, not the final proved total.",
      },
      {
        q: "Was the £600,000 referendum fund the money Murrell stole?",
        a: "The court did not make that finding. Questions about referendum appeals prompted the wider police inquiry, which uncovered embezzlement from the SNP's principal account. Prosecutors said that account mainly contained membership fees, donations and legacies, but the agreed narrative did not allocate each stolen pound to the referendum appeal.",
      },
      {
        q: "Is Operation Branchform finished?",
        a: "Murrell's criminal prosecution and five year three month sentence are complete. However, a Proceeds of Crime Act hearing is set for 7 December 2026 at the High Court in Edinburgh to deal with asset confiscation and recovery, and the Electoral Commission is still reviewing earlier party filings.",
      },
      {
        q: "Has Operation Branchform been reopened into Nicola Sturgeon?",
        a: "No. In late October 2026 COPFS rejected a formal Victims' Right to Review request from three former SNP donors. After an erroneous automated email briefly claimed there was an active criminal investigation, the Crown Office clarified in November 2026 that it was an administrative mistake and Operation Branchform has not been reopened.",
      },
      {
        q: "When is Peter Murrell's Proceeds of Crime hearing?",
        a: "Murrell is scheduled to return to the High Court in Edinburgh on 7 December 2026 for a Proceeds of Crime Act procedural hearing, postponed from September at the joint request of Crown and defence lawyers.",
      },
      {
        q: "Is Nicola Sturgeon under investigation again over Yes Scotland?",
        a: "Police confirmed in July 2026 that they were making inquiries after a separate complaint about Yes Scotland's finances. Police have not publicly named Sturgeon or anyone else as a suspect. Yes Scotland denied money was missing and provided its accounts.",
      },
    ],
    sourceIds: snpMoneyTimelineSources.map((source) => source.id),
  },
  {
    slug: "east-vs-west-dunbartonshire",
    title: "East vs West Dunbartonshire: next door, worlds apart",
    seoTitle: "East vs West Dunbartonshire: Pay, Health & Poverty",
    description:
      "East Dunbartonshire is the 2nd best place to live in Scotland on the official figures. West Dunbartonshire, next door, is 30th. Here is what happened, in the numbers and the history.",
    standfirst:
      "They share a name and a border. On almost every official measure they sit at opposite ends of Scotland, with around five years between them in life expectancy. The reasons go back to shipyards, a sewing machine factory and where a council boundary fell in 1996.",
    date: "2026-10-29",
    checked: "2026-12-31",
    checkedScope: "Life expectancy figures",
    updated: "2026-12-31",
    category: "poverty-explained",
    tags: [
      "East Dunbartonshire",
      "West Dunbartonshire",
      "Clydebank",
      "Bearsden",
      "Deprivation",
      "Life expectancy",
      "Compare areas",
    ],
    readingMinutes: 6,
    image: {
      src: "/images/editorial/east-vs-west-dunbartonshire.webp",
      cardSrc: "/images/editorial/east-vs-west-dunbartonshire-card.webp",
      alt: "Split photograph comparing East Dunbartonshire stone villas beneath the Campsie Fells on the left with Dumbarton Rock and Castle beside the River Clyde in West Dunbartonshire on the right.",
      caption:
        "A baby boy born in East Dunbartonshire can expect to live 80.7 years. In West Dunbartonshire, next door, it’s 75.2.",
      aspect: "landscape",
      objectPosition: "center",
    },
    shareImage: {
      src: "/images/share/east-vs-west-dunbartonshire.jpg",
      width: 1200,
      height: 630,
      type: "image/jpeg",
    },
    quickAnswer: {
      label: "Why West Dunbartonshire is poorer than East Dunbartonshire",
      detail:
        "When councils were redrawn in 1996, East Dunbartonshire got the commuter suburbs north of Glasgow and West Dunbartonshire got the industrial towns on the Clyde. Those towns lost their shipyards and the Singer factory. Today 48 of West Dunbartonshire's 121 neighbourhoods are in Scotland's most deprived fifth, against 5 of East Dunbartonshire's 130.",
      rows: [
        { label: "Best place to live ranking", value: "2nd vs 30th of 32" },
        { label: "Life expectancy, men", value: "80.7 vs 75.2 years" },
        { label: "Average house price", value: "£273,891 vs £132,345" },
        { label: "Child poverty", value: "14.9% vs 25.2%" },
      ],
      asOf: "East first, West second · latest official figures",
    },
    toc: [
      { id: "short-answer", label: "The short answer" },
      { id: "numbers", label: "The gap in numbers" },
      { id: "line", label: "Same name, two councils" },
      { id: "west", label: "What West Dunbartonshire lost" },
      { id: "east", label: "How East Dunbartonshire pulled ahead" },
      { id: "health", label: "The gap that matters most" },
      { id: "averages", label: "What the averages hide" },
      { id: "who", label: "Who can change it" },
    ],
    faq: [
      {
        q: "Why is West Dunbartonshire so deprived?",
        a: "West Dunbartonshire is made up of Clydebank, Dumbarton and the Vale of Leven, towns built on shipbuilding and heavy industry. The Denny shipyard in Dumbarton closed in 1963, shipbuilding ended at John Brown's in Clydebank in 1972 and the Singer factory closed in 1980. Today 48 of its 121 neighbourhoods are in Scotland's most deprived fifth, and men there live about five years less than in East Dunbartonshire.",
      },
      {
        q: "Is East Dunbartonshire a good place to live?",
        a: "On the official figures it is one of the best in Scotland: 2nd of the 32 council areas, behind only East Renfrewshire, on pay, jobs, poverty, crime, health and schools. Half of its neighbourhoods are in Scotland's least deprived fifth, and 79.1% of its school leavers leave with at least one Higher.",
      },
      {
        q: "What is the difference between East and West Dunbartonshire?",
        a: "They are separate councils, both created in 1996 and both named after the old county of Dunbartonshire. East Dunbartonshire covers the suburbs north of Glasgow, including Bearsden, Milngavie, Bishopbriggs, Lenzie and Kirkintilloch. West Dunbartonshire covers Clydebank, Dumbarton and the Vale of Leven.",
      },
      {
        q: "Which towns are in West Dunbartonshire?",
        a: "Clydebank, Dumbarton and the Vale of Leven towns of Alexandria, Balloch, Bonhill, Jamestown and Renton, plus Old Kilpatrick, Bowling and Duntocher.",
      },
      {
        q: "Which towns are in East Dunbartonshire?",
        a: "Bearsden, Milngavie, Bishopbriggs, Kirkintilloch and Lenzie, plus Lennoxtown, Milton of Campsie, Torrance and Twechar.",
      },
    ],
    sourceIds: [
      "simd-2020",
      "nrs-life-expectancy-2023-2025",
      "nrs-drug-deaths-2025",
      "ecp",
      "ashe",
      "uk-hpi-2026-08",
      "recorded-crime-2025-26",
      "ssaild-2026",
      "lgsa-1994-schedule-1",
      "boundaries-scotland-1995-onwards",
      "lgsa-1973-schedule-1",
      "edlc-towns-and-villages",
      "uofg-john-brown",
      "rmg-lusitania",
      "wdc-three-queens",
      "wdc-singer",
      "stone-1979-singer",
      "nrs-clydebank-blitz",
      "wdc-blitz",
      "wdc-aviation",
      "wdc-river-leven-trail",
      "smm-denny",
      "wdc-queens-quay",
      "edc-old-bearsden-appraisal",
      "edc-tannoch-appraisal",
      "gcph-excess-mortality-2016",
    ],
  },
  {
    slug: "drug-deaths-scotland-deprivation",
    title: "Drug deaths in Scotland: the deprivation divide",
    seoTitle: "Drug Deaths in Scotland and Deprivation | 2025 Data",
    description: "Drug deaths in Scotland rose to 1,133 in 2025. The rate in the most deprived areas was about 15 times the least deprived, and Glasgow's was highest.",
    standfirst: "People in Scotland's most deprived areas had about 15 times the drug death rate of those in the least deprived areas in 2025. Glasgow had the highest council area rate over 2021 to 2025. The link is stark, but it needs to be read carefully.",
    date: "2026-08-08",
    checked: "2026-10-29",
    updated: "2026-10-29",
    category: "poverty-explained",
    tags: [
      "Drug deaths Scotland",
      "Deprivation",
      "Glasgow drug deaths",
      "Health inequality",
      "SIMD",
      "Poverty in Scotland",
    ],
    readingMinutes: 8,
    image: {
      src: "/images/editorial/refresh-drug-deaths.webp",
      alt: "A quiet residential street with tenements and a public building in the distance",
      caption:
        "The figures below compare rates across areas, rather than describing individual circumstances.",
      objectPosition: "center 50%",
    },
    toc: [
      { id: "short-answer", label: "The answer in three numbers" },
      { id: "deprivation", label: "The deprivation divide" },
      { id: "glasgow", label: "Where Glasgow sits" },
      { id: "rise", label: "The rise in 2025" },
      { id: "substances", label: "What the substance figures mean" },
      { id: "uk", label: "A safe UK comparison" },
      { id: "limits", label: "What the data cannot prove" },
    ],
    faq: [
      { q: "Are drug deaths linked to deprivation in Scotland?", a: "Yes, there is a very strong area level association. In 2025 the age standardised rate in Scotland's most deprived fifth was 54.5 deaths per 100,000, compared with 3.6 in the least deprived fifth: about 15 times as high. That does not prove every person who died was poor or that deprivation alone caused an individual death." },
      { q: "Which Scottish council area has the highest drug death rate?", a: "Glasgow City had the highest age standardised drug use death rate in the National Records of Scotland comparison for 2021 to 2025: 38.0 deaths per 100,000, against 21.6 for Scotland as a whole. Dundee City (34.0) and North Ayrshire (31.0) came next. NRS combines five years because single year council rates can be unstable." },
      { q: "Did drug deaths in Scotland rise in 2025?", a: "Yes. National Records of Scotland registered 1,133 drug use deaths in 2025, 116 more than in 2024 and up 11%. The age standardised rate rose from 19.1 to 21.4 per 100,000, but NRS says that rise is not statistically significant. The number is still below the 2020 peak of 1,339." },
      { q: "Can the substance figures be added together?", a: "No. More than one drug was implicated in 78% of Scotland's drug use deaths in 2025, and broad classes contain individual substances. The opioid, cocaine, benzodiazepine and other rows overlap." },
    ],
    sourceIds: ["nrs-drug-deaths-2025", "sg-drugs-monitoring-2024-25", "sg-population-health-evidence"],
  },
  {
    slug: "crisis-grant-refused-review-scotland",
    title: "Refused a Crisis Grant? Ask again. More than 1 in 3 decisions get changed",
    seoTitle: "Crisis Grant Refused? 36% Get Changed on Review | Scotland",
    newsArticle: true,
    description: "Scottish councils changed 36% of Crisis Grant decisions when people asked them to look again. See your council’s record and how to ask for a review.",
    standfirst:
      "Scottish councils turned down 89,990 Crisis Grant claims last year. Only 7,930 reviews were asked for, and 36% of them changed the decision. We checked how each council did.",
    date: "2026-12-23",
    checked: "2026-12-31",
    checkedScope: "Review deadlines and national figures",
    category: "politics-explained",
    tags: ["Crisis Grant refused", "Crisis Grant review", "Scottish Welfare Fund", "Scottish Public Services Ombudsman", "Scottish councils", "Glasgow City Council"],
    readingMinutes: 7,
    quickTake: [
      { lead: "36% changed", detail: "when people asked their council to look again at a Crisis Grant decision.", section: "ask-again" },
      { lead: "New information", detail: "was behind more than half of the changes. So tell them what they missed.", section: "new-information" },
      { lead: "91% or 7%", detail: "Renfrewshire changed 9 in 10 decisions. East Dunbartonshire changed fewer than 1 in 10.", section: "councils" },
      { lead: "Late in Glasgow", detail: "6 out of 10 reviews there missed the two day limit.", section: "glasgow" },
      { lead: "It’s free to ask", detail: "and you can’t lose a grant you’ve already been given.", section: "how" },
    ],
    image: {
      src: "/images/editorial/crisis-grant-refused-review-letter.webp",
      alt: "A woman writing a letter at her kitchen table, beside an opened envelope and a mug",
      caption: "You have 20 working days to ask the council to look again. An email or a letter will do.",
      objectPosition: "center 40%",
    },
    shareImage: {
      src: "/images/editorial/crisis-grant-refused-review-letter-share.jpg",
      width: 1200,
      height: 630,
      type: "image/jpeg",
      alt: "A woman writing a letter at her kitchen table, beside an opened envelope and a mug",
    },
    toc: [
      { id: "ask-again", label: "What happens when you ask again" },
      { id: "new-information", label: "Tell them something new" },
      { id: "councils", label: "Compare councils" },
      { id: "glasgow", label: "Late answers in Glasgow" },
      { id: "ombudsman", label: "If the council says no twice" },
      { id: "why", label: "Why so few people ask" },
      { id: "how", label: "How to ask for a review" },
      { id: "questions", label: "Questions for councils" },
      { id: "data", label: "Where the figures come from" },
    ],
    faq: [
      { q: "Can I ask for a review if my Crisis Grant is refused?", a: "Yes. Ask your council within 20 working days of being told no. A different member of staff has to look at it. Councils changed 36% of the Crisis Grant decisions they reviewed in 2025/26." },
      { q: "How long does a Crisis Grant review take?", a: "The council has to decide by the end of the second working day after it gets your request. In 2025/26, 81% of Crisis Grant reviews in Scotland met that limit. In Glasgow, 63% were late." },
      { q: "Can I lose my grant if I ask for a review?", a: "No. The rules say a council review can’t cut or take away a grant you’ve already been given." },
      { q: "What if the council says no again?", a: "Contact the Scottish Public Services Ombudsman within one month on 0800 014 7299. It’s free. It changed 96 of the 460 Crisis Grant cases it decided in 2025/26, which is 21%." },
    ],
    sourceIds: ["swf-reviews-2025-26", "spso-swf-2025-26", "swf-review-2023", "swf-statutory-guidance-2026"],
  },
  {
    slug: "crisis-grant-acceptance-rates-scotland-councils",
    title: "Crisis Grant acceptance rates: the 52% to 89% postcode gap",
    seoTitle: "Crisis Grant Acceptance Rates by Scottish Council | 2025/26",
    description: "Crisis Grant acceptance rates in 2025/26 ranged from 89% in Inverclyde to 52% in Midlothian, against 65% across Scotland. Compare all 32 councils.",
    standfirst:
      "Inverclyde awarded 89% of decided Crisis Grant applications in 2025/26. Midlothian awarded 52%. The same national scheme produced a persistent 37 point postcode gap that councils need to explain.",
    date: "2026-08-16",
    checked: "2026-12-31",
    checkedScope: "National decisions and awards",
    category: "politics-explained",
    tags: [
      "Crisis Grant acceptance rates",
      "Scottish Welfare Fund",
      "Scottish councils",
      "Emergency grants",
      "Council accountability",
      "Poverty in Scotland",
    ],
    readingMinutes: 10,
    image: {
      src: "/images/editorial/crisis-grant-acceptance-rates-councils.webp",
      alt: "A quiet Scottish council civic building entrance with stone steps and wet pavement on an overcast winter morning",
      caption:
        "The application is local, but the scheme is national. In 2025/26 the published council award rates stretched from 52% to 89%.",
      objectPosition: "center 42%",
    },
    toc: [
      { id: "short-answer", label: "The story in three numbers" },
      { id: "every-council", label: "Every council compared" },
      { id: "persistent", label: "Why one year is not enough" },
      { id: "explanations", label: "What might explain the gap" },
      { id: "limits", label: "What the figures cannot prove" },
      { id: "questions", label: "Questions for every council" },
      { id: "refused", label: "If your application was refused" },
      { id: "data", label: "Data and method" },
    ],
    faq: [
      { q: "Which Scottish council has the highest Crisis Grant award rate?", a: "Inverclyde had the highest published rate in 2025/26: 89% of decided Crisis Grant applications resulted in an award. Angus was next at 79% and Dundee City at 78%." },
      { q: "Which Scottish council has the lowest Crisis Grant award rate?", a: "Midlothian had the lowest published rate in 2025/26 at 52%, followed by Highland at 53%. The Scotland rate was 65%." },
      { q: "What percentage of Crisis Grant applications are successful in Scotland?", a: "In 2025/26, 65% of decided Crisis Grant applications in Scotland resulted in an award. Council rates ranged from 52% in Midlothian to 89% in Inverclyde." },
      { q: "Does a lower award rate prove a council is refusing valid applications?", a: "No. The rate proves different outcomes, not whether the underlying applications were comparable or the decisions correct. Explaining the gap requires evidence about case mix, local administration, evidence demands, budget pressure, repeat applications and reviews." },
      { q: "How quickly should a Crisis Grant decision be made?", a: "By the end of the next working day. Nationally, 98% of Crisis Grant decisions met that deadline in January to March 2026. Local rates ranged from 67% in Shetland to 100% in nine councils." },
      { q: "Can a refused Crisis Grant decision be reviewed?", a: "Yes. The statutory guidance says a first tier review is requested from the council, normally within 20 working days of the decision. A Crisis Grant review should be decided within two working days. A review cannot reduce or remove an award already made." },
    ],
    sourceIds: [
      "swf-statistics-2025-26",
      "swf-tables-2025-26",
      "swf-statutory-guidance-2026",
      "scottish-welfare-fund",
    ],
  },
  {
    slug: "how-council-tax-works-scotland",
    title: "How does council tax work in Scotland? Bands, bills, water and help",
    seoTitle: "How Does Council Tax Work in Scotland? Bands and Bills",
    description: "Your home's 1991 value sets its band, your council sets the rate and Scottish Water adds £652 a year at Band D. How council tax in Scotland is worked out.",
    standfirst: "Your bill is a property band, your council's rate and Scottish Water's charges added together. Here are the eleven things that explain almost everything, with a worked example.",
    date: "2026-08-01",
    updated: "2026-10-29",
    checked: "2026-12-31",
    checkedScope: "Council Tax and water charges",
    category: "money-and-bills",
    tags: ["Council tax", "Council tax bands", "Council Tax Reduction", "Scottish Water"],
    readingMinutes: 9,
    quickAnswer: {
      "label": "How council tax works in Scotland",
      "detail": "The Assessor puts your home in a band from A to H by its value on 1 April 1991. Your council sets a charge for each band, and Scottish Water's charges are added to the same bill.",
      "rows": [
        {
          "label": "Band set by",
          "value": "The home's value on 1 April 1991"
        },
        {
          "label": "Rate set by",
          "value": "Your council, as a Band D charge"
        },
        {
          "label": "Band A pays",
          "value": "Two thirds of Band D"
        },
        {
          "label": "Water and waste water, Band D",
          "value": "£652.32 a year"
        },
        {
          "label": "Single person discount",
          "value": "25%"
        }
      ],
      "asOf": "2026/27",
      "source": {
        "publisher": "mygov.scot",
        "url": "https://www.mygov.scot/council-tax"
      }
    },
    image: {
      src: "/images/editorial/council-tax-scotland-guide.webp",
      alt: "A sunlit Scottish sandstone tenement street with bay windows, iron railings and mature trees",
      caption:
        "The bill looks complicated because three different things are mixed together. Once they are separated, it becomes much easier to check.",
      objectPosition: "center 42%",
    },
    toc: [
      { id: "what-it-pays-for", label: "1. What council tax pays for" },
      { id: "who-pays", label: "2. Who pays" },
      { id: "band", label: "3. What sets your band" },
      { id: "bill", label: "4. How the bill is worked out" },
      { id: "how-much", label: "5. How much it costs" },
      { id: "water", label: "6. Is water included?" },
      { id: "discounts", label: "7. Discounts and exemptions" },
      { id: "reduction", label: "8. Help on a low income" },
      { id: "challenge", label: "9. Challenging a band" },
      { id: "moving", label: "10. Moving or missing payments" },
      { id: "empty-homes", label: "11. Empty and second homes" },
    ],
    faq: [
      { q: "How does council tax work in Scotland?", a: "Every home is in a band from A to H based on its value on 1 April 1991. Your council sets a charge for Band D, every other band pays a fixed share of it, and Scottish Water's charges are added to the same bill." },
      { q: "How is council tax calculated in Scotland?", a: "Take your council's Band D charge and apply your band's fixed share: two thirds for Band A, up to almost two and a half times for Band H. Then add Scottish Water's charges and take off any discount or Council Tax Reduction." },
      { q: "Is council tax per person or per household?", a: "Per home. A full bill assumes two or more adults live there. If only one adult counts, you get 25% off, but extra adults do not make the bill any higher." },
      { q: "How do I find my council tax band in Scotland?", a: "Look up the property free on the Scottish Assessors Association website. A postcode can find the council area, but it cannot prove the band because neighbouring homes can be different." },
      { q: "Does Scottish council tax include water?", a: "The bill usually does. Your council collects separate water and waste water charges for Scottish Water. That is why a council tax only figure can be hundreds of pounds lower than the bill that arrives." },
      { q: "Can Council Tax Reduction wipe out the whole bill?", a: "It can reduce the council tax part by up to 100%, depending on income and household circumstances. Water charges can remain, although an automatic water reduction of up to 35% may apply." },
    ],
    sourceIds: ["council-tax-how-it-works", "council-tax-scotland", "scottish-water-2026", "council-tax-discounts", "council-tax-reduction-2026", "council-tax-band-proposals", "council-tax-arrears", "council-tax-empty-homes-2026", "lothian-vjb-council-tax", "scottish-water-charges-2026", "edinburgh-single-occupancy-discount", "ctr-regulations-2021", "highland-council-tax-instalments"],
  },
  {
    slug: "council-tax-rises-scotland-2026-27",
    title: "Council tax in Scotland from April 2027. What is your council planning?",
    seoTitle: "Council Tax Increase Scotland 2027/28 | All 32 Councils",
    description: "Check Scottish council tax plans, budget meetings and proposed rises for 2027/28. Try a percentage for your band and see how much more it would cost each month.",
    standfirst: "A figure in a budget paper can change before councillors vote. Here’s what each council has said so far and what it means in pounds.",
    date: "2026-08-02",
    updated: "2026-12-16",
    checked: "2026-12-31",
    checkedScope: "Council Tax charges in all 32 councils",
    category: "money-and-bills",
    tags: ["Council tax rises", "Council tax 2026/27", "Council tax bands", "Scottish councils"],
    readingMinutes: 6,
    image: {
      src: "/images/editorial/council-tax-rises-scotland.webp",
      alt: "Red sandstone Scottish tenements and terraced homes with lit windows along a quiet street at dusk",
      caption:
        "The rise belongs to the council tax part of the bill. Scottish Water sets its own separate charge, even though both arrive together.",
      objectPosition: "center 42%",
    },
    toc: [
      { id: "tax-plan", label: "Check 2027/28 plans" },
      { id: "short-answer", label: "This year’s increases" },
      { id: "all-councils", label: "Every council compared" },
      { id: "by-band", label: "Rises by band" },
      { id: "what-it-means", label: "What the percentages mean" },
      { id: "water", label: "Why water is separate" },
      { id: "next-year", label: "Council tax 2027/28" },
      { id: "help", label: "Help with the bill" },
      { id: "check-your-bill", label: "Check your own bill" },
    ],
    faq: [
      { q: "How much has council tax gone up in Scotland in 2026?", a: "It depends on the council. Band D council tax rose by between 4% and 10% in 2026/27, and half the councils raised it by more than 7.8%, about £120 a year at Band D." },
      { q: "Which council has the biggest council tax increase in Scotland?", a: "Aberdeenshire and Moray both raised Band D by 10% in 2026/27. In cash terms Argyll and Bute had the largest rise, £157.69 a year at Band D." },
      { q: "Did every Scottish council raise council tax in 2026/27?", a: "Yes. All 32 councils increased council tax. The smallest rise was 4% in Edinburgh." },
      { q: "Does the council tax increase include water charges?", a: "No. These figures are council tax only. Scottish Water sets its own charges, which are collected on the same bill but are not decided by the council." },
      { q: "When is council tax for 2027/28 set?", a: "Councils set it at their budget meetings in February and early March 2027, after the Scottish Budget, and bills arrive from March." },
    ],
    sourceIds: ["council-tax-scotland", "scottish-water-2026", "council-tax-how-it-works", "council-tax-reduction-2026", "lgfa-1992-discounts", "scottish-water-charges-2026"],
  },
  {
    slug: "minimum-wage-take-home-pay-scotland-2026",
    title: "Minimum wage Scotland 2026: rates, take home pay and the 2027 rise",
    seoTitle: "Minimum Wage Scotland 2026 and 2027: £12.71 to £13.21",
    description:
      "Minimum wage in Scotland is £12.71 an hour in 2026, rising to £13.21 in April 2027. See every age rate, yearly pay and take home pay after tax and NI.",
    standfirst:
      "£12.71 an hour sounds clear. A payslip is not. We have done the tax and National Insurance working for a 37.5 hour week so you can see what reaches the bank.",
    date: "2026-08-01",
    checked: "2026-12-31",
    checkedScope: "Minimum wage, take home pay, rents and living costs",
    updated: "2026-12-31",
    category: "money-and-bills",
    tags: ["Minimum wage", "Take home pay", "Scottish income tax", "Low pay"],
    quickAnswer: {
      label: "Minimum wage Scotland, 21 and over",
      value: pounds(MINIMUM_WAGE.current.over21, true),
      unit: "an hour",
      detail: `Every employer in Scotland has to pay at least this from 1 April 2026. It goes up to ${pounds(MINIMUM_WAGE.next.over21, true)} on 1 April 2027. Scotland doesn't set its own rate; Westminster does.`,
      rows: [
        { label: "Age 21 and over", value: `${pounds(MINIMUM_WAGE.current.over21, true)}, then ${pounds(MINIMUM_WAGE.next.over21, true)}` },
        { label: "Age 18 to 20", value: `${pounds(MINIMUM_WAGE.current.age18to20, true)}, then ${pounds(MINIMUM_WAGE.next.age18to20, true)}` },
        { label: "Under 18", value: `${pounds(MINIMUM_WAGE.current.under18, true)}, then ${pounds(MINIMUM_WAGE.next.under18, true)}` },
        { label: "Apprentice", value: `${pounds(MINIMUM_WAGE.current.apprentice, true)}, then ${pounds(MINIMUM_WAGE.next.apprentice, true)}` },
      ],
      asOf: "2026/27 rates, then the rates from 1 April 2027",
      source: MINIMUM_WAGE.source,
      nextStep: { label: "Calculate your take home pay", href: "/take-home-pay-calculator-scotland" },
    },
    readingMinutes: 6,
    image: {
      src: "/images/editorial/minimum-wage-take-home-scotland.webp",
      alt: "A Scottish cafe worker wiping down a timber counter at closing time as dusk settles over a rainy sandstone street outside",
      caption:
        "Minimum wage is an hourly floor, not a guaranteed salary. Hours, unpaid time off, tax and National Insurance decide what reaches the bank.",
      objectPosition: "center 40%",
    },
    toc: [
      { id: "rates", label: "Every 2026 rate" },
      { id: "by-age", label: "Rates by age" },
      { id: "national-minimum-wage", label: "Who sets the minimum wage" },
      { id: "april-2027", label: "What changes in April 2027" },
      { id: "full-time", label: "Yearly pay by hours" },
      { id: "take-home", label: "Take home pay" },
      { id: "hours", label: "Why your pay may be lower" },
      { id: "underpaid", label: "If you are underpaid" },
      { id: "cities", label: "Glasgow and other cities" },
      { id: "enough", label: "Is it enough to live on?" },
    ],
    faq: [
      { q: "What is the minimum wage in Scotland in 2026?", a: "From 1 April 2026 it is £12.71 an hour for workers aged 21 and over, £10.85 for ages 18 to 20, and £8 for under 18s and eligible apprentices. Scotland uses the same rates as the rest of the UK." },
      { q: "What is the minimum wage for a 16 year old in Scotland?", a: "Workers aged 16 and 17 who are past school leaving age get at least £8 an hour from 1 April 2026, rising to £8.31 on 1 April 2027." },
      { q: "What is the minimum wage for an 18 year old in Scotland?", a: "Workers aged 18 to 20 get at least £10.85 an hour from 1 April 2026, rising to £11.27 on 1 April 2027. At 21 the rate goes up to the full £12.71." },
      { q: "Is there a different minimum wage for over 25s in Scotland?", a: "No. There is no separate over 25 rate any more. Everyone aged 21 or over is due the same £12.71 an hour, which the UK Government calls the National Living Wage." },
      { q: "What is the minimum wage in Scotland a year?", a: "At 37.5 paid hours every week for 52 weeks, £12.71 an hour is £24,784.50 a year before tax, or about £21,404 after Scottish income tax and National Insurance. Fewer paid hours means less." },
      { q: "What will the minimum wage be in Scotland in April 2027?", a: "From 1 April 2027 it rises to £13.21 an hour for workers aged 21 and over, £11.27 for ages 18 to 20, and £8.31 for under 18s and eligible apprentices." },
    ],
    sourceIds: ["minimum-wage-2026", "minimum-wage-2027", "scottish-tax-2026", "ni-rates-2026", "mis-2026", "lpc-remit", "real-living-wage", "pay-work-rights", "nmw-what-counts-as-pay", "nmw-employers", "ons-pipr-2026-12"],
  },
  {
    slug: "real-living-wage-vs-minimum-wage-scotland",
    title: "Real Living Wage Scotland: £14.10 an hour against the legal minimum",
    seoTitle: "Real Living Wage Scotland 2026: £14.10 vs Minimum Wage",
    description: "The real Living Wage in Scotland is £14.10 an hour, set in October 2026. The legal minimum is £12.71, rising to £13.21 in April 2027. What the gap is worth.",
    standfirst:
      "They sound almost identical. One is the legal floor an employer must pay. The other is a voluntary rate calculated from what ordinary life actually costs.",
    date: "2026-08-01",
    checked: "2026-12-31",
    checkedScope: "Legal and voluntary wage rates",
    updated: "2026-10-29",
    category: "money-and-bills",
    tags: ["Real Living Wage", "Minimum wage", "Pay", "Living costs"],
    quickAnswer: {
      label: "Real Living Wage Scotland",
      value: pounds(REAL_LIVING_WAGE.uk, true),
      unit: "an hour",
      detail: "The voluntary rate for employers signed up with the Living Wage Foundation, set on 15 October 2026. They have until 1 May 2027 to start paying it. The legal minimum is lower.",
      rows: [
        { label: "Outside London", value: pounds(REAL_LIVING_WAGE.uk, true) },
        { label: "London", value: pounds(REAL_LIVING_WAGE.london, true) },
        { label: "Legal minimum, 21 and over", value: pounds(MINIMUM_WAGE.current.over21, true) },
        { label: "Gap a year at 37.5 hours", value: pounds((REAL_LIVING_WAGE.uk - MINIMUM_WAGE.current.over21) * 37.5 * 52, true) },
      ],
      asOf: "Rates announced 15 October 2026",
      source: REAL_LIVING_WAGE.source,
      nextStep: { label: "Calculate take home pay on £14.10/hr", href: "/take-home-pay-calculator-scotland" },
    },
    readingMinutes: 5,
    image: {
      src: "/images/editorial/real-living-wage-scotland.webp",
      alt: "A barista making coffee behind a wooden counter with fresh loaves on shelves in a Scottish bakery and cafe",
      caption:
        "The legal minimum is set from the labour market. The real Living Wage starts with the cost of a decent basic life.",
      objectPosition: "center 38%",
    },
    toc: [
      { id: "short-answer", label: "The short answer" },
      { id: "rates", label: "2026 rates" },
      { id: "vs-minimum-wage", label: "Living wage vs minimum wage" },
      { id: "legal", label: "The National Living Wage" },
      { id: "real", label: "How the real rate is set" },
      { id: "difference", label: "What the gap is worth" },
      { id: "glasgow", label: "Glasgow, Edinburgh and cities" },
      { id: "compulsory", label: "Is it compulsory?" },
      { id: "check", label: "How to check your employer" },
    ],
    faq: [
      { q: "What is the real Living Wage in Scotland in 2026?", a: "£14.10 an hour, announced on 15 October 2026. It is the same everywhere in Scotland. Accredited employers have until 1 May 2027 to pay it. The previous rate was £13.45." },
      { q: "What is the difference between the living wage and the minimum wage in Scotland?", a: "The legal minimum, called the National Living Wage, is £12.71 an hour for workers aged 21 and over and every employer must pay it. The real Living Wage of £14.10 is worked out from living costs and is voluntary." },
      { q: "How much is the National Living Wage in Scotland?", a: "£12.71 an hour from 1 April 2026 for workers aged 21 and over, rising to £13.21 on 1 April 2027. It is the same across the UK because Westminster sets it." },
      { q: "Is the real Living Wage compulsory in Scotland?", a: "No. Only the legal minimum wage is compulsory. Employers that take most discretionary Scottish public sector grants awarded since 1 July 2023 must pay at least the real Living Wage, and an employer can promise it in a contract." },
      { q: "Is the living wage different in Glasgow or Edinburgh?", a: "No. The real Living Wage is £14.10 in Glasgow, Edinburgh and the rest of Scotland. Only London has a higher rate, £15.45." },
      { q: "How much more is the real Living Wage?", a: "£1.39 an hour above the 2026 legal rate for workers aged 21 and over, or £2,710.50 a year before tax at 37.5 hours a week. After tax and National Insurance that is about £1,952 a year. From April 2027 the gap is 89p an hour." },
    ],
    sourceIds: ["minimum-wage-2026", "minimum-wage-2027", "real-living-wage", "mis-2026", "lpc-remit", "scottish-tax-2026", "ni-rates-2026", "ashe-2026-workplace", "fair-work-first"],
  },
  {
    slug: "universal-credit-when-you-work-more-hours",
    title: "How many hours can you work on Universal Credit?",
    seoTitle: "How Many Hours Can You Work on Universal Credit? 2026",
    description: "There is no limit on the hours you can work on Universal Credit. It falls by 55p for each £1 you earn above any work allowance of £427 or £710 a month.",
    standfirst: "Once the taper applies, an extra £100 in take home pay normally cuts Universal Credit by £55. That leaves £45 before extra travel, childcare or changes to other support.",
    date: "2026-08-01",
    checked: "2026-12-31",
    checkedScope: "Universal Credit taper and work allowances",
    updated: "2026-12-31",
    category: "money-and-bills",
    tags: ["Universal Credit", "Work allowance", "Benefits", "Low pay"],
    readingMinutes: 6,
    image: {
      src: "/images/editorial/universal-credit-working.webp",
      alt: "A working parent comparing a work rota and household budget beside a laptop at home",
      caption:
        "A change in shifts can change both wages and Universal Credit. The calculation is monthly, which is why irregular pay can make awards jump around.",
      objectPosition: "center 42%",
    },
    toc: [
      { id: "short-answer", label: "The short answer" },
      { id: "taper", label: "How the 55% taper works" },
      { id: "allowance", label: "Who gets a work allowance" },
      { id: "example", label: "Worked examples" },
      { id: "working-hours", label: "What the jobcentre expects" },
      { id: "overtime", label: "Does overtime count?" },
      { id: "pay-rise", label: "A new job or pay rise" },
      { id: "changes", label: "Why payments jump around" },
    ],
    faq: [
      { q: "How many hours can you work on Universal Credit?", a: "There is no limit. You can work part time or full time and still get Universal Credit. The payment falls by 55p for each £1 of take home pay above any work allowance, and stops once you earn enough." },
      { q: "Does overtime affect Universal Credit?", a: "Yes. Overtime and bonuses count as earnings in the assessment period they are paid in, so that month's payment is lower. If a big month takes the award to zero and earnings drop again within 6 months, payments restart automatically." },
      { q: "How many hours does the jobcentre expect you to work on Universal Credit?", a: "Usually 35 hours a week. Once you earn what 35 hours at the minimum wage for your age would pay, about £1,928 a month before tax at 21 or over, you normally have no work search requirements. Carers, parents of young children and disabled people can have fewer expected hours." },
      { q: "Do you lose Universal Credit when you start work?", a: "Not automatically. Your award is recalculated from the earnings reported in each monthly assessment period. It reduces as earnings rise and can reach zero if income is high enough." },
      { q: "What happens to Universal Credit if you get a pay rise?", a: "Your payment falls by 55p for each extra £1 of take home pay, so you still keep 45p. Your employer reports pay automatically. If your Universal Credit stops, check help that depends on it, such as the Scottish Child Payment." },
      { q: "What is the Universal Credit taper rate?", a: "Universal Credit normally falls by 55p for each £1 of take home earnings counted above any work allowance. That means earnings still increase total household income." },
    ],
    sourceIds: ["uc-earnings", "uc-what-youll-get", "uc-expected-hours", "uc-scottish-choices", "minimum-wage-2026", "scottish-tax-2026", "ni-rates-2026"],
  },
  {
    slug: "local-housing-allowance-rent-shortfall-scotland",
    title: "Local Housing Allowance Scotland 2026/27: rates for every area and the rent gap",
    seoTitle: "Local Housing Allowance Scotland 2026/27 | Rent Calculator",
    description: "Local Housing Allowance in Scotland is frozen for 2026/27. Greater Glasgow pays up to £695 a month for one bedroom on Universal Credit. All 18 areas listed.",
    standfirst: "The benefit is meant to cover a cheaper local rent. In 2026/27 it still uses rates fixed in January 2024, and in each of the four cities the one bedroom rate sits below the average rent.",
    date: "2026-08-01",
    checked: "2026-12-31",
    checkedScope: "Housing allowance freeze",
    updated: "2026-12-31",
    category: "money-and-bills",
    tags: ["Local Housing Allowance", "Rent", "Universal Credit", "Housing"],
    readingMinutes: 6,
    quickAnswer: {
      "label": "Local Housing Allowance, one bedroom, Greater Glasgow",
      "value": "£695",
      "unit": "a month on Universal Credit",
      "detail": "LHA is the most Universal Credit or Housing Benefit pays towards private rent. Scotland's 2026/27 rates are frozen at the levels set in January 2024.",
      "rows": [
        {
          "label": "Greater Glasgow, one bedroom",
          "value": "£695 a month"
        },
        {
          "label": "Lothian (Edinburgh), one bedroom",
          "value": "£750 a month"
        },
        {
          "label": "Aberdeen and Shire, one bedroom",
          "value": "£475 a month"
        },
        {
          "label": "Dundee and Angus, one bedroom",
          "value": "£400 a month"
        }
      ],
      nextStep: {label: "Work out your rent gap", href: "#rent-check"},
      "asOf": "April 2026 to March 2027",
      "source": {
        "publisher": "DWP (GOV.UK)",
        "url": "https://www.gov.uk/csv-preview/697a205fc23c8fa26650dec1/scotland-rates-2026-to-2027.csv"
      }
    },
    image: {
      src: "/images/editorial/local-housing-allowance-rent-gap.webp",
      alt: "A prospective tenant checking a letting sheet and phone calculator inside a small Glasgow flat",
      caption:
        "Universal Credit does not promise to cover the rent written in a tenancy. For private renters, help is capped by area and bedroom need.",
      objectPosition: "center 42%",
    },
    toc: [
      { id: "rent-check", label: "Check your rent" },
      { id: "what-it-is", label: "What Local Housing Allowance is" },
      { id: "rates", label: "Rates for every area" },
      { id: "glasgow", label: "LHA Glasgow 2026" },
      { id: "edinburgh", label: "Edinburgh and the other cities" },
      { id: "frozen", label: "Why the rates are frozen" },
      { id: "bedrooms", label: "Which bedroom rate applies" },
      { id: "housing-benefit", label: "Who still gets Housing Benefit" },
      { id: "help", label: "What to do about a shortfall" },
    ],
    faq: [
      { q: "Does Universal Credit pay all of your private rent?", a: "Not necessarily. The housing element is limited by Local Housing Allowance for your area and household size, or by your actual rent if that is lower." },
      { q: "What is the one bedroom LHA rate in Greater Glasgow in 2026?", a: "It is £695 a month on Universal Credit, or £159.95 a week on Housing Benefit, from April 2026 to March 2027. The average one bedroom rent in Greater Glasgow was about £863 a month in the year to September 2026." },
      { q: "What are the LHA rates in Scotland for 2026/27?", a: "They vary by area and bedroom size. For one bedroom on Universal Credit they run from £375 a month in the Ayrshires and the Scottish Borders up to £750 in Lothian. The full table for all 18 areas is on this page." },
      { q: "What is the Local Housing Allowance rate in Edinburgh?", a: "Edinburgh is in the Lothian area. On Universal Credit the 2026/27 rate is £475 a month for a shared room, £750 for one bedroom and £970 for two bedrooms." },
      { q: "Has Local Housing Allowance gone up in 2026?", a: "No. Scotland's 2026/27 rates are frozen at the cash levels set in January 2024, even though newer rent evidence is higher in most areas." },
    ],
    sourceIds: ["lha-2026", "lha-uc-monthly-scotland-2026", "sg-rent-open-2026", "housing-benefit-eligibility", "housing-benefit-spare-bedrooms", "discretionary-housing-payment"],
  },
  {
    slug: "energy-price-cap-scotland-2026-explained",
    title: "Energy price cap Scotland: 26% rise confirmed for January 2027",
    seoTitle: "Energy Price Cap Scotland: £2,166 From January 2027 (+26%)",
    description: "Ofgem confirms the energy price cap rises 26% to £2,166 on 1 January 2027. See North and South Scotland rates, what it costs you a month, and winter help.",
    standfirst: "Ofgem has confirmed the energy price cap rises 26% to £2,166 a year from 1 January 2027. In Scotland that is about £435 to £445 more a year for a typical home. Here are the exact North and South Scotland rates and the help you can claim.",
    date: "2026-08-01",
    checked: "2026-12-31",
    checkedScope: "Ofgem headline price cap",
    updated: "2026-12-31",
    category: "money-and-bills",
    tags: ["Energy price cap", "Energy bills", "Standing charge", "Cost of living", "Ofgem"],
    readingMinutes: 7,
    quickAnswer: {
      label: "Ofgem energy price cap from 1 January 2027",
      value: "£2,166",
      unit: "a year (up 26% from £1,723)",
      detail:
        "From 1 January to 31 March 2027, a typical dual fuel home paying by Direct Debit pays £2,166 a year, up £443. In Scotland that is about £2,152 in North Scotland (up £435) and £2,179 in South Scotland (up £445), or roughly £36 to £37 more a month.",
      rows: [
        { label: "Jan to Mar 2027 cap", value: "£2,166 a year (Direct Debit)" },
        { label: "Change from Oct to Dec 2026", value: "+£443 a year (+26%)" },
        { label: "North vs South Scotland", value: "£2,152 North · £2,179 South" },
        { label: "Next cap announced", value: "By 23 February 2027" },
      ],
      asOf: "Confirmed by Ofgem, 25 November 2026",
      source: {
        publisher: "Ofgem energy price cap",
        url: "https://www.ofgem.gov.uk/press-release/energy-price-cap-rise-26-january-2027",
      },
      nextStep: {
        label: "Compare December with January",
        href: "#january-cost",
      },
    },
    image: {
      src: "/images/editorial/energy-price-cap-scotland.webp",
      alt: "Resident in a jumper adjusting a Scottish tenement radiator while checking an energy price cap bill",
      caption:
        "The cap limits unit rates and standing charges on default tariffs. It cannot stop a cold home from needing more energy.",
      objectPosition: "center 45%",
    },
    toc: [
      { id: "january-cost", label: "Compare your electricity costs" },
      { id: "january-2027", label: "January 2027 rise (+26%)" },
      { id: "scotland-rates", label: "North and South Scotland rates" },
      { id: "not-a-bill-cap", label: "Why it is not a bill cap" },
      { id: "rates", label: "Price per kWh" },
      { id: "standing", label: "The standing charge" },
      { id: "vat", label: "No VAT on electricity" },
      { id: "who", label: "Who the cap covers" },
      { id: "help", label: "Help with Scottish energy bills" },
    ],
    faq: [
      { q: "What is the energy price cap from January 2027?", a: "Ofgem confirmed on 25 November 2026 that from 1 January to 31 March 2027 the cap is £2,166 a year for a typical home paying for gas and electricity by Direct Debit. That is up 26%, or £443, from £1,723. Paying when the bill arrives it is £2,328, and on a prepayment meter £2,108." },
      { q: "How much will energy bills go up in Scotland in January 2027?", a: "At Ofgem's typical use, a Direct Debit home in North Scotland goes from about £1,717 to £2,152 a year (up £435), and in South Scotland from about £1,734 to £2,179 (up £445). That is roughly £36 to £37 more a month. Homes that use more energy will pay more." },
      { q: "Why is the energy price cap going up 26%?", a: "Ofgem says the conflict in the Middle East has pushed up international gas prices. Gas bills rise 33% in the January cap and electricity bills 19%, because gas still helps set the price of electricity." },
      { q: "Is £2,166 the maximum energy bill?", a: "No. It is Ofgem's figure for a typical home using 2,500 kWh of electricity and 9,500 kWh of gas a year. The cap limits unit rates and daily standing charges, so a home that uses more energy pays more." },
      { q: "What is the price cap per kWh in North and South Scotland from January 2027?", a: "On Direct Debit from 1 January to 31 March 2027, electricity is capped at 32.40p a kWh in North Scotland and 32.57p in South Scotland, and gas at 10.86p in both. Electricity standing charges are 55.07p a day in North Scotland and 61.33p in South Scotland, plus about 29.85p a day for gas." },
      { q: "When is the next energy price cap announced?", a: "Ofgem will publish the cap for 1 April to 30 June 2027 by 23 February 2027." },
      { q: "What help can Scottish households get with winter energy bills?", a: "Depending on your circumstances, you can combine the £150 Warm Home Discount (Scotland's Broader Group must apply to their supplier), the £100 energy payment, Winter Heating Payment (£62) and Pension Age Winter Heating Payment. If you cannot afford to heat your home today, apply for a Scottish Crisis Grant and tell your supplier, who must offer help." },
    ],
    sourceIds: ["ofgem-press-jan-2027", "ofgem-cap-jan-2027", "ofgem-regional-rates-jan-2027", "ofgem-cap-oct-2026", "ofgem-press-oct-2026", "ofgem-regional-rates-oct-2026", "ofgem-cap-2026"],
  },
  {
    slug: "why-food-prices-stay-high-when-inflation-falls",
    title: "Food prices in Scotland: why they stay high when inflation falls",
    seoTitle: "Food Prices in Scotland: Why They Are Still So High",
    description: "UK food prices were 37.3% higher in November 2026 than five years earlier. Food inflation is now 1.5%, so prices are rising more slowly, not falling.",
    standfirst:
      "The news says inflation is down. The supermarket receipt says the weekly shop is still dear. Both can be true at the same time.",
    date: "2026-08-01",
    checked: "2026-12-31",
    checkedScope: "Food prices and inflation",
    updated: "2026-12-31",
    category: "money-and-bills",
    tags: ["Food prices", "Inflation", "Groceries", "Cost of living"],
    readingMinutes: 6,
    image: {
      src: "/images/editorial/food-prices-inflation.webp",
      alt: "Wooden crates of potatoes, carrots, leeks, apples and fresh bread loaves inside a Scottish neighbourhood grocer",
      caption:
        "Falling inflation changes the speed of price rises. It does not reverse the rises already built into bread, milk, vegetables and everything else.",
      objectPosition: "center 40%",
    },
    toc: [
      { id: "simple", label: "Why prices stay high" },
      { id: "numbers", label: "The latest figures" },
      { id: "why", label: "Why food rose so sharply" },
      { id: "fall", label: "Will food prices go down?" },
      { id: "households", label: "Why low incomes feel it most" },
      { id: "help", label: "Help with food costs" },
    ],
    faq: [
      { q: "Why are food prices still so high in Scotland?", a: "Because prices jumped between 2021 and 2023 and have kept rising since, only more slowly. UK food prices were 37.3% higher in November 2026 than in November 2021." },
      { q: "Why are groceries still expensive if inflation is lower?", a: "Because inflation measures the rate of change, not the price level. If prices rise 10% and then inflation falls to 2%, the earlier rise stays and another 2% is added." },
      { q: "What is food inflation now?", a: "UK food and non alcoholic drink prices rose 1.5% in the year to November 2026, according to the ONS. Food inflation peaked at 19.1% in March 2023." },
      { q: "How much have food prices gone up in the UK?", a: "ONS figures show food and non alcoholic drink prices were 37.3% higher in November 2026 than in November 2021, and 38.6% higher in November 2025 than in November 2020." },
      { q: "Will food prices go down?", a: "Individual items can get cheaper, but a broad fall needs costs across many products to come down and shops to pass that on. In every year from 2022 to 2026 the overall price of food still went up." },
    ],
    sourceIds: ["ons-cpi-food-nov-2026", "ons-cpi-nov-2026", "ons-food-prices", "ons-household-costs-2026", "brexit-food-prices", "free-school-meals-2026", "sg-cost-living-2025"],
  },
  {
    slug: "crisis-grant-scotland-how-to-apply",
    title: "How to apply for a Crisis Grant in Scotland",
    seoTitle: "Crisis Grant Scotland: How to Apply and Council Phone Numbers",
    description: "Find your council’s Crisis Grant phone number and application form in Scotland. Check who qualifies, work out what you need and write your application.",
    standfirst: "If your pay is late and you’ve only got enough food for tonight, what can your council do? We explain who can get a Crisis Grant, how much you could get and what to do if you’re turned down.",
    date: "2026-08-01",
    updated: "2026-12-19",
    checked: "2026-12-31",
    checkedScope: "Scottish Welfare Fund deadlines and national awards",
    category: "money-and-bills",
    tags: ["Crisis Grant", "Scottish Welfare Fund", "Emergency help", "Phone numbers", "Benefits"],
    readingMinutes: 6,
    quickAnswer: {
      "label": "Average crisis grant in Scotland",
      "value": "£130",
      "unit": "per award in 2025/26",
      "detail": "A crisis grant is emergency money from your council's Scottish Welfare Fund that you do not pay back. Apply to the council where you live. Once it has the facts it needs, it must decide by the end of the next working day.",
      "rows": [
        {
          "label": "Applications in 2025/26",
          "value": "258,490"
        },
        {
          "label": "Awards",
          "value": "167,990"
        },
        {
          "label": "Share of decisions that led to an award",
          "value": "65%"
        },
        {
          "label": "Decided by the next working day, January to March 2026",
          "value": "98%"
        }
      ],
      "asOf": "Scottish Welfare Fund statistics to 31 March 2026",
      "source": {
        "publisher": "Scottish Government",
        "url": "https://www.gov.scot/publications/scottish-welfare-fund-statistics-update-to-31-march-2026/"
      }
    },
    image: {
      src: "/images/editorial/scottish-welfare-fund-crisis-grant.webp",
      alt: "A community adviser helping a resident complete an online application at a public computer",
      caption:
        "You can ask your council for help with the form. You don’t have to pay the grant back.",
      objectPosition: "center 42%",
    },
    toc: [
      { id: "what-it-is", label: "Grant basics" },
      { id: "who", label: "Who qualifies" },
      { id: "covers", label: "What it covers" },
      { id: "how-much", label: "Grant amounts" },
      { id: "numbers", label: "Phone numbers" },
      { id: "apply", label: "How to apply" },
      { id: "before", label: "Before you call" },
      { id: "grant-example", label: "Example answer" },
      { id: "past-claims", label: "Past claims" },
      { id: "application", label: "Decision times" },
      { id: "refused", label: "Refusals" },
      { id: "crisis-loan", label: "Crisis loans" },
      { id: "community-care-grant", label: "Community care" },
      { id: "approval-check", label: "Crisis Grant calculator" },
    ],
    faq: [
      { q: "Is there one Crisis Grant phone number for Scotland?", a: "No. Each council runs its own Scottish Welfare Fund. Find your council in the directory above for its phone number or online form. Some lines give advice only, so ask if staff can take your application on the call." },
      { q: "How much is a crisis grant in Scotland?", a: "There is no fixed amount. The council pays for what you need to get through the emergency. In 2025/26 the average crisis grant in Scotland was £130." },
      { q: "How do I apply for a crisis grant?", a: "Apply to the council where you live, through its online Scottish Welfare Fund form or by phone. Have your income, bank balance, who lives with you and what you need today ready." },
      { q: "How long does a crisis grant take?", a: "The council should decide by the end of the next working day once it has all the information it needs. In January to March 2026, 98% of decisions in Scotland met that deadline." },
      { q: "Do you pay a crisis grant back?", a: "No. It is a grant from the Scottish Welfare Fund, not a loan or a Universal Credit advance." },
      { q: "Can I get a crisis loan in Scotland?", a: "No. DWP crisis loans ended in Scotland on 1 April 2013 and were replaced by Scottish Welfare Fund crisis grants, which you do not repay. You normally repay a Universal Credit advance from later payments." },
      { q: "Is there a UK crisis grant?", a: "There is no single UK crisis grant. In Scotland emergency grants come from the Scottish Welfare Fund, run by each council, so you apply to the council where you live." },
    ],
    sourceIds: ["scottish-welfare-fund", "swf-statistics-2025-26", "swf-tables-2025-26", "swf-statutory-guidance-2026", "moray-swf-review"],
  },
  {
    slug: "discretionary-housing-payment-scotland",
    title: "Discretionary housing payment Scotland: who can get it and how to apply",
    seoTitle: "Discretionary Housing Payment Scotland: Who Can Get It",
    description: "A discretionary housing payment tops up rent help from your council. In Scotland it covers the bedroom tax in full, a 14% or 25% rent cut. How to apply.",
    standfirst: "If you get help with rent but there is still a gap, your council has another fund. In Scotland it should cover the bedroom tax in full, and it can sometimes help with other shortfalls, deposits and moving costs.",
    date: "2026-08-01",
    updated: "2026-10-29",
    checked: "2026-12-31",
    checkedScope: "Review process",
    category: "money-and-bills",
    tags: ["Discretionary Housing Payment", "Rent", "Bedroom tax", "Benefit cap"],
    readingMinutes: 5,
    quickAnswer: {
      "label": "Discretionary housing payment for the bedroom tax in Scotland",
      "value": "100%",
      "unit": "of the shortfall, if you apply",
      "detail": "The Scottish Government funds councils to cover the bedroom tax in full through DHP, and expects anyone affected who applies to get it. DHP can also help with the benefit cap and some other rent gaps.",
      "rows": [
        {
          "label": "Bedroom tax, one spare bedroom",
          "value": "14% off eligible rent"
        },
        {
          "label": "Bedroom tax, two or more",
          "value": "25% off eligible rent"
        },
        {
          "label": "DHP budget for Scotland, 2025/26",
          "value": "£97.1 million"
        },
        {
          "label": "Of which for the bedroom tax",
          "value": "£79.7 million"
        }
      ],
      "asOf": "2025/26 budget, current rules",
      "source": {
        "publisher": "Scottish Government",
        "url": "https://www.gov.scot/publications/scottish-discretionary-housing-payments-guidance-manual/"
      }
    },
    image: {
      src: "/images/editorial/discretionary-housing-payment.webp",
      alt: "Stacked cardboard moving boxes beside a dark green panelled front door in a sunlit Scottish tenement hallway",
      caption:
        "The payment is discretionary, so it is not automatic. A clear explanation of the rent gap and what would happen without help matters.",
      objectPosition: "center 40%",
    },
    toc: [
      { id: "what-it-is", label: "What the payment is" },
      { id: "bedroom-tax", label: "Bedroom tax Scotland" },
      { id: "benefit-cap", label: "The benefit cap" },
      { id: "who", label: "Who can apply" },
      { id: "covers", label: "What it may cover" },
      { id: "budget", label: "How much councils spend" },
      { id: "apply", label: "How to apply" },
      { id: "next", label: "What happens next" },
    ],
    faq: [
      { q: "What is a discretionary housing payment?", a: "It is extra money from your council when Housing Benefit or the housing part of Universal Credit does not cover your rent. You have to apply, and the council decides how much and for how long." },
      { q: "Who can get a Discretionary Housing Payment in Scotland?", a: "You must normally rent your home and already receive Housing Benefit or the housing element of Universal Credit. Your council then decides whether extra help is appropriate." },
      { q: "Do you have to pay the bedroom tax in Scotland?", a: "The UK rule still cuts housing support by 14% for one spare bedroom and 25% for two or more. In Scotland, councils use DHP to pay that shortfall in full for anyone affected who applies." },
      { q: "Can a DHP cover a rent deposit?", a: "In some cases it can help with a deposit, rent in advance or removal costs, as well as an ongoing rent shortfall. Ask your council what its local fund will consider." },
      { q: "Is DHP different in Edinburgh and Glasgow?", a: "The national rules are the same across Scotland, but each council runs its own form and decides its own cases. Apply to the council that handles your Housing Benefit or Universal Credit housing costs." },
    ],
    sourceIds: ["discretionary-housing-payment", "dhp-guidance-manual-2025", "dhp-statistics-2025-26", "housing-benefit-spare-bedrooms", "lha-2026"],
  },
  {
    slug: "free-school-meals-clothing-grant-scotland",
    title: "Free school meals, holiday payments and clothing grants in Scotland",
    seoTitle: "Free School Meal Holiday Payments Scotland | 2026/27 Dates",
    description: "Check free school meal holiday payment dates and amounts for your council, work out your family total and find the school clothing grant form.",
    standfirst: "A free school lunch does not always mean you get money in the holidays. Check what your council pays, when it’s due and whether you need to apply.",
    date: "2026-08-01",
    updated: "2026-12-16",
    category: "money-and-bills",
    tags: ["Free school meals", "School clothing grant", "Families", "School costs"],
    readingMinutes: 5,
    quickAnswer: {
      "label": "Free school meals and clothing grant, Scotland",
      "value": "£995",
      "unit": "a month, the Universal Credit earnings limit",
      "detail": "Every P1 to P5 pupil gets a free lunch. From P6, a child qualifies through a benefit such as Universal Credit with earnings of £995 a month or less, subject to your council’s checks. Holiday payments have separate rules.",
      "rows": [
        {
          "label": "P1 to P5",
          "value": "Free lunch for every pupil"
        },
        {
          "label": "P6 and P7",
          "value": "Also free with Scottish Child Payment"
        },
        {
          "label": "Clothing grant, primary",
          "value": "At least £120"
        },
        {
          "label": "Clothing grant, secondary",
          "value": "At least £150"
        }
      ],
      "asOf": "From 1 April 2026",
      nextStep: { label: "Find holiday dates and amounts", href: "#holiday-payments" },
      "source": {
        "publisher": "legislation.gov.uk",
        "url": "https://www.legislation.gov.uk/ssi/2026/19/made"
      }
    },
    image: {
      src: "/images/editorial/free-school-meals-clothing-grant.webp",
      alt: "A parent helping her primary-school child put on an unbranded school jumper before leaving home",
      caption:
        "School is free, but uniforms, shoes, lunches and holiday weeks still cost money. Several kinds of help can be claimed together.",
      objectPosition: "center 38%",
    },
    toc: [
      { id: "holiday-payments", label: "Check holiday payments" },
      { id: "meals", label: "Who gets free school meals" },
      { id: "eligibility", label: "Eligibility after P5" },
      { id: "p6-p7", label: "P6 and P7" },
      { id: "clothing", label: "Clothing grant amounts" },
      { id: "holidays", label: "Help in school holidays" },
      { id: "apply", label: "How to apply" },
    ],
    faq: [
      { q: "Are school meals free for every primary pupil in Scotland?", a: "Lunch is universal in council and Scottish Government funded schools from primary 1 to primary 5. In primary 6 and 7, Scottish Child Payment or another qualifying benefit can give entitlement." },
      { q: "What is the income limit for free school meals in Scotland?", a: "If you get Universal Credit, your monthly earned income, or you and your partner's together, must be £995 or less. The limit rose from £850 on 1 April 2026. Other benefits such as Pension Credit have no earnings test." },
      { q: "Do P6 and P7 get free school meals in Scotland?", a: "Yes, if the family gets Scottish Child Payment or another qualifying benefit. The Scottish Child Payment route gives lunches only, not the clothing grant or holiday payments." },
      { q: "How much is the school clothing grant in Scotland?", a: "Every council must pay at least £120 for a primary age child and £150 for a secondary age child. Some pay more: Highland pays £166.50 and £178.50, and South Lanarkshire £150 and £170." },
      { q: "Can I get the clothing grant with Scottish Child Payment?", a: "Not on Scottish Child Payment alone. Councils such as Highland, Midlothian and Moray say it gives P6 and P7 lunches only. You usually need Universal Credit under the earnings limit or another qualifying benefit." },
    ],
    sourceIds: ["free-school-meals-2026", "school-clothing-grants", "fsm-regulations-2026", "highland-meals-clothing-grants", "south-lanarkshire-clothing-grant", "midlothian-free-school-meals", "moray-meals-clothing-grants", "sss-best-start", "sg-child-payment-2026"],
  },
  {
    slug: "why-is-the-cost-of-living-so-high",
    title: "Cost of living Scotland: why it is still so high in 2026",
    seoTitle: "Cost of Living Scotland: Why Prices Are Still So High",
    description: "UK prices rose 3.6% in the year to November 2026, on top of a 34% five year rise for low income households. Scotland's bills, the causes and who can fix it.",
    standfirst:
      "War and the pandemic pushed prices up. That is true. It is also true that political choices left ordinary families with less protection, and added avoidable costs of their own.",
    date: "2026-08-01",
    checked: "2026-12-31",
    checkedScope: "Inflation, rents, wages and energy cap",
    updated: "2026-12-31",
    category: "money-and-bills",
    tags: ["Cost of living", "Food", "Energy", "Rent", "Universal Credit"],
    readingMinutes: 10,
    image: {
      src: "/images/editorial/glasgow-cost-of-living.webp",
      alt: "A supermarket worker at a Glasgow kitchen table checking household bills beside a bag of groceries",
      caption:
        "The squeeze is not one bill. Food, energy, rent and tax all land on the same household income.",
      objectPosition: "center 48%",
    },
    toc: [
      { id: "what-is-happening", label: "What is happening now" },
      { id: "monthly-costs", label: "The main bills in 2026" },
      { id: "scotland-vs-uk", label: "Is Scotland expensive?" },
      { id: "what-started-it", label: "What started the crisis" },
      { id: "decisions-made-it-worse", label: "The choices that made it worse" },
      { id: "glasgow-hit", label: "Why Glasgow feels it harder" },
      { id: "what-helped", label: "Decisions that did help" },
      { id: "who-can-fix-it", label: "Who can fix what" },
    ],
    faq: [
      { q: "Why is the cost of living so high in Scotland?", a: "Prices rose sharply between 2021 and 2023 after the pandemic and the war in Ukraine, and most never came back down. Inflation was 3.6% in the year to November 2026, so prices are rising again from that higher level." },
      { q: "What is the cost of living in Scotland?", a: "In November 2026 the average private rent in Scotland was £1,017 a month (£706 for one bedroom). The January 2027 Ofgem cap is £2,166 a year for typical Direct Debit use, and a Band D council tax and water bill ran from about £2,121 to £2,468 a year depending on the council." },
      { q: "Is it cheaper to live in Scotland than England?", a: "Rent is lower on average: £1,017 a month in Scotland in November 2026 against £1,415 across the UK. Income tax is slightly lower in Scotland on modest pay and higher on bigger salaries, and pay is close to the UK figure." },
      { q: "Has the cost of living crisis ended because inflation is lower?", a: "No. Lower inflation means prices are rising more slowly; it does not put them back where they were. By March 2026, the ONS Household Costs Index was about 34% higher than five years earlier for low income households." },
      { q: "Did MPs cause the cost of living crisis?", a: "Not by themselves. Pandemic disruption and Russia’s invasion of Ukraine caused major global food and energy shocks. But UK governments and MPs made choices on benefits, rent support, trade, tax and the 2022 mini budget that left households more exposed or added extra cost." },
      { q: "Who controls help with the cost of living in Scotland?", a: "Both parliaments do. Westminster controls Universal Credit, Local Housing Allowance, the legal minimum wage, most tax allowances and energy regulation. Holyrood controls the Scottish Child Payment, housing, Scottish income tax bands, childcare and much of public transport. Councils control local crisis support and services." },
    ],
    sourceIds: ["ons-cpi-2026", "ons-cpi-nov-2026", "ons-household-costs-2026", "ons-pipr-2026-12", "ons-pipr-uk-nov-2026", "ofgem-cap-jan-2027", "ashe-2026-residence", "council-tax-scotland", "scottish-water-2026", "scottish-tax-2026", "ni-rates-2026", "sg-cost-living-2025", "sg-private-rents-2025", "welfare-freeze-act", "welfare-freeze-vote", "welfare-freeze-impact", "uc-uplift-withdrawal", "lha-2026", "mini-budget-2022", "brexit-food-prices", "nao-energy-market", "obr-tax-thresholds-2025", "scottish-housing-budget", "sg-child-payment-2026", "cpag", "minimum-wage-2026", "mis-2026"],
  },
  {
    slug: "do-people-in-poverty-work",
    title: "In work poverty Scotland: most children in poverty have a parent who works",
    seoTitle: "In Work Poverty Scotland: Why a Job Is Not Enough",
    description: "75% of children in poverty in Scotland live with a working adult, and 66% of people in poverty have someone in work. Why a job is not always enough.",
    standfirst:
      "The most common thing said about poverty is that people should get a job. Most of them already have one.",
    date: "2026-07-31",
    updated: "2026-10-29",
    checked: "2026-10-29",
    category: "poverty-explained",
    tags: ["Work", "Low pay", "Housing costs"],
    readingMinutes: 4,
    image: {
      src: "/images/editorial/scotland-working-family.webp",
      alt: "A parent in work clothes walking home with her school-age child and a bag of groceries",
      caption:
        "Having a job is no longer a guaranteed route out of poverty. Most children in poverty have a working parent.",
      objectPosition: "center 42%",
    },
    toc: [
      { id: "what-is-in-work-poverty", label: "What is in work poverty?" },
      { id: "in-work-poverty-scotland", label: "The figures for Scotland" },
      { id: "why-work-does-not-fix-it", label: "Why work does not fix it" },
      { id: "housing-costs", label: "How housing changes the picture" },
      { id: "what-this-changes", label: "What this changes" },
      { id: "what-helps", label: "What can help" },
      { id: "modern-studies", label: "For Modern Studies" },
    ],
    faq: [
      { q: "Do most people in poverty work?", a: "Yes. In Scotland, 75% of children in poverty live in a household where at least one adult works, and 66% of all people in poverty have someone in work (2022 to 2025). Work has stopped being a reliable way out of poverty." },
      { q: "What is in work poverty?", a: "In work poverty means a household is below the poverty line even though at least one adult in it has a paid job. Poverty is measured for the whole household after rent or mortgage, so one wage may not stretch far enough." },
      { q: "Does working full time protect you from poverty?", a: "Mostly. In Scotland 11% of people in families where at least one adult works full time are in poverty, and 5% where every adult works full time. With only part time work it is 27%, and where nobody works it is 43% (Joseph Rowntree Foundation, 2022 to 2025)." },
      { q: "Why does working not lift a family out of poverty?", a: "Three things: wages that have not kept up with prices, hours that are part time or unpredictable, and housing costs that take a large share of what is left. Poverty is measured after rent or mortgage is paid." },
      { q: "What help can a working family get in Scotland?", a: "Universal Credit can top up low pay while you work. Families getting it can also claim the Scottish Child Payment for each child under 16, the Best Start Grant for young children, and Council Tax Reduction." },
    ],
    sourceIds: ["sg-poverty-2026", "jrf-poverty-in-scotland-2026", "thresholds", "minimum-wage-2026", "jrf"],
  },
  {
    slug: "what-does-poverty-mean",
    title: "What does poverty mean? The UK poverty line explained",
    seoTitle: "UK Poverty Line 2024/25: What Poverty Means in Pounds",
    description: "The UK poverty line is 60% of typical income after rent. In 2024/25 that was £212 a week for a single adult and £519 for a couple with two children.",
    standfirst: "The word gets used loosely. The measure behind it is precise, and it comes down to a sum in pounds a week that you can check your own household against.",
    date: "2026-07-31",
    updated: "2026-10-29",
    checked: "2026-10-29",
    category: "poverty-explained",
    tags: ["Poverty line", "Housing costs", "Definitions"],
    readingMinutes: 5,
    quickAnswer: {
      "label": "UK poverty line, single adult",
      "value": "£212",
      "unit": "a week after housing costs",
      "detail": "The UK poverty line is 60% of median household income, counted after rent or mortgage. A household with less than this is in relative poverty.",
      "rows": [
        {
          "label": "Single adult",
          "value": "£212 a week"
        },
        {
          "label": "Single parent, one child aged one",
          "value": "£285 a week"
        },
        {
          "label": "Couple, no children",
          "value": "£365 a week"
        },
        {
          "label": "Couple, two children aged three and seven",
          "value": "£519 a week"
        }
      ],
      "asOf": "2024/25, the latest year published",
      "source": {
        "publisher": "Trust for London, from DWP Households Below Average Income",
        "url": "https://trustforlondon.org.uk/data/poverty-thresholds/"
      }
    },
    image: {
      src: "/images/editorial/glasgow-everyday-street.webp",
      alt: "People walking along a wet Glasgow tenement street after rain",
      caption:
        "Poverty is not a type of person or place. It is a household being left with too little to take part in ordinary life.",
    },
    toc: [
      { id: "what-is-poverty", label: "What is poverty?" },
      { id: "uk-poverty-line", label: "The UK poverty line" },
      { id: "single-person", label: "For a single person" },
      { id: "am-i-below", label: "Am I below the line?" },
      { id: "after-housing-costs", label: "Before and after housing costs" },
      { id: "relative-absolute", label: "Relative and absolute poverty" },
      { id: "poverty-in-the-uk", label: "UK and Scotland figures" },
      { id: "modern-studies", label: "For Modern Studies" },
    ],
    faq: [
      { q: "What is the poverty line in the UK?", a: "A household is below the UK poverty line when its income is less than 60% of the typical (median) UK household income, counted after rent or mortgage. In 2024/25 that was £212 a week for a single adult and £519 a week for a couple with two children aged three and seven." },
      { q: "What is the UK poverty line for a single person?", a: "£212 a week in 2024/25, about £11,024 a year. That is income after tax, council tax and housing costs, so it is not the same as a salary. The figure is the same for a single pensioner." },
      { q: "Am I below the poverty line?", a: "Add up your household's weekly income after tax, including benefits. Take off council tax, then your rent or mortgage interest and water charges. If what is left is less than the line for a household like yours, such as £212 a week for one adult, you are below it." },
      { q: "What is the difference between relative and absolute poverty?", a: "Relative poverty compares a household with typical income today: below 60% of this year's median. Absolute poverty uses a line fixed in a past year and raised only with prices, so it shows whether living standards at the bottom are really improving." },
      { q: "What does 'after housing costs' mean?", a: "Rent or mortgage is taken off the household's income before the comparison is made. It is the money actually available for everything else, so it is the fairer measure in places where housing is expensive." },
      { q: "What is the poverty line in Scotland?", a: "Scotland uses the same UK poverty line. On average over 2022 to 2025, 17% of people in Scotland, about 940,000, were below it after housing costs, including 21% of children." },
    ],
    sourceIds: ["sg-poverty-2026", "thresholds", "dwp-hbai-fye-2025", "dwp-hbai-methodology-fye-2025"],
  },
  {
    slug: "what-is-the-scottish-child-payment",
    title: "Scottish Child Payment: how much it is and how to apply",
    seoTitle: "Scottish Child Payment 2026/27: £28.20/Week & Apply",
    description: "Scottish Child Payment is £28.20 a week for each child under 16, paid every four weeks to families on Universal Credit or Pension Credit. How to apply.",
    standfirst: "£28.20 a week for every child, on top of other benefits. It does not exist anywhere else in the UK, and some families who are entitled to it have never claimed.",
    date: "2026-07-31",
    checked: "2026-12-31",
    checkedScope: "Current and proposed payment rates",
    updated: "2026-12-31",
    category: "money-and-bills",
    tags: ["Benefits", "Families", "Scottish Child Payment"],
    readingMinutes: 4,
    quickAnswer: {
      "label": "Scottish Child Payment",
      "value": "£28.20",
      "unit": "a week per child under 16",
      "detail": "Paid every four weeks by Social Security Scotland to families on Universal Credit or Pension Credit. There is no limit on the number of children and it does not reduce other benefits.",
      "rows": [
        {
          "label": "One child, every four weeks",
          "value": "£112.80"
        },
        {
          "label": "Two children, a week",
          "value": "£56.40"
        },
        {
          "label": "Rate in 2025/26",
          "value": "£27.15"
        },
        {
          "label": "Apply by phone",
          "value": "0800 182 2222"
        }
      ],
      "asOf": "From April 2026",
      "source": {
        "publisher": "Social Security Scotland",
        "url": "https://www.socialsecurity.gov.scot/news/2026/02/scottish-child-payment-five-year-anniversary"
      }
    },
    image: {
      src: "/images/editorial/scotland-secure-homes.webp",
      alt: "Modern low-rise Scottish terraced homes built in honey sandstone and timber with front gardens and a bicycle by the door",
      caption:
        "The payment is designed to give low income families more room for everyday essentials, for every eligible child.",
      objectPosition: "center 44%",
    },
    toc: [
      { id: "how-much", label: "How much it is" },
      { id: "increase", label: "2026 and proposed 2027 rates" },
      { id: "who-can-get-it", label: "Who qualifies" },
      { id: "apply", label: "How to apply" },
      { id: "payment-dates", label: "Payment dates" },
      { id: "child-benefit", label: "Scottish Child Payment and Child Benefit" },
      { id: "why-it-matters", label: "Why it matters" },
      { id: "who-decides", label: "Who decides it" },
      { id: "take-up", label: "The money going unclaimed" },
    ],
    faq: [
      { q: "How much is Scottish Child Payment in 2026?", a: "From April 2026 it is £28.20 per child per week, paid as £112.80 per child every four weeks. It was £27.15 in 2025/26. The proposed rates are £29.20 a week from April 2027 and a total of £40 a week for eligible children under one from October 2027, subject to approval." },
      { q: "Who qualifies for Scottish Child Payment?", a: "You must live in Scotland, be responsible for a child under 16 and get Universal Credit or Pension Credit. Only one person can get it for each child, and there is no limit on the number of children." },
      { q: "How do I apply for Scottish Child Payment?", a: "Apply to Social Security Scotland online through mygov.scot, by paper form, or by phone on 0800 182 2222. It is not paid automatically when you get Universal Credit." },
      { q: "Is Scottish Child Payment the same as Child Benefit?", a: "No. Child Benefit is paid across the UK by HMRC, £27.05 a week for the eldest child and £17.90 for others. Scottish Child Payment is extra, only in Scotland, and you can get both." },
      { q: "Who decides the Scottish Child Payment?", a: "The Scottish Parliament in Edinburgh. It is a devolved payment, so your MSP can be asked about it. Most other benefits, including Universal Credit, are decided at Westminster by your MP." },
    ],
    sourceIds: ["sss-scp-five-years", "turn2us-scp-amount", "turn2us-scp-eligibility", "turn2us-scp-claim", "sg-child-payment-2026", "child-benefit-rates", "sss-contact", "sss-bank-holiday-dates", "sss-best-start", "cpag", "jrf"],
  },
  {
    slug: "how-to-contact-your-mp-or-msp",
    title: "Contact MSP or MP in Scotland: how to do it and what to say",
    seoTitle: "Contact MSP or MP in Scotland: Email, Phone and What to Say",
    description: "Email your MSP at firstname.surname.msp@parliament.scot or call 0131 348 5000. How to contact your MP too, what to write and what happens next.",
    standfirst: "Most people never contact their representatives, and the main reason is not apathy. It is not knowing how it works. Here are the addresses, the numbers and the words.",
    date: "2026-07-31",
    updated: "2026-10-29",
    category: "take-action",
    tags: ["MP", "MSP", "Email"],
    readingMinutes: 4,
    image: {
      src: "/images/editorial/email-your-representative.webp",
      alt: "An open laptop, notebook and pen on a wooden desk beside a tall sash window overlooking Scottish sandstone rooftops",
      caption:
        "You do not need political knowledge or perfect words. You live in their area, so you are entitled to ask for an answer.",
      objectPosition: "center 38%",
    },
    toc: [
      { id: "mp-and-msp", label: "MSP or MP: which one" },
      { id: "contact-msp", label: "Contact your MSP" },
      { id: "contact-mp", label: "Contact your MP" },
      { id: "what-to-say", label: "What to actually say" },
      { id: "what-happens-next", label: "What happens next" },
      { id: "scottish-government", label: "The Scottish Government" },
      { id: "one-minute-version", label: "The one minute version" },
    ],
    faq: [
      { q: "How do I contact my MSP?", a: "Email them, usually at firstname.surname.msp@parliament.scot, phone the Scottish Parliament on 0131 348 5000 (free on 0800 092 7500), or write to The Scottish Parliament, Edinburgh, EH99 1SP. Include your full address and postcode." },
      { q: "Can I contact any of my 8 MSPs?", a: "Yes. Everyone in Scotland has one constituency MSP and seven regional MSPs. The Scottish Parliament says you can contact either type about anything it deals with." },
      { q: "What is the Scottish Parliament phone number?", a: "0131 348 5000, or 0800 092 7500 free. Calls are answered 10am to 1pm and 2pm to 4pm, Monday to Friday." },
      { q: "How do I contact my MP in Scotland?", a: "Most MPs use an email in the form firstname.surname.mp@parliament.uk. You can also phone their local office, call the House of Commons on 020 7219 3000, or write to House of Commons, London, SW1A 0AA." },
      { q: "What is the difference between an MP and an MSP?", a: "Your MP sits in the UK Parliament in London and deals with things like Universal Credit, the State Pension, immigration and the minimum wage. Your MSPs sit in the Scottish Parliament in Edinburgh and deal with the NHS, schools, housing, policing and Scottish benefits like the Scottish Child Payment." },
      { q: "Do I have to have voted for my MP to contact them?", a: "No. An MP represents everyone who lives in their area, whether they voted for them, voted against them, or did not vote at all. They still have to deal with your case." },
    ],
    sourceIds: ["sp-about-msps", "sp-contact-us", "sp-open-data-msps", "uk-parliament-members-api", "uk-parliament-contact-mp"],
  },
  {
    slug: "adult-disability-payment",
    guideImage: true,
    image: {
      src: "/images/editorial/guide-adult-disability-payment.webp",
      alt: "Accessible Scottish home entrance representing Adult Disability Payment Scotland",
      caption: "Disability support, a wheelchair beside a welcoming home entrance.",
    },
    title: "Adult disability payment: rates, eligibility and how to apply",
    seoTitle: "Adult Disability Payment Scotland (ADP) 2026/27 Rates",
    description:
      "Adult Disability Payment (ADP) in Scotland pays £30.30 to £194.60 a week in 2026/27. See ADP Scotland rates, who qualifies, how to apply and the phone number.",
    standfirst:
      "Scotland's replacement for PIP. Not means tested, backdated to the day you start, and simpler to apply for than most people expect.",
    date: "2026-10-29",
    checked: "2026-12-31",
    checkedScope: "Weekly payment rates",
    updated: "2026-12-31",
    category: "money-and-bills",
    tags: ["Adult Disability Payment", "ADP Scotland", "Social Security Scotland", "Disability benefits", "PIP"],
    readingMinutes: 6,
    quickAnswer: {
      label: "Adult Disability Payment Scotland (ADP) 2026/27",
      value: pounds(ADULT_DISABILITY_PAYMENT.dailyLiving.enhanced + ADULT_DISABILITY_PAYMENT.mobility.enhanced, true),
      unit: "a week at most",
      detail: "There are two parts, daily living and mobility, each with a standard and an enhanced rate. You can get one part or both. Income and savings don't count.",
      rows: [
        { label: "Daily living, standard", value: `${pounds(ADULT_DISABILITY_PAYMENT.dailyLiving.standard, true)} a week` },
        { label: "Daily living, enhanced", value: `${pounds(ADULT_DISABILITY_PAYMENT.dailyLiving.enhanced, true)} a week` },
        { label: "Mobility, standard", value: `${pounds(ADULT_DISABILITY_PAYMENT.mobility.standard, true)} a week` },
        { label: "Mobility, enhanced", value: `${pounds(ADULT_DISABILITY_PAYMENT.mobility.enhanced, true)} a week` },
      ],
      asOf: "2026/27 rates",
      source: ADULT_DISABILITY_PAYMENT.source,
      nextStep: { label: "ADP phone number & call times", href: "/adult-disability-payment-phone-number" },
    },
    toc: [
      { id: "rates", label: "Rates for 2026/27" },
      { id: "eligibility", label: "Who qualifies" },
      { id: "apply", label: "How to apply" },
      { id: "login", label: "The login" },
      { id: "paid", label: "When it's paid" },
      { id: "carers", label: "If someone cares for you" },
    ],
    faq: [
      {
        q: "Is Adult Disability Payment means tested?",
        a: "No. Your wages, savings and other income are not taken into account, and you can get it whether you work or not.",
      },
      {
        q: "Do I need to apply if I already get PIP?",
        a: "No. Social Security Scotland moves people on PIP over to Adult Disability Payment automatically and writes to tell you when.",
      },
      {
        q: "How far back is Adult Disability Payment paid?",
        a: "From the day you submitted part 1 of the application, online or by phone, not from the day you get the decision.",
      },
      {
        q: "What is the adult disability payment phone number?",
        a: "Social Security Scotland's freephone number is 0800 182 2222, open 8am to 5pm, Monday to Friday, except bank holidays.",
      },
    ],
    sourceIds: ["sss-adult-disability-payment", "sss-contact"],
  },
  {
    slug: "adult-disability-payment-phone-number",
    guideImage: true,
    image: {
      src: "/images/editorial/guide-adult-disability-payment-phone-number.webp",
      alt: "A smartphone, mug of tea and open notebook on a wooden table beside a bright Scottish bay window",
      caption: "Keep a pen and notebook ready before you call the helpline.",
    },
    title: "Adult disability payment phone number",
    seoTitle: "Adult Disability Payment Phone Number & Opening Times",
    description:
      "The Adult Disability Payment phone number is 0800 182 2222, free, 8am to 5pm on weekdays. Webchat, the number from abroad, the postal address and what to have ready.",
    standfirst:
      "One freephone number covers new claims, questions and changes. Here is when it's open and how to keep the call short.",
    date: "2026-10-29",
    checked: "2026-10-29",
    category: "money-and-bills",
    tags: ["Adult Disability Payment", "Social Security Scotland", "Phone numbers"],
    readingMinutes: 3,
    quickAnswer: {
      label: "Adult Disability Payment phone number",
      value: SOCIAL_SECURITY_SCOTLAND.phone,
      unit: "freephone",
      detail: "Social Security Scotland, 8am to 5pm, Monday to Friday, except bank holidays. You can start a claim on this number too.",
      rows: [
        { label: "From outside the UK", value: SOCIAL_SECURITY_SCOTLAND.abroad },
        { label: "Webchat", value: "8am to 5pm on weekdays" },
        { label: "Post", value: "PO Box 10301, Dundee, DD1 9FY" },
      ],
      source: SSS_SOURCE,
    },
    toc: [
      { id: "numbers", label: "Numbers and other ways in" },
      { id: "ready", label: "What to have ready" },
      { id: "apply-by-phone", label: "Applying by phone" },
      { id: "other", label: "Other numbers" },
    ],
    faq: [
      {
        q: "Is the Adult Disability Payment number free?",
        a: "Yes. 0800 182 2222 is a freephone number. If your mobile won't call 0800 numbers, you can call free from a landline or payphone.",
      },
      {
        q: "Can I apply for Adult Disability Payment by phone?",
        a: "Yes. They complete part 1 with you on the call and post you a paper form for part 2. If you're terminally ill the whole application can be done on the phone.",
      },
    ],
    sourceIds: ["sss-contact", "sss-adult-disability-payment"],
  },
  {
    slug: "carer-support-payment",
    guideImage: true,
    image: {
      src: "/images/editorial/guide-carer-support-payment.webp",
      alt: "Hands sharing a warm mug representing Carer Support Payment in Scotland",
      caption: "Two hands gently holding a warm mug together.",
    },
    title: "Carer support payment: rates, eligibility and how to apply",
    seoTitle: "Carer Support Payment Scotland 2026/27: Rates & Apply",
    description:
      "Carer Support Payment is £86.45 a week in 2026/27, plus an £11.70 Scottish Carer Supplement. Who qualifies, the £204 earnings limit and how to apply.",
    standfirst:
      "Scotland's replacement for Carer's Allowance, with a weekly supplement on top and extra for each additional person you care for.",
    date: "2026-10-29",
    checked: "2026-12-31",
    checkedScope: "Payment rates and earnings limit",
    updated: "2026-12-31",
    category: "money-and-bills",
    tags: ["Carer Support Payment", "Carers", "Social Security Scotland", "Benefits"],
    readingMinutes: 6,
    quickAnswer: {
      label: "Carer Support Payment 2026/27",
      value: pounds(CARER_SUPPORT_PAYMENT.weekly, true),
      unit: "a week",
      detail: `Plus the Scottish Carer Supplement of ${pounds(CARER_SUPPORT_PAYMENT.supplement, true)} a week, paid automatically. You need to care for 35 hours a week or more and take home no more than ${pounds(CARER_SUPPORT_PAYMENT.earningsLimit)} a week.`,
      rows: [
        { label: "Carer Support Payment", value: `${pounds(CARER_SUPPORT_PAYMENT.weekly, true)} a week` },
        { label: "Scottish Carer Supplement", value: `${pounds(CARER_SUPPORT_PAYMENT.supplement, true)} a week` },
        { label: "Each additional person", value: `${pounds(CARER_SUPPORT_PAYMENT.additionalPerson, true)} a week` },
        { label: "Earnings limit", value: `${pounds(CARER_SUPPORT_PAYMENT.earningsLimit)} a week take home` },
      ],
      asOf: "2026/27 rates",
      source: CARER_SUPPORT_PAYMENT.source,
    },
    toc: [
      { id: "rates", label: "Rates for 2026/27" },
      { id: "december-supplement", label: "December lump sum" },
      { id: "eligibility", label: "Who qualifies" },
      { id: "apply", label: "How to apply" },
      { id: "paid", label: "When you're paid" },
    ],
    faq: [
      {
        q: "Has Carer Support Payment replaced Carer's Allowance in Scotland?",
        a: "Yes. Carer Support Payment replaced Carer's Allowance across Scotland from November 2024. The new Scottish Carer Supplement is paid with regular Carer Support Payment. Some carers still qualify for the separate December 2026 lump sum.",
      },
      {
        q: "Who still gets the £304.65 December 2026 lump sum?",
        a: "You qualify if you were getting Carer Support Payment or Carer's Allowance on 12 October 2026 and do not get Scottish Carer Supplement. Social Security Scotland sends eligible carers a letter with their payment date and amount.",
      },
      {
        q: "Can I work and get Carer Support Payment?",
        a: "Yes, as long as your take home pay is no more than £204 a week after tax, National Insurance and some allowed expenses. Pay that goes up and down can be averaged.",
      },
      {
        q: "Does Carer Support Payment affect Universal Credit?",
        a: "Yes. The DWP counts it as income for Universal Credit and other income related benefits. The Scottish Carer Supplement and the Carer Additional Person Payment don't affect other benefits.",
      },
    ],
    sourceIds: ["sss-carer-support-payment", "sss-carers-allowance-supplement", "sss-scottish-carer-supplement"],
  },
  {
    slug: "best-start-grant",
    guideImage: true,
    image: {
      src: "/images/editorial/guide-best-start-grant.webp",
      alt: "Baby blanket and knitted shoes representing Scotland's Best Start Grant",
      caption: "A baby blanket and small knitted baby shoes.",
    },
    title: "Best start grant: what you get and how to apply",
    seoTitle: "Best Start Grant Scotland 2026/27: Payments & Apply",
    description:
      "Best Start Grant pays £796.65 for a first baby, then £331.95 for early learning and £331.95 for school. Who qualifies, when to apply and how.",
    standfirst:
      "Three payments for low income families in Scotland, at birth, at two and at school age. None of it is paid back and you can spend it on anything.",
    date: "2026-10-29",
    checked: "2026-12-31",
    checkedScope: "Grant and food payment rates",
    updated: "2026-12-31",
    category: "money-and-bills",
    tags: ["Best Start Grant", "Best Start Foods", "Families", "Social Security Scotland"],
    readingMinutes: 5,
    quickAnswer: {
      label: "Best Start Grant 2026/27",
      value: pounds(BEST_START.pregnancyAndBabyFirst, true),
      unit: "for a first child",
      detail: "The Pregnancy and Baby Payment for your first child. Later children get less. The Early Learning and School Age payments are the same for every child.",
      rows: [
        { label: "Pregnancy and Baby, first child", value: pounds(BEST_START.pregnancyAndBabyFirst, true) },
        { label: "Pregnancy and Baby, later children", value: pounds(BEST_START.pregnancyAndBabyLater, true) },
        { label: "Early Learning Payment", value: pounds(BEST_START.earlyLearning, true) },
        { label: "School Age Payment", value: pounds(BEST_START.schoolAge, true) },
      ],
      asOf: "2026/27 rates",
      source: BEST_START.source,
    },
    toc: [
      { id: "amounts", label: "How much it is" },
      { id: "early-learning", label: "Early Learning Payment" },
      { id: "who", label: "Who can get it" },
      { id: "foods", label: "Best Start Foods" },
      { id: "apply", label: "How to apply" },
    ],
    faq: [
      {
        q: "When can I apply for the Best Start Grant Early Learning Payment?",
        a: "When your child is between 2 years old and 3 years 6 months. Your child doesn't need to go to nursery.",
      },
      {
        q: "Does Child Benefit count for Best Start Grant?",
        a: "Not on its own. You or your partner normally need Universal Credit, Housing Benefit, Income Support, Pension Credit, income based JSA or income related ESA. Parents under 18 don't need any benefit.",
      },
      {
        q: "Is the Best Start Grant paid automatically?",
        a: "The Early Learning and School Age payments can be, if you already get Scottish Child Payment for a child of the right age. The Pregnancy and Baby Payment needs an application.",
      },
    ],
    sourceIds: ["sss-best-start"],
  },
  {
    slug: "100-energy-payment-scotland",
    title: "When will you get the £100 energy payment in Scotland?",
    seoTitle: "£100 Energy Payment Scotland | Check Your Council’s Date",
    description: "Most homes don’t need to apply. Check who qualifies, when your council will pay and what happens if you owe nothing.",
    standfirst: "Most homes don’t need to apply. Your council checks who qualified on 30 November 2026. Paid in full? You can still qualify. Some exempt homes get the £100 too.",
    date: "2026-10-30",
    updated: "2026-12-31",
    checked: "2026-12-23",
    checkedScope: "Full council list",
    category: "money-and-bills",
    tags: ["£100 energy payment", "Council tax bands", "Energy bills", "UK Budget"],
    readingMinutes: 4,
    guideImage: true,
    image: {
      src: "/images/editorial/energy-credit-family-2026.webp",
      alt: "A family sitting together on the sofa beside a lit stove",
      caption: "Check your council tax bill first. The £100 may show as a smaller payment.",
      aspect: "wide",
      objectPosition: "50% 45%",
    },
    shareImage: {
      src: "/images/editorial/energy-credit-family-2026-share.jpg",
      width: 1200,
      height: 630,
      type: "image/jpeg",
      alt: "A family keeping warm together at home",
    },
    quickAnswer: {
      label: "£100 energy payment in Scotland",
      value: "£100",
      unit: "per home",
      detail: "Most homes don’t need to apply. The council usually takes £100 off the bill. If you pay by Direct Debit, leave it in place.",
      rows: [
        { label: "Glasgow", value: "Aims to cut the January bill and add the credit by 31 January 2027." },
        { label: "Dundee and East Renfrewshire", value: "Credit added. Check your last payment for the year." },
        { label: "Edinburgh", value: "Bank payment by 1 February 2027 if it has your details." },
        { label: "North Ayrshire", value: "Credit added. The saving starts in January." },
      ],
      asOf: "Checked 23 December 2026",
      source: { publisher: "Scottish Government", url: "https://www.gov.scot/news/support-with-energy-costs-2/" },
      nextStep: { label: "Check if you qualify", href: "#eligibility" },
    },
    toc: [
      { id: "eligibility", label: "Check if you qualify" },
      { id: "council-check", label: "Council dates and refunds" },
      { id: "who", label: "Who gets it" },
      { id: "exemptions", label: "No bill or moved home" },
      { id: "when", label: "When it’s paid" },
      { id: "bands", label: "Bands and home values" },
      { id: "check-your-property", label: "Check your band" },
      { id: "fair", label: "Why bands matter" },
      { id: "other-help", label: "Help with fuel bills" },
    ],
    faq: [
      { q: "Do I need to apply for the £100 energy payment in Scotland?", a: "Most homes don’t. Your council uses its records to check who qualifies. If your home was exempt from council tax, some councils ask you to apply or give bank details." },
      { q: "Does the single person discount count for bands E to H?", a: "No. The 25% discount for living alone is separate. Look for Council Tax Reduction on the bill. A lower band due to a disability or a qualifying exemption can count too." },
      { q: "When will the £100 energy payment be paid in Scotland?", a: "Each council sets its own dates. Most aim to pay by 31 March 2027. A late change to your bill can take longer." },
      { q: "Will the £100 go into my bank account?", a: "It depends on where you live and how you pay. Most councils cut your bill. Edinburgh plans to pay you directly by 1 February 2027 if it has your bank details. North Lanarkshire plans to pay Direct Debit customers by bank transfer in January 2027." },
      { q: "What if I have already paid in full?", a: "Check your balance. Some councils put the credit towards next year’s bill. Others will let you ask for a refund." },
      { q: "Can I check for a parent?", a: "Yes. Use their address and bill for 30 November 2026. The council may need their consent to discuss the account with you." },
    ],
    sourceIds: ["energy-rules-2026", "energy-payment-extension-scotland", "glasgow-credit-2026", "east-renfrewshire-credit-2026", "angus-credit-2026", "dundee-energy-credit-2026", "east-ayrshire-credit-2026", "west-lothian-credit-2026", "north-ayrshire-energy-credit-2026", "north-lanarkshire-credit-2026", "ctr-bands-march-2026", "heating-oil-third-2026", "lothian-vjb-council-tax", "moray-valuation-bands"],
  },
  {
    slug: "buchanan-galleries-man-council-houses",
    title: "The man on the Buchanan Galleries steps: was he right about council houses?",
    seoTitle: "Buchanan Galleries Man Video: Council House Facts",
    description:
      "A Glasgow man's 86 second rant says Scotland's council houses were sold off and rented back at fortunes. The full transcript, checked against official figures.",
    standfirst:
      "His clip has gone round social media this week. Most of what he says stands up. Here's every word, the figures behind it, and why hardship can reach anyone.",
    date: "2026-10-31",
    checked: "2026-10-31",
    category: "poverty-explained",
    tags: [
      "Buchanan Galleries video",
      "Right to Buy Scotland",
      "Council houses",
      "Private rents Glasgow",
      "Homelessness Scotland",
      "Housing emergency",
      "Fact check",
    ],
    readingMinutes: 8,
    image: {
      src: "/images/editorial/buchanan-galleries-steps-wide.webp",
      alt: "A grey haired man in a dark jacket sitting on stone steps at night, talking to the camera",
      caption: "A still from the video, sharpened. Filmed on the steps by Buchanan Galleries by @scotsagainstcorruption.",
      aspect: "video",
      objectPosition: "center",
    },
    shareImage: {
      src: "/images/share/buchanan-galleries-man-council-houses-photo.jpg",
      width: 1200,
      height: 630,
      type: "image/jpeg",
    },
    quickAnswer: {
      label: "Were Scotland's council houses sold off?",
      value: "494,580",
      unit: "homes sold",
      detail:
        "Council and housing association homes sold to their tenants under Right to Buy, 1979/80 to 2014/15. Rents have soared since. Where he goes too far is calling it fraud: Parliament passed it, so it was legal.",
      rows: [
        { label: "Right to Buy ended", value: "31 July 2016" },
        { label: "Glasgow's council homes", value: "Handed to Glasgow Housing Association in 2003" },
        { label: "2 bed private rent, Greater Glasgow, 2025", value: "£1,094 a month" },
        { label: "Average council rent, 2024/25", value: "£86.32 a week" },
      ],
      asOf: "Figures checked 31 October 2026",
      source: {
        publisher: "Scottish Government",
        url: "https://www.gov.scot/news/right-to-buy-ends-in-scotland/",
      },
    },
    toc: [
      { id: "what-he-said", label: "What he said" },
      { id: "his-story", label: "What we don't know about him" },
      { id: "sold", label: "Were the houses sold off?" },
      { id: "fraud", label: "Was it fraud?" },
      { id: "rents", label: "Is he right about rents?" },
      { id: "demand", label: "Can you still demand a home?" },
      { id: "anyone", label: "Hardship can reach anyone" },
      { id: "help", label: "If you're struggling" },
    ],
    faq: [
      {
        q: "Who is the man on the Buchanan Galleries steps?",
        a: "He hasn't been named publicly. The video was filmed and first posted on TikTok by @scotsagainstcorruption, and shared widely at the end of October 2026. Nobody watching knows his circumstances.",
      },
      {
        q: "How many council houses were sold under Right to Buy in Scotland?",
        a: "494,580 council and housing association homes were sold to their tenants between 1979/80 and 2014/15, according to the Scottish Government. Sales peaked at just under 40,000 in 1989. Right to Buy ended in Scotland on 31 July 2016.",
      },
      {
        q: "Was Right to Buy fraud?",
        a: "Not in law. Parliament passed it, and councils had to sell when a qualifying tenant applied. The argument he's making is a moral one: homes built with public money for everyone were sold cheaply, never replaced, and some are now rented privately at much higher rents.",
      },
      {
        q: "How much is private rent for a two bedroom home in Glasgow?",
        a: "The average advertised two bedroom private rent in Greater Glasgow was £1,094 a month in 2025, up 94% from £564 in 2010. The average council rent in Scotland was £86.32 a week in 2024/25, about £374 a month.",
      },
      {
        q: "Does the council have to house you in Scotland?",
        a: "If you're homeless and it isn't judged to be your own fault, yes. Since 31 December 2012 councils have a legal duty to find you a settled home. But a record 19,004 households were in temporary accommodation in March 2026, and on 21,800 occasions in 2025/26 councils didn't offer temporary accommodation when they should have.",
      },
    ],
    sourceIds: [
      "video-scotsagainstcorruption",
      "sg-right-to-buy-ends-2016",
      "sg-housing-key-trends-2019-rtb",
      "sg-housing-key-trends-2016-tenure",
      "sg-housing-key-trends-2025-tenure",
      "sfha-glasgow-stock-transfer",
      "sg-private-rents-2025",
      "sg-hra-2024-25",
      "ons-pipr-2026-12",
      "sg-homelessness-2025-26",
      "spice-housing-emergency",
      "sg-poverty-2026",
      "jrf-poverty-in-scotland-2026",
      "shelter-scotland-helpline",
    ],
  },
  {
    slug: "winter-fuel-payment-scotland",
    guideImage: true,
    image: {
      src: "/images/editorial/guide-winter-fuel-payment-scotland.webp",
      alt: "Warm Scottish home in winter snow for the Winter Fuel Payment Scotland guide",
      caption: "A warm Scottish home in winter, snow outside.",
    },
    title: "Winter fuel payment in Scotland: who gets it, how much and when",
    seoTitle: "Winter Fuel Payment Scotland 2026: Amounts & Dates",
    description:
      "In Scotland, Winter Fuel Payment is now Pension Age Winter Heating Payment: £105.55 to £316.70 this winter. Who gets it, the £35,000 rule and payment dates.",
    standfirst:
      "Scotland pays its own version now. Most pensioners get it without applying, but anyone with income over £35,000 hands it back through tax.",
    date: "2026-10-29",
    checked: "2026-12-31",
    checkedScope: "Payment amounts and age cut off",
    updated: "2026-12-31",
    category: "money-and-bills",
    tags: ["Winter Fuel Payment", "Pension Age Winter Heating Payment", "Pensioners", "Energy bills"],
    readingMinutes: 4,
    quickAnswer: {
      label: "Winter fuel payment Scotland, winter 2026 to 2027",
      value: `${pounds(PENSION_AGE_WINTER_HEATING.min, true)} to ${pounds(PENSION_AGE_WINTER_HEATING.max, true)}`,
      detail: `Paid as Pension Age Winter Heating Payment from ${PENSION_AGE_WINTER_HEATING.paidFrom} to people born on or before ${PENSION_AGE_WINTER_HEATING.bornOnOrBefore}. Most people don't need to apply.`,
      rows: [
        { label: "Living alone, up to 79", value: pounds(PENSION_AGE_WINTER_HEATING.under80, true) },
        { label: "Living alone, 80 or over", value: pounds(PENSION_AGE_WINTER_HEATING.over80, true) },
        { label: "Income over £35,000", value: "HMRC takes it back" },
        { label: "Not paid by March 2027", value: "Call Social Security Scotland" },
      ],
      asOf: "Winter 2026 to 2027",
      source: PENSION_AGE_WINTER_HEATING.source,
      nextStep: { label: "Check the £100 energy payment", href: "/100-energy-payment-scotland" },
    },
    toc: [
      { id: "who", label: "Who gets it" },
      { id: "all-pensioners", label: "Do all pensioners get it?" },
      { id: "tax-return", label: "January tax return" },
      { id: "how-much", label: "How much it is" },
      { id: "when", label: "When it's paid" },
      { id: "pip", label: "Winter fuel payment and PIP" },
    ],
    faq: [
      {
        q: "Is there still a Winter Fuel Payment in Scotland?",
        a: "Not under that name. In Scotland it has been replaced by Pension Age Winter Heating Payment, paid by Social Security Scotland.",
      },
      {
        q: "Do all pensioners get the winter fuel payment in Scotland?",
        a: "Most people born on or before 27 June 1960 who live in Scotland get it automatically. If your own income is over £35,000, HMRC takes it back.",
      },
      {
        q: "When is the winter fuel payment paid in Scotland?",
        a: "Payments resumed on 15 December after a pause. Social Security Scotland expects most by the end of January 2027, but some may come later. You'll get a letter first. Contact Social Security Scotland if you haven't been paid by the start of March 2027.",
      },
    ],
    sourceIds: ["sss-pension-age-winter-heating", "sss-winter-payments-resumed-dec-2026"],
  },
  {
    slug: "winter-heating-payment",
    guideImage: true,
    image: {
      src: "/images/editorial/guide-winter-heating-payment.webp",
      alt: "Home radiator on a cold day for the Winter Heating Payment Scotland guide",
      caption: "A radiator beside a window on a cold Scottish day.",
    },
    title: "Winter heating payment Scotland: who gets it and when",
    seoTitle: "Winter Heating Payment Scotland 2026: Dates & Eligibility",
    description:
      "Winter Heating Payment in Scotland pays £62.00 automatically from December, replacing Cold Weather Payment. See who qualifies, dates and bank reference.",
    standfirst:
      "Scotland's replacement for Cold Weather Payment: £62.00 for winter 2026/27, whatever the weather, if you get a qualifying benefit.",
    date: "2026-10-29",
    checked: "2026-12-31",
    checkedScope: "Winter payment amount",
    updated: "2026-12-31",
    category: "money-and-bills",
    tags: ["Winter Heating Payment", "Cold Weather Payment Scotland", "Energy bills", "Social Security Scotland"],
    readingMinutes: 4,
    quickAnswer: {
      label: "Winter Heating Payment Scotland",
      value: pounds(WINTER_HEATING_PAYMENT.amount, true),
      unit: "once a winter",
      detail: `Paid automatically from ${WINTER_HEATING_PAYMENT.paidFrom} if you got a qualifying benefit in the week of ${WINTER_HEATING_PAYMENT.qualifyingWeek}. Replaces Cold Weather Payment in Scotland and shows as WHP on your statement.`,
      source: WINTER_HEATING_PAYMENT.source,
      nextStep: { label: "See who gets the £100 council tax credit", href: "/100-energy-payment-scotland" },
    },
    toc: [
      { id: "who", label: "Who gets it" },
      { id: "when", label: "When it's paid" },
      { id: "cold-weather", label: "Cold Weather Payment Scotland" },
      { id: "allowance", label: "Winter heating allowance" },
    ],
    faq: [
      {
        q: "Do I need to apply for Winter Heating Payment in Scotland?",
        a: "No. It's paid automatically if you get a qualifying benefit during the qualifying week. You can send a request if you think you've been missed.",
      },
      {
        q: "Is there a Cold Weather Payment in Scotland?",
        a: "No. Cold Weather Payment ended in Scotland and was replaced by Winter Heating Payment, which pays £62.00 for winter 2026/27 regardless of temperature.",
      },
      {
        q: "Does Winter Heating Payment depend on the weather?",
        a: "No. Unlike the old Cold Weather Payment, it's a single payment every winter however cold it gets.",
      },
    ],
    sourceIds: ["sss-winter-heating", "sss-winter-payments-resumed-dec-2026"],
  },
  {
    slug: "social-security-scotland-payment-dates",
    guideImage: true,
    image: {
      src: "/images/editorial/guide-social-security-scotland-payment-dates.webp",
      alt: "Kitchen table calendar and coin for Social Security Scotland payment dates",
      caption: "A plain calendar and a coin on a kitchen table.",
    },
    title: "Social Security Scotland payment dates for Christmas and New Year",
    seoTitle: "Social Security Scotland Payment Dates | Christmas 2026",
    description:
      "Check when Scottish Child Payment, Adult Disability Payment and Carer Support Payment arrive over Christmas 2026 and when you’ll next get paid in January 2027.",
    standfirst:
      "If you usually get paid on 28 December, you could have 33 days to wait for the next payment. Check both dates and how long your money needs to last.",
    date: "2026-10-29",
    updated: "2026-12-14",
    checked: "2026-12-14",
    category: "money-and-bills",
    tags: ["Payment dates", "Social Security Scotland", "Christmas", "Benefits"],
    readingMinutes: 3,
    quickAnswer: {
      label: "Social Security Scotland Christmas payment dates",
      value: "23 December",
      detail: "Payments due on 24, 25 or 28 December 2026 are paid on Wednesday 23 December. Payments due on 1 or 4 January 2027 are paid on Thursday 31 December.",
      rows: [
        { label: "Due 24, 25 or 28 December", value: "Paid Wednesday 23 December" },
        { label: "Due 1 or 4 January", value: "Paid Thursday 31 December" },
        { label: "Best Start Foods", value: "Not affected" },
      ],
      asOf: "Christmas 2026",
      source: BANK_HOLIDAY_SOURCE,
      nextStep: { label: "Work out your payment gap", href: "#payment-check" },
    },
    toc: [
      { id: "payment-check", label: "Work out your next two dates" },
      { id: "christmas", label: "Christmas 2026" },
      { id: "all", label: "Every bank holiday change" },
      { id: "normal", label: "Your normal payment date" },
    ],
    faq: [
      {
        q: "Will my Social Security Scotland payment be early at Christmas?",
        a: "Yes, if it's due on a bank holiday. Payments due on 24, 25 or 28 December 2026 come on 23 December, and those due on 1 or 4 January 2027 come on 31 December.",
      },
      {
        q: "When is my next payment if I was paid early on 23 December?",
        a: "On an unchanged four-week schedule, a payment originally due on 28 December 2026 would next be due on 25 January 2027. Use your usual due date, not the early date, and check your own schedule.",
      },
      {
        q: "Which benefits do the bank holiday dates cover?",
        a: "Adult Disability Payment, Carer Support Payment, Child Disability Payment, Pension Age Disability Payment, Scottish Child Payment and Scottish Adult DLA. Best Start Foods is not affected.",
      },
    ],
    sourceIds: ["sss-bank-holiday-dates"],
  },
  {
    slug: "young-carers-allowance-scotland",
    guideImage: true,
    image: {
      src: "/images/editorial/guide-young-carers-allowance-scotland.webp",
      alt: "A school backpack and a cup of tea on a kitchen table",
      caption: "A school backpack and a cup of tea on a kitchen table.",
    },
    title: "Young carers allowance in Scotland: the Young Carer Grant",
    seoTitle: "Young Carers Allowance Scotland: Young Carer Grant",
    description:
      "Scotland's young carers allowance is the Young Carer Grant: £405.10 a year for carers aged 16 to 19 who care 16 hours a week. Who qualifies and how to apply.",
    standfirst:
      "A yearly payment for 16 to 19 year olds who look after someone. Spend it on whatever you like.",
    date: "2026-10-29",
    checked: "2026-12-31",
    checkedScope: "Young Carer Grant rate",
    updated: "2026-12-31",
    category: "money-and-bills",
    tags: ["Young Carer Grant", "Young carers", "Carers", "Social Security Scotland"],
    readingMinutes: 3,
    quickAnswer: {
      label: "Young Carer Grant",
      value: pounds(YOUNG_CARER_GRANT.yearly, true),
      unit: "once a year",
      detail: "For carers aged 16 to 19 in Scotland who have cared an average of 16 hours a week for the last three months. You can claim every year until you turn 20.",
      source: YOUNG_CARER_GRANT.source,
    },
    toc: [
      { id: "who", label: "Who can get it" },
      { id: "how-often", label: "How often you can claim" },
      { id: "spend", label: "What you can spend it on" },
      { id: "apply", label: "How to apply" },
    ],
    faq: [
      {
        q: "Is there a Young Carers Allowance in Scotland?",
        a: "Not by that name. The payment for young carers in Scotland is the Young Carer Grant, £405.10 once a year for 16 to 19 year olds.",
      },
      {
        q: "Can I get the Young Carer Grant and Carer Support Payment?",
        a: "Not at the same time. If you care 35 hours a week or more, get the Young Carer Grant first, then apply for Carer Support Payment.",
      },
    ],
    sourceIds: ["sss-young-carer-grant"],
  },
  {
    slug: "minimum-wage-2027",
    guideImage: true,
    image: {
      src: "/images/editorial/guide-minimum-wage-2027.webp",
      alt: "Payslip and coins illustrating the April 2027 Scotland minimum wage rise",
      caption: "A payslip and coins on a table.",
    },
    title: "Minimum wage 2027: every rate from 1 April",
    seoTitle: `Minimum Wage 2027 Scotland: ${pounds(MINIMUM_WAGE.next.over21, true)} From April`,
    description: `The minimum wage rises to ${pounds(MINIMUM_WAGE.next.over21, true)} an hour on 1 April 2027 for workers 21 and over. Every age rate, the yearly pay and take home pay in Scotland.`,
    standfirst: `A ${Math.round((MINIMUM_WAGE.next.over21 - MINIMUM_WAGE.current.over21) * 100)}p rise for anyone 21 or over, and every other rate up too. Here's what it adds up to over a year, and what actually reaches the bank in Scotland.`,
    date: "2026-10-29",
    checked: "2026-12-31",
    checkedScope: "Minimum wage and proposed Scottish tax bands",
    updated: "2026-12-31",
    category: "money-and-bills",
    tags: ["Minimum wage", "National Living Wage", "Take home pay", "Scottish income tax"],
    readingMinutes: 5,
    quickAnswer: {
      label: "Minimum wage from 1 April 2027, 21 and over",
      value: pounds(MINIMUM_WAGE.next.over21, true),
      unit: "an hour",
      detail: `Up from ${pounds(MINIMUM_WAGE.current.over21, true)}. At 37.5 hours a week that's ${pounds(minimumWageNext.annual, true)} a year before tax, about ${pounds(minimumWageNext.netMonthly)} a month take home in Scotland under the draft 2027/28 bands.`,
      rows: [
        { label: "Age 21 and over", value: pounds(MINIMUM_WAGE.next.over21, true) },
        { label: "Age 18 to 20", value: pounds(MINIMUM_WAGE.next.age18to20, true) },
        { label: "Under 18", value: pounds(MINIMUM_WAGE.next.under18, true) },
        { label: "Apprentice", value: pounds(MINIMUM_WAGE.next.apprentice, true) },
      ],
      asOf: "Rates from 1 April 2027",
      source: MINIMUM_WAGE.source,
      nextStep: { label: "Compare your monthly pay", href: "#compare-pay" },
    },
    toc: [
      { id: "rates", label: "Every rate from 1 April 2027" },
      { id: "yearly", label: "What it adds up to in a year" },
      { id: "take-home", label: "Take home pay in Scotland" },
      { id: "scotland", label: "Does Scotland set its own rate?" },
      { id: "living-wage", label: "Against the real Living Wage" },
      { id: "check", label: "If your pay doesn't go up" },
    ],
    faq: [
      {
        q: "What will the minimum wage be in April 2027?",
        a: `From 1 April 2027 it is ${pounds(MINIMUM_WAGE.next.over21, true)} an hour for workers aged 21 and over, ${pounds(MINIMUM_WAGE.next.age18to20, true)} for ages 18 to 20, ${pounds(MINIMUM_WAGE.next.under18, true)} for under 18s and ${pounds(MINIMUM_WAGE.next.apprentice, true)} for apprentices on the apprentice rate.`,
      },
      {
        q: "How much is the minimum wage going up in 2027?",
        a: `By ${Math.round((MINIMUM_WAGE.next.over21 - MINIMUM_WAGE.current.over21) * 100)}p an hour for workers aged 21 and over, from ${pounds(MINIMUM_WAGE.current.over21, true)} to ${pounds(MINIMUM_WAGE.next.over21, true)}. At 37.5 hours a week that's ${pounds(minimumWageNext.annual - minimumWageNow.annual)} a year more before tax.`,
      },
      {
        q: `How much is ${pounds(MINIMUM_WAGE.next.over21, true)} an hour a year?`,
        a: `At 37.5 hours a week for 52 weeks it's ${pounds(minimumWageNext.annual, true)} before tax. Under the draft Scottish bands for 2027/28 that's about ${pounds(minimumWageNext.net)} a year take home, or ${pounds(minimumWageNext.netMonthly)} a month.`,
      },
      {
        q: "Is the minimum wage different in Scotland?",
        a: "No. The UK Government sets one minimum wage for the whole UK. Scotland sets its own income tax bands, so take home pay on the same wage is slightly different from England.",
      },
    ],
    sourceIds: ["minimum-wage-2027", "minimum-wage-2026", "scottish-tax-2026", "ni-rates-2026", "lpc-remit", "real-living-wage", "pay-work-rights", "nmw-employers"],
  },
  {
    slug: "average-salary-scotland",
    guideImage: true,
    image: {
      src: "/images/editorial/guide-average-salary-scotland.webp",
      alt: "Payslip, coins and calculator illustrating average salary in Scotland",
      caption: "A plain payslip beside coins and a calculator without numbers.",
    },
    title: "Average salary Scotland: what full time workers earn",
    seoTitle: "Average Salary Scotland 2026: Full-Time Pay by Council",
    description: `The average full time salary in Scotland is ${pounds(ASHE_2026.scotland.annual)} a year, the April 2026 median. The weekly and hourly figures, and what workers earn in all 32 councils.`,
    standfirst: `The latest official figures, published on ${ASHE_2026.released}, for Scotland and every council. Plus what the middle salary takes home, and how wide the spread really is.`,
    date: "2026-10-29",
    checked: "2026-12-31",
    checkedScope: "ONS pay by council and private rents",
    updated: "2026-12-31",
    category: "money-and-bills",
    tags: ["Average salary", "Wages", "Earnings", "Edinburgh", "Aberdeen", "Glasgow"],
    readingMinutes: 6,
    quickAnswer: {
      label: "Average full time salary, Scotland",
      value: pounds(ASHE_2026.scotland.annual),
      unit: "a year",
      detail: `The median for full time employees living in Scotland in ${ASHE_2026.period}. Half earn more and half earn less. It works out at ${pounds(ASHE_2026.scotland.weekly, true)} a week before tax.`,
      rows: [
        { label: "Mean, pulled up by top earners", value: pounds(ASHE_2026.scotland.annualMean) },
        { label: "UK", value: pounds(ASHE_2026.uk.annual) },
        { label: "Edinburgh", value: pounds(asheCouncil("city-of-edinburgh").annual ?? 0) },
        { label: "Aberdeen", value: pounds(asheCouncil("aberdeen-city").annual ?? 0) },
        { label: "Glasgow", value: pounds(asheCouncil("glasgow-city").annual ?? 0) },
      ],
      asOf: `${ASHE_2026.period}, provisional`,
      source: ASHE_2026.residenceSource,
    },
    toc: [
      { id: "average-wage", label: "The average wage in Scotland" },
      { id: "councils", label: "Every council" },
      { id: "edinburgh", label: "Average salary in Edinburgh" },
      { id: "aberdeen", label: "Average salary in Aberdeen" },
      { id: "take-home", label: "What it takes home" },
      { id: "spread", label: "The lowest and highest paid" },
      { id: "source", label: "Where the figures come from" },
    ],
    faq: [
      {
        q: "What is the average salary in Scotland?",
        a: `${pounds(ASHE_2026.scotland.annual)} a year for full time employees, the median from the ONS Annual Survey of Hours and Earnings for ${ASHE_2026.period}. The mean, which high earners pull up, is ${pounds(ASHE_2026.scotland.annualMean)}. The 2026 figures are provisional.`,
      },
      {
        q: "What is the average wage in Scotland per hour?",
        a: `${pounds(ASHE_2026.scotland.hourly, true)} an hour for full time employees living in Scotland, leaving out overtime, in ${ASHE_2026.period}. Counting part time jobs as well, the middle hourly wage for jobs in Scotland is ${pounds(SCOTLAND_JOBS_HOURLY.hourlyMedian, true)}.`,
      },
      {
        q: "What is the average salary in Edinburgh?",
        a: `Full time workers living in Edinburgh earn ${pounds(asheCouncil("city-of-edinburgh").annual ?? 0)} a year in the middle, ${ASHE_2026.period}. Full time jobs based in the city pay ${pounds(CITY_PAY["city-of-edinburgh"].jobs.fullTimeAnnual)}, because they include people who travel in.`,
      },
      {
        q: "What is the average salary in Aberdeen?",
        a: `Full time workers living in Aberdeen earn ${pounds(asheCouncil("aberdeen-city").annual ?? 0)} a year in the middle, ${ASHE_2026.period}. Full time jobs based in the city pay ${pounds(CITY_PAY["aberdeen-city"].jobs.fullTimeAnnual)}, the highest of Scotland's four biggest cities.`,
      },
      {
        q: "Is £30,000 a good salary in Scotland?",
        a: `It's below the middle. About 1 in 5 full time workers in Scotland earn less than ${pounds(ASHE_2026.scotland.spread.p20)}, and 1 in 4 earn less than ${pounds(ASHE_2026.scotland.spread.p25)}. So £30,000 sits just above the lowest fifth of full time pay.`,
      },
    ],
    sourceIds: ["ashe-2026-residence", "ashe-2026-workplace", "ashe-uk-2026", "ashe-guide", "scottish-tax-2026", "ni-rates-2026", "ons-pipr-2026-12"],
  },
  {
    slug: "minimum-wage-in-glasgow-scotland",
    guideImage: true,
    image: {
      src: "/images/editorial/guide-minimum-wage-in-glasgow-scotland.webp",
      alt: "Glasgow tenement street and an ordinary worker's lunch bag",
      caption: "Glasgow tenement street and an ordinary worker's lunch bag.",
    },
    title: "Minimum wage in Glasgow Scotland: the legal rate and what local jobs pay",
    seoTitle: "Minimum Wage in Glasgow Scotland 2026: Local Pay",
    description: `The minimum wage in Glasgow is ${pounds(MINIMUM_WAGE.current.over21, true)} an hour, ${pounds(MINIMUM_WAGE.next.over21, true)} from April 2027. What local jobs pay, Glasgow rent, and what's left each month on a full time wage.`,
    standfirst: "The legal rate is the same as anywhere in the UK. What isn't the same is Glasgow's rent, its council tax and what the jobs around you pay.",
    date: "2026-10-29",
    checked: "2026-12-31",
    checkedScope: "Pay rates, earnings, private rents and Council Tax",
    updated: "2026-12-31",
    category: "money-and-bills",
    tags: ["Minimum wage", "Glasgow", "Pay", "Rent", "Council tax"],
    readingMinutes: 6,
    quickAnswer: {
      label: "Minimum wage in Glasgow, 21 and over",
      value: pounds(MINIMUM_WAGE.current.over21, true),
      unit: "an hour",
      detail: `The same legal rate as the rest of the UK, rising to ${pounds(MINIMUM_WAGE.next.over21, true)} on 1 April 2027. Full time, that's about ${pounds(minimumWageNow.netMonthly)} a month take home.`,
      rows: [
        { label: "Age 21 and over", value: `${pounds(MINIMUM_WAGE.current.over21, true)}, then ${pounds(MINIMUM_WAGE.next.over21, true)}` },
        { label: "Age 18 to 20", value: `${pounds(MINIMUM_WAGE.current.age18to20, true)}, then ${pounds(MINIMUM_WAGE.next.age18to20, true)}` },
        { label: `One bedroom rent, ${CITY_PAY["glasgow-city"].rentArea}`, value: `${pounds(CITY_PAY["glasgow-city"].rent.oneBed)} a month` },
        { label: "Left after rent and council tax", value: `${pounds(cityBudget("glasgow-city").left)} a month` },
      ],
      asOf: `Rates from 1 April 2026. Rent for ${PRIVATE_RENTS.month}`,
      source: MINIMUM_WAGE.source,
    },
    toc: [
      { id: "rates", label: "The legal rate in Glasgow" },
      { id: "pay", label: "Full time pay" },
      { id: "local-jobs", label: "What Glasgow jobs pay" },
      { id: "money", label: "After rent and council tax" },
      { id: "living-wage", label: "The real Living Wage gap" },
      { id: "underpaid", label: "If you're underpaid" },
    ],
    faq: [
      {
        q: "Is the minimum wage different in Glasgow?",
        a: `No. The UK Government sets one minimum wage for the whole UK. In Glasgow it's ${pounds(MINIMUM_WAGE.current.over21, true)} an hour for workers aged 21 and over, the same as Edinburgh or London.`,
      },
      {
        q: "How much is the minimum wage a month in Glasgow?",
        a: `Working 37.5 hours a week at ${pounds(MINIMUM_WAGE.current.over21, true)} takes home about ${pounds(minimumWageNow.netMonthly)} a month after Scottish income tax and National Insurance. That's the same anywhere in Scotland.`,
      },
      {
        q: "What do jobs in Glasgow pay?",
        a: `In ${ASHE_2026.period}, 1 in 10 jobs based in Glasgow paid less than ${pounds(CITY_PAY["glasgow-city"].jobs.hourlyP10, true)} an hour and the middle job paid ${pounds(CITY_PAY["glasgow-city"].jobs.hourlyMedian, true)}. The middle full time job paid ${pounds(CITY_PAY["glasgow-city"].jobs.fullTimeAnnual)} a year.`,
      },
      {
        q: "What will the minimum wage be in Glasgow in 2027?",
        a: `${pounds(MINIMUM_WAGE.next.over21, true)} an hour from 1 April 2027 for workers aged 21 and over, the same as the rest of the UK.`,
      },
    ],
    sourceIds: ["minimum-wage-2026", "minimum-wage-2027", "scottish-tax-2026", "ni-rates-2026", "ashe-2026-workplace", "ashe-2026-residence", "ons-pipr-2026-12", "council-tax-scotland", "scottish-water-2026", "council-tax-discounts", "real-living-wage", "pay-work-rights", "nmw-employers"],
  },
  {
    slug: "minimum-wage-in-edinburgh-scotland",
    guideImage: true,
    image: {
      src: "/images/editorial/guide-minimum-wage-in-edinburgh-scotland.webp",
      alt: "Edinburgh street with ordinary shops and a worker's lunch bag",
      caption: "Edinburgh street with ordinary shops and a worker's lunch bag.",
    },
    title: "Minimum wage in Edinburgh Scotland: the legal rate and what local jobs pay",
    seoTitle: "Minimum Wage in Edinburgh Scotland 2026: Local Pay",
    description: `The minimum wage in Edinburgh is ${pounds(MINIMUM_WAGE.current.over21, true)} an hour, the same as the rest of the UK. With rents at ${pounds(CITY_PAY["city-of-edinburgh"].rent.oneBed)} a month, here's what it leaves you.`,
    standfirst: "Same legal rate as Dundee or London. Edinburgh's rents are what make it go less far, and we've done the sums to show by how much.",
    date: "2026-10-29",
    checked: "2026-12-31",
    checkedScope: "Pay rates, earnings, private rents and Council Tax",
    updated: "2026-12-31",
    category: "money-and-bills",
    tags: ["Minimum wage", "Edinburgh", "Pay", "Rent", "Council tax"],
    readingMinutes: 6,
    quickAnswer: {
      label: "Minimum wage in Edinburgh, 21 and over",
      value: pounds(MINIMUM_WAGE.current.over21, true),
      unit: "an hour",
      detail: `The UK wide legal rate, rising to ${pounds(MINIMUM_WAGE.next.over21, true)} on 1 April 2027. Edinburgh rents take ${Math.round(cityBudget("city-of-edinburgh").rentShare * 100)}% of full time take home pay.`,
      rows: [
        { label: "Age 21 and over", value: `${pounds(MINIMUM_WAGE.current.over21, true)}, then ${pounds(MINIMUM_WAGE.next.over21, true)}` },
        { label: "Age 18 to 20", value: `${pounds(MINIMUM_WAGE.current.age18to20, true)}, then ${pounds(MINIMUM_WAGE.next.age18to20, true)}` },
        { label: `One bedroom rent, ${CITY_PAY["city-of-edinburgh"].rentArea}`, value: `${pounds(CITY_PAY["city-of-edinburgh"].rent.oneBed)} a month` },
        { label: "Left after rent and council tax", value: `${pounds(cityBudget("city-of-edinburgh").left)} a month` },
      ],
      asOf: `Rates from 1 April 2026. Rent for ${PRIVATE_RENTS.month}`,
      source: MINIMUM_WAGE.source,
    },
    toc: [
      { id: "rates", label: "The legal rate in Edinburgh" },
      { id: "rent", label: "Rent against a minimum wage" },
      { id: "money", label: "After rent and council tax" },
      { id: "pay", label: "Full time take home pay" },
      { id: "local-jobs", label: "What Edinburgh jobs pay" },
      { id: "living-wage", label: "The real Living Wage gap" },
      { id: "underpaid", label: "If you're underpaid" },
    ],
    faq: [
      {
        q: "Is the minimum wage higher in Edinburgh?",
        a: `No. The legal minimum is the same across the UK: ${pounds(MINIMUM_WAGE.current.over21, true)} an hour for workers aged 21 and over, rising to ${pounds(MINIMUM_WAGE.next.over21, true)} on 1 April 2027.`,
      },
      {
        q: "How much of a minimum wage goes on rent in Edinburgh?",
        a: `The average one bedroom rent in the Lothian area was ${pounds(CITY_PAY["city-of-edinburgh"].rent.oneBed)} a month in ${PRIVATE_RENTS.month}. That's ${Math.round(cityBudget("city-of-edinburgh").rentShare * 100)}% of the ${pounds(minimumWageNow.netMonthly)} a full time minimum wage takes home.`,
      },
      {
        q: "What do jobs in Edinburgh pay?",
        a: `In ${ASHE_2026.period}, 1 in 10 jobs based in Edinburgh paid less than ${pounds(CITY_PAY["city-of-edinburgh"].jobs.hourlyP10, true)} an hour and the middle job paid ${pounds(CITY_PAY["city-of-edinburgh"].jobs.hourlyMedian, true)}. The middle full time job paid ${pounds(CITY_PAY["city-of-edinburgh"].jobs.fullTimeAnnual)} a year.`,
      },
      {
        q: "What will the minimum wage be in Edinburgh in 2027?",
        a: `${pounds(MINIMUM_WAGE.next.over21, true)} an hour from 1 April 2027 for workers aged 21 and over, the same as everywhere else in the UK.`,
      },
    ],
    sourceIds: ["minimum-wage-2026", "minimum-wage-2027", "scottish-tax-2026", "ni-rates-2026", "ons-pipr-2026-12", "ashe-2026-workplace", "ashe-2026-residence", "council-tax-scotland", "scottish-water-2026", "council-tax-discounts", "nmw-what-counts-as-pay", "real-living-wage", "pay-work-rights"],
  },
  {
    slug: "minimum-wage-aberdeen",
    guideImage: true,
    image: {
      src: "/images/editorial/guide-minimum-wage-aberdeen.webp",
      alt: "Aberdeen granite street with ordinary shops and a worker's lunch bag",
      caption: "Aberdeen granite street with ordinary shops and a worker's lunch bag.",
    },
    title: "Minimum wage Aberdeen: the legal rate and what local jobs pay",
    seoTitle: "Minimum Wage Aberdeen 2026: Rates and Local Pay",
    description: `The minimum wage in Aberdeen is ${pounds(MINIMUM_WAGE.current.over21, true)} an hour, ${pounds(MINIMUM_WAGE.next.over21, true)} from April 2027. Aberdeen jobs pay more and rent costs less: here's what's left each month.`,
    standfirst: "The legal rate is the UK rate. But Aberdeen pairs better paid jobs than Glasgow, Edinburgh or Dundee with rents well below Edinburgh or Glasgow.",
    date: "2026-10-29",
    checked: "2026-12-31",
    checkedScope: "Pay rates, earnings, private rents and Council Tax",
    updated: "2026-12-31",
    category: "money-and-bills",
    tags: ["Minimum wage", "Aberdeen", "Pay", "Rent", "Council tax"],
    readingMinutes: 6,
    quickAnswer: {
      label: "Minimum wage in Aberdeen, 21 and over",
      value: pounds(MINIMUM_WAGE.current.over21, true),
      unit: "an hour",
      detail: `The same legal rate as the rest of the UK, rising to ${pounds(MINIMUM_WAGE.next.over21, true)} on 1 April 2027. The middle job in Aberdeen pays ${pounds(CITY_PAY["aberdeen-city"].jobs.hourlyMedian, true)} an hour.`,
      rows: [
        { label: "Age 21 and over", value: `${pounds(MINIMUM_WAGE.current.over21, true)}, then ${pounds(MINIMUM_WAGE.next.over21, true)}` },
        { label: "Age 18 to 20", value: `${pounds(MINIMUM_WAGE.current.age18to20, true)}, then ${pounds(MINIMUM_WAGE.next.age18to20, true)}` },
        { label: `One bedroom rent, ${CITY_PAY["aberdeen-city"].rentArea}`, value: `${pounds(CITY_PAY["aberdeen-city"].rent.oneBed)} a month` },
        { label: "Left after rent and council tax", value: `${pounds(cityBudget("aberdeen-city").left)} a month` },
      ],
      asOf: `Rates from 1 April 2026. Rent for ${PRIVATE_RENTS.month}`,
      source: MINIMUM_WAGE.source,
    },
    toc: [
      { id: "rates", label: "The legal rate in Aberdeen" },
      { id: "local-jobs", label: "What Aberdeen jobs pay" },
      { id: "rent", label: "Rent on a minimum wage" },
      { id: "money", label: "Council tax and what's left" },
      { id: "pay", label: "Full time take home pay" },
      { id: "living-wage", label: "The real Living Wage gap" },
      { id: "underpaid", label: "If you're underpaid" },
    ],
    faq: [
      {
        q: "Is the minimum wage different in Aberdeen?",
        a: `No. It's ${pounds(MINIMUM_WAGE.current.over21, true)} an hour for workers aged 21 and over, the same everywhere in the UK. The UK Government sets it each year on advice from the Low Pay Commission.`,
      },
      {
        q: "What do jobs in Aberdeen pay?",
        a: `In ${ASHE_2026.period}, the middle job based in Aberdeen paid ${pounds(CITY_PAY["aberdeen-city"].jobs.hourlyMedian, true)} an hour, and only 1 in 10 paid less than ${pounds(CITY_PAY["aberdeen-city"].jobs.hourlyP10, true)}. The middle full time job paid ${pounds(CITY_PAY["aberdeen-city"].jobs.fullTimeAnnual)} a year.`,
      },
      {
        q: "How much is left on minimum wage in Aberdeen after rent?",
        a: `About ${pounds(cityBudget("aberdeen-city").left)} a month, working full time at ${pounds(MINIMUM_WAGE.current.over21, true)}, after an average one bedroom rent of ${pounds(CITY_PAY["aberdeen-city"].rent.oneBed)} and a Band A council tax and water bill.`,
      },
      {
        q: "What will the minimum wage be in Aberdeen in 2027?",
        a: `${pounds(MINIMUM_WAGE.next.over21, true)} an hour from 1 April 2027 for workers aged 21 and over.`,
      },
    ],
    sourceIds: ["minimum-wage-2026", "minimum-wage-2027", "scottish-tax-2026", "ni-rates-2026", "ashe-2026-workplace", "ashe-2026-residence", "ons-pipr-2026-12", "council-tax-scotland", "scottish-water-2026", "council-tax-discounts", "lpc-remit", "real-living-wage", "pay-work-rights", "nmw-employers"],
  },
  {
    slug: "minimum-wage-dundee",
    guideImage: true,
    image: {
      src: "/images/editorial/guide-minimum-wage-dundee.webp",
      alt: "Dundee city street with ordinary shops and a worker's lunch bag",
      caption: "Dundee city street with ordinary shops and a worker's lunch bag.",
    },
    title: "Minimum wage Dundee: the legal rate and what local jobs pay",
    seoTitle: "Minimum Wage Dundee 2026: Rates and Local Pay",
    description: `The minimum wage in Dundee is ${pounds(MINIMUM_WAGE.current.over21, true)} an hour, ${pounds(MINIMUM_WAGE.next.over21, true)} from April 2027. Rent is the lowest of Scotland's four biggest cities, so the wage goes further.`,
    standfirst: "Full time jobs in Dundee pay a little less than in Glasgow, Edinburgh or Aberdeen. Its rents are lower still, and on the legal minimum that leaves more in your pocket.",
    date: "2026-10-29",
    checked: "2026-12-31",
    checkedScope: "Pay rates, earnings, private rents and Council Tax",
    updated: "2026-12-31",
    category: "money-and-bills",
    tags: ["Minimum wage", "Dundee", "Pay", "Rent", "Council tax"],
    readingMinutes: 6,
    quickAnswer: {
      label: "Minimum wage in Dundee, 21 and over",
      value: pounds(MINIMUM_WAGE.current.over21, true),
      unit: "an hour",
      detail: `The same legal rate as the rest of the UK, rising to ${pounds(MINIMUM_WAGE.next.over21, true)} on 1 April 2027. Working full time, that's about ${pounds(minimumWageNow.netMonthly)} a month take home.`,
      rows: [
        { label: "Age 21 and over", value: `${pounds(MINIMUM_WAGE.current.over21, true)}, then ${pounds(MINIMUM_WAGE.next.over21, true)}` },
        { label: "Age 18 to 20", value: `${pounds(MINIMUM_WAGE.current.age18to20, true)}, then ${pounds(MINIMUM_WAGE.next.age18to20, true)}` },
        { label: `One bedroom rent, ${CITY_PAY["dundee-city"].rentArea}`, value: `${pounds(CITY_PAY["dundee-city"].rent.oneBed)} a month` },
        { label: "Left after rent and council tax", value: `${pounds(cityBudget("dundee-city").left)} a month` },
      ],
      asOf: `Rates from 1 April 2026. Rent for ${PRIVATE_RENTS.month}`,
      source: MINIMUM_WAGE.source,
    },
    toc: [
      { id: "rates", label: "The legal rate in Dundee" },
      { id: "money", label: "After rent and council tax" },
      { id: "council-tax", label: "Dundee council tax" },
      { id: "local-jobs", label: "What Dundee jobs pay" },
      { id: "pay", label: "Full time take home pay" },
      { id: "living-wage", label: "The real Living Wage gap" },
      { id: "underpaid", label: "If you're underpaid" },
    ],
    faq: [
      {
        q: "Is the minimum wage different in Dundee?",
        a: `No. The UK Government sets one rate for the whole UK. In Dundee it's ${pounds(MINIMUM_WAGE.current.over21, true)} an hour for workers aged 21 and over.`,
      },
      {
        q: "How much is left on minimum wage in Dundee after rent?",
        a: `About ${pounds(cityBudget("dundee-city").left)} a month, working full time at ${pounds(MINIMUM_WAGE.current.over21, true)}, after an average one bedroom rent of ${pounds(CITY_PAY["dundee-city"].rent.oneBed)} and a Band A council tax and water bill. That's more than in Glasgow, Edinburgh or Aberdeen.`,
      },
      {
        q: "How much did Dundee council tax go up?",
        a: `Dundee City Council raised council tax by ${cityBudget("dundee-city").councilTaxRisePct.toFixed(1)}% for 2026/27. A Band A bill with water and waste water is ${pounds(cityBudget("dundee-city").councilTaxAnnual, true)} a year.`,
      },
      {
        q: "What do jobs in Dundee pay?",
        a: `In ${ASHE_2026.period}, 1 in 10 jobs based in Dundee paid less than ${pounds(CITY_PAY["dundee-city"].jobs.hourlyP10, true)} an hour and the middle job paid ${pounds(CITY_PAY["dundee-city"].jobs.hourlyMedian, true)}. The middle full time job paid ${pounds(CITY_PAY["dundee-city"].jobs.fullTimeAnnual)} a year.`,
      },
    ],
    sourceIds: ["minimum-wage-2026", "minimum-wage-2027", "scottish-tax-2026", "ni-rates-2026", "ons-pipr-2026-12", "council-tax-scotland", "scottish-water-2026", "council-tax-discounts", "council-tax-reduction-2026", "ashe-2026-workplace", "ashe-2026-residence", "real-living-wage", "pay-work-rights"],
  },
  {
    slug: "check-council-tax-band",
    guideImage: true,
    image: {
      src: "/images/editorial/guide-check-council-tax-band.webp",
      alt: "A Scottish residential street with sandstone tenements and stone terraced houses in clear morning light",
      caption: "Council tax bands vary by street and property type across Scotland.",
    },
    title: "Check council tax band: find your band in Scotland",
    seoTitle: "Check Council Tax Band Scotland: Find Your Band Free",
    description: `Check your council tax band free on the Scottish Assessors site by postcode. Band A means a 1991 value ${bandValueLabel("A").toLowerCase()}. What each band means and how to appeal.`,
    standfirst:
      "Your band is on a public list anyone can search. Here's how to find it in a minute, what the letter means, and when you can ask for it to change.",
    date: "2026-10-29",
    checked: "2026-12-31",
    checkedScope: "Council Tax and water charges",
    category: "money-and-bills",
    tags: ["Council tax bands", "Council tax", "Scottish Assessors", "Council tax appeals"],
    readingMinutes: 5,
    quickAnswer: {
      label: "Check council tax band in Scotland",
      value: "Free",
      unit: "on saa.gov.uk, by postcode",
      detail:
        "Search your postcode or address on the Scottish Assessors Association website and pick your home. Your band is also printed on your council tax bill.",
      rows: [
        { label: "Band A, value on 1 April 1991", value: bandValueLabel("A") },
        { label: "Band D, value on 1 April 1991", value: bandValueLabel("D") },
        { label: "Band H, value on 1 April 1991", value: bandValueLabel("H") },
        { label: "Time a new owner has to appeal", value: `${BAND_PROPOSALS.newOwnerMonths} months` },
      ],
      asOf: "Bands A to H, based on values at 1 April 1991",
      source: LOTHIAN_VJB_SOURCE,
    },
    toc: [
      { id: "find", label: "Find your band" },
      { id: "check-my-band", label: "Check it against your bill" },
      { id: "bands", label: "What the bands mean" },
      { id: "appeal", label: "How to appeal" },
      { id: "council-tax-check", label: "Check your whole bill" },
    ],
    faq: [
      {
        q: "How to find out your council tax band in Scotland?",
        a: "Search your postcode or address on the Scottish Assessors Association website, saa.gov.uk, and pick your home from the list. It's free. Your band is also printed on your council tax bill.",
      },
      {
        q: "Who decides my council tax band?",
        a: "The local Assessor, who is independent of the council. The council only sets the price of each band.",
      },
      {
        q: `Can I appeal my council tax band after ${BAND_PROPOSALS.newOwnerMonths} months?`,
        a: "Only in certain cases, for example if the home has lost value because part of it was knocked down, the area around it physically changed, or it was adapted for a disabled person. A fall in house prices doesn't count.",
      },
      {
        q: "Do I keep paying council tax while I appeal my band?",
        a: "Yes. Keep paying as normal until the Assessor makes a decision.",
      },
      {
        q: "Why is my council tax band based on 1991?",
        a: "Council tax started in Scotland on 1 April 1993, and homes were banded on what they would have sold for on 1 April 1991. Bands A to H still use those values.",
      },
    ],
    sourceIds: [
      "lothian-vjb-council-tax",
      "lanarkshire-vjb-proposals",
      "grampian-assessor-appeals",
      "west-lothian-council-tax-bands",
      "moray-valuation-bands",
      "council-tax-scotland",
    ],
  },
  {
    slug: "council-tax-reduction-scotland",
    guideImage: true,
    image: {
      src: "/images/editorial/guide-council-tax-reduction-scotland.webp",
      alt: "Scottish home and household bills illustrating Council Tax Reduction Scotland",
      caption: "A modest Scottish home and household bills.",
    },
    title: "Council tax reduction Scotland: who qualifies and how much",
    seoTitle: "Council Tax Reduction Scotland: Who Qualifies & Apply",
    description: `Council Tax Reduction takes up to ${COUNCIL_TAX_REDUCTION.maxPercent}% off council tax if your income is low and savings are ${pounds(COUNCIL_TAX_REDUCTION.savingsLimit)} or less. Who qualifies, how much and how to apply.`,
    standfirst:
      "Help from your council when money is tight, whether you work, rent, own or claim Universal Credit. Who gets it, how it's worked out, and how to claim in Edinburgh, South Lanarkshire and North Lanarkshire.",
    date: "2026-10-29",
    checked: "2026-12-31",
    checkedScope: "Council Tax review time limits",
    category: "money-and-bills",
    tags: ["Council Tax Reduction", "Council tax", "Universal Credit", "Low income"],
    readingMinutes: 7,
    quickAnswer: {
      label: "Council Tax Reduction Scotland",
      value: `Up to ${COUNCIL_TAX_REDUCTION.maxPercent}%`,
      unit: "off your council tax",
      detail: `For households on a low income, in work or not, including people on Universal Credit. You claim it from your council. Savings over ${pounds(COUNCIL_TAX_REDUCTION.savingsLimit)} rule you out unless you get Guarantee Credit.`,
      rows: [
        { label: "Savings limit", value: pounds(COUNCIL_TAX_REDUCTION.savingsLimit) },
        { label: "Income above what you need", value: `You pay ${COUNCIL_TAX_REDUCTION.taperPercent}% of the difference` },
        { label: "Water charges", value: `Up to ${WATER_CHARGES_REDUCTION.maxPercent}% off, applied for you` },
        { label: "Second adult rebate", value: `${SECOND_ADULT_REBATE.middleIncomePercent}% to ${SECOND_ADULT_REBATE.onBenefitsPercent}% off` },
      ],
      asOf: "2026/27 rules for working age households",
      source: COUNCIL_TAX_REDUCTION.source,
    },
    toc: [
      { id: "who-qualifies", label: "Who qualifies" },
      { id: "how-much", label: "How much you can get" },
      { id: "universal-credit", label: "Universal Credit" },
      { id: "second-adult", label: "The second adult rule" },
      { id: "apply", label: "How to apply" },
      { id: "edinburgh", label: "Edinburgh" },
      { id: "south-lanarkshire", label: "South Lanarkshire" },
      { id: "north-lanarkshire", label: "North Lanarkshire" },
      { id: "other-help", label: "Other help with the bill" },
    ],
    faq: [
      {
        q: "Can I get Council Tax Reduction if I work?",
        a: `Yes. It depends on your income, not on whether you work. If your income is above what the rules say you need, you pay ${COUNCIL_TAX_REDUCTION.taperPercent}% of the difference towards council tax and the reduction covers the rest.`,
      },
      {
        q: "Do I get Council Tax Reduction automatically with Universal Credit?",
        a: "No. It's a separate claim to your council. The DWP may pass on your details if you asked for it when you claimed Universal Credit, but send your own application to be safe.",
      },
      {
        q: "Does Council Tax Reduction cover water charges?",
        a: `No. But anyone who gets it can get up to ${WATER_CHARGES_REDUCTION.maxPercent}% off water and waste water through the Water Charges Reduction Scheme. The council applies it for you.`,
      },
      {
        q: "What is the savings limit for Council Tax Reduction?",
        a: `${pounds(COUNCIL_TAX_REDUCTION.savingsLimit)}. Savings above that rule you out, unless you or your partner get the Guarantee Credit part of Pension Credit.`,
      },
    ],
    sourceIds: [
      "ctr-regulations-2021",
      "ctr-second-adult-2026",
      "spice-ctr-universal-credit",
      "edinburgh-ctr",
      "south-lanarkshire-ctr",
      "south-lanarkshire-second-adult",
      "north-lanarkshire-ctr",
      "north-lanarkshire-ctr-review",
      "scottish-water-charges-2026",
      "council-tax-scotland",
    ],
  },
  {
    slug: "single-person-discount-council-tax-scotland",
    guideImage: true,
    image: {
      src: "/images/editorial/guide-single-person-discount-council-tax-scotland.webp",
      alt: "Single mug and bill illustrating the 25% single person council tax discount",
      caption: "One cup and a plain household bill on a kitchen table.",
    },
    title: "Single person discount council tax Scotland: how to claim 25% off",
    seoTitle: "Single Person Discount Council Tax Scotland: 25% Off",
    description: `Live alone? You get ${SINGLE_PERSON_DISCOUNT.percent}% off council tax and water. That's ${pounds((bandFor("glasgow-city", "D").total * SINGLE_PERSON_DISCOUNT.percent) / 100)} a year on a Band D home in Glasgow. Who counts as an adult and how to claim.`,
    standfirst:
      "A quarter off the whole bill, water included, if you're the only adult who counts. Who's disregarded, how to claim, and what to do when someone moves in.",
    date: "2026-10-29",
    checked: "2026-12-31",
    checkedScope: "Council Tax and water charges",
    category: "money-and-bills",
    tags: ["Single person discount", "Council tax discounts", "Council tax", "Living alone"],
    readingMinutes: 5,
    quickAnswer: {
      label: "Single person discount council tax Scotland",
      value: `${SINGLE_PERSON_DISCOUNT.percent}%`,
      unit: "off your whole bill",
      detail: `If you're the only adult in your home, or the only one who isn't disregarded, your council takes ${SINGLE_PERSON_DISCOUNT.percent}% off council tax, water and waste water. Income doesn't matter. You have to apply.`,
      rows: [
        ...["glasgow-city", "city-of-edinburgh", "aberdeen-city"].map((slug) => ({
          label: `Band D, ${COUNCIL_SEARCH_NAMES[slug]}`,
          value: `${pounds((bandFor(slug, "D").total * SINGLE_PERSON_DISCOUNT.percent) / 100)} a year off`,
        })),
        { label: "If another adult moves in", value: `Tell the council within ${SINGLE_PERSON_DISCOUNT.notifyDays} days` },
      ],
      asOf: "2026/27 bills, water included",
      source: SINGLE_PERSON_DISCOUNT.source,
    },
    toc: [
      { id: "worth", label: "What it's worth" },
      { id: "who-counts", label: "Who counts as an adult" },
      { id: "apply", label: "How to claim" },
      { id: "moves-in", label: "If someone moves in" },
      { id: "other-discounts", label: "Other discounts" },
    ],
    faq: [
      {
        q: "Does the single person discount apply to water charges?",
        a: `Yes. In Scotland the ${SINGLE_PERSON_DISCOUNT.percent}% comes off the water and waste water charges as well as the council tax.`,
      },
      {
        q: "Who counts as an adult for council tax?",
        a: "Anyone aged 18 or over, except people who are disregarded, such as full time students, some apprentices, some carers, and people living permanently in a care home or in prison.",
      },
      {
        q: "What happens to my single person discount if someone moves in?",
        a: `It stops from the day another adult who isn't disregarded moves in. Tell the council in writing within ${SINGLE_PERSON_DISCOUNT.notifyDays} days, or it can charge a ${pounds(SINGLE_PERSON_DISCOUNT.penalty)} penalty.`,
      },
      {
        q: "Can I get the single person discount and Council Tax Reduction?",
        a: "Yes. The discount comes off first, then Council Tax Reduction is worked out on what's left.",
      },
    ],
    sourceIds: [
      "edinburgh-single-occupancy-discount",
      "edinburgh-council-tax-discounts",
      "south-lanarkshire-council-tax-discounts",
      "south-lanarkshire-spd-review",
      "spice-ctr-universal-credit",
      "lgfa-1992-discounts",
      "ct-administration-regs-1992",
      "lgfa-1992-penalties",
      "ctr-regulations-2021",
      "council-tax-scotland",
      "scottish-water-2026",
    ],
  },
  {
    slug: "water-rates-scotland",
    guideImage: true,
    image: {
      src: "/images/editorial/guide-water-rates-scotland.webp",
      alt: "A water tap and a clear glass of water in a Scottish home",
      caption: "A water tap and a clear glass of water in a Scottish home.",
    },
    title: "Water rates Scotland: what every band pays in 2026/27",
    seoTitle: "Water Rates Scotland 2026/27: Charges by Council Tax Band",
    description: `Water rates in Scotland for 2026/27 run from ${pounds(waterCharges2026.A.water + waterCharges2026.A.wasteWater, true)} a year at Band A to ${pounds(waterCharges2026.H.water + waterCharges2026.H.wasteWater, true)} at Band H, paid with council tax. Every band and this year's rise.`,
    standfirst:
      "There's no separate water bill in Scotland. Scottish Water's charge comes on your council tax bill, set by your band and the same in every council.",
    date: "2026-10-29",
    checked: "2026-12-31",
    checkedScope: "Water and waste water charges",
    category: "money-and-bills",
    tags: ["Water rates", "Scottish Water", "Council tax", "Water charges"],
    readingMinutes: 5,
    quickAnswer: {
      label: "Water rates Scotland 2026/27",
      value: pounds(waterCharges2026.D.water + waterCharges2026.D.wasteWater, true),
      unit: "a year at Band D",
      detail:
        "Scottish Water's charge for water and waste water, collected on your council tax bill. It depends on your band and is the same in every council.",
      rows: BAND_LETTERS.map((band) => ({
        label: `Band ${band}`,
        value: `${pounds(waterCharges2026[band].water + waterCharges2026[band].wasteWater, true)} a year`,
      })),
      asOf: "1 April 2026 to 31 March 2027",
      source: SCOTTISH_WATER.source,
    },
    toc: [
      { id: "charges", label: "Charges by band" },
      { id: "same-everywhere", label: "Same in every council" },
      { id: "rise", label: "This year's rise" },
      { id: "help", label: "Help with water charges" },
      { id: "not-connected", label: "Not on mains or sewers" },
      { id: "meters", label: "Water meters" },
    ],
    faq: [
      {
        q: "Do you pay water rates in Scotland?",
        a: "Most homes do. Scottish Water's water and waste water charges are added to your council tax bill and collected by your council. There's no separate bill unless you have a water meter.",
      },
      {
        q: "Are water rates included in council tax in Scotland?",
        a: "They're on the same bill, but they're a separate charge. Your council collects them for Scottish Water, and the amount depends on your council tax band.",
      },
      {
        q: "How much are water rates in Scotland a month?",
        a: `At Band D, ${pounds((waterCharges2026.D.water + waterCharges2026.D.wasteWater) / 12, true)} a month spread over 12 months. Band A is ${pounds((waterCharges2026.A.water + waterCharges2026.A.wasteWater) / 12, true)} a month.`,
      },
      {
        q: "Do students pay water rates in Scotland?",
        a: "Full time students don't pay water charges, so a home where everyone is a full time student pays none.",
      },
      {
        q: "Do I pay water rates if I get Council Tax Reduction?",
        a: `Yes. Council Tax Reduction doesn't cover water, but you can get up to ${WATER_CHARGES_REDUCTION.maxPercent}% off through the Water Charges Reduction Scheme. Your council applies it for you.`,
      },
    ],
    sourceIds: [
      "scottish-water-2026",
      "scottish-water-2025",
      "scottish-water-charges-2026",
      "scottish-water-unmetered-faqs",
      "edinburgh-single-occupancy-discount",
      "council-tax-scotland",
    ],
  },
  {
    slug: "modern-studies",
    guideImage: true,
    image: {
      src: "/images/editorial/guide-modern-studies.webp",
      alt: "Open textbook and pencil beside a Scottish Parliament exterior silhouette",
      caption: "Open textbook and pencil beside a Scottish Parliament exterior silhouette.",
    },
    title: "Modern studies: free resources for pupils and teachers",
    seoTitle: "Modern Studies Scotland: Free Revision & Real Data",
    description: `Free Modern Studies resources: N5 is ${N5_MODERN_STUDIES.totalMarks} marks, Higher ${HIGHER_MODERN_STUDIES.totalMarks}, Advanced Higher ${ADVANCED_HIGHER_MODERN_STUDIES.totalMarks}. Course guides, past paper help and real Scottish data.`,
    standfirst:
      "Course facts from the people who set the exams, and up to date Scottish figures you can drop into an answer. All free, all sourced.",
    date: "2026-10-29",
    checked: "2026-10-29",
    category: "poverty-explained",
    tags: ["Modern Studies", "National 5", "Higher", "Advanced Higher", "Revision", "Teachers"],
    readingMinutes: 5,
    quickAnswer: {
      label: "Modern Studies in Scotland",
      value: "3",
      unit: "areas of study: democracy, social issues and international issues",
      detail: `Qualifications Scotland, which replaced SQA on ${QS_REPLACED_SQA}, sets and marks the exams. Every level combines an exam with coursework.`,
      rows: [
        { label: "National 5", value: `${N5_MODERN_STUDIES.totalMarks} marks: ${N5_MODERN_STUDIES.paper.marks} exam, ${N5_MODERN_STUDIES.assignment.marks} assignment` },
        { label: "Higher", value: `${HIGHER_MODERN_STUDIES.totalMarks} marks: two papers worth ${HIGHER_MODERN_STUDIES.paper1.marks + HIGHER_MODERN_STUDIES.paper2.marks}, assignment ${HIGHER_MODERN_STUDIES.assignment.marks}` },
        { label: "Advanced Higher", value: `${ADVANCED_HIGHER_MODERN_STUDIES.totalMarks} marks: ${ADVANCED_HIGHER_MODERN_STUDIES.paper.marks} exam, ${ADVANCED_HIGHER_MODERN_STUDIES.dissertation.marks} dissertation` },
        { label: "Exams in 2027", value: MODERN_STUDIES_EXAMS_2027.date },
      ],
      asOf: "Course specifications checked 29 October 2026",
      source: QS_SOURCE,
    },
    toc: [
      { id: "what", label: "What modern studies is" },
      { id: "levels", label: "The courses, level by level" },
      { id: "resources", label: "Resources on this site" },
      { id: "revision", label: "Revision with real data" },
      { id: "teachers", label: "For teachers" },
      { id: "official", label: "Official links" },
    ],
    faq: [
      {
        q: "What is modern studies?",
        a: "A Scottish school subject about politics, society and international issues. At National 5 and Higher it has three areas of study: democracy in Scotland and the UK, social issues in the UK, and international issues.",
      },
      {
        q: "Is SQA now called Qualifications Scotland?",
        a: `Yes. Qualifications Scotland replaced SQA on ${QS_REPLACED_SQA}. Course documents and past papers are still on sqa.org.uk while its new website is built, and Qualifications Scotland says they remain current.`,
      },
      {
        q: "When is the modern studies exam in 2027?",
        a: `Every Modern Studies exam is on ${MODERN_STUDIES_EXAMS_2027.date}. National 5 is ${MODERN_STUDIES_EXAMS_2027.n5}. Higher Paper 1 is ${MODERN_STUDIES_EXAMS_2027.higherPaper1} and Paper 2 ${MODERN_STUDIES_EXAMS_2027.higherPaper2}. Advanced Higher is ${MODERN_STUDIES_EXAMS_2027.advancedHigher}.`,
      },
      {
        q: "What are the best free modern studies resources?",
        a: "The official course pages and past papers from Qualifications Scotland, BBC Bitesize for notes, and up to date Scottish statistics for examples. This site links each part of the course to official figures on poverty, crime, councils and MSPs.",
      },
      {
        q: "How should I start modern studies revision?",
        a: "Learn how your course is marked, then learn a few recent, accurate Scottish examples for each topic, then practise past paper questions on time and mark them with the marking instructions.",
      },
    ],
    sourceIds: [
      "qs-modern-studies-subject",
      "qs-n5-modern-studies-spec",
      "qs-higher-modern-studies-spec",
      "qs-ah-modern-studies-spec",
      "qs-exam-timetable-2027",
      "qs-higher-modern-studies-report-2026",
      "sg-poverty-2026",
      "sp-open-data-msps",
      "audit-scotland-council-budgets-2026-27",
      "recorded-crime-2025-26-dishonesty",
    ],
  },
  {
    slug: "national-5-modern-studies",
    guideImage: true,
    image: {
      src: "/images/editorial/guide-national-5-modern-studies.webp",
      alt: "School exercise books, pencil and an abstract Scottish Parliament silhouette",
      caption: "School exercise books, pencil and an abstract Scottish Parliament silhouette.",
    },
    title: "National 5 modern studies: the course in plain English",
    seoTitle: "National 5 Modern Studies: Guide, Notes & Real Data",
    description: `National 5 Modern Studies is ${N5_MODERN_STUDIES.totalMarks} marks: an ${N5_MODERN_STUDIES.paper.marks} mark exam and a ${N5_MODERN_STUDIES.assignment.marks} mark assignment. The course in plain English, revision notes and model answers.`,
    standfirst:
      "What is in the exam, how the assignment is marked, and revision notes built on real Scottish figures you can quote.",
    date: "2026-10-29",
    checked: "2026-10-29",
    category: "poverty-explained",
    tags: ["Modern Studies", "National 5", "Revision", "Model answers"],
    readingMinutes: 8,
    quickAnswer: {
      label: "National 5 Modern Studies marks",
      value: `${N5_MODERN_STUDIES.totalMarks}`,
      unit: "marks in total",
      detail: `An exam worth ${N5_MODERN_STUDIES.paper.marks} marks, lasting ${N5_MODERN_STUDIES.paper.duration}, and an assignment worth ${N5_MODERN_STUDIES.assignment.marks}, written up in ${N5_MODERN_STUDIES.assignment.duration}. The exam is ${N5_MODERN_STUDIES.paper.sharePct}% of your grade.`,
      rows: [
        { label: "Exam", value: `${N5_MODERN_STUDIES.paper.marks} marks, ${N5_MODERN_STUDIES.paper.duration}` },
        { label: "Assignment", value: `${N5_MODERN_STUDIES.assignment.marks} marks, ${N5_MODERN_STUDIES.assignment.duration} to write up` },
        { label: `Grade A in ${N5_MODERN_STUDIES.results.year}`, value: `${N5_MODERN_STUDIES.results.a} out of ${N5_MODERN_STUDIES.totalMarks}` },
        { label: "Exam in 2027", value: `${MODERN_STUDIES_EXAMS_2027.date}, ${MODERN_STUDIES_EXAMS_2027.n5}` },
      ],
      asOf: `Course specification ${N5_MODERN_STUDIES.specVersion}`,
      source: N5_MODERN_STUDIES.source,
      nextStep: { label: "Download Nat 5 past papers", href: "/nat-5-modern-studies-past-papers" },
    },
    toc: [
      { id: "course", label: "How it is assessed" },
      { id: "exam", label: "What is in the exam" },
      { id: "assignment", label: "The assignment" },
      { id: "notes", label: "Revision notes" },
      { id: "model-answers", label: "Model answers" },
      { id: "dates", label: "Exam date and results" },
    ],
    faq: [
      {
        q: "How long is the National 5 Modern Studies exam?",
        a: `${N5_MODERN_STUDIES.paper.duration}, for ${N5_MODERN_STUDIES.paper.marks} marks. It has three sections, democracy, social issues and international issues, and you answer one option in each.`,
      },
      {
        q: "How many marks is the N5 Modern Studies assignment worth?",
        a: `${N5_MODERN_STUDIES.assignment.marks} marks out of ${N5_MODERN_STUDIES.totalMarks}. You research a topic of your choice, then write it up in ${N5_MODERN_STUDIES.assignment.duration} using only your research sheet, which is two single sided sheets of A4.`,
      },
      {
        q: "What topics are in National 5 Modern Studies?",
        a: "Democracy in Scotland or the UK; social inequality or crime and the law; and a world power or a world issue. Your school chooses the options.",
      },
      {
        q: "Where can I find national 5 modern studies revision notes?",
        a: "BBC Bitesize has free notes for every topic. This guide adds revision notes built on up to date Scottish figures for democracy, social inequality and crime, which you can quote as recent examples.",
      },
      {
        q: "Are there national 5 modern studies model answers?",
        a: "The marking instructions published with every past paper show what earns marks. This guide also has two example answers, a 4 mark describe and a 6 mark explain, written to show the shape markers look for.",
      },
    ],
    sourceIds: [
      "qs-n5-modern-studies-spec",
      "qs-n5-modern-studies-sqp",
      "qs-n5-modern-studies-cat",
      "qs-n5-modern-studies-report-2025",
      "qs-exam-timetable-2027",
      "sp-open-data-msps",
      "scottish-parliament-devolved-powers",
      "sg-poverty-2026",
      "ecp",
      "jrf-poverty-in-scotland-2026",
      "free-school-meals-2026",
      "recorded-crime-2025-26-dishonesty",
      "sgs-recorded-crime",
      "ons-crime-england-wales-2026",
    ],
  },
  {
    slug: "higher-modern-studies",
    guideImage: true,
    image: {
      src: "/images/editorial/guide-higher-modern-studies.webp",
      alt: "Notebook and documents beside a Scottish Parliament exterior silhouette",
      caption: "Notebook and documents beside a Scottish Parliament exterior silhouette.",
    },
    title: "Higher modern studies: the course, the skills and the evidence",
    seoTitle: "Higher Modern Studies: Course Guide, Skills and Real Data",
    description: `Higher Modern Studies is ${HIGHER_MODERN_STUDIES.totalMarks} marks: Paper 1 (${HIGHER_MODERN_STUDIES.paper1.marks}), Paper 2 (${HIGHER_MODERN_STUDIES.paper2.marks}) and a ${HIGHER_MODERN_STUDIES.assignment.marks} mark assignment. How each is marked, plus real Scottish evidence.`,
    standfirst:
      "How Paper 1, Paper 2 and the assignment are marked, what the 2026 examiners flagged, and the latest Scottish evidence for each section.",
    date: "2026-10-29",
    checked: "2026-10-29",
    category: "poverty-explained",
    tags: ["Modern Studies", "Higher", "Revision", "Exam skills"],
    readingMinutes: 7,
    quickAnswer: {
      label: "Higher Modern Studies marks",
      value: `${HIGHER_MODERN_STUDIES.totalMarks}`,
      unit: "marks in total",
      detail: `Paper 1 tests knowledge through essays, Paper 2 tests source skills, and the assignment tests your research. All three count towards one grade.`,
      rows: [
        { label: "Paper 1", value: `${HIGHER_MODERN_STUDIES.paper1.marks} marks, ${HIGHER_MODERN_STUDIES.paper1.duration}` },
        { label: "Paper 2", value: `${HIGHER_MODERN_STUDIES.paper2.marks} marks, ${HIGHER_MODERN_STUDIES.paper2.duration}` },
        { label: "Assignment", value: `${HIGHER_MODERN_STUDIES.assignment.marks} marks, ${HIGHER_MODERN_STUDIES.assignment.duration} to write up` },
        { label: "Exams in 2027", value: MODERN_STUDIES_EXAMS_2027.date },
      ],
      asOf: `Course specification ${HIGHER_MODERN_STUDIES.specVersion}`,
      source: HIGHER_MODERN_STUDIES.source,
    },
    toc: [
      { id: "assessment", label: "How Higher is assessed" },
      { id: "paper-1", label: "Paper 1: the essays" },
      { id: "paper-2", label: "Paper 2: source skills" },
      { id: "assignment", label: "The assignment" },
      { id: "evidence", label: "Evidence for each section" },
      { id: "bitesize", label: "BBC Bitesize and free help" },
      { id: "dates", label: "Dates and grade boundaries" },
    ],
    faq: [
      {
        q: "How many marks is Higher Modern Studies?",
        a: `${HIGHER_MODERN_STUDIES.totalMarks}. Paper 1 is worth ${HIGHER_MODERN_STUDIES.paper1.marks}, Paper 2 is worth ${HIGHER_MODERN_STUDIES.paper2.marks} and the assignment is worth ${HIGHER_MODERN_STUDIES.assignment.marks}.`,
      },
      {
        q: "Is BBC Bitesize higher modern studies enough to pass?",
        a: "It is a good free start and covers democracy, inequality, crime and the law and international issues. But markers reward recent, accurate examples, so learn each topic there and then add the latest Scottish figures.",
      },
      {
        q: "What is the difference between Paper 1 and Paper 2?",
        a: `Paper 1 is three essays worth ${HIGHER_MODERN_STUDIES.paper1.marks} marks in all, two of them worth 20 and one worth 12, testing knowledge, analysis and evaluation. Paper 2 is three source questions on conclusions, objectivity and reliability, worth ${HIGHER_MODERN_STUDIES.paper2.marks} marks in all.`,
      },
      {
        q: "When is the Higher Modern Studies exam in 2027?",
        a: `${MODERN_STUDIES_EXAMS_2027.date}. Paper 1 runs ${MODERN_STUDIES_EXAMS_2027.higherPaper1} and Paper 2 runs ${MODERN_STUDIES_EXAMS_2027.higherPaper2}.`,
      },
    ],
    sourceIds: [
      "qs-higher-modern-studies-spec",
      "qs-higher-past-papers",
      "qs-higher-modern-studies-cat",
      "qs-higher-modern-studies-report-2026",
      "qs-exam-timetable-2027",
      "sp-open-data-msps",
      "sg-poverty-2026",
      "jrf-poverty-in-scotland-2026",
      "nrs-drug-deaths-2025",
      "phs-child-poverty-impact",
      "audit-scotland-council-budgets-2026-27",
      "recorded-crime-2025-26-dishonesty",
    ],
  },
  {
    slug: "higher-modern-studies-past-papers",
    guideImage: true,
    image: {
      src: "/images/editorial/guide-higher-modern-studies-past-papers.webp",
      alt: "Open study textbooks, handwritten revision notes and a highlighter on a sunlit Scottish school library desk",
      caption: "Past papers, marking guides and revision notes for Higher Modern Studies.",
    },
    title: "Higher modern studies past papers and practice questions",
    seoTitle: "Higher Modern Studies Past Papers 2022 to 2026 (PDF)",
    description: `Download Higher Modern Studies past papers (${MODERN_STUDIES_PAST_PAPERS.firstYear} to ${MODERN_STUDIES_PAST_PAPERS.lastYear}) and marking guides in one tap, plus Paper 2 practice on live Scottish data.`,
    standfirst:
      "Every Paper 1, Paper 2 and marking guide from 2022 to 2026 ready to download in one tap, plus three Paper 2 practice questions built on real Scottish figures.",
    date: "2026-10-29",
    checked: "2026-10-29",
    category: "poverty-explained",
    tags: ["Modern Studies", "Higher", "Past papers", "Practice questions"],
    readingMinutes: 7,
    quickAnswer: {
      label: "Higher Modern Studies past papers",
      value: `${MODERN_STUDIES_PAST_PAPERS.years}`,
      unit: `years of papers, ${MODERN_STUDIES_PAST_PAPERS.firstYear} to ${MODERN_STUDIES_PAST_PAPERS.lastYear}`,
      detail: `Paper 1, Paper 2 and the marking instructions for every year are free on the Qualifications Scotland past papers page, still hosted on sqa.org.uk. Some ${MODERN_STUDIES_PAST_PAPERS.modifiedYears} papers are shorter, modified versions.`,
      rows: [
        { label: "Paper 1", value: `${HIGHER_MODERN_STUDIES.paper1.marks} marks, ${HIGHER_MODERN_STUDIES.paper1.duration}` },
        { label: "Paper 2", value: `${HIGHER_MODERN_STUDIES.paper2.marks} marks, ${HIGHER_MODERN_STUDIES.paper2.duration}` },
        { label: "Marking instructions", value: "Free, one set for each paper" },
        { label: "Practice on this page", value: "3 Paper 2 questions using real data" },
      ],
      asOf: "Checked 29 October 2026",
      source: { publisher: "Qualifications Scotland", url: MODERN_STUDIES_LINKS.pastPapersHigher },
    },
    toc: [
      { id: "where", label: "Where the papers are" },
      { id: "use", label: "How to use them well" },
      { id: "question-types", label: "Question types and marks" },
      { id: "practice-conclusions", label: "Practice: conclusions" },
      { id: "practice-objectivity", label: "Practice: objectivity" },
      { id: "practice-reliability", label: "Practice: reliability" },
    ],
    faq: [
      {
        q: "Where can I find SQA past papers for Higher Modern Studies now?",
        a: `On the past papers page of the SQA website, which Qualifications Scotland still uses since it replaced SQA on ${QS_REPLACED_SQA}. Choose Modern Studies and Higher to see every paper from ${MODERN_STUDIES_PAST_PAPERS.firstYear} to ${MODERN_STUDIES_PAST_PAPERS.lastYear}.`,
      },
      {
        q: "Are the Higher Modern Studies marking instructions free?",
        a: "Yes. A set of marking instructions sits beside every paper on the official past papers page, and you can download them all at once.",
      },
      {
        q: "Why are some 2022 and 2023 past papers labelled modified?",
        a: "They were changed because of Covid disruption, for example made shorter or given fewer marks. They are still useful for single questions, but they will not match the full exam.",
      },
      {
        q: "Are the practice questions on this page official?",
        a: "No. We wrote them in the style of Paper 2 using real Scottish figures, with hints on what a strong answer covers. For official questions and marking, use the past papers.",
      },
    ],
    sourceIds: [
      "qs-higher-past-papers",
      "qs-higher-modern-studies-spec",
      "qs-higher-modern-studies-report-2026",
      "nrs-drug-deaths-2025",
      "ecp",
      "sg-poverty-2026",
      "jrf-poverty-in-scotland-2026",
      "sgs-recorded-crime",
      "recorded-crime-2025-26-dishonesty",
    ],
  },
  {
    slug: "nat-5-modern-studies-past-papers",
    guideImage: true,
    image: {
      src: "/images/editorial/guide-nat-5-modern-studies-past-papers.webp",
      alt: "Exam papers and pencil on a desk for National 5 Modern Studies past papers",
      caption: "Unmarked exam papers and a pencil on a school desk.",
    },
    title: "Nat 5 modern studies past papers and practice questions",
    seoTitle: "Nat 5 Modern Studies Past Papers and Practice Questions",
    description: `Download every Nat 5 Modern Studies past paper from ${MODERN_STUDIES_PAST_PAPERS.firstYear} to ${MODERN_STUDIES_PAST_PAPERS.lastYear} with marking instructions, one tap each. Plus question types and real data practice.`,
    standfirst:
      "Where the official papers and marking instructions are, how to use them so they actually help, and two full source questions built on real Scottish figures.",
    date: "2026-10-29",
    checked: "2026-10-29",
    category: "poverty-explained",
    tags: ["Modern Studies", "National 5", "Past papers", "Practice questions"],
    readingMinutes: 6,
    quickAnswer: {
      label: "Nat 5 Modern Studies past papers",
      value: `${MODERN_STUDIES_PAST_PAPERS.years}`,
      unit: `years of papers, ${MODERN_STUDIES_PAST_PAPERS.firstYear} to ${MODERN_STUDIES_PAST_PAPERS.lastYear}`,
      detail: `Every National 5 Modern Studies paper and its marking instructions from ${MODERN_STUDIES_PAST_PAPERS.firstYear} to ${MODERN_STUDIES_PAST_PAPERS.lastYear} are on this page to download, one tap each. Some ${MODERN_STUDIES_PAST_PAPERS.modifiedYears} papers are modified versions.`,
      rows: [
        { label: "Exam", value: `${N5_MODERN_STUDIES.paper.marks} marks, ${N5_MODERN_STUDIES.paper.duration}` },
        { label: "Source questions", value: "3 in each paper, 10 marks each" },
        { label: "Download here", value: "Paper and marking instructions, every year" },
        { label: "Practice on this page", value: "2 full source questions using real data" },
      ],
      asOf: "Checked 29 October 2026",
      source: { publisher: "Qualifications Scotland", url: MODERN_STUDIES_LINKS.pastPapersN5 },
    },
    toc: [
      { id: "where", label: "Download the papers" },
      { id: "use", label: "How to use a past paper" },
      { id: "question-types", label: "Question types and marks" },
      { id: "practice-knowledge", label: "Practice knowledge questions" },
      { id: "practice-conclusions", label: "Practice: conclusions" },
      { id: "practice-support-oppose", label: "Practice: support and oppose" },
    ],
    faq: [
      {
        q: "Where can I get modern studies nat 5 past papers?",
        a: `On the past papers page of the SQA website, which Qualifications Scotland still uses. Choose Modern Studies and National 5 for every paper and marking instruction from ${MODERN_STUDIES_PAST_PAPERS.firstYear} to ${MODERN_STUDIES_PAST_PAPERS.lastYear}.`,
      },
      {
        q: "How many marks are the N5 Modern Studies source questions worth?",
        a: `Each one is worth 10 marks, and there is one at the end of each of the three sections, so 30 of the ${N5_MODERN_STUDIES.paper.marks} exam marks are for source skills.`,
      },
      {
        q: "Do Nat 5 Modern Studies past papers come with answers?",
        a: "They come with marking instructions, which explain how each question is marked and give examples of creditworthy points. They are free on the same page as the papers.",
      },
      {
        q: "Are the 2022 and 2023 papers the same as the real exam?",
        a: "Some are labelled modified because they were changed after Covid, for example made shorter. Use them for practice questions, and use a later paper for a full timed run.",
      },
    ],
    sourceIds: [
      "qs-n5-past-papers",
      "qs-n5-modern-studies-sqp",
      "qs-n5-modern-studies-spec",
      "qs-n5-modern-studies-report-2025",
      "sg-poverty-2026",
      "jrf-poverty-in-scotland-2026",
      "sgs-recorded-crime",
      "recorded-crime-2025-26-dishonesty",
      "ons-crime-england-wales-2026",
    ],
  },
  {
    slug: "advanced-higher-modern-studies",
    guideImage: true,
    image: {
      src: "/images/editorial/guide-advanced-higher-modern-studies.webp",
      alt: "Unmarked research papers and a simple chart with no labels",
      caption: "Unmarked research papers and a simple chart with no labels.",
    },
    title: "Advanced higher modern studies: the course and where to find data",
    seoTitle: "Advanced Higher Modern Studies: Guide & Past Papers",
    description: `Download Advanced Higher Modern Studies past papers (2022 to 2026) in one tap, plus exam rules, dissertation marks and official Scottish data.`,
    standfirst:
      "How the exam and the dissertation are marked, and the official Scottish data worth using, with the weakness of each source spelled out.",
    date: "2026-10-29",
    checked: "2026-10-29",
    category: "poverty-explained",
    tags: ["Modern Studies", "Advanced Higher", "Dissertation", "Research methods"],
    readingMinutes: 6,
    quickAnswer: {
      label: "Advanced Higher Modern Studies marks",
      value: `${ADVANCED_HIGHER_MODERN_STUDIES.totalMarks}`,
      unit: "marks in total",
      detail: `A ${ADVANCED_HIGHER_MODERN_STUDIES.paper.duration} exam worth ${ADVANCED_HIGHER_MODERN_STUDIES.paper.marks} marks (${ADVANCED_HIGHER_MODERN_STUDIES.paper.sharePct}% of the grade) and a project dissertation worth ${ADVANCED_HIGHER_MODERN_STUDIES.dissertation.marks} (${ADVANCED_HIGHER_MODERN_STUDIES.dissertation.sharePct}%).`,
      rows: [
        { label: "Exam", value: `${ADVANCED_HIGHER_MODERN_STUDIES.paper.marks} marks, ${ADVANCED_HIGHER_MODERN_STUDIES.paper.duration}` },
        { label: "Dissertation", value: `${ADVANCED_HIGHER_MODERN_STUDIES.dissertation.marks} marks, ${ADVANCED_HIGHER_MODERN_STUDIES.dissertation.words.toLocaleString("en-GB")} words` },
        { label: `Grade A in ${ADVANCED_HIGHER_MODERN_STUDIES.results.year}`, value: `${ADVANCED_HIGHER_MODERN_STUDIES.results.a} out of ${ADVANCED_HIGHER_MODERN_STUDIES.totalMarks}` },
        { label: "Exam in 2027", value: `${MODERN_STUDIES_EXAMS_2027.date}, ${MODERN_STUDIES_EXAMS_2027.advancedHigher}` },
      ],
      asOf: `Course specification ${ADVANCED_HIGHER_MODERN_STUDIES.specVersion}`,
      source: ADVANCED_HIGHER_MODERN_STUDIES.source,
    },
    toc: [
      { id: "assessment", label: "How it is assessed" },
      { id: "exam", label: "The exam" },
      { id: "dissertation", label: "The dissertation" },
      { id: "data", label: "Where to find data" },
      { id: "research-methods", label: "Research methods examples" },
      { id: "results", label: "Results and the 2027 exam" },
    ],
    faq: [
      {
        q: "How long is the Advanced Higher Modern Studies dissertation?",
        a: `${ADVANCED_HIGHER_MODERN_STUDIES.dissertation.words.toLocaleString("en-GB")} words, including your evaluation of research methods but not the contents page, bibliography, footnotes or appendices. Going more than ${ADVANCED_HIGHER_MODERN_STUDIES.dissertation.penaltyOverPct}% over brings a penalty.`,
      },
      {
        q: "How long is the Advanced Higher Modern Studies exam?",
        a: `${ADVANCED_HIGHER_MODERN_STUDIES.paper.duration}, for ${ADVANCED_HIGHER_MODERN_STUDIES.paper.marks} marks. You answer one section: two ${ADVANCED_HIGHER_MODERN_STUDIES.essayMarks} mark essays from a choice of three, plus a ${ADVANCED_HIGHER_MODERN_STUDIES.researchMethodsMarks} mark research methods question and a ${ADVANCED_HIGHER_MODERN_STUDIES.sourceTrustMarks} mark question on how trustworthy a source is.`,
      },
      {
        q: "Where can I find data for an Advanced Higher Modern Studies dissertation?",
        a: "Official statistics are the strongest base: Scottish Government poverty and crime statistics, National Records of Scotland, Audit Scotland and the Local Government Benchmarking Framework. Evaluate each one, because the weaknesses earn marks too.",
      },
      {
        q: "Can I choose my own dissertation title?",
        a: "Yes. Qualifications Scotland publishes an approved list of titles and a form for checking your own. Its 2026 course report said pupils who built their own titles often wrote insightful dissertations.",
      },
    ],
    sourceIds: [
      "qs-ah-modern-studies-spec",
      "qs-ah-modern-studies-cat",
      "qs-ah-modern-studies-report-2026",
      "qs-ah-past-papers",
      "qs-exam-timetable-2027",
      "jrf-poverty-in-scotland-2026",
      "sg-poverty-2026",
      "ecp",
      "nrs-drug-deaths-2025",
      "sgs-recorded-crime",
      "lgbf-family-groups",
      "audit-scotland-council-budgets-2026-27",
      "shs-council-perceptions-2024",
      "sp-open-data-msps",
    ],
  },
  {
    slug: "causes-of-poverty",
    guideImage: true,
    image: {
      src: "/images/editorial/guide-causes-of-poverty.webp",
      alt: "A modest Scottish residential street and household essentials",
      caption: "A modest Scottish residential street and household essentials.",
    },
    title: "Causes of poverty: what the evidence shows in Scotland",
    seoTitle: "Causes of Poverty: What the Scottish Evidence Shows",
    description: `Poverty in Scotland has three main causes: pay from work, the cost of living and social security. ${scotlandPoverty.all.pct}% of people are in poverty. The evidence and the effects.`,
    standfirst:
      "Not bad choices. Pay, rent and benefits, set out with the official Scottish figures, then what poverty does to health and to children.",
    date: "2026-10-29",
    checked: "2026-10-29",
    category: "poverty-explained",
    tags: ["Causes of poverty", "Child poverty", "Housing costs", "Modern Studies"],
    readingMinutes: 7,
    quickAnswer: {
      label: "Main causes of poverty in Scotland",
      value: "3",
      unit: "drivers: income from work, the cost of living and social security",
      detail: `Public Health Scotland and the Scottish Government group the causes into these three. In ${plainPeriod(scotlandPoverty.period)}, ${scotlandPoverty.all.pct}% of people in Scotland, ${scotlandPoverty.all.count.toLocaleString("en-GB")}, were in poverty after housing costs.`,
      rows: [
        { label: "Income from work", value: `${scotlandPoverty.childrenInWorkingHouseholdsPct}% of children in poverty live in a working household` },
        { label: "Cost of living", value: `${JRF_SCOTLAND_2026.tenure.find((row) => row.home === "Private renters")?.pct}% of private renters are in poverty` },
        { label: "Social security", value: `${JRF_SCOTLAND_2026.universalCreditFamiliesPct}% of people in families on Universal Credit are in poverty` },
      ],
      asOf: plainPeriod(scotlandPoverty.period),
      source: JRF_SCOTLAND_2026.source,
    },
    toc: [
      { id: "drivers", label: "The three drivers" },
      { id: "work", label: "Income from work" },
      { id: "costs", label: "The cost of living" },
      { id: "security", label: "Social security" },
      { id: "who", label: "Who is most at risk" },
      { id: "myths", label: "What the evidence does not support" },
      { id: "effects", label: "Effects of poverty" },
      { id: "childhood", label: "Effects of childhood poverty" },
      { id: "answers", label: "Using this in an answer" },
    ],
    faq: [
      {
        q: "What are the main causes of poverty in Scotland?",
        a: "Three drivers: not enough income from work, because of low pay or too few hours; high costs, above all housing; and social security that does not pay enough to keep families out of poverty.",
      },
      {
        q: "What is the impact of poverty on families in Scotland?",
        a: `It leaves many families far short: people in poverty had incomes ${JRF_SCOTLAND_2026.averageGapPct}% below the poverty line on average. Public Health Scotland says it strains parents' mental health and relationships, raises the risk of debt, and harms children's health and development.`,
      },
      {
        q: "What are the effects of childhood poverty?",
        a: "Public Health Scotland says the harm starts before birth and builds up over a lifetime, affecting children's health, development, behaviour and how they do at school, and it can pass from one generation to the next.",
      },
      {
        q: "Is poverty caused by people not working?",
        a: `Mostly not. ${scotlandPoverty.childrenInWorkingHouseholdsPct}% of children in poverty in Scotland live in a household where someone works. Low pay, short hours and high rent keep many working families below the line.`,
      },
      {
        q: "Does poverty affect health?",
        a: "Yes. In 2024 the drug death rate in Scotland's most deprived areas was more than ten times the rate in the least deprived, and Public Health Scotland finds poorer children have worse general health and mental wellbeing.",
      },
    ],
    sourceIds: [
      "phs-child-poverty-drivers",
      "phs-child-poverty-impact",
      "phs-child-poverty-statement-2025",
      "jrf-poverty-in-scotland-2026",
      "sg-poverty-2026",
      "ecp",
      "nrs-drug-deaths-2025",
    ],
  },
  {
    slug: "who-is-my-msp",
    guideImage: true,
    image: {
      src: "/images/editorial/guide-who-is-my-msp.webp",
      alt: "Scottish Parliament building and map of Scotland for finding your MSP",
      caption: "Scottish Parliament exterior and an unmarked folded map of Scotland.",
    },
    title: "Who is my MSP? Find your MSP and MP by postcode",
    seoTitle: "Who Is My MSP? Find Your MSP and MP by Postcode",
    description: `Every address in Scotland has ${SCOTTISH_PARLIAMENT.perPerson} MSPs: 1 constituency MSP and ${SCOTTISH_PARLIAMENT.regionalPerRegion} regional MSPs, plus 1 MP. Put in your postcode to see their names and emails.`,
    standfirst:
      "One constituency MSP, seven regional MSPs and an MP. Here's how to find all of them from your postcode, and which one to go to with what.",
    date: "2026-10-29",
    checked: "2026-10-29",
    category: "take-action",
    tags: ["MSP", "Scottish Parliament", "MP", "Find your representative"],
    readingMinutes: 4,
    quickAnswer: {
      label: "Who is my MSP?",
      value: String(SCOTTISH_PARLIAMENT.perPerson),
      unit: "MSPs for every address",
      detail:
        "One constituency MSP for your local area and seven regional MSPs for the wider region, and all of them represent you. Put your postcode into the finder below to see their names, parties and emails, along with your MP.",
      rows: [
        { label: "Constituency MSPs", value: `${SCOTTISH_PARLIAMENT.constituencyMsps} in Scotland, 1 for you` },
        { label: "Regional MSPs", value: `${SCOTTISH_PARLIAMENT.regionalMsps} in Scotland, ${SCOTTISH_PARLIAMENT.regionalPerRegion} for you` },
        { label: "MSPs in total", value: String(TOTAL_MSPS) },
        { label: "Scottish Parliament phone", value: `${SCOTTISH_PARLIAMENT.phone}, or free on ${SCOTTISH_PARLIAMENT.freephone}` },
      ],
      asOf: `Elected ${SCOTTISH_PARLIAMENT.elected}`,
      source: SCOTTISH_PARLIAMENT.source,
      nextStep: { label: "Search MP and MSP expenses", href: "/mp-expenses-scotland/search" },
    },
    toc: [
      { id: "postcode", label: "Who is my MSP by postcode" },
      { id: "two-kinds", label: "Constituency and regional MSPs" },
      { id: "regions", label: "MSP for my area" },
      { id: "contact", label: "How to contact my MSP" },
      { id: "mp-or-msp", label: "MSP or MP: who to ask" },
    ],
    faq: [
      {
        q: "Who is my MSP by postcode?",
        a: "Put your postcode into the finder on this page. It shows your constituency MSP, your seven regional MSPs and your MP, with their email addresses, from the Scottish Parliament's and the UK Parliament's own records.",
      },
      {
        q: "How do I find my MSP?",
        a: `The quickest way is by postcode. If you already know your constituency or region, the MSP directory lists all ${TOTAL_MSPS} MSPs by area.`,
      },
      {
        q: "How many MSPs do I have?",
        a: `You have ${SCOTTISH_PARLIAMENT.perPerson}: one constituency MSP for your local area and ${SCOTTISH_PARLIAMENT.regionalPerRegion} regional MSPs for the wider region. All of them represent you.`,
      },
      {
        q: "Can I contact a regional MSP instead of my constituency MSP?",
        a: "Yes. The Scottish Parliament says you can contact either type of MSP about any issue it deals with. You don't need to say why you chose them.",
      },
      {
        q: "What is the Scottish Parliament phone number?",
        a: `${SCOTTISH_PARLIAMENT.phone}, or free on ${SCOTTISH_PARLIAMENT.freephone}. Calls are answered ${SCOTTISH_PARLIAMENT.hours}.`,
      },
    ],
    sourceIds: ["sp-about-msps", "sp-contact-us", "sp-open-data-msps", "scottish-parliament-devolved-powers"],
  },
  {
    slug: "who-is-my-local-councillor-by-postcode",
    guideImage: true,
    image: {
      src: "/images/editorial/guide-who-is-my-local-councillor-by-postcode.webp",
      alt: "A Scottish local council building and an unmarked street map",
      caption: "A Scottish local council building and an unmarked street map.",
    },
    title: "Who is my local councillor by postcode?",
    seoTitle: "Who Is My Local Councillor by Postcode? Find Yours",
    description: `Most homes in Scotland have 3 or 4 councillors, not 1. Use your postcode to find your council, then every councillor for your ward. All ${COUNCILLOR_TOTALS.councils} councils listed.`,
    standfirst:
      "Scotland elects councillors in groups, so you almost certainly have more than one. Here's how to find them all from your postcode, and what they can help with.",
    date: "2026-10-29",
    checked: "2026-10-29",
    category: "take-action",
    tags: ["Councillors", "Local council", "Wards", "Council elections 2027"],
    readingMinutes: 4,
    quickAnswer: {
      label: "Who is my local councillor?",
      value: "3 or 4",
      unit: "councillors for most wards",
      detail:
        "Scotland elects councillors in groups, so most homes have three or four, and every one of them represents you. Find your council with the postcode box below, then use its councillor finder in the table.",
      rows: [
        { label: "Councils", value: String(COUNCILLOR_TOTALS.councils) },
        { label: "Wards", value: COUNCILLOR_TOTALS.wards.toLocaleString("en-GB") },
        { label: "Councillors", value: COUNCILLOR_TOTALS.councillors.toLocaleString("en-GB") },
        { label: "Next council election", value: LOCAL_ELECTION_2027.date },
      ],
      asOf: "Wards in use since the May 2022 election",
      source: COUNCILLOR_SOURCE,
    },
    toc: [
      { id: "postcode", label: "Find my councillor by postcode" },
      { id: "councils", label: "Councillors in my area" },
      { id: "who", label: "Who are my councillors?" },
      { id: "what", label: "What a councillor can help with" },
      { id: "contact", label: "How to contact my local councillor" },
      { id: "election", label: "The next council election" },
    ],
    faq: [
      {
        q: "Who is my local councillor by postcode?",
        a: "Put your postcode into the box on this page to find your council, then open that council's councillor finder from the table. Most take your postcode or street and show your ward and every councillor for it.",
      },
      {
        q: "Who are my councillors?",
        a: "The councillors elected for your ward. Almost every ward in Scotland elects three or four, and all of them represent you equally. Some island wards elect one or two.",
      },
      {
        q: "How many councillors are there in Scotland?",
        a: `${COUNCILLOR_TOTALS.councillors.toLocaleString("en-GB")} councillors across ${COUNCILLOR_TOTALS.wards} wards in ${COUNCILLOR_TOTALS.councils} councils, the numbers in use since the May 2022 election.`,
      },
      {
        q: "Can I contact any of my councillors?",
        a: "Yes. Every councillor for your ward represents you, whichever party they are from and whether or not you voted for them. You can contact one, some or all of them.",
      },
      {
        q: "When are the next council elections in Scotland?",
        a: `${LOCAL_ELECTION_2027.date}, in all ${COUNCILLOR_TOTALS.councils} councils at once.`,
      },
    ],
    sourceIds: ["boundaries-scotland-wards-1995-onwards", "emb-local-elections-2027", "council-councillor-finders"],
  },
  {
    slug: "life-expectancy-glasgow",
    guideImage: true,
    image: {
      src: "/images/editorial/guide-life-expectancy-glasgow.webp",
      alt: "Two contrasting Glasgow residential streets",
      caption: "Two contrasting Glasgow residential streets.",
    },
    title: "Life expectancy Glasgow: the figures and the gap",
    seoTitle: "Life Expectancy Glasgow: Figures by Area & Gap",
    description: `Life expectancy in Glasgow is ${years(LIFE_EXPECTANCY_LATEST.glasgow.men)} years for men and ${years(LIFE_EXPECTANCY_LATEST.glasgow.women)} for women (${LIFE_EXPECTANCY_LATEST.period}), the lowest in Scotland. Inside the city, the gap for men is ${years(LIFE_EXPECTANCY.glasgowByDeprivation.rows[4].men - LIFE_EXPECTANCY.glasgowByDeprivation.rows[0].men)} years.`,
    standfirst:
      "Glasgow has the lowest life expectancy of any council in Scotland. But where you live inside the city matters far more than living in Glasgow at all.",
    date: "2026-10-29",
    checked: "2026-12-31",
    checkedScope: "Life expectancy and deprivation figures",
    updated: "2026-12-31",
    category: "poverty-explained",
    tags: ["Life expectancy", "Glasgow", "Health inequality", "Deprivation"],
    readingMinutes: 5,
    quickAnswer: {
      label: `Life expectancy in Glasgow, ${LIFE_EXPECTANCY_LATEST.period}`,
      value: years(LIFE_EXPECTANCY_LATEST.glasgow.men),
      unit: "years for men",
      detail: `Women in Glasgow can expect ${years(LIFE_EXPECTANCY_LATEST.glasgow.women)} years. Both are the lowest of Scotland's 32 council areas, ${years(LIFE_EXPECTANCY_LATEST.scotland.men - LIFE_EXPECTANCY_LATEST.glasgow.men)} and ${years(LIFE_EXPECTANCY_LATEST.scotland.women - LIFE_EXPECTANCY_LATEST.glasgow.women)} years below Scotland as a whole.`,
      rows: [
        { label: "Glasgow, men", value: `${years(LIFE_EXPECTANCY_LATEST.glasgow.men)} years` },
        { label: "Glasgow, women", value: `${years(LIFE_EXPECTANCY_LATEST.glasgow.women)} years` },
        { label: "Scotland, men", value: `${years(LIFE_EXPECTANCY_LATEST.scotland.men)} years` },
        { label: "Scotland, women", value: `${years(LIFE_EXPECTANCY_LATEST.scotland.women)} years` },
      ],
      asOf: `${LIFE_EXPECTANCY_LATEST.period}, published ${LIFE_EXPECTANCY.published}`,
      source: LIFE_EXPECTANCY.source,
    },
    toc: [
      { id: "average", label: "Average life expectancy" },
      { id: "men", label: "Glasgow male life expectancy" },
      { id: "gap", label: "The gap inside Glasgow" },
      { id: "councils", label: "Every council compared" },
      { id: "at-65", label: "At 65" },
    ],
    faq: [
      {
        q: "What is the average life expectancy in Glasgow?",
        a: `${years(LIFE_EXPECTANCY_LATEST.glasgow.men)} years for men and ${years(LIFE_EXPECTANCY_LATEST.glasgow.women)} years for women, for ${LIFE_EXPECTANCY_LATEST.period}, from National Records of Scotland. NRS does not publish a single figure for men and women together.`,
      },
      {
        q: "What is Glasgow male life expectancy?",
        a: `${years(LIFE_EXPECTANCY_LATEST.glasgow.men)} years in ${LIFE_EXPECTANCY_LATEST.period}, up from ${years(LIFE_EXPECTANCY.trend[LIFE_EXPECTANCY.trend.length - 2].glasgow.men)} in ${LIFE_EXPECTANCY.trend[LIFE_EXPECTANCY.trend.length - 2].period}. It is ${years(LIFE_EXPECTANCY_LATEST.scotland.men - LIFE_EXPECTANCY_LATEST.glasgow.men)} years below Scotland and the lowest of any council area.`,
      },
      {
        q: "Is Glasgow's life expectancy the lowest in Scotland?",
        a: `Yes. In ${LIFE_EXPECTANCY_LATEST.period} Glasgow City had the lowest life expectancy of Scotland's 32 council areas for both men and women, and ${councilSearchName(LIFE_EXPECTANCY.councils[LIFE_EXPECTANCY.councils.length - 1].slug)} the highest.`,
      },
      {
        q: "How big is the life expectancy gap inside Glasgow?",
        a: `Over ${LIFE_EXPECTANCY.glasgowByDeprivation.period}, men in Glasgow's most deprived fifth of neighbourhoods could expect ${years(LIFE_EXPECTANCY.glasgowByDeprivation.rows[0].men)} years, against ${years(LIFE_EXPECTANCY.glasgowByDeprivation.rows[4].men)} in the least deprived fifth. For women it was ${years(LIFE_EXPECTANCY.glasgowByDeprivation.rows[0].women)} against ${years(LIFE_EXPECTANCY.glasgowByDeprivation.rows[4].women)}.`,
      },
    ],
    sourceIds: ["nrs-life-expectancy-2023-2025", "nrs-life-expectancy-local-simd-2026"],
  },
  {
    slug: "unemployment-scotland",
    guideImage: true,
    image: {
      src: "/images/editorial/guide-unemployment-scotland.webp",
      alt: "A quiet Scottish high street with a closed shop and unmarked job application",
      caption: "A quiet Scottish high street with a closed shop and unmarked job application.",
    },
    title: "Unemployment Scotland: the rate, the trend and your council",
    seoTitle: "Unemployment Scotland 2026: Rate & Council Figures",
    description: `Scotland's unemployment rate was ${pct(LABOUR_MARKET_LATEST.rate)} in ${LABOUR_MARKET_LATEST.period}, against ${pct(LABOUR_MARKET.uk.rate)} for the UK. The trend, youth unemployment and the rate for all 32 councils.`,
    standfirst:
      "The latest official rate, what it actually counts, how it has moved since 2008, and the estimate for every council in Scotland.",
    date: "2026-10-29",
    checked: "2026-12-31",
    checkedScope: "National employment and unemployment rates",
    updated: "2026-12-31",
    category: "money-and-bills",
    tags: ["Unemployment", "Labour market", "Youth unemployment", "Scotland statistics"],
    readingMinutes: 5,
    quickAnswer: {
      label: `Scotland unemployment rate, ${LABOUR_MARKET_LATEST.period}`,
      value: pct(LABOUR_MARKET_LATEST.rate),
      unit: "aged 16 and over",
      detail: `About ${(Math.round(LABOUR_MARKET.scotland.unemployed / 1000) * 1000).toLocaleString("en-GB")} people. The UK rate for the same months was ${pct(LABOUR_MARKET.uk.rate)}. Scotland's rate is ${pointsChange(LABOUR_MARKET_LATEST.rateChangeOnYear)} on a year earlier.`,
      rows: [
        { label: "UK rate", value: pct(LABOUR_MARKET.uk.rate) },
        { label: "Scotland employment rate, 16 to 64", value: pct(LABOUR_MARKET_LATEST.employment) },
        { label: "Youth unemployment, 16 to 24", value: `${pct(ANNUAL_POPULATION_SURVEY.scotland.youth)} (${ANNUAL_POPULATION_SURVEY.period})` },
        { label: "Highest council", value: `${councilSearchName(COUNCIL_UNEMPLOYMENT.rows[0].slug)}, ${pct(COUNCIL_UNEMPLOYMENT.rows[0].rate)}` },
      ],
      asOf: `${LABOUR_MARKET_LATEST.period}, published ${LABOUR_MARKET.published}`,
      source: LABOUR_MARKET.source,
    },
    toc: [
      { id: "rate", label: "Scotland unemployment rate" },
      { id: "trend", label: "The trend since 2008" },
      { id: "employment", label: "Scotland employment rate" },
      { id: "youth", label: "Youth unemployment" },
      { id: "councils", label: "Unemployment by council" },
      { id: "claimant", label: "The claimant count" },
    ],
    faq: [
      {
        q: "What is the unemployment rate in Scotland?",
        a: `${pct(LABOUR_MARKET_LATEST.rate)} for people aged 16 and over in ${LABOUR_MARKET_LATEST.period}, published by the ONS on ${LABOUR_MARKET.published}. The UK rate was ${pct(LABOUR_MARKET.uk.rate)}.`,
      },
      {
        q: "Is unemployment higher in Scotland than the UK?",
        a: `Not at the moment. Scotland's ${pct(LABOUR_MARKET_LATEST.rate)} is below the UK's ${pct(LABOUR_MARKET.uk.rate)} for ${LABOUR_MARKET_LATEST.period}, although Scotland's rate is ${pointsChange(LABOUR_MARKET_LATEST.rateChangeOnYear)} on a year earlier while the UK's is ${pointsChange(LABOUR_MARKET.uk.changeOnYear)}.`,
      },
      {
        q: "What is youth unemployment in Scotland?",
        a: `${pct(ANNUAL_POPULATION_SURVEY.scotland.youth)} of 16 to 24 year olds who were working or looking for work, in ${ANNUAL_POPULATION_SURVEY.period}, against ${pct(ANNUAL_POPULATION_SURVEY.uk.youth)} for the UK. Students who are not looking for work are not counted.`,
      },
      {
        q: "Which council has the highest unemployment in Scotland?",
        a: `${councilSearchName(COUNCIL_UNEMPLOYMENT.rows[0].slug)}, at an estimated ${pct(COUNCIL_UNEMPLOYMENT.rows[0].rate)} in ${COUNCIL_UNEMPLOYMENT.period}, followed by ${councilSearchName(COUNCIL_UNEMPLOYMENT.rows[1].slug)} at ${pct(COUNCIL_UNEMPLOYMENT.rows[1].rate)}.`,
      },
      {
        q: "What is the employment rate in Scotland?",
        a: `${pct(LABOUR_MARKET_LATEST.employment)} of people aged 16 to 64 were in work in ${LABOUR_MARKET_LATEST.period}, against ${pct(LABOUR_MARKET.uk.employment)} for the UK.`,
      },
    ],
    sourceIds: [
      "ons-regional-labour-market-dec-2026",
      "ons-hi11-scotland-dec-2026",
      "nomis-aps-jul-2025-jun-2026",
      "nomis-model-unemployment-2026",
      "sg-claimant-count-nov-2026",
    ],
  },
  {
    slug: "crime-rate-glasgow",
    guideImage: true,
    image: {
      src: "/images/editorial/guide-crime-rate-glasgow.webp",
      alt: "Glasgow street at dusk, ordinary buildings",
      caption: "Glasgow street at dusk, ordinary buildings.",
    },
    title: "Crime rate Glasgow: what the police figures show",
    seoTitle: "Crime Rate Glasgow: Recorded Crime by Type and Year",
    description: `Glasgow's crime rate was ${GLASGOW_CRIME.glasgow.rate} crimes per 10,000 people in ${GLASGOW_CRIME.year}, against ${GLASGOW_CRIME.scotland.rate} for Scotland. Crime by type, year by year, and what the rate leaves out.`,
    standfirst:
      "Glasgow records more crime per resident than anywhere in Scotland except Dundee. Here's what that's made of, how it has changed since the 1990s and what the rate doesn't tell you.",
    date: "2026-10-29",
    checked: "2026-10-29",
    category: "poverty-explained",
    tags: ["Glasgow crime", "Crime statistics", "Recorded crime", "Police Scotland"],
    readingMinutes: 5,
    quickAnswer: {
      label: `Crime rate Glasgow, ${GLASGOW_CRIME.year}`,
      value: GLASGOW_CRIME.glasgow.rate.toLocaleString("en-GB"),
      unit: "recorded crimes per 10,000 people",
      detail: `Scotland's rate was ${GLASGOW_CRIME.scotland.rate}. Only Dundee was higher. Police recorded ${GLASGOW_CRIME.glasgow.crimes.toLocaleString("en-GB")} crimes in Glasgow City, up ${changePct(GLASGOW_CRIME_PREVIOUS.glasgow, GLASGOW_CRIME.glasgow.crimes)}% on the year before.`,
      rows: [
        { label: "Crimes recorded in Glasgow", value: GLASGOW_CRIME.glasgow.crimes.toLocaleString("en-GB") },
        { label: "Scotland rate", value: `${GLASGOW_CRIME.scotland.rate} per 10,000` },
        { label: `Change on ${GLASGOW_CRIME_PREVIOUS.year}`, value: `up ${changePct(GLASGOW_CRIME_PREVIOUS.glasgow, GLASGOW_CRIME.glasgow.crimes)}%` },
        { label: `Glasgow rate in ${GLASGOW_CRIME.history[0].year}`, value: `${GLASGOW_CRIME.history[0].glasgowRate.toLocaleString("en-GB")} per 10,000` },
      ],
      asOf: "April 2025 to March 2026",
      source: GLASGOW_CRIME.source,
    },
    toc: [
      { id: "rate", label: "Glasgow against Scotland" },
      { id: "types", label: "Crime stats by type" },
      { id: "years", label: "Crime by year" },
      { id: "caveats", label: "What the rate leaves out" },
      { id: "local", label: "The local police reports" },
    ],
    faq: [
      {
        q: "What is the crime rate in Glasgow?",
        a: `${GLASGOW_CRIME.glasgow.rate} recorded crimes per 10,000 people in ${GLASGOW_CRIME.year}, against ${GLASGOW_CRIME.scotland.rate} for Scotland. Police recorded ${GLASGOW_CRIME.glasgow.crimes.toLocaleString("en-GB")} crimes in Glasgow City that year.`,
      },
      {
        q: "Does Glasgow have the highest crime rate in Scotland?",
        a: `No. Dundee had the highest recorded crime rate in ${GLASGOW_CRIME.year}. Glasgow was second, at ${GLASGOW_CRIME.glasgow.rate} per 10,000.`,
      },
      {
        q: "Is crime going up in Glasgow?",
        a: `It rose ${changePct(GLASGOW_CRIME_PREVIOUS.glasgow, GLASGOW_CRIME.glasgow.crimes)}% in ${GLASGOW_CRIME.year}, to ${GLASGOW_CRIME.glasgow.crimes.toLocaleString("en-GB")} crimes. Over the longer run it has fallen a lot: in ${GLASGOW_CRIME.history[0].year} the city recorded ${GLASGOW_CRIME.history[0].glasgow.toLocaleString("en-GB")}.`,
      },
      {
        q: "Where do crime stats for Glasgow come from?",
        a: "The official figures are the Scottish Government's Recorded Crime in Scotland statistics, published each year for every council. Police Scotland also reports quarterly figures for the city to the Safe Glasgow Partnership.",
      },
    ],
    sourceIds: [
      "sg-recorded-crimes-offences-open-data",
      "recorded-crime-scotland-2025-26",
      "sgs-recorded-crime",
      "sg-recorded-crime-ye-june-2026",
      "ps-glasgow-q3-2024-25",
      "ps-glasgow-q2-2025-26",
      "spa-performance-q4-2024-25",
    ],
  },
];

export const POST_COUNT = posts.length;

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function getPostCategory(slug: string) {
  return postCategories.find((category) => category.slug === slug);
}

export function postsInCategory(slug: string) {
  return postsByDate().filter((post) => post.category === slug);
}

/** Thin category pages stay out of search until they curate at least three articles. */
export function isPostCategoryIndexable(slug: string) {
  return postsInCategory(slug).length >= 3;
}

/** Newest first, which is how the index and the feed should read. */
export function postsByDate() {
  return [...posts].sort((a, b) => b.date.localeCompare(a.date));
}

/** Other posts, prioritising the same category and then recency. */
export function relatedPosts(slug: string, limit = 2) {
  const current = getPost(slug);
  if (!current) return [];
  const others = postsByDate().filter((p) => p.slug !== slug);
  // Posts sharing the most tags come first. Ties are broken by a stable hash
  // of the pair, so a batch of similar posts (the local MP expenses stories)
  // each point at different neighbours instead of all showing the same two.
  const tags = new Set(current.tags);
  const shared = (p: Post) => p.tags.filter((t) => tags.has(t)).length;
  const mix = (other: string) => {
    let h = 0;
    for (const ch of slug + other) h = (h * 31 + ch.charCodeAt(0)) | 0;
    return h;
  };
  const rank = (list: Post[]) =>
    [...list].sort((a, b) => shared(b) - shared(a) || mix(a.slug) - mix(b.slug));
  const sameCategory = rank(others.filter((p) => p.category === current.category));
  return [
    ...sameCategory,
    ...others.filter((p) => p.category !== current.category),
  ].slice(0, limit);
}
