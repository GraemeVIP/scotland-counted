import { G } from "@/components/Glossary";
import { GuideTable } from "@/components/GuideTable";
import Link from "@/components/IntentLink";
import Guide, { guideMeta } from "@/components/funding/Guide";
import { funding, sources } from "@/lib/funding/guides";

export const metadata = guideMeta("solar", "Solar panel grants Scotland | Costs and funding",
  "Home Energy Scotland stopped funding standard solar panels in June 2024. See the £5,000 solar water loan and compare quotes with a typical £7,600 system.");

export default function Page() {
  return <Guide topic="solar">
    <h2>What changed for solar panels in Scotland?</h2>
    <p>Most roof panels use daylight to make power. You may see them called solar PV. If Home Energy Scotland sent your link to apply after 6 June 2024, its main grant and loan scheme won’t fund standard panels or a battery.</p>
    <p>You can read the <a href="https://www.homeenergyscotland.org/sites/default/files/2024-06/Home%20Energy%20Scotland%20Grant%20and%20Loan%20-%20terms%20and%20conditions%2005.06.24.pdf">June 2024 rule change (PDF)</a>. You can also check the <a href={sources.grant}>current Home Energy Scotland list</a>. Other routes can still help some homes in Scotland.</p>

    <h2>What solar help still exists in Scotland?</h2>
    <p>Check the real schemes below before you trust an advert for free panels.</p>
    <GuideTable
      kicker="Current rules"
      title="Solar panel funding routes in Scotland"
      columns={["Scheme or tax break", "What it covers now"]}
      rows={[
        ["Home Energy Scotland (solar PV)", "No funding for links sent after 6 June 2024"],
        ["Home Energy Scotland (solar water)", "0% loan up to £5,000 (1.5% fee)"],
        [<Link key="whs" href={funding.warmer.href}>Warmer Homes Scotland</Link>, "Ask for a home check. Don’t assume it covers panels."],
        ["0% VAT on home solar", "Qualifying home installations until 31 March 2027"],
        ["Smart Export Guarantee (SEG)", "Apply to sell spare power to a supplier"],
      ]}
      caption="Check any offer direct with Home Energy Scotland before you pay a deposit."
    />
    <p>The <a href="https://www.gov.uk/guidance/vat-on-energy-saving-materials-and-heating-equipment-notice-7086">VAT rules</a> cover eligible work to fit panels or batteries at home. Buying the kit on its own is different. Ask the firm to show the rate on its quote.</p>
    <p>The £5,000 solar water loan is not a grant. You must pay it back. The 1.5% fee adds £75, so you repay £5,075 in all. Read the <a href={sources.terms}>loan rules</a> first. A hybrid panel that makes power and heats water is called PV-T. It can qualify for the loan too.</p>

    <h2>What does a roof full of panels cost?</h2>
    <p>The <a href={sources.solar}>Energy Saving Trust</a> gives a guide price of about £7,600 for a 4.5 kWp roof setup with no battery. A battery raises the upfront bill. It lets you save daytime power for the night.</p>
    <GuideTable
      kicker="Worked examples"
      title="How time at home affects savings in Scotland"
      columns={["Time at home", "Annual bill saving", "Guide cost", "Years to cover cost from bills alone"]}
      align={["left", "right", "right", "right"]}
      rows={[
        ["Out all day", "£180", "£7,600", "42.2"],
        ["Home half the day", "£240", "£7,600", "31.7"],
        ["Home all day", "£290", "£7,600", "26.2"],
      ]}
      caption="Energy Saving Trust figures for a Scottish semi with three bedrooms on a standard tariff. We divide £7,600 by annual savings. This excludes export income, repairs, interest and changes in power prices or output."
    />
    <p>These sums don’t predict how long your panels will last. Ask for the expected life of each part. If the cost takes longer to earn back, you may never recover it from bill savings alone.</p>
    <p>Say you save £240 a year and get £140 for selling spare power. That makes £380 a year, or 20 years to cover £7,600. The £140 is an example. Use your own export quote.</p>
    <p>Roof size, slates, tree shade and access all change the bill. Ask for two prices in writing. Get one for panels only, and one with a battery. Check that wiring, bird mesh and roof checks are in the quote.</p>

    <h2>Scottish daylight and Smart Export Guarantee</h2>
    <p>Scotland has long bright summer days and short dark winter days. Ask for a month by month estimate for your roof. An annual total can hide how little you’ll make on short winter days. Check <Link href="/electricity-cost-calculator-scotland">when you use most power</Link> before you buy a battery.</p>
    <p>To get paid for spare power, <a href="https://www.ofgem.gov.uk/environmental-and-social-schemes/smart-export-guarantee-seg/generators">apply for an export tariff</a>. You can choose a different firm from the one you pay for power. Your meter must be able to record exports every half hour. Ask what proof the supplier accepts, such as an MCS certificate or its equivalent.</p>

    <h2>Planning rules for Scottish homes and flats</h2>
    <p>Ask your council if the plans need consent. There are <a href="https://www.mygov.scot/attach-outside-flat">special rules for flats</a>, listed homes and conservation areas. For a shared roof, check the title deeds and ask whose consent you need.</p>

    <h2>How to spot fake free solar ads</h2>
    <p>If an ad offers free panels, check for these warning signs before you share your details.</p>
    <ul>
      <li>The ad will not name the real scheme before taking your phone number.</li>
      <li>A caller pushes a high rate loan and calls it a grant.</li>
      <li>They tell you to sign today or miss out.</li>
    </ul>
    <p>Check any claim with <a href={sources.finder}>Home Energy Scotland</a> first. If you get benefits or have a cold home, try <Link href={funding.warmer.href}>Warmer Homes Scotland</Link> first. If you pay yourself, get three quotes from <a href={sources.installer}>MCS firms near you</a> and check the advice in your <G t="epc">EPC</G>.</p>
  </Guide>;
}
