export const guides = {
  lbtt: { href: "/lbtt-calculator-scotland", label: "LBTT calculator", detail: "Compare the tax for three types of buyer." },
  costs: { href: "/house-purchase-costs-scotland", label: "Cost of buying a house", detail: "Add up your deposit, fees and monthly bills." },
  report: { href: "/home-report-cost-scotland", label: "Home Report costs", detail: "Check the price with VAT and see who pays." },
  fees: { href: "/solicitor-fees-for-buying-a-house-scotland", label: "Solicitor fees", detail: "Compare two quotes including VAT and registration." },
  first: { href: "/first-time-buyer-stamp-duty-scotland", label: "First time buyer calculator", detail: "Check your deposit and how much tax you could save." },
  second: { href: "/second-home-stamp-duty-scotland", label: "Second home tax calculator", detail: "See the extra tax and when you could claim it back." },
};
export type Guide = keyof typeof guides;
