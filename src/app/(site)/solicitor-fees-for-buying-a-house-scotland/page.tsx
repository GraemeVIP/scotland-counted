import { G } from "@/components/Glossary";
import { GuideTable } from "@/components/GuideTable";
import Link from "@/components/IntentLink";
import { meta } from "@/lib/seo";
import { guides } from "@/lib/lbtt/guides";
import BuyingGuide, { sources } from "@/components/property/BuyingGuide";
import { QuoteComparison } from "@/components/property/BuyerTools";

export const metadata = meta({
  title: "Solicitor fees for buying a house Scotland | Compare quotes",
  description: "Compare Scottish solicitor quotes side by side. Check legal fees with 20% VAT, title and mortgage registration costs, outlays, and questions to ask.",
  path: guides.fees.href,
});

export default function FeesPage() {
  return <BuyingGuide current="fees" title="Solicitor fees for buying a house Scotland"
    intro="A quote for £895 can cost more than one for £950. Check what each firm includes before you choose who handles your purchase."
    example="Example for a £200,000 home with a mortgage"
    facts={[["£895", "example legal fee before VAT"], ["£179", "VAT at 20%"], ["£480", "title and mortgage registration"]]}
    tool={<QuoteComparison />}>
    <h2>What does a Scottish solicitor actually charge?</h2>
    <p><G t="conveyancing">Conveyancing</G> is the legal work to transfer a home into your name. Ask for the fee with <a href="https://www.gov.uk/vat-rates">VAT</a> and a list of <G t="outlays">outlays</G>. These are costs the firm pays for you.</p>
    <p><a href="https://www.theglasgowlawpractice.co.uk/property/example-conveyancing-fees-buying/">The Glasgow Law Practice</a> quotes £895 plus VAT in its example for a £200,000 home. That’s £1,074 with VAT. We take only the legal fee from that example. We use the official fees below for the rest. Add £400 for the title and £80 for the mortgage. That makes £1,554 before searches and <Link href={guides.lbtt.href}>any LBTT you owe</Link>.</p>

    <h2>Official Registers of Scotland fee bands</h2>
    <p>The <a href={sources.registration}>title fee</a> depends on the higher of the price and the value. At £200,000 the fee is £400. At £200,001 it rises by £130. We add <a href={sources.security}>£80 for one mortgage</a> on one title.</p>
    <GuideTable
      kicker="Official Land Register fees"
      title="Scottish title registration fees by property price"
      columns={["Price or value band", "Title registration fee", "With mortgage (+£80)"]}
      align={["left", "right", "right"]}
      rows={[
        ["Up to £50,000", "£80", "£160"],
        ["£50,001 to £100,000", "£140", "£220"],
        ["£100,001 to £150,000", "£260", "£340"],
        ["£150,001 to £200,000", "£400", "£480"],
        ["£200,001 to £300,000", "£530", "£610"],
        ["£300,001 to £500,000", "£660", "£740"],
        ["£500,001 to £700,000", "£800", "£880"],
        ["£700,001 to £1,000,000", "£930", "£1,010"],
      ]}
      caption="Examples for one title. The last column already includes the mortgage fee. Additional titles or deeds can cost more."
    />

    <h2>Extra charges that often sit outside the headline quote</h2>
    <p>Ask each firm for a full price in writing. Check these costs before you choose.</p>
    <ul>
      <li><strong>Proof of ID.</strong> Do you pay for each buyer or just once?</li>
      <li><strong>Bank fees.</strong> Is there a charge each time the firm sends money?</li>
      <li><strong>Help with the deposit.</strong> Ask what it costs to use a Lifetime ISA or a gift from your family.</li>
      <li><strong>Your lender.</strong> Can the firm act for your bank too? Is that in the price?</li>
      <li><strong>Losing a closing date bid.</strong> Check how many notes of interest and offers are free before you get charged.</li>
    </ul>

    <h2>Four questions to ask every firm before you instruct</h2>
    <ul className="list-disc space-y-3 pl-6">
      <li>Does the fee include making offers, checking the title, acting for my lender and filing my <G t="lbtt">LBTT</G> return?</li>
      <li>What are the exact costs for ID checks, searches and sending the purchase money?</li>
      <li>What do I pay if the seller turns down my offer or the deal falls through?</li>
      <li>Will you charge extra if I am also selling, buying a new build or using a Lifetime ISA?</li>
    </ul>
    <p>Leave tax and the cost of putting the home in your name out of the quotes you enter. We add the title and mortgage fees once. Pick a quote to see your <Link href={guides.costs.href}>full budget for the move</Link>.</p>
  </BuyingGuide>;
}
