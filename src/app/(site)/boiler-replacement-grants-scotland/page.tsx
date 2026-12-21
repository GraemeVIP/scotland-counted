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

    <h2>Compare your boiler and heat routes in 2027</h2>
    <GuideTable
      kicker="Scotland 2027 rules"
      title="Where to get help with a boiler or new heat"
      columns={["Scheme or route", "Status", "Who it helps"]}
      rows={[
        ["ECO4", "Ends 31 December 2026", "Only jobs already agreed in writing"],
        [<Link key="whs" href={funding.warmer.href}>Warmer Homes Scotland</Link>, "Open in 2027", "Owners and private tenants on benefits, or 75+ with no heat"],
        [<Link key="hp" href={funding.pump.href}>Home Energy Scotland grant</Link>, "Open in 2027", "Owners fitting a heat pump (not gas or oil boilers)"],
        ["Boiler Upgrade Scheme", "Not in Scotland", "England and Wales only"],
        ["Landlord repair duty", "Scots law", "Private tenants with broken heat"],
      ]}
      caption="Do not apply for England’s Boiler Upgrade Scheme. Scotland runs its own heat pump grant through Home Energy Scotland."
    />

    <h2>What if you already started an ECO4 claim?</h2>
    <p><a href={sources.eco}>Ofgem sets 31 December 2026</a> as the end date for ECO4. If a firm already checked your home or booked a date, ask for proof in writing that your funding is safe.</p>
    <p>Keep your quote, Gas Safe form and boiler cover safe. Check who fixes faults if your fitter shuts down once ECO4 ends.</p>

    <h2>What if your heating has stopped today?</h2>
    <p>Who owns your home tells you who must fix it today.</p>
    <ul>
      <li><strong>Private rent.</strong> Tell your landlord or agent in writing today. Under Scots law (the Repairing Standard), they must keep your heat and hot water working. If they do not act, you can apply free to the Housing and Property Chamber of the First tier Tribunal.</li>
      <li><strong>Council or housing group.</strong> Call their urgent repairs line today. Tell them if you have no heat, young kids, health needs or anyone aged 75 or over.</li>
      <li><strong>Home owner.</strong> Check home cover or boiler cover first. Ask a Gas Safe fitter for a repair price and a swap price.</li>
    </ul>
    <p>Own your home, aged 75 or over, and have no working heat? Tell Home Energy Scotland straight away on 0808 808 2282. That can get you into <Link href={funding.warmer.href}>Warmer Homes Scotland</Link> even with no benefits.</p>

    <h2>Repair, swap, or switch to a heat pump?</h2>
    <p>If you cannot get Warmer Homes, the main <a href={sources.grant}>Home Energy Scotland</a> scheme does not pay for gas or oil boilers. Here are your three main paths.</p>
    <GuideTable
      kicker="Worked comparison"
      title="Comparing heat choices if you pay yourself"
      columns={["Choice", "Guide upfront cost", "Scottish grant"]}
      rows={[
        ["Boiler repair", "£150 to £500", "None (check cover)"],
        ["Straight gas combi swap", "£2,200 to £3,500", "None on main scheme"],
        ["Air source heat pump", "£10,000 to £14,000 before grant", "Up to £7,500 (£9,000 rural)"],
      ]}
      caption="Guide sums only. Moving a boiler or fitting new pipes and radiators adds to the bill."
    />
    <p>Off mains gas (oil, LPG or old electric heaters)? A <Link href={funding.pump.href}>heat pump with a £7,500 or £9,000 grant</Link> can cut both your upfront bill and yearly costs. Wait for a written grant offer before work starts.</p>

    <h2>How to check boiler quotes</h2>
    <p>Get three written quotes from Gas Safe fitters. Check each quote covers a flush, filter, controls and taking the old boiler away. Be careful with long monthly finance plans that add high interest to the bill.</p>
    <p>Have working heat but short on cash for fuel? See <Link href="/struggling-right-now-scotland">urgent help with bills today</Link> or find <Link href="/crisis-grant-scotland#numbers">your council’s Crisis Grant team</Link>.</p>
  </Guide>;
}
