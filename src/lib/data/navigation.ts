/**
 * The site's spine.
 *
 * One registry feeds the header, the section panels, the phone menu, the
 * footer, /browse and the 404, so they cannot disagree with each other.
 * Editing this file is how the navigation changes; there is deliberately
 * nowhere else to do it.
 *
 * A page can also appear as a shortcut in another menu. The primary section
 * supplies its active state, mobile panel and search grouping.
 */
import { funding, checkerPath } from "../funding/guides.ts";
import { guides } from "../lbtt/guides.ts";

export type NavItem = { href: string; label: string; tag?: string; secondary?: boolean };

/** "investigations" is the red Investigations menu; it is not one of the seven sections in HUBS. */
export type HubId = "money" | "benefits" | "homes" | "tax" | "area" | "reps" | "schools" | "investigations";

/**
 * The featured box at the left of each panel. `kind` picks the control:
 * a salary box that opens the calculator, a council picker, a postcode box,
 * the next early payment date, or a plain link.
 */
export type HubFeature = {
  kind: "salary" | "council" | "postcode-area" | "postcode-reps" | "payment-dates" | "link";
  kicker: string;
  title: string;
  text: string;
  cta: string;
  href: string;
};

export type Hub = {
  id: HubId;
  label: string;
  /** The section's front door. */
  href: string;
  intro: string;
  feature: HubFeature;
  groups: { heading: string; jumpLabel?: string; items: NavItem[] }[];
  /** Shown as chips along the bottom of the panel. */
  top: NavItem[];
  /**
   * Pages for someone who needs help today. They stay in their group (so the
   * section page, /browse and the tests still list them), but the menus lift
   * them out into their own band so they are never lost in a long list.
   */
  help?: { title: string; text: string; hrefs: string[] };
};

/** A section's groups as the menus show them: anything in the help band is left out of the lists. */
export function menuGroups(hub: Hub) {
  const lifted = new Set(hub.help?.hrefs ?? []);
  return hub.groups.map((group) => ({ ...group, items: group.items.filter((item) => !lifted.has(item.href)) }));
}

/** The help band's links, in the order given. */
export function helpItems(hub: Hub): NavItem[] {
  const all = hub.groups.flatMap((group) => group.items);
  return (hub.help?.hrefs ?? []).map((href) => all.find((item) => item.href === href)!).filter(Boolean);
}

export const HOMES: Hub = {
  id: "homes",
  label: "Homes & Energy",
  href: "/homes-and-energy",
  intro: "Plan a move, check the bills and find help to keep your home warm.",
  feature: {
    kind: "link",
    kicker: "Free funding check",
    title: "What help could you get?",
    text: "Tell us about your home and the work you need. We’ll show you which schemes to try first.",
    cta: "Check my options",
    href: checkerPath,
  },
  groups: [
    {
      heading: "Buying a home", jumpLabel: "Buying",
      items: [
        { href: guides.costs.href, label: "House buying calculator", tag: "Tool" },
        { href: guides.lbtt.href, label: "LBTT calculator", tag: "Tool" },
        { href: guides.report.href, label: "Home Report costs" },
        { href: guides.fees.href, label: "Compare solicitor fees" },
        { href: guides.first.href, label: "First time buyers" },
        { href: guides.second.href, label: "Second home tax" },
      ],
    },
    {
      heading: "Energy grants", jumpLabel: "Grants",
      items: [
        { href: funding.funding.href, label: "Home energy grants", tag: "Checker" },
        { href: funding.warmer.href, label: funding.warmer.label },
        { href: funding.solar.href, label: funding.solar.label },
        { href: funding.pump.href, label: funding.pump.label },
        { href: funding.insulation.href, label: funding.insulation.label },
        { href: funding.windows.href, label: "Double glazing loans" },
        { href: funding.boiler.href, label: funding.boiler.label },
      ],
    },
    {
      heading: "Household costs", jumpLabel: "Bills",
      items: [
        { href: "/electricity-cost-calculator-scotland", label: "Electricity cost calculator" },
        { href: "/energy-price-cap-scotland", label: "Energy price cap" },
        { href: "/check-council-tax-band", label: "Check your council tax band", secondary: true },
        { href: "/cheapest-place-to-live-in-scotland", label: "Cheapest places to live", secondary: true },
        { href: "/safest-place-to-live-in-scotland", label: "Safest places to live", secondary: true },
        { href: "/simd-postcode-checker", label: "SIMD postcode checker", secondary: true },
        { href: "/compare-areas", label: "Compare two areas", secondary: true },
      ],
    },
  ],
  top: [
    { href: "/council-tax-bands-scotland", label: "Council tax bills" },
    { href: "/warm-home-discount-scotland", label: "Warm Home Discount" },
    { href: "/crisis-grant-scotland#numbers", label: "Urgent help with fuel" },
  ],
};

