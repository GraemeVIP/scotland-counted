export const creditChecked = "17 December 2026";
export type LocalCredit = { url: string; update?: string; timing?: string; paidInFull?: string; checked?: string };
export const creditByCouncil: Record<string, LocalCredit> = {
  "aberdeen-city": {"url": "https://www.aberdeencity.gov.uk/council-services/council-tax/"},
  "aberdeenshire": {"url": "https://www.aberdeenshire.gov.uk/council-tax/charges"},
  "angus": {"url": "https://www.angus.gov.uk/council_tax/council_tax_banding_and_charges"},
  "argyll-and-bute": {"url": "https://www.argyll-bute.gov.uk/council-tax-and-benefits/council-tax/council-tax-leaflet"},
  "city-of-edinburgh": {"url": "https://www.edinburgh.gov.uk/counciltaxbands"},
  "clackmannanshire": {
    url: "https://www.clacks.gov.uk/housing/scottishenergypayment/",
    timing: "December 2026 target",
    update: "You do not need to apply or contact the council. For bands A to D, the council checks whether this was your main home on 30 November 2026. Some homes exempt from council tax also qualify.",
  },
  "dumfries-and-galloway": {"url": "https://www.dumfriesandgalloway.gov.uk/news/2026/ps100-household-energy-payment", "update": "The council says you do not need to contact it just now. It will publish more details about how it will add the credit and whether you need to do anything."},
  "dundee-city": {
    url: "https://www.dundeecity.gov.uk/news/article?article_ref=5184",
    timing: "Final instalment for Direct Debit",
    update: "If you qualify and pay by Direct Debit, Dundee will take £100 less from your last payment. Check your bill for the date. Some exempt homes qualify too. The council is working on a way for those households to ask for a refund and will give more details in the new year.",
    paidInFull: "If you have paid your 2026/27 bill, Dundee will use any credit left to reduce your 2027/28 bill.",
  },
  "east-ayrshire": {"url": "https://www.east-ayrshire.gov.uk/councilandgovernment/counciltax/bandsandcharges.aspx"},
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
  "north-ayrshire": {"url": "https://www.north-ayrshire.gov.uk/news/100-payment-to-help-with-energy-costs", "timing": "December 2026 target", "update": "The council aims to add the credit in December. You do not need to apply. For bands A to D it checks your main home on 30 November. Its notice lists exceptions, including some homes where no council tax is due."},
  "north-lanarkshire": {"url": "https://www.northlanarkshire.gov.uk/pay-bill"},
  "orkney-islands": {"url": "https://www.orkney.gov.uk/benefits-council-tax-and-money/council-tax"},
  "perth-and-kinross": {"url": "https://my.pkc.gov.uk/en"},
  "renfrewshire": {
    url: "https://www.renfrewshire.gov.uk/news/2026/eligible-renfrewshire-households-receive-ps100-household-energy-payment",
    update: "You do not need to apply. If you qualify, the council will write to tell you what to do next. For most households the £100 will come off this year’s bill, including water and sewerage charges.",
  },
  "scottish-borders": {"url": "https://www.scotborders.gov.uk/benefits-grants/cost-living-crisis-support/3", "update": "The council says you do not need to contact it just now. It will publish more details about how it will add the credit and whether you need to do anything."},
  "shetland-islands": {"url": "https://www.shetland.gov.uk/council-tax/council-tax-charges-bands"},
  "south-ayrshire": {"url": "https://south-ayrshire.gov.uk/article/27494/Council-Tax-bands-and-charges"},
  "south-lanarkshire": {"url": "https://www.southlanarkshire.gov.uk/pay-2/council-tax-bill"},
  "stirling": {"url": "https://www.stirling.gov.uk/council-tax/council-tax-bands-and-charges/"},
  "west-dunbartonshire": {"url": "https://www.west-dunbarton.gov.uk/council-tax"},
  "west-lothian": {"url": "https://www.westlothian.gov.uk/council-tax-bands"},
};

export function creditCheck(band: string, reduction: string, home: string) {
  if (home === "other") return "Check with your council before you count on the money. Second homes, empty homes and homes with an exemption can have different rules.";
  if (!band || !home) return "Choose your band and tell us about your home to check the Scottish rules.";
  if (["A", "B", "C", "D"].includes(band)) return "Your band is covered by the Scottish plan for the £100 credit.";
  if (!["E", "F", "G", "H"].includes(band) || !["yes", "no"].includes(reduction)) return "Check your bill for Council Tax Reduction. A single person discount on its own does not count.";
  return reduction === "yes"
    ? "Your band is covered because you get Council Tax Reduction."
    : "The Scottish plan only covers bands E to H if you get Council Tax Reduction. If you have a claim waiting, check with your council.";
}
