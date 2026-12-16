import { councilTaxByBand, waterCharges2026 } from "./councilTax.ts";

export type Plan = {
  source: string; extra?: string; meeting?: string; note: string;
} & ({ stage: "No rate verified"; rate?: never } |
  { stage: "Example only" | "Planning figure" | "Proposed" | "Confirmed"; rate: number });

export const plans: Record<string, Plan> = {
  "aberdeen-city": {
    "source": "https://engage.zencity.io/aberdeen-city-council-uk/en-GB/projects/aberdeencitybudget27-28",
    "note": "The consultation closed on 7 December. Feedback is due at the March budget meeting.",
    "stage": "No rate verified",
    "meeting": "March 2027"
  },
  "aberdeenshire": {
    "source": "https://aberdeenshire.moderngov.co.uk/mgAi.aspx?ID=13454",
    "note": "The council used 8% for next year when it agreed this year’s budget. It called that figure indicative.",
    "stage": "Planning figure",
    "rate": 8,
    "meeting": "25 February 2027",
    "extra": "https://aberdeenshire.moderngov.co.uk/ieListMeetings.aspx?Act=later&CId=142&D=202506261015&MD=ielistmeetings"
  },
  "angus": {
    "source": "https://www.angus.gov.uk/sites/default/files/2026-02/Report%2065_Council%20Delivery%20Plan%202026-27_App2.pdf#page=16",
    "note": "The council used 6.5% as an example in its plan. The second survey closes on 21 December. A separate budget meeting is needed.",
    "stage": "Example only",
    "rate": 6.5,
    "extra": "https://engage.angus.gov.uk/angus-council-budget-consultation-2027-28-phase-2"
  },
  "argyll-and-bute": {
    "source": "https://www.argyll-bute.gov.uk/moderngov/documents/s237467/Budget%20Outlook%20-%20December%202026.pdf",
    "note": "The paper for 17 December uses 5% in its budget forecasts. The full budget papers are due in February.",
    "stage": "Planning figure",
    "rate": 5
  },
  "city-of-edinburgh": {
    "source": "https://consultationhub.edinburgh.gov.uk/bi/council-budget-2027-28/",
    "note": "The budget survey closes on 13 January 2027. It asks what rise residents would support. Officers will put forward plans in February.",
    "stage": "No rate verified"
  },
  "clackmannanshire": {
    "source": "https://www.clacks.gov.uk/council/budget2728/",
    "note": "The first survey closed on 13 December. A second consultation on specific changes is planned for January.",
    "stage": "No rate verified",
    "meeting": "February 2027"
  },
  "dumfries-and-galloway": {
    "source": "https://www.dumfriesandgalloway.gov.uk/news/2026/council-consider-future-budget-planning-approach",
    "note": "The council outlined a possible February budget meeting. We could not verify a final date.",
    "stage": "No rate verified"
  },
  "dundee-city": {
    "source": "https://www.dundeecity.gov.uk/service-area/corporate-services/corporate-finance/budget-consultation-27-28-frequently-asked-questions-faqs",
    "note": "The survey closes at noon on 18 December. The 16% example shows what it would take to fill the gap through tax alone. The council has not proposed that rise in this paper.",
    "stage": "No rate verified"
  },
  "east-ayrshire": {
    "source": "https://www.east-ayrshire.gov.uk/CouncilAndGovernment/CouncilTax/Budget-information.aspx",
    "note": "The published rate covers 2026/27. We could not verify the next rate or vote date.",
    "stage": "No rate verified"
  },
  "east-dunbartonshire": {
    "source": "https://www.eastdunbarton.gov.uk/about/our-council/consultations/closed-consultations/budget-consultation-202728/",
    "note": "The survey closed on 23 November. Councillors expect to set the budget in March.",
    "stage": "No rate verified",
    "meeting": "March 2027"
  },
  "east-lothian": {
    "source": "https://www.eastlothian.gov.uk/news/2026/consultation-launched-202728-council-budget",
    "note": "The consultation closed on 4 December. The council asked what rise residents would support.",
    "stage": "No rate verified",
    "meeting": "February 2027"
  },
  "east-renfrewshire": {
    "source": "https://eastrenfrewshire.gov.uk/media/11795/Council-Papers-10-September-2025/pdf/Council_Papers_-_10_September_2025.pdf?m=1756738701570#page=75",
    "note": "The council calendar lists a February budget meeting at 10am. The date can move.",
    "stage": "No rate verified",
    "meeting": "24 February 2027"
  },
  "falkirk": {
    "source": "https://www.falkirk.gov.uk/budgets-spending-and-performance/explaining-our-budget",
    "note": "The council lists a £16.1 million gap for 2027/28. It has not put a percentage on council tax in this update.",
    "stage": "No rate verified"
  },
  "fife": {
    "source": "https://www.fife.gov.uk/about-your-council/politicians-and-committees/committees/fife-wide-or-strategic/fife-council/meetings/fife-council-25-february-2027",
    "note": "The council used 5% in its June forecast. The February budget meeting is listed for 10am.",
    "stage": "Planning figure",
    "rate": 5,
    "meeting": "25 February 2027",
    "extra": "https://www.fife.gov.uk/__data/assets/file/0013/42331/Fife-Council-25-26-Annual-Audit-Report.pdf#page=54"
  },
  "glasgow-city": {
    "source": "https://onlineservices.glasgow.gov.uk/CouncillorsandCommittees/viewSelectedPack.asp?c=P6J5FQZLDXNTUTZL",
    "note": "The council has asked for a report on what the Scottish Budget means for Glasgow. Its estimates of a funding gap do not tell us what your bill will be.",
    "stage": "No rate verified"
  },
  "highland": {
    "source": "https://www.highland.gov.uk/news/article/17595/council-launches-budget-survey-and-online-ideas-board",
    "note": "The budget simulator closes on 18 December. The survey and ideas board close on 8 January 2027.",
    "stage": "No rate verified",
    "meeting": "4 March 2027",
    "extra": "https://www.highland.gov.uk/download/meetings/id/88000/Item%25204.%2520Medium%2520Term%2520Financial%2520Plan%2520202728%2520%E2%2580%2593%2520202930"
  },
  "inverclyde": {
    "source": "https://www.inverclyde.gov.uk/news/2026/mar/2026-28-inverclyde-budget-and-council-tax-agreed",
    "note": "The council gave 7.9% as a guide for 2027/28 when it set the previous year’s rate.",
    "stage": "Planning figure",
    "rate": 7.9
  },
  "midlothian": {
    "source": "https://www.midlothian.gov.uk/news/article/4036/council_sets_balanced_budget_and_9_council_tax_rise",
    "note": "The council agreed a plan in February 2025 that included an 8% rise for 2027/28. Check again when it sets next year’s bill.",
    "stage": "Planning figure",
    "rate": 8,
    "extra": "https://www.midlothian.gov.uk/news/article/3861/council_sets_balanced_budget_and_council_tax_rates"
  },
  "moray": {
    "source": "https://engage.moray.gov.uk/",
    "note": "The council’s earlier plan used 6%. The survey on savings and charges closes on 5 January 2027.",
    "stage": "Planning figure",
    "rate": 6,
    "extra": "https://newsroom.moray.gov.uk/news/moray-council-confirms-council-tax-rates-for-202627"
  },
  "na-h-eileanan-siar": {
    "source": "https://www.cne-siar.gov.uk/gd/node/2689",
    "note": "The Comhairle’s March plan used 5%. A survey opened on 30 November before more detailed proposals.",
    "stage": "Planning figure",
    "rate": 5,
    "extra": "https://www.cne-siar.gov.uk/sites/default/files/imce/Committees/Policy%20and%20Resources%20Committee/2026/March/Q-17B-Comhairle-Medium-Term-Financial-Plan.pdf#page=8"
  },
  "north-ayrshire": {
    "source": "https://www.north-ayrshire.gov.uk/news/council-launches-202728-budget-engagement",
    "note": "The survey closed on 11 December. Its £8.3 million gap was an estimate before any tax rise or use of reserves.",
    "stage": "No rate verified"
  },
  "north-lanarkshire": {
    "source": "https://www.northlanarkshire.gov.uk/your-community/council-budget-2027-28",
    "note": "The council asked residents about savings. The gap shown on its page covers three years of budgets.",
    "stage": "No rate verified"
  },
  "orkney-islands": {
    "source": "https://www.orkney.gov.uk/latest-news/council-launches-2026-budget-survey",
    "note": "The budget survey closes on 20 December. It asks for views on council tax and charges.",
    "stage": "No rate verified",
    "meeting": "March 2027"
  },
  "perth-and-kinross": {
    "source": "https://consult.pkc.gov.uk/corporate-democratic-services/budget-2026-27/",
    "note": "The council set 3.75% aside as a planning figure in December 2025. It can still change.",
    "stage": "Planning figure",
    "rate": 3.75
  },
  "renfrewshire": {
    "source": "https://www.renfrewshire.gov.uk/council-and-elections/budget-and-performance/council-budget/council-budget-2026-2027",
    "note": "The council normally sets its rate in February. We could not verify the 2027 meeting date.",
    "stage": "No rate verified"
  },
  "scottish-borders": {
    "source": "https://www.scotborders.gov.uk/budgets-finance/budget-2018-2023",
    "note": "The council used 5% in its longer term plan. It reviews that number each year.",
    "stage": "Planning figure",
    "rate": 5,
    "meeting": "February 2027",
    "extra": "https://www.scotborders.gov.uk/downloads/file/12692/financial-strategy-and-resources-2026-27#page=12"
  },
  "shetland-islands": {
    "source": "https://www.shetland.gov.uk/plan/appendixes",
    "note": "A separate consultation covers second homes and empty properties. It does not set the general rise for occupied homes.",
    "stage": "No rate verified"
  },
  "south-ayrshire": {
    "source": "https://www.south-ayrshire.gov.uk/council-news/Residents-invited-to-help-shape-South-Ayrshire-Council-s-2027-28-budget",
    "note": "The council’s Budget Builder runs until 15 January 2027. Its estimate of the funding gap allows for several options.",
    "stage": "No rate verified",
    "meeting": "February 2027"
  },
  "south-lanarkshire": {
    "source": "https://www.southlanarkshire.gov.uk/comments-complaints-consultations/budget-consultation-2",
    "note": "The latest vote we could verify was for 2026/27. We could not confirm next year’s tax or meeting date.",
    "stage": "No rate verified",
    "extra": "https://www.southlanarkshire.gov.uk/politicians-1/committees-meetings-decisions"
  },
  "stirling": {
    "source": "https://www.stirling.gov.uk/news/survey-launched-on-proposals-to-bridge-next-year-s-budget-gap-1/",
    "note": "The council is asking for views on how to close a £9.5 million gap. The survey closes on 20 December.",
    "stage": "No rate verified",
    "meeting": "Late February 2027"
  },
  "west-dunbartonshire": {
    "source": "https://www.west-dunbarton.gov.uk/council/key-council-documents/budget-conversations",
    "note": "The council gives examples of 5%, 10% and 15%. These show different options. Its budget timetable lists 16 December and 3 March.",
    "stage": "No rate verified",
    "meeting": "3 March 2027"
  },
  "west-lothian": {
    "source": "https://www.westlothian.gov.uk/article/90870/5-billion-funding-gap-for-scotlands-public-services-the-West-Lothian-impact",
    "note": "The council’s longer term plan used 4.5%. It says this figure is under review.",
    "stage": "Planning figure",
    "rate": 4.5,
    "extra": "https://www.westlothian.gov.uk/media/69088/Revenue-Budget/pdf/Revenue_budget.pdf"
  }
};

export function taxScenario(slug: string, band: string, percent: number | undefined) {
  const current = councilTaxByBand[slug][band];
  const charges = waterCharges2026[band];
  const water = charges.water + charges.wasteWater;
  const rise = percent === undefined ? null : Math.round(current * percent) / 100;
  return {current, water, rise, future: rise === null ? null : Math.round((current + rise) * 100) / 100};
}