export const HUBS: Hub[] = [
  {
    id: "money",
    label: "Money",
    href: "/money",
    intro: "Check your wages, work out your take home pay and plan for everyday bills.",
    feature: {
      kind: "salary",
      kicker: "Calculator",
      title: "Take home pay",
      text: "Put in your salary and see what reaches your bank on Scottish tax rates.",
      cta: "Work it out",
      href: "/take-home-pay-calculator-scotland",
    },
    groups: [
      {
        heading: "Pay and tax", jumpLabel: "Pay",
        items: [
          { href: "/take-home-pay-calculator-scotland", label: "Take home pay calculator" },
          { href: "/tax-bands-scotland", label: "Scottish income tax bands" },
          { href: "/scottish-budget-2027-28", label: "Scottish Budget 2027/28" },
          { href: "/take-home-pay-calculator-scotland#all-salaries", label: "Salary after tax tables" },
          { href: "/30000-after-tax-scotland", label: "£30,000 after tax" },
          { href: "/average-salary-scotland", label: "Average salary in Scotland" },
        ],
      },
      {
        heading: "Wages and work", jumpLabel: "Wages",
        items: [
          { href: "/minimum-wage-scotland", label: "Minimum wage Scotland", tag: "Tool" },
          { href: "/minimum-wage-2027", label: "Minimum wage 2027", tag: "April" },
          { href: "/real-living-wage-scotland", label: "Real Living Wage" },
          { href: "/blog/universal-credit-when-you-work-more-hours", label: "Working more hours", tag: "Tool" },
          { href: "/minimum-wage-aberdeen", label: "Minimum wage in Aberdeen" },
          { href: "/minimum-wage-dundee", label: "Minimum wage in Dundee" },
        ],
      },
      {
        heading: "Everyday money", jumpLabel: "Bills",
        items: [
          { href: "/cost-of-living-scotland", label: "Cost of living" },
          { href: "/blog/why-food-prices-stay-high-when-inflation-falls", label: "Food prices" },
          { href: "/scotland-bank-holidays", label: "Scotland bank holidays" },
          { href: "/electricity-cost-calculator-scotland", label: "Electricity cost calculator", secondary: true },
          { href: "/blog/local-housing-allowance-rent-shortfall-scotland", label: "Help with rent", secondary: true },
          { href: HOMES.href, label: HOMES.label, secondary: true },
        ],
      },
    ],
    top: [
      { href: "/minimum-wage-scotland", label: "Minimum wage" },
      { href: guides.costs.href, label: "House buying costs" },
      { href: "/30000-after-tax-scotland", label: "£30,000 after tax" },
      { href: "/average-salary-scotland", label: "Average salary" },
    ],
  },
  {
    id: "benefits",
    label: "Benefits",
    href: "/benefits",
    intro: "What you can claim, how much it is and when it is paid.",
    feature: {
      kind: "payment-dates",
      kicker: "Payment dates",
      title: "Paid early over holidays",
      text: "When a payment falls on a bank holiday, Social Security Scotland pays it early.",
      cta: "All payment dates",
      href: "/social-security-scotland-payment-dates",
    },
    groups: [
      {
        heading: "Benefits and caring", jumpLabel: "Benefits",
        items: [
          { href: "/benefits-calculator", label: "Scottish benefits calculator", tag: "New" },
          { href: "/social-security-scotland-payment-dates", label: "Benefit payment dates" },
          { href: "/adult-disability-payment", label: "Adult Disability Payment" },
          { href: "/adult-disability-payment-phone-number", label: "Adult Disability Payment phone number" },
          { href: "/disability-support-scotland", label: "Disability support and your rights", tag: "New" },
          { href: "/sight-loss-scotland", label: "Sight loss and blindness", tag: "New" },
          { href: "/carer-support-payment", label: "Carer Support Payment" },
          { href: "/young-carers-allowance-scotland", label: "Young Carer Grant" },
        ],
      },
      {
        heading: "Families and winter", jumpLabel: "Families",
        items: [
          { href: "/scottish-child-payment", label: "Scottish Child Payment" },
          { href: "/best-start-grant", label: "Best Start Grant" },
          { href: "/blog/free-school-meals-clothing-grant-scotland", label: "Free school meals and clothing" },
          { href: "/100-energy-payment-scotland", label: "£100 energy payment" },
          { href: "/winter-fuel-payment-scotland", label: "Winter fuel payment" },
          { href: "/winter-heating-payment", label: "Winter Heating Payment" },
          { href: "/warm-home-discount-scotland", label: "Warm Home Discount" },
          { href: checkerPath, label: "Home energy grants", tag: "Checker", secondary: true },
        ],
      },
      {
        heading: "Help and applications", jumpLabel: "Apply",
        items: [
          { href: "/advice", label: "Free advice and casework" },
          { href: "/where-to-apply-scotland", label: "Where to apply" },
          { href: "/benefit-or-crisis-grant-rejected-scotland", label: "Challenge a decision" },
          { href: "/crisis-grant-scotland", label: "Crisis Grants and phone numbers" },
          { href: "/advice/community-care-grant-scotland", label: "Community Care Grants" },
          { href: "/blog/discretionary-housing-payment-scotland", label: "Discretionary Housing Payment" },
          { href: "/blog/local-housing-allowance-rent-shortfall-scotland", label: "Housing benefit and rent gaps" },
          { href: "/struggling-right-now-scotland", label: "Short of money today" },
          { href: "/suicide-scotland-statistics-and-support", label: "Struggling to cope: 24/7 support" },
        ],
      },
    ],
    top: [
      { href: checkerPath, label: "Check energy grants" },
      { href: "/winter-fuel-payment-scotland", label: "Winter fuel payment" },
      { href: "/social-security-scotland-payment-dates", label: "Payment dates" },
    ],
    help: {
      title: "Need help today?",
      text: "Free, fast and confidential.",
      hrefs: ["/struggling-right-now-scotland", "/suicide-scotland-statistics-and-support"],
    },
  },
  HOMES,
  {
    id: "tax",
    label: "Council tax",
    href: "/council-tax-bands-scotland",
    intro: "Your band, your bill and how to pay less.",
    feature: {
      kind: "council",
      kicker: "Your bill",
      title: "Council tax by council",
      text: "Every band from A to H, with water and sewerage included.",
      cta: "Show my bands",
      href: "/council-tax-bands-scotland",
    },
    groups: [
      {
        heading: "Your bill",
        items: [
          { href: "/council-tax-bands-scotland", label: "Bands for every council", tag: "32" },
          { href: "/check-council-tax-band", label: "Check your council tax band" },
          { href: "/council-tax-band-d-scotland", label: "Band D across Scotland" },
          { href: "/council-tax-increase-scotland", label: "Council tax rises and 2027 plans" },
          { href: "/mansion-tax-scotland", label: "Mansion tax (Bands I and J)", tag: "New" },
        ],
      },
      {
        heading: "Pay less",
        items: [
          { href: "/council-tax-reduction-scotland", label: "Council tax reduction" },
          { href: "/single-person-discount-council-tax-scotland", label: "Single person discount" },
          { href: "/water-rates-scotland", label: "Water rates" },
          { href: "/blog/how-council-tax-works-scotland", label: "How council tax works" },
        ],
      },
      {
        heading: "Your council",
        items: [
          { href: "/councils", label: "All 32 council records" },
          { href: "/best-council-in-scotland", label: "Best council in Scotland" },
          { href: "/who-decides", label: "Who decides what" },
        ],
      },
    ],
    top: [
      { href: "/glasgow-council-tax-bands", label: "Glasgow council tax bands" },
      { href: "/council-tax-band-d-scotland", label: "Band D" },
      { href: "/single-person-discount-council-tax-scotland", label: "Single person discount" },
    ],
  },
  {
    id: "area",
    label: "Your area",
    href: "/areas",
    intro: "The local figures, your council and who represents you.",
    feature: {
      kind: "postcode-area",
      kicker: "Postcode",
      title: "Everything about where you live",
      text: "Your council area, its local figures and the people who represent you.",
      cta: "Go",
      href: "/areas",
    },
    groups: [
      {
        heading: "Places",
        items: [
          { href: "/compare-areas", label: "Compare two areas", tag: "New" },
          { href: "/areas", label: "All 32 council areas" },
          { href: "/councils#bin-days", label: "Bin collection days", tag: "New" },
          { href: "/local-guides", label: "Free local guides", tag: "New" },
          { href: "/best-place-to-live-in-scotland", label: "Best places to live", tag: "New" },
          { href: "/where-can-i-afford-to-live-in-scotland", label: "Where can I afford to live?", tag: "Tool" },
          { href: "/cheapest-place-to-live-in-scotland", label: "Cheapest places to live" },
          { href: "/safest-place-to-live-in-scotland", label: "Safest places to live" },
          { href: "/glasgow-vs-edinburgh", label: "Glasgow vs Edinburgh" },
          { href: "/constituencies", label: "All 57 MP areas" },
        ],
      },
      {
        heading: "Local figures",
        items: [
          { href: "/nhs-scotland-waiting-times", label: "NHS waiting times and data", tag: "New" },
          { href: "/nhs-patient-rights-scotland", label: "NHS patient rights and complaints", tag: "New" },
          { href: "/simd-postcode-checker", label: "SIMD postcode checker", tag: "Tool" },
          { href: "/poverty-in-scotland", label: "Poverty in Scotland" },
          { href: "/unemployment-scotland", label: "Unemployment in Scotland" },
          { href: "/life-expectancy-glasgow", label: "Life expectancy in Glasgow" },
          { href: "/crime-rate-glasgow", label: "Crime rate in Glasgow" },
        ],
      },
      {
        heading: "The Glasgow record",
        items: [
          { href: "/glasgow-poverty-statistics", label: "Glasgow poverty statistics" },
          { href: "/why-poverty-is-worse-in-glasgow", label: "Why poverty is worse in Glasgow" },
          { href: "/blog/drug-deaths-scotland-deprivation", label: "Drug deaths and deprivation" },
        ],
      },
    ],
    top: [
      { href: "/compare-areas", label: "Compare two areas" },
      { href: "/areas/glasgow-city", label: "Glasgow" },
      { href: "/poverty-in-scotland", label: "Poverty in Scotland" },
      { href: "/unemployment-scotland", label: "Unemployment" },
    ],
  },
  {
    id: "reps",
    label: "MSPs and MPs",
    href: "/representatives",
    intro: "Who represents you, how to reach them and who decides what.",
    feature: {
      kind: "postcode-reps",
      kicker: "Postcode",
      title: "Find your MSP and MP",
      text: "All eight of your MSPs and your MP, with their official contact details.",
      cta: "Find them",
      href: "/who-is-my-msp",
    },
    groups: [
      {
        heading: "Find yours",
        items: [
          { href: "/who-is-my-msp", label: "Who is my MSP" },
          { href: "/who-is-my-local-councillor-by-postcode", label: "Who is my local councillor" },
          { href: "/representatives/msps", label: "All 129 MSPs" },
          { href: "/representatives", label: "All 57 MPs" },
          { href: "/mp-expenses-scotland", label: "MP expenses and donations" },
        ],
      },
      {
        heading: "Get in touch",
        items: [
          { href: "/email-your-mp-and-msp", label: "Email your MP and MSP", tag: "Tool" },
          { href: "/what-happens-when-you-email-your-mp", label: "What happens when you email" },
          { href: "/blog/how-to-contact-your-mp-or-msp", label: "How to contact them" },
        ],
      },
      {
        heading: "Who decides",
        items: [
          { href: "/who-decides", label: "Who decides what" },
          { href: "/who-is-responsible-for-poverty-in-scotland", label: "Who is responsible for poverty" },
          { href: "/solutions-to-poverty-in-scotland", label: "What would fix it" },
        ],
      },
    ],
    top: [
      { href: "/who-is-my-msp", label: "Who is my MSP" },
      { href: "/email-your-mp-and-msp", label: "Email your MSP" },
      { href: "/who-is-my-local-councillor-by-postcode", label: "Councillors" },
    ],
  },
  {
    id: "schools",
    label: "Schools",
    href: "/schools",
    intro: "Check every Scottish state school, 2026/27 council term dates, school grants and free Modern Studies tools.",
    feature: {
      kind: "link",
      kicker: "2,419 Scottish schools",
      title: "Scottish School Finder",
      text: "Search by postcode, school name or council for class sizes, rolls, staffing and local term dates.",
      cta: "Find a school",
      href: "/schools",
    },
    groups: [
      {
        heading: "Parents & schools",
        items: [
          { href: "/schools", label: "Scottish School Finder", tag: "Tool" },
          { href: "/school-holidays-scotland", label: "School holidays 2026/27", tag: "New" },
          { href: "/school-costs-and-grants-scotland", label: "School costs & grants", tag: "Tool" },
          { href: "/blog/free-school-meals-clothing-grant-scotland", label: "Free school meals & vouchers" },
        ],
      },
      {
        heading: "Modern Studies",
        items: [
          { href: "/modern-studies-practice", label: "Interactive exam trainer", tag: "Tool" },
          { href: "/modern-studies", label: "Modern Studies hub" },
          { href: "/national-5-modern-studies", label: "National 5 Modern Studies" },
          { href: "/higher-modern-studies", label: "Higher Modern Studies" },
          { href: "/advanced-higher-modern-studies", label: "Advanced Higher Modern Studies" },
        ],
      },
      {
        heading: "Papers & teachers",
        items: [
          { href: "/nat-5-modern-studies-past-papers", label: "Nat 5 past papers" },
          { href: "/higher-modern-studies-past-papers", label: "Higher past papers" },
          { href: "/modern-studies-teaching-resources", label: "For teachers (ad free)", tag: "Free" },
          { href: "/causes-of-poverty", label: "Causes of poverty" },
          { href: "/quiz", label: "The Scotland quiz", tag: "9 topics" },
          { href: "/glossary", label: "Plain English glossary" },
          { href: "/faq", label: "Questions and answers" },
        ],
      },
    ],
    top: [
      { href: "/schools", label: "School finder" },
      { href: "/school-holidays-scotland", label: "School holidays" },
      { href: "/modern-studies-practice", label: "Exam trainer" },
      { href: "/higher-modern-studies-past-papers", label: "Higher past papers" },
    ],
  },
];

