import { G } from "@/components/Glossary";
import { GuideTable } from "@/components/GuideTable";
import Link from "@/components/IntentLink";
import { meta } from "@/lib/seo";
import { guides } from "@/lib/lbtt/guides";
import BuyingGuide, { sources } from "@/components/property/BuyingGuide";
import { BuyerScenario } from "@/components/property/BuyerTools";

export const metadata = meta({
  title: "Second home stamp duty Scotland | 8% ADS calculator",
  description: "Work out Scottish LBTT and the extra 8% tax on a second home. Check when the 36 month deadline to sell your old main home matters for a refund.",
  path: guides.second.href,
});

export default function SecondPage() {
  return <BuyingGuide current="second" title="Second home stamp duty Scotland"
    intro="Will you still own your old home when you get the keys? Check how much extra tax you may need to pay on the day you buy."
    example="Buying an additional home for £200,000"
    facts={[["£1,100", "ordinary LBTT"], ["£16,000", "8% supplement"], ["£17,100", "total purchase tax"]]}
    tool={<BuyerScenario first={false} />}>
    <h2>How much is the 8% second home tax?</h2>
    <p>Buy a second home in Scotland for £40,000 or more, and you will usually pay the <G t="ads">Additional Dwelling Supplement</G> (ADS). The rate for a new purchase is 8% of the full price. Older contracts agreed before 5 December 2024 can have different rules.</p>
    <p>Standard <G t="lbtt">LBTT</G> works in bands. ADS does not. You pay 8% on every pound of the price, even if your usual LBTT is zero.</p>
    <GuideTable
      kicker="2026/27 Revenue Scotland rates"
      title="Standard LBTT plus 8% ADS by home price"
      columns={["Home price", "Standard LBTT", "8% ADS", "Total tax"]}
      align={["left", "right", "right", "right"]}
      rows={[
        ["£100,000", "£0", "£8,000", "£8,000"],
        ["£150,000", "£100", "£12,000", "£12,100"],
        ["£200,000", "£1,100", "£16,000", "£17,100"],
        ["£250,000", "£2,100", "£20,000", "£22,100"],
        ["£300,000", "£4,600", "£24,000", "£28,600"],
        ["£400,000", "£13,350", "£32,000", "£45,350"],
      ]}
      caption="Examples for one home bought on its own where ADS applies. Ask about the exception for replacing your main home."
    />

    <h2>When does the extra 8% apply?</h2>
    <p>Say you own a flat in Stirling and buy a cottage in Fife to let out. You keep the flat. If both homes meet the £40,000 test and no exception applies, you pay 8% on top of <Link href={guides.lbtt.href}>usual LBTT</Link>.</p>
    <p>Watch out for four less obvious rules too. Tell your solicitor early if any fit you.</p>
    <ul>
      <li><strong>Homes outside Scotland.</strong> A house or flat in England, Wales or abroad still counts.</li>
      <li><strong>Your partner’s home.</strong> Tell your solicitor about a spouse, civil partner or someone you live with as a couple. Homes owned by dependent children under 16 can also count.</li>
      <li><strong>Shares in a will.</strong> For a new purchase, it’s the value of your share in the other home that counts. A share worth £40,000 or more can affect the tax.</li>
      <li><strong>Buying through a firm.</strong> A company usually pays ADS even on its first home if it costs £40,000 or more.</li>
    </ul>

    <h2>What if your old home has not sold?</h2>
    <p>If you buy before you sell, you must usually pay the 8% upfront. On a £200,000 home, that is £16,000 in cash on entry day. Put that sum in your <Link href={guides.costs.href}>moving budget</Link> unless both sales settle on the same day.</p>

    <h2>How long do I have to sell my old home?</h2>
    <p>The 36 months is the time to sell. It’s not the time limit to file a claim. For a purchase from 1 April 2024, check these three points.</p>
    <ol className="list-decimal space-y-2.5 pl-6">
      <li>You sell your old main home within <strong>36 months</strong> of buying the new one.</li>
      <li>The old place was your main home at some point in the 36 months before you bought.</li>
      <li>You lived in the new place as your main home.</li>
    </ol>
    <p>Selling a flat you only let out will not count. If you bought together, check the extra rules for each buyer. Ask your solicitor for your claim deadline as soon as the sale goes through. Read <a href={sources.ads}>Revenue Scotland’s ADS claim guide</a> and ask your solicitor if they will file the claim for you. Check <Link href={guides.fees.href}>solicitor fees</Link> before you pick a firm.</p>
  </BuyingGuide>;
}
