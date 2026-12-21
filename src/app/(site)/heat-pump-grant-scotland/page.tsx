import { G } from "@/components/Glossary";
import { GuideTable } from "@/components/GuideTable";
import Link from "@/components/IntentLink";
import Guide, { guideMeta } from "@/components/funding/Guide";
import { funding, sources } from "@/lib/funding/guides";

export const metadata = guideMeta("pump", "Heat pump grant Scotland | £7,500 or £9,000",
  "See if your home in Scotland could get up to £7,500 towards a heat pump, or up to £9,000 for qualifying rural homes, plus loan rules before booking.");

export default function Page() {
  return <Guide topic="pump">
    <h2>How much would I still have to pay?</h2>
    <p>Home Energy Scotland gives a grant of up to £7,500 for a heat pump. Some rural and island homes get £1,500 more. This extra sum is the <G t="rural-uplift">rural uplift</G>. It takes the top grant to £9,000.</p>
    <p>You can also ask for a 0% loan of up to £7,500 to cover the rest. The loan has a 1.5% fee, up to £150. You pay the loan and fee back each month.</p>
    <GuideTable
      kicker="Worked examples"
      title="What you pay after the Scottish heat pump grant"
      columns={["Fitter quote", "After £7,500 grant", "After £9,000 rural grant"]}
      align={["left", "right", "right"]}
      rows={[
        ["£10,000", "£2,500 left", "£1,000 left"],
        ["£12,000", "£4,500 left", "£3,000 left"],
        ["£14,000", "£6,500 left", "£5,000 left"],
      ]}
      caption="A £4,500 loan has a 1.5% fee of £67.50, so you pay back £4,567.50 in all."
    />
    <p>The rural uplift helps remote homes and some rural homes with no mains gas. Ask <a href={sources.grant}>Home Energy Scotland</a> to check your postcode first. Do not count on £9,000 until they say yes.</p>

    <h2>Which heat pumps can get a grant?</h2>
    <p>The pump must heat your whole home and give you hot water. Ask the fitter how it will heat each room on a cold winter night.</p>
    <GuideTable
      kicker="Eligible systems"
      title="Comparing heat pump types in Scotland"
      columns={["Type of pump", "Best fit", "Grant limit"]}
      rows={[
        ["Air source heat pump", "Most houses with an outside wall or yard", "Up to £7,500 (£9,000 rural)"],
        ["Ground source heat pump", "Rural homes with large garden space", "Up to £7,500 (£9,000 rural)"],
        ["Water source heat pump", "Homes by a loch, burn or borehole", "Up to £7,500 (£9,000 rural)"],
      ]}
      caption="Pumps that only blow warm air, hybrid boiler pumps, and exhaust air pumps do not count."
    />
    <ul>
      <li>You cannot claim this grant to swap a heat pump you already own.</li>
      <li>You must own the home and live in it as your main address.</li>
      <li>Both the pump and the fitter must be on the MCS list.</li>
    </ul>

    <h2>Will a heat pump cut my bills?</h2>
    <p>A heat pump runs on power, not gas. One unit of power costs more than one unit of mains gas. To beat a new gas boiler on cost, the pump must run well at low heat. Good insulation and the right size of pipes and radiators matter a lot.</p>
    <p>Homes that leave oil, LPG or old electric storage heaters often see the biggest drop in bills. Ask each firm for a yearly running cost in writing. Check the unit rate they used against <Link href="/electricity-cost-calculator-scotland">your own power bill</Link>.</p>

    <h2>Do I need loft work or planning consent?</h2>
    <p>You do not need an <G t="epc">EPC</G> to start a heat pump form. Home Energy Scotland will still check if your home loses too much heat. If it needs loft or <G t="cavity-wall">cavity wall</G> work, you may have to fit that first. See <Link href={funding.insulation.href}>what those grants pay</Link>.</p>
    <p>Most houses in Scotland do not need full planning consent for one air source pump. Size and noise rules near next door still apply. Flats, tenements and listed homes have tighter rules. Check with your council planning team before you sign.</p>

    <h2>How to check heat pump quotes</h2>
    <p>Quotes for the exact same house can sit £3,000 apart. One firm may keep your old radiators. Another may fit bigger ones so the pump runs for less.</p>
    <ul>
      <li>Ask each firm to work out heat loss for each room in winter.</li>
      <li>Ask for clear prices for the pump, tank, pipes and new radiators.</li>
      <li>Use an <a href={sources.installer}>MCS firm</a> and ask who fixes faults under the warranty.</li>
      <li>Get three quotes in writing, read the <a href={sources.terms}>scheme rules</a> and wait for your offer before work starts.</li>
    </ul>

    <h2>What if I cannot pay the gap?</h2>
    <p>If you get benefits or have a cold home, check <Link href={funding.warmer.href}>Warmer Homes Scotland</Link> first. It can fit a heat pump and insulation at no upfront cost if you qualify.</p>
  </Guide>;
}