/** Every investigation (expenses and other probes): the category page. */
export const INVESTIGATIONS: NavItem = { href: "/blog/category/politics-explained", label: "Investigations" };

/**
 * The topic links for Investigations. The header adds the newest stories
 * from the article catalogue. Kept out of HUBS so the
 * seven sections (and the footer columns built from them) stay as they are.
 */
export const INVESTIGATIONS_HUB: Hub = {
  id: "investigations",
  label: "Investigations",
  href: INVESTIGATIONS.href,
  intro: "What the records reveal about Scotland’s NHS, housing, councils and politicians.",
  feature: {
    kind: "link",
    kicker: "NHS Grampian",
    title: "Cancer surgery in Aberdeen",
    text: "Why did so many patients die after surgery? We checked the figures and traced who knew what, and when.",
    cta: "Read the investigation",
    href: "/blog/nhs-grampian-cancer-surgery",
  },
  groups: [
    {
      heading: "MP and MSP expenses",
      items: [
        { href: "/mp-expenses-scotland", label: "MP expenses and donations" },
        { href: "/mp-expenses-scotland/search", label: "Search every MP receipt", tag: "Tool" },
        { href: "/blog/zubir-ahmed-mp-london-hotels-glasgow", label: "Dr Zubir Ahmed’s expenses" },
        { href: "/blog/kilmarnock-mp-23437-electricity-bill", label: "£23,437 energy bill" },
        { href: "/blog/scottish-mps-flights-climate-expenses", label: "£868,378 on London flights" },
        { href: "/blog/scottish-mp-expenses-and-freebies-investigation", label: "Gifts, trips and donors" },
        { href: "/blog/snp-ministerial-cars-scotland", label: "Scottish ministers’ car journeys" },
        { href: "/blog/maree-todd-miami-car-hire", label: "£5,458 on World Cup car hire" },
        { href: "/blog/operation-branchform-snp-money-timeline", label: "Operation Branchform timeline" },
        { href: "/blog/msp-edinburgh-flats-commuter-belt", label: "£623,696 on MSPs’ Edinburgh flats" },
        { href: "/blog/msp-expenses-scotland-investigation", label: "MSP expenses by party" },
      ],
    },
    {
      heading: "NHS and health",
      items: [
        { href: "/blog/scotland-drug-deaths-worst-in-europe", label: "Scotland’s drug deaths crisis" },
        { href: "/blog/nhs-grampian-cancer-surgery", label: "NHS Grampian surgery deaths" },
        { href: "/blog/scotland-ae-waiting-times", label: "The longest A&E waits" },
        { href: "/nhs-scotland-waiting-times", label: "NHS waiting times" },
      ],
    },
    {
      heading: "Housing and homelessness",
      items: [
        { href: "/blog/how-to-cut-homelessness-in-scotland", label: "How to cut homelessness in Scotland" },
        { href: "/blog/rough-sleeping-scotland-christmas", label: "Rough sleeping in Scotland" },
        { href: "/blog/scotland-rent-gap-investigation", label: "Where rent help falls short" },
      ],
    },
    {
      heading: "Councils and crime",
      items: [
        { href: "/blog/crisis-grant-refused-review-scotland", label: "Refused a Crisis Grant?" },
        { href: "/blog/scottish-councils-school-taxi-spending", label: "£94 million on school taxis" },
        { href: "/blog/north-ayrshire-crime-fell-scotland", label: "Where did crime fall?" },
        { href: "/blog/crisis-grant-acceptance-rates-scotland-councils", label: "Who gets a Crisis Grant?" },
      ],
    },
  ],
  top: [
    { href: "/blog/nhs-grampian-cancer-surgery#timeline", label: "NHS Grampian timeline" },
    { href: "/mp-expenses-scotland/search", label: "Receipt Finder" },
    { href: "/mp-expenses-scotland#all-stories", label: "All expenses stories" },
  ],
};

