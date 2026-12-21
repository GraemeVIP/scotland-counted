import { G } from "@/components/Glossary";
import { GuideTable } from "@/components/GuideTable";
import Link from "@/components/IntentLink";
import Guide, { guideMeta } from "@/components/funding/Guide";
import Quote from "@/components/funding/Quote";
import { guides } from "@/lib/lbtt/guides";
import { funding } from "@/lib/funding/guides";

export const metadata = guideMeta("report", "Home Report cost Scotland | Check your quote",
  "Check what a Scottish Home Report costs with 20% VAT, who pays for it, what to look for in the survey, and when lenders ask for a fresh valuation.");

export default function Page() {
  return <Guide topic="report" tool={<Quote />}>
    <h2>How much does a Home Report cost in Scotland?</h2>
    <p>The seller usually arranges and pays for the report. Ask when the bill is due. The fee depends on the value of the home and where you live.</p>
    <p><a href="https://www.shepherd.co.uk/what-is-a-home-report/">Shepherd Chartered Surveyors</a> lists fees from £300 plus VAT under £100,000. For a home worth £100,000 to £200,000, the guide is £350 to £400 plus VAT. Add <a href="https://www.gov.uk/vat-rates">VAT at 20%</a> if the firm leaves it out.</p>
    <GuideTable
      kicker="Guide prices with VAT"
      title="Home Report prices from Shepherd"
      columns={["Home value", "Fee before VAT", "Total with 20% VAT"]}
      align={["left", "right", "right"]}
      rows={[
        ["Under £100,000", "From £300", "From £360"],
        ["£100,000 to £200,000", "£350 to £400", "£420 to £480"],
      ]}
      caption="These are examples from one firm. Ask for a quote for your own home, including VAT."
    />

    <h2>What is inside a Scottish Home Report?</h2>
    <p>Every Scottish Home Report has three parts. Read all three before you bid on a home.</p>
    <ul>
      <li><strong>Single Survey.</strong> A surveyor checks the home and sets a <G t="valuation">valuation</G> for the home. Ask your lender if it will accept that figure.</li>
      <li><strong>Energy Report.</strong> Your <G t="epc">EPC</G> score from A to G, plus ways to cut heat loss. See <Link href={funding.funding.href}>what Scottish grants could help</Link> once you move in.</li>
      <li><strong>Property questionnaire.</strong> Shows council tax band, parking, factor bills, past works and shared flat costs.</li>
    </ul>

    <h2>What do Category 1, 2 and 3 scores mean?</h2>
    <p>The surveyor rates the need for repairs to parts of the home they can inspect. Ask about any areas they could not see.</p>
    <GuideTable
      kicker="Survey scores"
      title="How to read Home Report repair scores"
      columns={["Score", "What it means for you"]}
      rows={[
        ["Category 1", "No urgent work needed right now. Normal upkeep only."],
        ["Category 2", "Work will be needed. Get a price before you bid."],
        ["Category 3", "Urgent repair or replacement needed now. Check the risk and cost before you bid."],
      ]}
      caption="For an urgent fault, ask a specialist for a quote and check the lender’s terms before making an offer."
    />

    <h2>What should a seller ask first?</h2>
    <ul>
      <li>Is this the full bill with 20% VAT, travel and the Energy Report?</li>
      <li>Does the price include a valuation for a mortgage lender?</li>
      <li>If the home takes over three months to sell, what does a fresh check cost?</li>
      <li>If I pay later, what do I owe if I pull the home off the market?</li>
    </ul>
    <p>Selling and buying too? Keep this bill apart from your <Link href={guides.fees.href}>solicitor fees for the new home</Link>.</p>

    <h2>How buyers get a copy</h2>
    <p>Ask the seller, agent or solicitor for the report. Under <a href="https://www.mygov.scot/buy-home/home-report">Scottish Government rules</a>, they must usually give you a copy within nine days of your request. If they say no without good cause, call your council’s trading standards team.</p>
    <p>Some homes are exempt, such as new homes sold to the first occupant. The holiday home exception covers seasonal use only. A second home you can use all year doesn’t qualify just because you spend holidays there.</p>

    <h2>Does a Home Report run out after three months?</h2>
    <p>When the seller first puts the home on the market, the report must be <a href="https://www.businesscompanion.info/en/quick-guides/miscellaneous/home-reports-and-energy-performance-certificates-s">no more than 12 weeks old</a>. It doesn’t expire on the day it turns 12 weeks old during a sale. Ask whether the lender needs a fresh check and who will pay.</p>
    <p>Check the value against your offer too. Bid £210,000 on a £200,000 value, and you may need £10,000 above the deposit if the bank lends against that value. Use our <Link href={guides.costs.href}>house purchase costs tool</Link> to see the full sum.</p>
  </Guide>;
}
