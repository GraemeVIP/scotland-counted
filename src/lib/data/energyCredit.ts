export const creditChecked = "17 December 2026";
export type LocalCredit = { url: string; update?: string; timing?: string; paidInFull?: string; checked?: string };
export const creditByCouncil: Record<string, LocalCredit> = {
  "aberdeen-city": {"url": "https://www.aberdeencity.gov.uk/council-services/council-tax/"},
  "aberdeenshire": {"url": "https://www.aberdeenshire.gov.uk/council-tax/charges"},
  "angus": {"url": "https://www.angus.gov.uk/council_tax/council_tax_banding_and_charges"},
  "argyll-and-bute": {
    url: "https://www.argyll-bute.gov.uk/council-tax-and-benefits/money-advice/scottish-government-ps100-energy-payment",
    timing: "Letters from 17 December 2026",
    update: "No application needed. Your last monthly Direct Debit falls by up to £100 in January if you pay over 10 months or March if you pay over 12. Weekly Direct Debits change automatically. If you pay by standing order, check your bill and adjust it yourself. If unsure, call 01546 605511 before paying.",
    paidInFull: "You can ask for a refund of any credit left on your account.",
    checked: "20 December 2026",
  },
  "city-of-edinburgh": {"url": "https://www.edinburgh.gov.uk/counciltaxbands"},
  "clackmannanshire": {
    url: "https://www.clacks.gov.uk/housing/scottishenergypaymentfaq/",
    timing: "December 2026 for the first group",
    update: "Check your account online. The first letters go out in early January. The council will reduce your January Direct Debit automatically. Some exemptions and cases needing extra checks may take until the end of January.",
    paidInFull: "Any credit left will reduce your 2027/28 bill.",
    checked: "20 December 2026",
  },
  "dumfries-and-galloway": {
    url: "https://www.dumfriesandgalloway.gov.uk/news/2026/ps100-household-energy-payment-0",
    timing: "22 December 2026",
    update: "No application needed. Look out for an email or letter sent around 23 December. Leave your Direct Debit in place. If you pay manually, use the balance on your notice to adjust your January payment.",
    paidInFull: "Any credit left goes towards your 2027/28 bill unless you ask for a refund.",
    checked: "20 December 2026",
  },
  "dundee-city": {
    url: "https://www.dundeecity.gov.uk/news/article?article_ref=5184",
    timing: "Final instalment for Direct Debit",
    update: "If you qualify and pay by Direct Debit, Dundee will take £100 less from your last payment. Check your bill for the date. Some exempt homes qualify too. The council is working on a way for those households to ask for a refund and will give more details in the new year.",
    paidInFull: "If you have paid your 2026/27 bill, Dundee will use any credit left to reduce your 2027/28 bill.",
  },
  "east-ayrshire": {
    url: "https://www.east-ayrshire.gov.uk/community/cost-of-living/energy/energy-payment.aspx",
    timing: "By 31 December 2026",
    update: "The council adds the credit automatically. Your last Direct Debit will go down in January if you pay over 10 months or March if you pay over 12. Contact the council if you need help sooner or think you qualify and have no letter by 15 January.",
    paidInFull: "Any credit left moves to your next bill in April 2027. Contact the council if you need help before then.",
    checked: "20 December 2026",
  },
  "east-dunbartonshire": {"url": "https://www.eastdunbarton.gov.uk/services/a-z-of-services/council-tax/council-tax-202627/"},
  "east-lothian": {"url": "https://www.eastlothian.gov.uk/council-tax/your-bills-bands-and-charges/council-tax-bands-and-charges/council-tax-charges-202627"},
  "east-renfrewshire": {"url": "https://eastrenfrewshire.gov.uk/article/1214/Apply-for-a-council-tax-reduction"},
  "falkirk": {"url": "https://www.falkirk.gov.uk/council-tax/council-tax-water-and-waste-charges"},
  "fife": {
    url: "https://www.fife.gov.uk/housing/council-tax/100-energy-payment-council-tax-credit",
    timing: "Mid December 2026 target",
    update: "No application needed. Fife checks your circumstances on 30 November. It includes Second Adult Rebate and some exempt homes. For Direct Debit, the £100 comes off January’s payment automatically. Leave your Direct Debit in place. If you pay another way, check the letter from Fife before changing what you pay.",
    paidInFull: "Fife says your £100 will come off the council tax bill for 2027/28. If your home is exempt and you qualify, the council will write to you separately.",
  },
  "glasgow-city": {"url": "https://my.glasgow.gov.uk/"},
  "highland": {"url": "https://www.highland.gov.uk/council-tax/council-tax-scottish-water-charges/2"},
  "inverclyde": {"url": "https://www.inverclyde.gov.uk/council-and-government/council-tax/about-paying-council-tax"},
  "midlothian": {"url": "https://www.midlothian.gov.uk/council-tax"},
  "moray": {"url": "https://www.moray.gov.uk/council-tax/reductions/"},
  "na-h-eileanan-siar": {"url": "https://www.cne-siar.gov.uk/news/2026/scam-warning-ps100-energy-support-payment", "update": "The Comhairle says it will publish details of how it will pay the credit. It warns against giving bank details in reply to unexpected messages."},
  "north-ayrshire": {
    url: "https://www.north-ayrshire.gov.uk/news/update-on-100-support-with-energy-costs",
    timing: "Credit added. Payments change in January",
    update: "The Direct Debit due on 28 December stays the same. If you pay over 10 months, January’s payment drops by £100. If you pay over 12 months, the saving is spread across January, February and March. Check your bill dated 17 December.",
    paidInFull: "If your account is in credit, you can ask for a refund through MyNAC, the council website or the council tax team.",
    checked: "20 December 2026",
  },
  "north-lanarkshire": {"url": "https://www.northlanarkshire.gov.uk/pay-bill"},
  "orkney-islands": {"url": "https://www.orkney.gov.uk/benefits-council-tax-and-money/council-tax"},
  "perth-and-kinross": {"url": "https://my.pkc.gov.uk/en"},
  "renfrewshire": {
    url: "https://www.renfrewshire.gov.uk/news/2026/eligible-renfrewshire-households-receive-ps100-household-energy-payment",
    update: "You do not need to apply. If you qualify, the council will write to tell you what to do next. For most households the £100 will come off this year’s bill, including water and sewerage charges.",
  },
  "scottish-borders": {"url": "https://www.scotborders.gov.uk/benefits-grants/cost-living-crisis-support/3", "update": "The council says you do not need to contact it just now. It will publish more details about how it will add the credit and whether you need to do anything."},
  "shetland-islands": {"url": "https://www.shetland.gov.uk/council-tax/council-tax-charges-bands"},
  "south-ayrshire": {
    url: "https://south-ayrshire.gov.uk/energy-payment",
    timing: "December 2026",
    update: "Check your revised bill for the new amounts. The council will change your Direct Debit automatically. If your home is fully exempt and you qualify, the council will contact you separately.",
    paidInFull: "Any credit left will reduce your 2027/28 bill.",
    checked: "20 December 2026",
  },
  "south-lanarkshire": {"url": "https://www.southlanarkshire.gov.uk/pay-2/council-tax-bill"},
  "stirling": {"url": "https://www.stirling.gov.uk/council-tax/council-tax-bands-and-charges/"},
  "west-dunbartonshire": {"url": "https://www.west-dunbarton.gov.uk/council-tax"},
  "west-lothian": {
    url: "https://www.westlothian.gov.uk/council-tax-credit",
    timing: "From 17 December 2026 if you owe at least £100",
    update: "If you owe £100 or more, the council will spread the new balance over your remaining payments. If you owe less, look out for a letter or email from 5 January 2027 explaining what happens next.",
    paidInFull: "The council will start writing to households with less than £100 to pay from 5 January 2027.",
    checked: "20 December 2026",
  },
};

export function creditCheck(band: string, reduction: string, home: string) {
  if (home === "other") return "Check with your council before you count on the money. Second homes, empty homes and homes with an exemption can have different rules.";
  if (!band || !home) return "Choose your band and tell us about your home to check the Scottish rules.";
  if (["A", "B", "C", "D"].includes(band)) return "Your band is covered by the Scottish plan for the £100 credit.";
  if (!["E", "F", "G", "H"].includes(band) || !["yes", "no"].includes(reduction)) return "Check your bill for Council Tax Reduction. A single person discount on its own does not count.";
  return reduction === "yes"
    ? "Your band is covered because you get Council Tax Reduction."
    : "The usual rule only covers bands E to H if you get Council Tax Reduction. Check with your council if a disability reduction brings your home into band D or you are waiting for a decision.";
}