/** One dated list for both menus. Keep the shorter link titles where available. */
export function investigationsMenu(articles: NavItem[]): Hub {
  // Three is enough to show what is new. Any more and unrelated stories pile up together again.
  const latest = articles.slice(0, 3);
  // Leave lookup tools first, then use publication order within each topic too.
  const order = new Map(articles.map((item, index) => [item.href, index]));
  const { groups } = INVESTIGATIONS_HUB;
  const titles = new Map(groups.flatMap(group => group.items.map(item => [item.href, item.label] as const)));
  const recent = new Set(latest.map(item => item.href));
  return {
    ...INVESTIGATIONS_HUB,
    groups: [
      { heading: "Latest investigations", items: latest.map(item => ({ ...item, label: titles.get(item.href) ?? item.label })) },
      ...groups.map(group => ({
        ...group,
        items: group.items
          .filter(item => !recent.has(item.href))
          .sort((a, b) => (order.get(a.href) ?? -1) - (order.get(b.href) ?? -1)),
      })),
    ].filter(group => group.items.length > 0),
  };
}

/** Every post: explainers, guides and investigations. Phone menu, 404 and /browse. */
export const EXPLAINERS: NavItem = { href: "/blog", label: "Explainers" };

/** The pages that make the site checkable. Footer, phone menu and /browse. */
export const EVIDENCE: NavItem[] = [
  { href: "/data", label: "Download the data" },
  { href: "/methods", label: "Methods and sources" },
  { href: "/corrections", label: "Corrections" },
  { href: "/press", label: "Press and reuse" },
  { href: "/updates", label: "What changed" },
  { href: "/accessibility", label: "Accessibility" },
];

