import { timetable } from "./pensionAge";
export const rules = [
  ["Health and work","We use the LCWRA amount on a current Universal Credit statement. Only one applies per couple. The same person cannot also receive the carer element. If there’s no Universal Credit award yet, we show the basic estimate and keep the possible health amount separate. We leave unconfirmed rates out of totals. Reporting before 6 April 2026, protected awards, severe lifelong conditions and end of life rules can affect the rate.","https://www.gov.uk/guidance/universal-credit-what-you-could-get-if-you-have-a-health-condition-or-disability"],
  [
    "Quick and full estimates",
    "Both checks use the same rates and income rules. Weekly, two-weekly and four-weekly wages are converted to an average month. Estimates from average wages and uncertain rent stay out of the annual total. A starting allowance on its own does not tell you what you will receive.",
    "https://www.gov.uk/universal-credit/how-your-wages-affect-your-payments",
  ],
  [
    "Pension Credit and children",
    "The weekly income level can rise by £69.98 per qualifying child, or £81.07 for the first child born before 6 April 2017. A disabled child can add £37.93 or £118.46 more. We show these amounts as a reference only and leave the final family award for an individual check.",
    "https://www.gov.uk/pension-credit/what-youll-get",
  ],
  [
    "Pension Credit backdating",
    "You can ask for up to three months. We illustrate at most 12 full weeks within these rates, assuming the same entitlement throughout. The Pension Service checks actual dates and changes in circumstances.",
    "https://www.gov.uk/pension-credit/how-to-claim",
  ],
  [
    "Universal Credit statement dates",
    "Use a completed assessment month from the award statement. For dates that can move after a short month, enter both the start and end shown.",
    "https://www.legislation.gov.uk/uksi/2013/376/regulation/21",
  ],

  [
    "Savings Credit",
    "For a simple pension and savings case we check whether State Pension age fell before 6 April 2016. If it did for both partners, or for a single claimant, the weekly starting points are £329.75 for couples and £208.07 for single people. We take 60% of income above that point, up to £20.10 or £17.96, then deduct 40% of income above the applicable minimum. We round each part in the claimant’s favour. Uncertain dates and protected claims need individual advice.",
    "https://www.legislation.gov.uk/uksi/2002/1792/regulation/7/data.htm",
  ],
  [
    "Weeks without a rent charge",
    "For weekly rent, we multiply the weekly charge by the number of charged weeks and divide by 12 for Universal Credit. If the number is unknown we label the illustration separately.",
    "https://www.gov.uk/government/publications/universal-credit-and-landlords/universal-credit-and-rented-housing-guide-for-landlords",
  ],
  [
    "Competing carer claims",
    "Only one person can normally claim the carer element for the same person. Ask for advice if another household is claiming.",
    "https://www.legislation.gov.uk/uksi/2013/376/regulation/29",
  ],
  [
    "Pension Credit for carers",
    "A current underlying entitlement may count even when the carer payment itself is £0. We need the actual weekly payment to avoid counting it twice.",
    "https://www.gov.uk/government/publications/pension-credit-technical-guidance/a-detailed-guide-to-pension-credit-for-advisers-and-others",
  ],
  [
    "Possible Pension Credit after a carer award",
    "We check the carer’s own State Pension against £86.45 a week and count any remaining basic carer payment as income. We show only the possible increase in Pension Credit, separately from the main estimate. Ask about effects on the person receiving care before claiming.",
    "https://www.mygov.scot/carer-support-payment/overlapping-benefits",
  ],
  [
    "Best Start Grant and Best Start Foods",
    "We use the child’s date of birth to check whether the School Age Payment deadline has passed. We flag Best Start Foods during pregnancy and for children under 3. Each payment has its own application dates.",
    "https://www.mygov.scot/best-start-grant-best-start-foods",
  ],
  [
    "New Style Jobseeker’s Allowance",
    "Having no wages is a reason to check. Age, availability for work, hours and National Insurance contributions matter. We don’t include it in the total.",
    "https://www.gov.uk/guidance/new-style-jobseekers-allowance",
  ],
  [
    "Private tenants under 35",
    "For a single private tenant under 35 without children, we suggest one bedroom if they receive the daily living part of ADP or PIP, middle or highest rate DLA care, or Armed Forces Independence Payment. Mobility alone does not qualify. Check other exceptions before using the shared room rate.",
    "https://www.gov.uk/housing-and-universal-credit/renting-from-private-landlord",
  ],

  [
    "Carer payments and supplements",
    "We use the basic weekly award without the Scottish supplements. For Universal Credit we convert it to a monthly deduction. Tell the DWP about caring even when no carer payment is made.",
    "https://www.mygov.scot/carer-support-payment",
  ],
  [
    "Children and carers on Universal Credit",
    "We check the £209.34 monthly carer element and the £164.79 or £514.71 disabled child amount. A person can’t get both the carer element and LCWRA. Their partner can still get the carer element.",
    "https://www.gov.uk/universal-credit/what-youll-get",
  ],
  [
    "Benefit cap exemptions",
    "We check for the reported disability payments and qualifying caring circumstances covered by this calculator. Other exemptions and grace periods need a separate check.",
    "https://www.gov.uk/benefit-cap/when-youre-not-affected",
  ],
  [
    "Recent wages",
    "The last 30 days are only a guide. Use the actual dates on a Universal Credit statement if available. A month with extra paydays can change the award. We do not multiply a weekly worker’s payslip month by twelve.",
    "https://www.gov.uk/guidance/universal-credit-and-earnings",
  ],

  [
    "Care by day and at night",
    "We check frequent personal help or continual supervision to avoid serious danger during the day separately from prolonged or repeated help or watching over at night. A single task or the number of days alone cannot establish a rate. Only Social Security Scotland can decide the award.",
    "https://www.socialsecurity.gov.scot/publications/2017/03/pension-age-disability-payment-decision-making-guide/pages/definitions/common-definitions",
  ],
  [
    "Rent estimates",
    "For a council or housing association tenant who only knows the rent, we can illustrate Universal Credit using the full rent before reductions. This is outside annual estimates and does not establish an award.",
    "https://www.gov.uk/housing-and-universal-credit",
  ],

  [
    "Postcodes and private rent",
    "We suggest a council from the Scottish postcode lookup and a rental area only where there is one clear match in Rent Service Scotland’s April 2023 list. Confirm the area before using the rent limit. A district file is requested, but the full postcode stays in the browser.",
    "https://www.gov.scot/publications/foi-202300368850/",
  ],
  [
    "Weekly pay",
    "For one Scottish employee we use the same tax and National Insurance calculations as our salary calculator, over 52 weeks. Actual pay dates matter for Universal Credit. An estimate from hours stays outside the annual benefit total.",
    "https://www.gov.uk/universal-credit/how-your-wages-affect-your-payments",
  ],
  [
    "Carer earnings",
    "Where a payslip already deducts the full employee pension contribution we add half back. Only include expenses accepted by Social Security Scotland.",
    "https://www.mygov.scot/carer-support-payment/if-you-work",
  ],
  [
    "Children in education",
    "Birth dates help us identify age limits and whether the oldest child was born before 6 April 2017. Check responsibility and school or training details with the benefit provider.",
    "https://www.gov.uk/guidance/universal-credit-if-you-have-children",
  ],
  [
    "State Pension age",
    "We check the date of birth against the UK timetable. The date someone retired or started taking a private pension doesn’t change their State Pension age. For births before 6 December 1953 we confirm that State Pension age has been reached. For some birthdays the historical timetable affects Savings Credit, so we offer an optional check. Future dates can change if the law changes.",
    timetable,
  ],
  [
    "Pension Credit",
    "We compare weekly pension income after tax with £238 for one person or £363.25 for two pensioners living together as a couple. We add £1 of assumed weekly income for every £500 or part of £500 above £10,000 in countable savings. We only model simple households. We leave children, complex income and housing additions for an individual check.",
    "https://www.gov.uk/pension-credit/eligibility",
  ],
  [
    "Disability and caring",
    "For someone living alone with a confirmed qualifying award and no carer payment we include the £86.05 severe disability addition. A mobility award alone doesn’t qualify. A confirmed carer award can add £48.15 per qualifying person, even if a pension prevents payment. We count actual basic carer payments as income. Future disability awards are shown separately. For a couple who both have a qualifying award we add £172.10 a week. It’s £86.05 if someone is paid a carer benefit for one of them. If only one has an award, we add £86.05 when the other is blind or severely sight impaired and nobody is paid to care for the one with the award. If an answer is missing we leave the addition out and say so.",
    "https://www.gov.uk/pension-credit/what-youll-get",
  ],
  [
    "Universal Credit",
    "We use one assessment month. Standard allowances range from £338.58 to £666.97. We allow £303.94 per qualifying child plus £47.94 for a first child born before 6 April 2017. We use eligible housing costs and 85% of eligible childcare up to £1,071.09 for one child or £1,836.16 for more. Couples can usually get childcare help if both work, or if one works and the other has limited capability for work, cares for a severely disabled person or is away for a while. We exclude transitional protection, sanctions and debt deductions. For health payments, see Health and work. Childcare support ends on 31 August after a child turns 16.",
    "https://www.gov.uk/universal-credit/what-youll-get",
  ],
  [
    "Pay and savings",
    "We deduct 55p per £1 of net earnings after any applicable work allowance. For households with children or a confirmed limited capability for work decision that’s £427 with housing costs or £710 without. We deduct £4.35 for each £250 or part above £6,000 in countable savings. Over £16,000 we refer for advice.",
    "https://www.gov.uk/guidance/universal-credit-money-savings-and-investments",
  ],
  [
    "Benefit cap",
    "We leave childcare costs out of the cap. If the rest of the estimated award and Child Benefit could exceed it and no exemption is identified, we keep Universal Credit out of the annual total. Ask about exemptions, grace periods and help with rent. Check before claiming if another benefit might stop.",
    "https://www.gov.uk/benefit-cap",
  ],
  [
    "Children",
    "We show full household Child Benefit rates before any income tax charge, and Scottish Child Payment for children under 16 where a qualifying benefit and responsibility are confirmed by Social Security Scotland. These are checks outside the total.",
    "https://www.mygov.scot/scottish-child-payment",
  ],
  [
    "Housing Benefit",
    "We only estimate the eligible rent for straightforward pension age households reporting Guarantee Credit, using a council confirmed amount and assuming no deductions. A household with other adults needs a separate check.",
    "https://www.gov.uk/housing-benefit/what-youll-get",
  ],
  [
    "Private rent",
    "Monthly Local Housing Allowance limits depend on the rental area and bedroom entitlement. The smaller of eligible rent and this limit is a starting figure for Universal Credit, before any other deductions.",
    "https://www.gov.uk/csv-preview/69d657392ea7bc150a394ae5/scotland-rates-2026-to-2027.csv",
  ],
  [
    "Child Benefit",
    "The full weekly rate is £27.05 for the first qualifying child and £17.90 for each other qualifying child. The high income charge can reduce the net benefit.",
    "https://www.gov.uk/child-benefit/what-youll-get",
  ],
  [
    "Help with health costs",
    "Guarantee Credit and certain Universal Credit awards can help with dental treatment, glasses and hospital travel. Check earnings, recent assessment periods and receipts.",
    "https://www.nhsinform.scot/care-support-and-rights/health-rights/access/health-costs/help-with-health-costs-if-youre-on-a-low-income-or-benefits/",
  ],
  [
    "Pension Age Disability Payment",
    "Care and supervision needs are assessed individually. We show possible rates without assuming an award.",
    "https://www.mygov.scot/pension-age-disability-payment",
  ],
  [
    "Carer Support Payment",
    "We check hours, earnings and the benefit received by the person who needs care. Overlapping payments and the official assessment can change the result.",
    "https://www.mygov.scot/carer-support-payment",
  ],
  [
    "Council Tax",
    "We use the council’s 2026/27 band charge. A band A home with a disability reduction pays five ninths of band D. We show the 25% discount where one adult reports no discount or reduction. We leave out water, sewerage and past refunds.",
    "https://www.mygov.scot/council-tax/discounts-exemptions-and-reductions",
  ],
  [
    "Council Tax Reduction",
    "We take off the single person discount, then compare weekly income with the level set for the household. At or below the level the whole charge is covered. Above it the help drops by 20p for every £1. We use the 2026/27 amounts for people under and over State Pension age, with the additions for children, disability, caring and health. Guarantee Credit normally covers the whole charge. We keep the figure separate from the main total because it needs its own claim to the council.",
    "https://www.legislation.gov.uk/ssi/2026/56/contents/made",
  ],
  [
    "Council Tax Reduction and Universal Credit",
    "The council counts wages after the part it ignores, carer payments, assumed income from savings above £6,000 and the Universal Credit amounts for children and childcare. The rest of the award doesn’t count. We take off childcare costs, up to £290 a week for one child or £497 for more. Someone who doesn’t claim Universal Credit is assessed in a slightly different way.",
    "https://www.legislation.gov.uk/ssi/2021/249/regulation/57",
  ],
  [
    "Council Tax Reduction in bands E to H",
    "These homes have a second rule. It can cover the extra charge added to the higher bands in 2017 when weekly income is £321 or less for a single person without children, or £479 or less for everyone else. It tapers off above that. We show whichever rule pays more. Homes with other adults, students and people who work for themselves need a check by the council.",
    "https://www.legislation.gov.uk/ssi/2021/249/regulation/14",
  ],
  [
    "£100 energy payment",
    "We check the bill and exemption on 30 November 2026. A move needs the council for the old address. We use the same notices as our £100 checker. The payment stays out of yearly totals.",
    "https://www.gov.scot/publications/local-government-finance-circular-11-2026-gbp100-energy-payment-guidance-for-local-authorities/",
  ],
];
