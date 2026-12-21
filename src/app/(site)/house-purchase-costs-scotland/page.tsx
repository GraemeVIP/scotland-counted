import { G } from "@/components/Glossary";
import { GuideTable } from "@/components/GuideTable";
import Link from "@/components/IntentLink";
import { meta } from "@/lib/seo";
import { guides } from "@/lib/lbtt/guides";
import BuyingGuide, { sources } from "@/components/property/BuyingGuide";
import { BuyingCosts } from "@/components/property/BuyerTools";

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
    <p>If your bank lends 90% of its £200,000 valuation, it lends you £180,000. You must pay both the £20,000 deposit and the £20,000 gap above valuation in cash. The asking price plays no part in the bank’s maths.</p>

    <h2>Full worked budget for a Scottish home move</h2>
    <p>Here is every upfront cost lined up for that £220,000 home move (moving home, 10% deposit, £200,000 valuation).</p>
    <GuideTable
      kicker="Worked example"
      title="Upfront cash for a £220,000 offer (£200,000 valuation)"
      columns={["Cost line", "Amount"]}
      align={["left", "right"]}
      rows={[
        ["10% deposit on £200,000 valuation", "£20,000"],
        ["Cash gap above valuation", "£20,000"],
        [<Link key="lbtt" href={guides.lbtt.href}>Standard LBTT on £220,000</Link>, "£1,500"],
        ["Registers of Scotland title fee", "£530"],
        ["Mortgage registration fee", "£80"],
        [<Link key="fees" href={guides.fees.href}>Example solicitor fee (with VAT)</Link>, "£1,074"],
        ["Allow for searches and bank transfers", "£300"],
        ["Total upfront cash needed", "£43,484"],
      ]}
      caption="Your own legal quote, outlays and removal van costs will vary. Check if you qualify for first time buyer relief or owe the 8% second home charge."
    />

    <h2>How Offers Over, closing dates and missives work</h2>
    <p>Buying in Scotland works differently from England. Knowing the four steps stops you paying for surveys or removals too early.</p>
    <ol className="list-decimal space-y-2.5 pl-6">
      <li><strong>Read the Home Report.</strong> The seller usually pays for the <a href={sources.home}>Home Report</a>. Ask the agent for it before you view or bid.</li>
      <li><strong>Note interest through a solicitor.</strong> Your solicitor tells the seller’s agent you are keen so you get notice if a closing date is set.</li>
      <li><strong>Submit a written offer.</strong> At a closing date, every buyer puts in one sealed bid by noon on a set day.</li>
      <li><strong>Conclude missives and pay.</strong> Once both solicitors sign the final letters (missives), the deal is legally binding. You transfer your cash to your solicitor just before the date of entry.</li>
    </ol>
    <p>Selling your own home too? <Link href={guides.report.href}>Check your Home Report cost with VAT</Link> and add your selling agent and legal fees before counting what cash you have left.</p>

    <h2>What to check before moving your savings</h2>
    <p>Put the fee with VAT from your <Link href={guides.fees.href}>solicitor quote</Link> into the calculator above. Add any searches, ID checks, survey fees and removal van quotes separately.</p>
    <p>We work out <a href={sources.lbtt}><G t="lbtt">LBTT</G></a> on the full price you pay. The fee to <a href={sources.registration}>register your ownership</a> uses the higher of the price and the valuation, plus <a href={sources.security}>£80 to register one mortgage</a>. Ask your solicitor for a final cash statement at least a week before entry.</p>

    <h2>Can you afford the monthly bills after moving in?</h2>
    <p>Your mortgage is only part of the monthly cost. Add <Link href="/council-tax-bands-scotland">council tax and Scottish Water</Link>, buildings cover, energy bills, repairs and any property factor fees if you buy a flat or modern estate home.</p>
    <p>Test a 1% or 2% rise in the mortgage rate above to see how safe your budget is. Compare the monthly total with your <Link href="/take-home-pay-calculator-scotland">Scottish take home pay</Link> before you bid.</p>
  </BuyingGuide>;
}
