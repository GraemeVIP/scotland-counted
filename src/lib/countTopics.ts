export const topics = [
  "Benefits and grants", "Energy and bills", "Pay and tax", "Housing and rent",
  "Councils and local services", "Health and care", "Schools and education",
  "Poverty and inequality", "Politics and public spending", "Crime and justice",
];

export function countHook(path: string) {
  const rules: [RegExp, string][] = [
    [/simd-postcode-checker/, "Want to know when the SIMD rankings change and what that means for university entry?"],
    [/warm-home-discount/, "Want to know when suppliers open applications for help with energy bills?"],
    [/compare-areas|glasgow-vs-edinburgh/, "Want to see which areas are catching up when the next figures come out?"],
    [/mp-expenses-scotland/, "Want to see what MPs and MSPs claim when the next expenses are published?"],
    [/lbtt-calculator|house-purchase-costs/, "Want to know when the tax or fees on buying a home in Scotland change?"],
    [/housing-allowance|housing-payment/, "Would it help to know how much of your rent you can get help with and where to apply if you’re short?"],
    [/winter-fuel|heating-payment/, "Want to know who qualifies for help with heating, how much it’s worth and when it’s paid?"],
    [/branchform|ministerial-cars/, "Want to know what the next set of public records reveals about decisions made in Scotland?"],
    [/unemployment/, "Want to know where jobs are being lost or created and what support is available if you’re out of work?"],
    [/school-taxi/, "Want to see how much your council spends getting children to school and how it compares with other areas?"],
    [/crime|shoplifting/, "Want to see which crimes are rising or falling where you live?"],
    [/contact-your|who-is-my|take-action/, "Want to know who can help with a local problem and what to ask them?"],
    [/100-energy-payment/, "After the £100, want to know when other help with energy bills opens?"],
    [/crisis-grant/, "Would it help to know what your council looks for in a Crisis Grant application and how to challenge a refusal?"],
    [/school-meal|clothing-grant|school-holiday/, "Want a reminder when applications open for school clothing grants and help with meals?"],
    [/council-tax|water-rates/, "Want to know what the next council tax rise could cost you and which discounts to check?"],
    [/expenses|msp-|mps?-|flights|politics/, "Want to see what your representatives claim and what the next set of public records tells us?"],
    [/wage|salary|pay-calculator|tax-scotland/, "Want to see what a change in wages or tax means for the money you take home?"],
    [/energy|electricity|bills/, "Want to know when energy prices change and what help you can get with your bills?"],
    [/payment|benefit|\bgrant|credit|allowance|carer/, "Want to know when payments are due, how much you could get and when to apply?"],
    [/housing|rent|homeless|rough-sleeping|homes|houses|house-purchase/, "Want to see what’s happening to housing costs and what help is available where you live?"],
    [/modern-studies|university|education|school/, "Would it help to have recent Scottish figures and real examples to use in class or when revising?"],
    [/nhs|health|suicide|drug-deaths|life-expectancy/, "Want to know how local health services compare and where to get support?"],
    [/poverty|simd|deprivation|food-prices|cost-of-living/, "Want to know which costs are rising fastest and how families across Scotland are getting by?"],
    [/bin-collection|council-bins|bin-calendar|refuse-collection/, "Want one short email when council tax, bin rules or local services change where you live?"],
    [/^\/quiz/, "Enjoyed testing what you know? Get one short email when new Scottish figures land."],
    [/council|areas|dunbartonshire/, "Want to know what your council plans to spend and which services could change?"],
  ];
  return rules.find(([pattern]) => pattern.test(path))?.[1] ??
    "Want to know when your bills, pay or benefits change and what it means for you?";
}