/** Footer and phone menu links. */
export const ABOUT: NavItem[] = [
  { href: "/about", label: "About Scotland Counted" },
  { href: "/the-count", label: "The Count" },
  { href: "/for-organisations", label: "For organisations" },
  { href: "/advice", label: "Free confidential advice" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
];

/** Every section front door plus Investigations and Explainers: the 404 and anywhere that needs the short list. */
export const PRIMARY: NavItem[] = [...HUBS.map((hub) => ({ href: hub.href, label: hub.label })), INVESTIGATIONS, EXPLAINERS];

/** CSS colour for a section, themed for the page. */
export const hubColor = (id: HubId) => `var(--hub-${id})`;
/** CSS colour for a section's dot on the navy header bar. */
export const hubBarColor = (id: HubId) => `var(--hub-${id}-bar)`;

/** The section a path belongs to, so the phone menu can open on the right one. */
export function hubForPath(pathname: string): HubId | null {
  for (const hub of HUBS) {
    if (pathname === hub.href) return hub.id;
    if (hub.groups.some((group) => group.items.some((item) => !item.secondary && item.href === pathname))) return hub.id;
  }
  if (pathname.startsWith("/schools") || pathname.startsWith("/classroom") || pathname.startsWith("/school-")) return "schools";
  if (pathname.startsWith("/areas") || pathname.startsWith("/constituencies") || pathname.startsWith("/indicators")) return "area";
  if (pathname.startsWith("/representatives")) return "reps";
  if (pathname.startsWith("/councils") || pathname.endsWith("-council-tax-bands") || pathname.startsWith("/council-tax-band-")) return "tax";
  if (pathname.endsWith("-after-tax-scotland")) return "money";
  if (
    pathname.startsWith("/mp-expenses-scotland") ||
    pathname.startsWith(INVESTIGATIONS.href) ||
    INVESTIGATIONS_HUB.groups.some((group) => group.items.some((item) => !item.secondary && item.href === pathname))
  ) {
    return "investigations";
  }
  return null;
}
