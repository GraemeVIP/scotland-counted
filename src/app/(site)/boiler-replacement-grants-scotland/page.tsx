import { G } from "@/components/Glossary";
import { GuideTable } from "@/components/GuideTable";
import Link from "@/components/IntentLink";
import Guide, { guideMeta } from "@/components/funding/Guide";
import { funding, sources } from "@/lib/funding/guides";

export const metadata = guideMeta("boiler", "Boiler replacement grants Scotland | After ECO4",
  "See when Warmer Homes Scotland can help with a new boiler, what the end of ECO4 means for 2027 and who to call if your heating stops working.");

export default function Page() {
  return <Guide topic="boiler">
    <h2>Is there a free boiler scheme for 2027?</h2>
    <p>No general free boiler grant is open to everyone in Scotland. <G t="eco4">ECO4</G> ends on 31 December 2026. The <a href={sources.next}>UK Government says it will not bring in a new scheme</a> of the same kind.</p>
    <p>You can still ask <Link href={funding.warmer.href}>Warmer Homes Scotland</Link> to check your home. It can pay for a new gas boiler in some cases if you qualify. An old boiler on its own is not enough. <G t="warmworks">Warmworks</G> checks how your home holds heat and may fit a heat pump instead.</p>

    <h2>What help can I ask about after ECO4?</h2>
    <GuideTable
      kicker="Scottish heating schemes"
      title="Where to get help with a boiler or new heat"
      columns={["Scheme or route", "Status", "Who it helps"]}
      rows={[
        ["ECO4", "Ends 31 December 2026", "Check the date of the work with your supplier"],
        [<Link key="whs" href={funding.warmer.href}>Warmer Homes Scotland</Link>, "Check eligibility", "Owners and private tenants who meet the home and household rules"],
        [<Link key="hp" href={funding.pump.href}>Home Energy Scotland grant</Link>, "Check funds first", "Owners fitting a heat pump, not a gas or oil boiler"],
        [<a key="bus" href="https://www.gov.uk/apply-boiler-upgrade-scheme/overview">Boiler Upgrade Scheme</a>, "Not in Scotland", "England and Wales only"],
        ["Landlord repair duty", "Scots law", "Private tenants with broken heat"],
      ]}
      caption="Check with Home Energy Scotland before you commit. Funding and scheme rules can change."
    />

    <h2>What if you already started an ECO4 claim?</h2>
    <p><a href={sources.eco}>Ofgem sets 31 December 2026</a> as the end date for ECO4. A survey or booking alone does not prove the work is funded. Ask your supplier to confirm what it will pay for and when the work must be done.</p>
    <p>Keep the quote, guarantee and any safety records. Check who fixes faults if your fitter shuts down once ECO4 ends.</p>

    <h2>What if your heating has stopped today?</h2>
    <p>Who to contact depends on whether you own or rent your home.</p>
    <ul>
      <li><strong>Private rent.</strong> Tell your landlord or agent straight away and keep written proof. They must keep your heating and hot water in working order. If they fail to act in a reasonable time, check <a href="https://www.housingandpropertychamber.scot/apply-tribunal/repairs/repairs-faq">how to apply to the Housing and Property Chamber</a>.</li>
      <li><strong>Council or housing group.</strong> Call their urgent repairs line today. Tell them if you have no heat, young kids, health needs or anyone aged 75 or over.</li>
      <li><strong>Home owner.</strong> Check home cover or boiler cover first. For a gas boiler, use a <a href="https://www.hse.gov.uk/gas/domestic/faqs.htm">Gas Safe registered engineer</a>. Ask for prices to repair and replace it.</li>
    </ul>
    <p>Is anyone at home aged 75 or over with no working heat? Tell Home Energy Scotland straight away on 0808 808 2282. Ask about <Link href={funding.warmer.href}>Warmer Homes Scotland</Link> even with no benefits.</p>

    <h2>Repair, swap, or switch to a heat pump?</h2>
    <p>If you cannot get Warmer Homes, the main <a href={sources.grant}>Home Energy Scotland</a> scheme does not pay for gas or oil boilers. Here are your three main paths.</p>
    <GuideTable
      kicker="Worked comparison"
      title="Comparing heat choices if you pay yourself"
      columns={["Choice", "Guide upfront cost", "Scottish grant"]}
      rows={[
        ["Boiler repair", "Ask for parts, labour and call out costs", "Check your cover"],
        ["New gas boiler with radiator valves", "About £3,500", "None on main scheme"],
        ["Air source heat pump", "About £12,000 before grant", "Up to £7,500 or £9,000 with rural uplift"],
      ]}
      caption="Energy Saving Trust guide prices. The gas example replaces a G rated boiler with an A rated one. Ask what extra work your home needs."
    />
    <p>Compare the Energy Saving Trust figures for <a href="https://energysavingtrust.org.uk/advice/boilers/">gas boilers</a> and <a href="https://energysavingtrust.org.uk/advice/air-source-heat-pumps/">air source heat pumps</a>. At £12,000 a <Link href={funding.pump.href}>heat pump grant</Link> of £7,500 would leave £4,500 to find. Ask for running costs too. Wait for a written offer before work starts.</p>

    <h2>How to check boiler quotes</h2>
    <p>For gas work, compare written quotes from Gas Safe registered engineers. Check each quote covers a flush, filter, controls and taking the old boiler away. Be careful with long monthly finance plans that add high interest to the bill.</p>
    <p>Have working heat but short on cash for fuel? See <Link href="/struggling-right-now-scotland">urgent help with bills today</Link> or find <Link href="/crisis-grant-scotland#numbers">your council’s Crisis Grant team</Link>.</p>
  </Guide>;
}
