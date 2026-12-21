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
    <p><G t="conveyancing">Conveyancing</G> is the legal work to transfer a home into your name. Every Scottish home purchase bill has two parts: the firm’s own legal fee (plus <a href="https://www.gov.uk/vat-rates">VAT at 20%</a>), and third party bills called <G t="outlays">outlays</G>.</p>
    <p><a href="https://www.theglasgowlawpractice.co.uk/property/example-conveyancing-fees-buying/">The Glasgow Law Practice</a> gives a published example of £895 plus VAT (£1,074) for a £200,000 home. Adding £400 for title registration and £80 for mortgage registration brings that example to £1,554 before searches and <Link href={guides.lbtt.href}>any LBTT you owe</Link>.</p>

    <h2>Official Registers of Scotland fee bands</h2>
    <p>Every solicitor pays the exact same <a href={sources.registration}>Registers of Scotland title fee</a>. It is based on the higher of your purchase price or the home’s value. Notice how bidding £200,001 instead of £200,000 jumps the fee by £130.</p>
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
      caption="Standard residential transfers of one title. Add £80 to register one mortgage (standard security). No VAT is charged on Registers of Scotland fees."
    />

    <h2>Extra charges that often sit outside the headline quote</h2>
    <p>A low headline legal fee often leaves out common admin charges. Check every quote for these extra lines before picking a firm.</p>
    <ul>
      <li><strong>ID and anti money laundering checks.</strong> Often £25 to £60 per buyer.</li>
      <li><strong>Bank transfer fee.</strong> Many firms charge £25 to £45 to send the purchase cash by CHAPS.</li>
      <li><strong>Lifetime ISA or gifted deposit fee.</strong> Expect £50 to £150 extra if your firm has to check a parent’s gift or claim a LISA bonus.</li>
      <li><strong>Acting for your mortgage lender.</strong> Some quotes price this separately unless your firm is already on your bank’s panel.</li>
      <li><strong>Losing a closing date bid.</strong> Check how many notes of interest and offers are free before you get charged.</li>
    </ul>

    <h2>Four questions to ask every firm before you instruct</h2>
    <ul className="list-disc space-y-3 pl-6">
      <li>Does the fee include making offers, checking the title, acting for my lender and filing my <G t="lbtt">LBTT</G> return?</li>
      <li>What are the exact costs for ID checks, searches and sending the purchase money?</li>
      <li>What do I pay if the seller turns down my offer or the deal falls through?</li>
      <li>Will you charge extra if I am also selling, buying a new build or using a Lifetime ISA?</li>
    </ul>
    <p>When comparing quotes above, strip out LBTT and registration fees first so you do not count them twice. Once you pick a quote, carry the total into your <Link href={guides.costs.href}>house purchase costs budget</Link> to see the full cash needed for entry day.</p>
  </BuyingGuide>;
}
