import { G } from "@/components/Glossary";
import { GuideTable } from "@/components/GuideTable";
import Link from "@/components/IntentLink";
import { meta } from "@/lib/seo";
import { guides } from "@/lib/lbtt/guides";
import BuyingGuide, { sources } from "@/components/property/BuyingGuide";
import { BuyingCosts } from "@/components/property/BuyerTools";
import { buyingExample, exampleBudget } from "@/lib/lbtt/purchase";

const gbp = (n: number) => `£${n.toLocaleString("en-GB")}`;
const budget = exampleBudget();

export const metadata = meta({
  title: "House purchase costs Scotland | Buying calculator",
  description: "Work out the cash you need to buy a home in Scotland. Add your deposit, the gap above valuation, LBTT, legal fees, mortgage and monthly bills.",
  path: guides.costs.href,
});

export default function BuyingPage() {
  return <BuyingGuide current="costs" title="House purchase costs Scotland"
    intro="How much cash will you need to get the keys? Put in your offer and the value your lender accepts. We’ll show you what you need upfront and what you’ll pay each month."
    example="£220,000 offer on a £200,000 valuation"
    facts={[["£20,000", "10% deposit on the valuation"], ["£20,000", "extra to cover the offer"], ["£40,000", "cash before tax and fees"]]}
    tool={<BuyingCosts />}>
    <h2>What happens if you bid above the valuation?</h2>
    <p>In Scotland, many homes are listed as Offers Over. A flat in Glasgow might be listed at £190,000, while the Home Report <G t="valuation">valuation</G> is £200,000. Say your offer of £220,000 wins.</p>
    <p>If your bank lends 90% of its £200,000 valuation, it lends you £180,000. You must pay both the £20,000 deposit and the £20,000 gap above valuation in cash. We use the lower of your offer and the bank’s value. Check what your lender will actually lend before you bid.</p>

    <h2>Full worked budget for a Scottish home move</h2>
    <p>Here’s one example for a home mover. We use a 10% deposit on a value of £200,000. The legal fee, searches and moving costs are examples. The calculator above starts with the same figures. Swap in your own, and add any loan fees.</p>
    <GuideTable
      kicker="Worked example"
      title="Upfront cash for a £220,000 offer (£200,000 valuation)"
      columns={["Cost line", "Amount"]}
      align={["left", "right"]}
      rows={[
        ["10% deposit on £200,000 valuation", gbp(budget.deposit)],
        ["Cash gap above valuation", gbp(budget.gap)],
        [<Link key="lbtt" href={guides.lbtt.href}>Standard LBTT on £220,000</Link>, gbp(budget.tax.totalTax)],
        ["Registers of Scotland title fee", gbp(budget.title)],
        ["Mortgage registration fee", gbp(budget.security)],
        [<Link key="fees" href={guides.fees.href}>Example solicitor fee (with VAT)</Link>, gbp(buyingExample.legal)],
        ["Allow for searches and bank transfers", gbp(buyingExample.outlays)],
        ["Allow for moving costs", gbp(buyingExample.moving)],
        ["Cash for the items shown", gbp(budget.cash)],
      ]}
      caption="Your own legal quote, outlays and removal van costs will vary. Check if you qualify for first time buyer relief or owe the 8% second home charge."
    />

    <h2>How Offers Over, closing dates and missives work</h2>
    <p>The asking price is a starting point. Follow the <a href="https://www.mygov.scot/buy-home/make-offer">Scottish guide to making an offer</a> before you bid.</p>
    <ol className="list-decimal space-y-2.5 pl-6">
      <li><strong>Read the Home Report.</strong> The seller usually pays for the <a href={sources.home}>Home Report</a>. Ask the agent for it before you view or bid.</li>
      <li><strong>Note interest through a solicitor.</strong> Ask your solicitor to tell the agent you’re keen. Check whether the seller has set a deadline.</li>
      <li><strong>Submit a written offer.</strong> Your solicitor sends the bid by the <a href="https://www.mygov.scot/sell-home/closing-date-and-offers">deadline set by the seller</a>. Check the exact date and time.</li>
      <li><strong>Conclude missives and pay.</strong> The two firms exchange letters called missives. Once both sides agree the final terms, the deal binds you. Ask when to send the cash and when to insure the home.</li>
    </ol>
    <p>Selling your own home too? <Link href={guides.report.href}>Check your Home Report cost with VAT</Link> and add your selling agent and legal fees before counting what cash you have left.</p>

    <h2>What to check before moving your savings</h2>
    <p>Put the fee with VAT from your <Link href={guides.fees.href}>solicitor quote</Link> into the calculator above. Add any searches, ID checks, survey fees and removal van quotes separately.</p>
    <p>We work out <G t="lbtt">LBTT</G> on the price you pay. Check the <a href={sources.lbtt}>tax bands</a>. We use the higher of the price and the value you enter for the <a href={sources.registration}>title fee</a>. Ask your solicitor to check that value. We add <a href={sources.security}>£80 to register a mortgage</a> on one title.</p>

    <h2>Can you afford the monthly bills after moving in?</h2>
    <p>We spread the full <Link href="/council-tax-bands-scotland">council tax and water bill</Link> over 12 months. We use the <a href="https://www.gov.scot/publications/council-tax-datasets/">Scottish Government rates</a> and <a href="https://www.scottishwater.co.uk/your-home/your-charges/your-charges-2026-2027/unmetered-charges-2026-2027">Scottish Water charges</a> for 2026/27. Your bill may differ if you get a discount or have a meter.</p>
    <p>We assume you repay the loan and interest at a fixed rate for the full term. Try a change from 5% to 6% to see what a rise would cost. Add repairs, insurance, energy and shared building costs too. Compare the monthly total with your <Link href="/take-home-pay-calculator-scotland">Scottish take home pay</Link> before you bid.</p>
  </BuyingGuide>;
}
