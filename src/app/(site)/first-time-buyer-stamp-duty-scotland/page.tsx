import { G } from "@/components/Glossary";
import { GuideTable } from "@/components/GuideTable";
import Link from "@/components/IntentLink";
import { meta } from "@/lib/seo";
import { guides } from "@/lib/lbtt/guides";
import BuyingGuide, { sources } from "@/components/property/BuyingGuide";
import { BuyerScenario } from "@/components/property/BuyerTools";

export const metadata = meta({
  title: "First time buyer stamp duty Scotland | LBTT relief",
  description: "Save up to £600 on LBTT, Scotland’s version of stamp duty. See if you qualify for first time buyer relief, check joint buyer rules and plan your deposit.",
  path: guides.first.href,
});

export default function FirstPage() {
  return <BuyingGuide current="first" title="First time buyer stamp duty Scotland"
    intro="Buying your first home in Scotland? The tax people often call stamp duty is LBTT here. If you qualify, you can save up to £600."
    example="Buying your first home for £200,000"
    facts={[["£1,100", "ordinary purchase tax"], ["£500", "tax if you qualify"], ["£600", "saving towards your other costs"]]}
    tool={<BuyerScenario first />}>
    <h2>How much do first time buyers save?</h2>
    <p>The tax on buying a home in Scotland is <G t="lbtt">LBTT</G>. Standard buyers pay 0% on the first £145,000. With <G t="buyer-relief">first time buyer relief</G>, that 0% band rises to £175,000.</p>
    <p>The band from £145,000 to £175,000 is taxed at 2%. That gives a top saving of £600. You hit £600 at £175,000 and keep that same saving on dearer homes.</p>
    <GuideTable
      kicker="2026/27 Revenue Scotland rates"
      title="First time buyer LBTT vs standard LBTT"
      columns={["Home price", "Standard LBTT", "First time buyer", "You save"]}
      align={["left", "right", "right", "right"]}
      rows={[
        ["£145,000", "£0", "£0", "£0"],
        ["£160,000", "£300", "£0", "£300"],
        ["£175,000", "£600", "£0", "£600"],
        ["£200,000", "£1,100", "£500", "£600"],
        ["£250,000", "£2,100", "£1,500", "£600"],
        ["£300,000", "£4,600", "£4,000", "£600"],
      ]}
      caption="Even if your tax is £0, your solicitor still sends a tax form for most homes at £40,000 or more."
    />

    <h2>Do both buyers have to qualify?</h2>
    <p>Yes. Every buyer on the deeds must be a first time buyer. Say you rent in Perth and buy with a partner who owned a house years ago. Even if they sold it, you cannot claim the £600 cut together.</p>
    <ul>
      <li><strong>Main home only.</strong> You must plan to live there as your only or main home. Buy to let flats do not count.</li>
      <li><strong>Homes abroad count.</strong> Owning a home outside the UK rules you out.</li>
      <li><strong>Wills and gifts.</strong> A share left to you in a will or gifted to you can rule you out too.</li>
      <li><strong>No mix with ADS.</strong> You cannot claim the cut if the <Link href={guides.second.href}>8% second home tax</Link> applies.</li>
    </ul>
    <p>Tell your solicitor your full history early. Check <a href={sources.first}>Revenue Scotland’s rules</a> before you rely on the saving.</p>

    <h2>Will a 10% deposit cover Offers Over?</h2>
    <p>A bid above the bank’s value can leave a gap. Say your bank values a flat in Paisley at £160,000 and lends 90% (£144,000). Bid £170,000, and you need £16,000 for the deposit plus £10,000 for the gap.</p>
    <p>That is £26,000 in cash before legal fees, even when your tax bill is zero. Check the <G t="valuation">valuation</G> in the <a href={sources.home}>Home Report</a>. Then run your numbers in our <Link href={guides.costs.href}>house purchase costs tool</Link>.</p>

    <h2>Lifetime ISA rules and claiming relief</h2>
    <p>Using a Lifetime ISA to buy your first home? You must wait at least 12 months from your first payment into the account before you buy. The home must cost £450,000 or less and you need a mortgage. The provider pays your solicitor or conveyancer. Don’t take the cash out yourself. Check the <a href="https://www.gov.uk/lifetime-isa/withdrawing-money-from-your-lifetime-isa">Lifetime ISA rules</a> first, especially if a relative is lending you the money. Check quotes on our <Link href={guides.fees.href}>solicitor fees page</Link> first.</p>
    <p>The tax cut is separate from your ISA. If you qualify, ask your solicitor to claim up to £600 in relief on your <a href={sources.lbtt}>tax form</a>. Check the final bill before you send your cash.</p>
  </BuyingGuide>;
}
