export const funding = {
  funding: {
    href: "/home-energy-scotland-grants", label: "Home Energy Scotland grants",
    title: "Home Energy Scotland grants and loans",
    intro: "Want a warmer home but unsure who can help? Check which schemes fit your home, what they pay for and who to call first.",
    alt: "A home owner and an adviser look at the heating controls in a kitchen",
  },
  warmer: {
    href: "/warmer-homes-scotland", label: "Warmer Homes Scotland",
    title: "Warmer Homes Scotland",
    intro: "Struggling to heat your home? You may get help with the cost of a new heating system or insulation. You can ask for a check if you own your home or rent it from a private landlord.",
    alt: "A man calls for advice from his kitchen table",
  },
  solar: {
    href: "/solar-panel-grants-scotland", label: "Solar panel grants",
    title: "Solar panel grants Scotland",
    intro: "Can you get a grant for solar panels? Home Energy Scotland no longer funds new applications for standard panels that make electricity for your home.",
    alt: "Solar panels on a slate roof near the coast in Fife",
  },
  pump: {
    href: "/heat-pump-grant-scotland", label: "Heat pump grants",
    title: "Heat pump grant Scotland",
    intro: "You could get up to £7,500 for a heat pump. Some rural and island homes can get up to £9,000 in all. Check the type of pump before you ask for a quote.",
    alt: "An air source heat pump on the gable wall of a rural home",
  },
  insulation: {
    href: "/insulation-grant-scotland", label: "Loft and wall insulation",
    title: "Insulation grant Scotland",
    intro: "A grant can cover up to 75% of the cost of some work. Each type of job has a cash limit too. See what you might pay for your loft, walls or floor.",
    alt: "A fitter lays insulation between the joists in a loft",
  },
  windows: {
    href: "/double-glazing-grants-scotland", label: "Double glazing and window loans",
    title: "Double glazing grants Scotland",
    intro: "The main Home Energy Scotland scheme offers a loan for some windows. You have to pay it back. The glass you have now matters as much as the new windows you want.",
    alt: "A joiner measures a window in a sandstone flat",
  },
  boiler: {
    href: "/boiler-replacement-grants-scotland", label: "Boiler grants and ECO4",
    title: "Boiler replacement grants Scotland",
    intro: "If your boiler has failed, start with who owns the home. That tells you who should deal with the fault and where to ask for help in 2027.",
    alt: "A heating engineer checks the controls on a wall mounted boiler",
  },
};

export type FundingPage = keyof typeof funding;
export const checkerPath = funding.funding.href + "#check";
export const sources = {
  grant: "https://www.homeenergyscotland.org/home-energy-scotland-grant-loan",
  terms: "https://www.homeenergyscotland.org/home-energy-scotland-grant-loan-terms-conditions",
  warmer: "https://www.homeenergyscotland.org/warmer-homes-scotland",
  contact: "https://www.homeenergyscotland.org/contact-us",
  finder: "https://www.homeenergyscotland.org/find-funding",
  installer: "https://energysavingtrust.org.uk/tool/renewables-installer-finder/",
  solar: "https://energysavingtrust.org.uk/advice/solar-panels",
  eco: "https://www.ofgem.gov.uk/environmental-and-social-schemes/energy-company-obligation-eco",
  next: "https://www.gov.uk/government/consultations/extending-the-eco4-end-date/outcome/extending-the-eco4-end-date-government-response-html",
};
