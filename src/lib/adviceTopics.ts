// Match the page being read, never the reader's form entries or query string.
// More specific situations take priority over general topics.
const topics: [RegExp, string, string, string][] = [
  [/benefit-or-crisis-grant-rejected/, "Turned down for support?", "We can help you check the reason, find the deadline and ask for a review.", "Get help with a review"],
  [/crisis-grant/, "Need help applying for a Crisis Grant?", "Ask us about the form, what to include or what to do if the council says no.", "Ask about a Crisis Grant"],
  [/adult-disability-payment|disability-support|sight-loss/, "Unsure what disability support you can get?", "We can help you check eligibility, understand the application and work out what to do if you’ve been turned down.", "Ask about disability support"],
  [/carer-support|young-carers|carers-allowance/, "Looking after someone without pay?", "We can help you check what support is available to carers and where to apply.", "Ask about help for carers"],
  [/school-meals|clothing-grant|school-taxi/, "Struggling with school costs?", "Ask about help with meals, school clothes or transport and how to apply through your council.", "Ask about school costs"],
  [/child-payment|best-start|childcare|child-maintenance/, "Need help with the cost of raising a child?", "We can help you check payments for families, support with childcare and what to do if your circumstances change.", "Ask about family support"],
  [/payment-dates/, "Expected a payment that hasn’t arrived?", "We can help you check the date and work out who to contact about a missing payment.", "Ask about a late payment"],
  [/universal-credit/, "Will working more hours affect your Universal Credit?", "Ask us what to check on your statement and how to query a payment that looks wrong.", "Ask about Universal Credit"],
  [/housing-allowance|housing-payment|rent-arrears|tenants-rights|homeless|rough-sleeping/, "Worried about keeping your home?", "We can help you look for rent support, deal with arrears and find a local housing adviser.", "Ask about housing"],
  [/single-person-discount/, "Living alone and paying full council tax?", "Ask us how to check your discount, apply through your council or query when it should have started.", "Ask about your discount"],
  [/water-rates/, "Not sure why water charges are on your bill?", "We can help you check the water and sewerage charges on your council tax bill and look for reductions.", "Ask about water charges"],
  [/council-tax|water-rates/, "Could you pay less council tax?", "We can help you check your band, look for a discount or reduction and query a bill that doesn’t look right.", "Ask about council tax"],
  [/warm-home|winter-fuel|winter-heating|energy-payment/, "Missing out on help with heating?", "We can help you check which payments apply to you and who to contact if one hasn’t arrived.", "Ask about heating support"],
  [/^\/(blog\/)?(electricity-cost|energy-price|energy-bill)/, "Energy bill higher than expected?", "We can help you check the figures, ask your supplier for an explanation and look for help with the cost.", "Get help with energy bills"],
  [/scotland-bank-holidays/, "Unsure about bank holiday pay?", "We can help you check the holiday terms in your contract and work out what to ask your employer.", "Ask about holiday pay"],
  [/minimum-wage|living-wage/, "Think you’re being underpaid?", "Ask us how to check your hours and rate of pay and what to raise with your employer.", "Ask about your wages"],
  [/redundancy|unemployment/, "Facing redundancy or out of work?", "We can help you check your final pay, look for support and work out what to ask your employer.", "Ask about losing your job"],
  [/lbtt-calculator|mansion-tax/, "Trying to work out the costs of buying a home?", "Ask us which figures to check and what questions to take to your solicitor before you commit.", "Ask about home buying costs"],
  [/after-tax-scotland|take-home-pay|average-salary|tax-bands-scotland|tax-code/, "Does your payslip look wrong?", "Ask us about tax codes, deductions or a gap between the pay you expected and what you received.", "Ask about your payslip"],
  [/scam|bank-refund|wifi-safe-for-banking/, "Need help following up a fraud report?", "Once you’ve contacted your bank, we can help you organise the evidence and challenge a refused refund.", "Get help with a complaint"],
  [/nhs-|ae-waiting-times/, "Waiting for care or chasing an NHS complaint?", "We can help you find the right contact, ask for an update or put a complaint in writing.", "Ask about NHS services"],
  [/benefits|where-to-apply/, "What benefits could you claim?", "Tell us a little about your situation. We’ll help you narrow down what to check and where to apply.", "Ask about benefits"],
  [/debt|arrears/, "Not sure where to start with debt?", "We can help you make sense of a bill, find a free debt adviser and prepare for your first conversation.", "Ask about debt support"],
  [/\/representatives|who-is-my|email-your-mp|email-your-rep|contact-your-mp|email-your-msp/, "Who can take up your problem?", "We can help you decide whether to contact a councillor, MP or MSP and put your request in writing.", "Get help contacting them"],
  [/place-to-live|compare-areas|glasgow-vs-edinburgh|east-vs-west-dunbartonshire/, "Can you afford to move?", "We can help you compare rent, council tax and other household costs, and check what support you might get.", "Ask about moving costs"],
  [/^\/(areas|councils|constituencies|simd-postcode-checker)(\/|$)/, "Looking for help where you live?", "Tell us your council area and what you need. We can help you find local grants, services and the right person to contact.", "Ask about local help"],
  [/poverty|cost-of-living|food-prices|^\/money$/, "Finding it hard to make ends meet?", "We can help you look for extra income, lower bills and support with food, heating or rent.", "Ask about money worries"],
];

export function adviceTopic(path: string) {
  const match = topics.find(([pattern]) => pattern.test(path));
  if (!match) return null;
  const [, question, help, action] = match;
  return { question, help, action };
}

// Immediate support and emergency contacts must come first on these pages.
export function skipAdvicePromotion(path: string) {
  return path.startsWith("/advice/") || ["/benefits-calculator", "/advice", "/the-count", "/suicide-scotland-statistics-and-support", "/struggling-right-now-scotland"].includes(path);
}

// These guides have a prompt beside the relevant step instead of a second panel at the end.
export const inlineAdvicePaths = new Set([
  "/nhs-patient-rights-scotland",
  "/benefit-or-crisis-grant-rejected-scotland",
  "/adult-disability-payment-phone-number",
  "/crisis-grant-scotland",
  "/100-energy-payment-scotland",
  "/winter-fuel-payment-scotland",
  "/winter-heating-payment",
  "/check-council-tax-band",
  "/social-security-scotland-payment-dates",
  "/minimum-wage-scotland",
  "/real-living-wage-scotland",
  "/adult-disability-payment",
  "/carer-support-payment",
  "/council-tax-reduction-scotland",
  "/blog/discretionary-housing-payment-scotland",
  "/blog/local-housing-allowance-rent-shortfall-scotland",
  "/blog/universal-credit-when-you-work-more-hours",
  "/blog/free-school-meals-clothing-grant-scotland",
  "/scottish-child-payment",
  "/warm-home-discount-scotland",
  "/council-tax-bands-scotland",
  "/take-home-pay-calculator-scotland",
  "/electricity-cost-calculator-scotland",
  "/simd-postcode-checker",
]);
