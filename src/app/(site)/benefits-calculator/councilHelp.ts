/**
 * Each council's Council Tax Reduction page and Council Tax phone line, taken
 * from the council's own site on 23 December 2026. Glasgow and East Renfrewshire use the
 * Council Tax landing pages listed by mygov.scot.
 */
type Phone = { label: string; number: string };
export type CouncilHelp = {
  name: string;
  reductionUrl: string;
  phone?: Phone;
  /** Only where benefits has its own line. */
  reductionPhone?: Phone;
};

const line = (label: string, number: string): Phone => ({ label, number });

export const councilHelp: Record<string, CouncilHelp> = {
  "aberdeen-city": {
    name: "Aberdeen City Council",
    phone: line("Aberdeen Council Tax team", "03000 200 292"),
    reductionUrl:
      "https://www.aberdeencity.gov.uk/Council-Services/council-tax/council-tax-reduction-for-low-income-households-and-second-adult-rebate/apply-for-council-tax-reduction",
  },
  aberdeenshire: {
    name: "Aberdeenshire Council",
    reductionUrl:
      "https://www.aberdeenshire.gov.uk/benefits-and-grants/council-tax-benefit/apply-for-council-tax-reduction",
    phone: line("Aberdeenshire Council", "03456 08 12 00"),
  },
  angus: {
    name: "Angus Council",
    reductionUrl:
      "https://www.angus.gov.uk/council_tax/money_off_your_council_tax/council_tax_reduction",
    phone: line("Angus Council", "03452 777 778"),
  },
  "argyll-and-bute": {
    name: "Argyll and Bute Council",
    reductionUrl:
      "https://www.argyll-bute.gov.uk/council-tax-and-benefits/benefits-and-grants/housing-benefit-and-council-tax-reduction",
    phone: line("Argyll and Bute Council", "01546 605511"),
    reductionPhone: line(
      "Argyll and Bute Council benefits team",
      "01546 605512",
    ),
  },
  "city-of-edinburgh": {
    name: "City of Edinburgh Council",
    reductionUrl: "https://www.edinburgh.gov.uk/counciltaxreduction",
    phone: line("City of Edinburgh Council", "0131 608 1111"),
  },
  clackmannanshire: {
    name: "Clackmannanshire Council",
    reductionUrl: "https://www.clacks.gov.uk/council/counciltaxdiscounts/",
    phone: line("Clackmannanshire Council", "01259 450000"),
  },
  "dumfries-and-galloway": {
    name: "Dumfries and Galloway Council",
    reductionUrl:
      "https://www.dumfriesandgalloway.gov.uk/council-tax/apply-council-tax-discounts-exemptions/council-tax-reduction",
    phone: line("Dumfries and Galloway Council", "030 33 33 3005"),
  },
  "dundee-city": {
    name: "Dundee City Council",
    reductionUrl: "https://www.dundeecity.gov.uk/projects/ctben-0",
    phone: line("Dundee City Council", "0300 102 4003"),
  },
  "east-ayrshire": {
    name: "East Ayrshire Council",
    reductionUrl:
      "https://www.east-ayrshire.gov.uk/CouncilAndGovernment/CouncilTax/council-tax-reduction.aspx",
    phone: line("East Ayrshire Council", "01563 554400"),
  },
  "east-dunbartonshire": {
    name: "East Dunbartonshire Council",
    reductionUrl:
      "https://www.eastdunbarton.gov.uk/services/a-z-of-services/benefits/make-a-benefit-claim/",
    phone: line("East Dunbartonshire Council", "0300 123 4510"),
  },
  "east-lothian": {
    name: "East Lothian Council",
    reductionUrl:
      "https://www.eastlothian.gov.uk/benefits-and-support/apply-council-tax-discount-exemption-or-reduction/council-tax-reduction",
    phone: line("East Lothian Council", "01875 824314"),
  },
  "east-renfrewshire": {
    name: "East Renfrewshire Council",
    phone: line("East Renfrewshire Council Tax team", "0141 577 3002"),
    reductionUrl: "https://www.eastrenfrewshire.gov.uk/council-tax",
  },
  falkirk: {
    name: "Falkirk Council",
    reductionUrl:
      "https://www.falkirk.gov.uk/council-tax/help-paying-your-council-tax",
    phone: line("Falkirk Council", "01324 506070"),
  },
  fife: {
    name: "Fife Council",
    reductionUrl:
      "https://www.fife.gov.uk/housing/council-tax/reduction/applying",
    phone: line("Fife Council", "03451 55 11 55"),
  },
  "glasgow-city": {
    name: "Glasgow City Council",
    reductionUrl: "https://www.glasgow.gov.uk/ct",
    phone: line("Glasgow City Council switchboard", "0141 287 2000"),
  },
  highland: {
    name: "Highland Council",
    reductionUrl:
      "https://www.highland.gov.uk/discounts-reductions-exemptions/council-tax-reduction/3",
    phone: line("Highland Council", "0800 393 811"),
  },
  inverclyde: {
    name: "Inverclyde Council",
    reductionUrl:
      "https://www.inverclyde.gov.uk/advice-and-benefits/housing-benefit-and-council-tax-reduction/council-tax-reduction",
    phone: line("Inverclyde Council", "01475 712961"),
  },
  midlothian: {
    name: "Midlothian Council",
    reductionUrl:
      "https://www.midlothian.gov.uk/info/606/council_tax/110/council_tax_reduction",
    phone: line("Midlothian Council", "0131 271 3201"),
  },
  moray: {
    name: "Moray Council",
    reductionUrl: "https://www.moray.gov.uk/council-tax/reductions/",
    phone: line("Moray Council", "01343 563456"),
  },
  "na-h-eileanan-siar": {
    name: "Comhairle nan Eilean Siar",
    phone: line("Western Isles benefits team", "01851 822642"),
    reductionUrl:
      "https://www.cne-siar.gov.uk/council-tax-benefits-and-grants/housing-benefit-and-council-tax-reduction/council-tax-reduction",
  },
  "north-ayrshire": {
    name: "North Ayrshire Council",
    reductionUrl:
      "https://www.north-ayrshire.gov.uk/council-tax/council-tax-reduction",
    phone: line("North Ayrshire Council", "01294 310000"),
  },
  "north-lanarkshire": {
    name: "North Lanarkshire Council",
    reductionUrl:
      "https://www.northlanarkshire.gov.uk/benefits-and-money/housing-benefits/calculate-and-claim-housing-benefit-and-council-tax-reduction",
    phone: line("North Lanarkshire Council", "01698 403210"),
  },
  "orkney-islands": {
    name: "Orkney Islands Council",
    reductionUrl:
      "https://www.orkney.gov.uk/benefits-council-tax-and-money/council-tax/council-tax-reduction",
    phone: line("Orkney Islands Council", "01856 873535"),
  },
  "perth-and-kinross": {
    name: "Perth and Kinross Council",
    reductionUrl:
      "https://www.pkc.gov.uk/article/17873/Apply-for-Council-Tax-Reduction-CTR-and-or-Housing-Benefit-HB",
    phone: line("Perth and Kinross Council", "01738 476049"),
  },
  renfrewshire: {
    name: "Renfrewshire Council",
    reductionUrl:
      "https://www.renfrewshire.gov.uk/council-tax/council-tax-reduction-based-income/apply-council-tax-reduction",
    phone: line("Renfrewshire Council", "0300 300 0204"),
  },
  "scottish-borders": {
    name: "Scottish Borders Council",
    reductionUrl:
      "https://www.scotborders.gov.uk/benefits-grants/council-tax-reduction",
    phone: line("Scottish Borders Council", "0300 100 1800"),
  },
  "shetland-islands": {
    name: "Shetland Islands Council",
    reductionUrl:
      "https://www.shetland.gov.uk/support-grants-benefits/housing-benefit/7",
    phone: line("Shetland Islands Council", "01595 744682"),
  },
  "south-ayrshire": {
    name: "South Ayrshire Council",
    reductionUrl: "https://www.south-ayrshire.gov.uk/counciltax-reduction",
    phone: line("South Ayrshire Council", "0300 123 0900"),
  },
  "south-lanarkshire": {
    name: "South Lanarkshire Council",
    reductionUrl: "https://www.southlanarkshire.gov.uk/counciltaxreduction",
    phone: line("South Lanarkshire Council", "0303 123 1011"),
  },
  stirling: {
    name: "Stirling Council",
    reductionUrl:
      "https://www.stirling.gov.uk/council-tax/discounts-and-exemptions/council-tax-reduction/",
    phone: line("Stirling Council", "01786 233210"),
  },
  "west-dunbartonshire": {
    name: "West Dunbartonshire Council",
    reductionUrl:
      "https://www.west-dunbarton.gov.uk/benefits-and-grants/council-tax-reduction/apply-for-a-council-tax-reduction",
    phone: line("West Dunbartonshire Council", "01389 737444"),
    reductionPhone: line(
      "West Dunbartonshire Council benefits team",
      "01389 738555",
    ),
  },
  "west-lothian": {
    name: "West Lothian Council",
    reductionUrl:
      "https://www.westlothian.gov.uk/article/31034/Council-Tax-Reduction-Scheme",
    phone: line("West Lothian Council", "01506 280000"),
  },
};
