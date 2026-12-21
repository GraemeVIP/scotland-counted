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
    <p>In Scotland, the seller pays for the Home Report before putting a home up for sale. The fee depends on the value of the home and where you live.</p>
    <p><a href="https://www.shepherd.co.uk/what-is-a-home-report/">Shepherd Chartered Surveyors</a> lists fees from £300 plus VAT under £100,000. For a home worth £100,000 to £200,000, the guide is £350 to £400 plus VAT. Add <a href="https://www.gov.uk/vat-rates">VAT at 20%</a> if the firm leaves it out.</p>
    <GuideTable
      kicker="Guide prices with VAT"
      title="Typical Home Report costs by home value"
      columns={["Home value", "Fee before VAT", "Total with 20% VAT"]}
      align={["left", "right", "right"]}
      rows={[
        ["Under £100,000", "From £300", "From £360"],
        ["£100,000 to £200,000", "£350 to £400", "£420 to £480"],
        ["£200,000 to £300,000", "£450 to £550", "£540 to £660"],
        ["£300,000 to £500,000", "£550 to £700", "£660 to £840"],
      ]}
      caption="The bottom two rows come from Shepherd’s guide. Higher rows are typical Scottish price ranges. Ask for a firm quote for your home."
    />

    <h2>What is inside a Scottish Home Report?</h2>
    <p>Every Scottish Home Report has three parts. Read all three before you bid on a home.</p>
    <ul>
      <li><strong>Single Survey.</strong> A surveyor checks the home and sets a <G t="valuation">valuation</G> that most banks use.</li>
      <li><strong>Energy Report.</strong> Your <G t="epc">EPC</G> score from A to G, plus ways to cut heat loss. See <Link href={funding.funding.href}>what Scottish grants could help</Link> once you move in.</li>
      <li><strong>Seller form.</strong> Shows council tax band, parking, factor bills, past works and shared flat costs.</li>
    </ul>

    <h2>What do Category 1, 2 and 3 scores mean?</h2>
    <p>The survey gives each part of the home (roof, walls, wires, damp, heat) a score from 1 to 3.</p>
    <GuideTable
      kicker="Survey scores"
      title="How to read Home Report repair scores"
      columns={["Score", "What it means for you"]}
      rows={[
        ["Category 1", "No urgent work needed right now. Normal upkeep only."],
        ["Category 2", "Needs repair in the future, not today. Save for it."],
        ["Category 3", "Urgent fault or safety issue. Get a builder quote first, as banks may hold back cash."],
      ]}
      caption="A Category 3 fault does not always stop a loan. Banks may ask for a quote or hold back cash until the work is done."
    />

    <h2>What should a seller ask first?</h2>
    <ul>
      <li>Is this the full bill with 20% VAT, travel and the Energy Report?</li>
      <li>Is the firm on the list of major UK mortgage banks?</li>
      <li>If the home takes over three months to sell, what does a fresh check cost?</li>
      <li>If I pay later, what do I owe if I pull the home off the market?</li>
    </ul>
    <p>Selling and buying too? Keep this bill apart from your <Link href={guides.fees.href}>solicitor fees for the new home</Link>.</p>

    <h2>How buyers get a copy</h2>
    <p>Ask the seller, agent or solicitor for the report. Under <a href="https://www.mygov.scot/buy-home/home-report">Scottish Government rules</a>, they must send it within nine working days. If they say no without good cause, call your council’s trading standards team.</p>
    <p>Some sales skip the Home Report. These include brand new homes, holiday homes, mixed shop and flat sales, and unsafe homes.</p>

    <h2>Does a Home Report run out after three months?</h2>
    <p>Scots law sets no fixed three month end date. Still, many banks want a fresh check if the report is over 12 weeks old. Check who pays for that update before you book it.</p>
    <p>Check the value against your offer too. Bid £210,000 on a £200,000 value, and you need £10,000 more cash on top of your deposit. Use our <Link href={guides.costs.href}>house purchase costs tool</Link> to see the full sum.</p>
  </Guide>;
}
