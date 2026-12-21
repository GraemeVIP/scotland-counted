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
    <p>Most roof panels use daylight to make power. You may see them called solar PV. Home Energy Scotland closed new links for standard solar PV and home batteries on 6 June 2024.</p>
    <p>You can read the <a href="https://www.homeenergyscotland.org/sites/default/files/2024-06/Home%20Energy%20Scotland%20Grant%20and%20Loan%20-%20terms%20and%20conditions%2005.06.24.pdf">June 2024 rule change (PDF)</a>. You can also check the <a href={sources.grant}>current Home Energy Scotland list</a>. Other routes can still help some homes in Scotland.</p>

    <h2>What solar help still exists in Scotland?</h2>
    <p>Check the real schemes below before you trust an advert for free panels.</p>
    <GuideTable
      kicker="Current rules"
      title="Solar panel funding routes in Scotland"
      columns={["Scheme or tax break", "What it covers now"]}
      rows={[
        ["Home Energy Scotland (solar PV)", "Closed for new links since 6 June 2024"],
        ["Home Energy Scotland (solar water)", "0% loan up to £5,000 (1.5% fee)"],
        [<Link key="whs" href={funding.warmer.href}>Warmer Homes Scotland</Link>, "May fit solar PV if Warmworks survey picks it"],
        ["0% VAT on home solar", "Zero VAT on home panels and batteries until 31 March 2027"],
        ["Smart Export Guarantee (SEG)", "Power firms pay you for spare units you send to the grid"],
      ]}
      caption="Check any offer direct with Home Energy Scotland before you pay a deposit."
    />
    <p>The £5,000 solar water loan is not a grant. You must pay it back. The 1.5% fee adds £75, so you repay £5,075 in all. Read the <a href={sources.terms}>loan rules</a> first. Panels that make both power and hot water (PV-T) can use that loan too.</p>

    <h2>What does a roof full of panels cost?</h2>
    <p>The <a href={sources.solar}>Energy Saving Trust</a> gives a guide price of about £7,600 for a 4.5 kWp roof setup with no battery. A battery raises the upfront bill. It lets you save daytime power for the night.</p>
    <GuideTable
      kicker="Worked examples"
      title="How home use changes solar payback"
      columns={["Example setup", "Guide cost", "Yearly gain", "Simple payback"]}
      align={["left", "right", "right", "right"]}
      rows={[
        ["4.5 kWp, out most of the day", "£7,600", "£400 a year", "19 years"],
        ["4.5 kWp, home in the day", "£7,600", "£650 a year", "11.7 years"],
        ["4.5 kWp + battery", "£10,500", "£850 a year", "12.4 years"],
      ]}
      caption="Example sums only, before repairs or loan costs. Ask each firm for your own roof maths."
    />
    <p>Roof size, slates, tree shade and access all change the bill. Ask for two prices in writing. Get one for panels only, and one with a battery. Check that wiring, bird mesh and roof checks are in the quote.</p>

    <h2>Scottish daylight and Smart Export Guarantee</h2>
    <p>Scotland has long bright summer days and short dark winter days. Most of your solar power comes from April to September. Winter output is small when your heat bill is highest. Check <Link href="/electricity-cost-calculator-scotland">when you use most power</Link> before you buy a battery.</p>
    <p>Under the Smart Export Guarantee (SEG), large power firms pay you for spare units you send to the grid. Rates vary a lot, so shop round. You need a smart meter and an MCS paper from your fitter to claim.</p>

    <h2>Planning rules for Scottish homes and flats</h2>
    <p>Most houses in Scotland do not need planning consent for roof panels. Flats, stone tenements and listed homes are not the same. Check with your council planning desk first. In a shared block, check your title deeds for roof rules too.</p>

    <h2>How to spot fake free solar ads</h2>
    <p>Many social media ads still claim "new free Scottish solar grants". Watch out for these three signs.</p>
    <ul>
      <li>The ad will not name the real scheme before taking your phone number.</li>
      <li>A caller pushes a high rate loan and calls it a grant.</li>
      <li>They tell you to sign today or miss out.</li>
    </ul>
    <p>Check any claim with <a href={sources.finder}>Home Energy Scotland</a> first. If you get benefits or have a cold home, try <Link href={funding.warmer.href}>Warmer Homes Scotland</Link> first. If you pay yourself, get three quotes from <a href={sources.installer}>MCS firms near you</a> and check if a <G t="epc">new EPC</G> helps your home.</p>
  </Guide>;
}
