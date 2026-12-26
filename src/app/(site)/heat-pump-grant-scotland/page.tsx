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
    <p>The uplift can apply in remote rural areas and on islands. In other rural areas you may qualify if your home is off the gas grid. Ask <a href={sources.grant}>Home Energy Scotland</a> to check your postcode first. Do not count on £9,000 until they say yes.</p>

    <h2>Which heat pumps can get a grant?</h2>
    <p>The pump must heat your whole home and give you hot water. Ask the fitter how it will heat each room on a cold winter night.</p>
    <GuideTable
      kicker="Eligible systems"
      title="Comparing heat pump types in Scotland"
      columns={["Type of pump", "What to check", "Grant limit"]}
      rows={[
        ["Air source heat pump", "Ask where the outdoor unit and pipes will go", "Up to £7,500 (£9,000 rural)"],
        ["Ground source heat pump", "Ask how much space the pipes or borehole need", "Up to £7,500 (£9,000 rural)"],
        ["Water source heat pump", "Ask about the water source and any permits you need", "Up to £7,500 (£9,000 rural)"],
      ]}
      caption="Pumps that only blow warm air, hybrid boiler pumps, and exhaust air pumps do not count."
    />
    <ul>
      <li>You cannot claim this grant to swap a heat pump you already own.</li>
      <li>You must own the home and live in it as your main address.</li>
      <li>Use a registered MCS installer. Ask for proof the pump meets the scheme’s product rules.</li>
    </ul>

    <h2>Will a heat pump cut my bills?</h2>
    <p>A heat pump uses electricity to move heat. What it costs depends on your tariff, the heat your home needs and how well the pump works. A cheaper price per unit of gas alone can’t tell you which system will cost less.</p>
    <p>Ask for a yearly estimate in units of electricity and pounds. Compare it with your current fuel use and <Link href="/electricity-cost-calculator-scotland">electricity costs</Link>. The <a href="https://energysavingtrust.org.uk/advice/air-source-heat-pumps/">Energy Saving Trust</a> explains how the tariff affects your bill.</p>

    <h2>Do I need loft work or planning consent?</h2>
    <p>You do not need an <G t="epc">EPC</G> to start a heat pump form. Home Energy Scotland will still check if your home loses too much heat. If it needs loft or <G t="cavity-wall">cavity wall</G> work, you may have to fit that first. See <Link href={funding.insulation.href}>what those grants pay</Link>.</p>
    <p>Under <a href="https://www.gov.scot/publications/circular-1-2024-householder-permitted-development-rights/pages/6/">Scottish planning rules</a>, some air source pumps can go in without an application. The limit for this route is one per building, even for a block of flats. Check the site, noise rules and any listed status with the council first.</p>

    <h2>How to check heat pump quotes</h2>
    <p>Compare what each quote includes. One firm may keep your old radiators. Another may suggest bigger ones. Ask what each room needs.</p>
    <ul>
      <li>Ask each firm to work out heat loss for each room in winter.</li>
      <li>Ask for clear prices for the pump, tank, pipes and new radiators.</li>
      <li>Use an <a href={sources.installer}>MCS firm</a> and ask who fixes faults under the warranty.</li>
      <li>Get three quotes in writing, read the <a href={sources.terms}>scheme rules</a> and wait for your offer before work starts.</li>
    </ul>

    <h2>What if I cannot pay the gap?</h2>
    <p>If you get benefits or have a cold home, check <Link href={funding.warmer.href}>Warmer Homes Scotland</Link> first. Warmworks will check which work suits your home. Ask if you need to pay a share.</p>
  </Guide>;
}
