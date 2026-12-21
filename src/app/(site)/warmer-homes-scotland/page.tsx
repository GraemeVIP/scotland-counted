import { G } from "@/components/Glossary";
import { GuideTable } from "@/components/GuideTable";
import Link from "@/components/IntentLink";
import Guide, { guideMeta } from "@/components/funding/Guide";
import { BenefitList } from "@/components/funding/FundingCheck";
import { funding, sources } from "@/lib/funding/guides";

export const metadata = guideMeta("warmer", "Warmer Homes Scotland | Who can get help?",
  "Check who can apply for Warmer Homes Scotland, whether homeowners and private tenants qualify, how Warmworks assesses homes, and what to expect next.");

export default function Page() {
  return <Guide topic="warmer">
    <h2>Could I get the work done for free?</h2>
    <p>In most cases the Scottish Government scheme pays the full cost of the work it approves. Some homes get upgrades worth £10,000 or more. You do not get cash in your bank. <G t="warmworks">Warmworks</G> pays its approved firm direct.</p>
    <p>In some cases you may be asked to pay a small share if the job is complex or goes over the scheme cap. Ask for that figure in writing before you agree to start. If you cannot afford a share, ask about an interest free loan or local charity funds.</p>

    <h2>Who can get help?</h2>
    <p>One person living in the home must meet at least one of these three rules.</p>
    <ul>
      <li>They get a qualifying benefit on the list below.</li>
      <li>They are 75 or over and the home has no working heating.</li>
      <li>A health worker has filled in a DS1500, SR1 or BASRiS form for end of life care.</li>
    </ul>
    <BenefitList />

    <h2>Home rules you must also meet</h2>
    <p>Getting a benefit on its own is not enough. Your home must also pass these four checks.</p>
    <ul>
      <li><strong>Owner or private tenant.</strong> You must own your main home or rent from a private landlord. Council and housing group tenants are not covered.</li>
      <li><strong>Six months in the home.</strong> You must usually have lived there for at least six months. Ask about an exception if you have an SR1, DS1500 or BASRiS form.</li>
      <li><strong>Council tax and size.</strong> The home must sit in <Link href="/check-council-tax-band">council tax band A to G</Link> and have no more than 230 square metres of floor space.</li>
      <li><strong>Poor energy rating.</strong> Your home must score low on energy use. Warmworks checks this at your home visit.</li>
    </ul>
    <p>For example, a private tenant in Ayr gets Universal Credit and lives in a Band C flat. That passes the first checks. Warmworks still checks the flat’s heat loss and condition before confirming any work.</p>

    <h2>What work can Warmworks fit?</h2>
    <p>You cannot pick items off a menu. A surveyor checks your home and recommends the mix of jobs that will warm it up best.</p>
    <GuideTable
      kicker="Approved measures"
      title="Types of work Warmer Homes Scotland can fund"
      columns={["Area of home", "Examples of work"]}
      rows={[
        ["Heating", "Air source heat pump, gas or electric heating, radiators and smart controls"],
        ["Insulation", "Loft, cavity wall, solid wall and underfloor insulation"],
        ["Heat loss", "Draught proofing around doors and windows"],
        ["Power", "Solar panels or battery storage where the survey shows a clear gain"],
      ]}
      caption="The surveyor decides what fits your home and what stays within the scheme rules. Not every home gets every item."
    />

    <h2>Step by step: what happens after you call?</h2>
    <ol className="list-decimal space-y-2.5 pl-6">
      <li><strong>Call Home Energy Scotland.</strong> Ring 0808 808 2282. They check your benefits, home type and council tax band over the phone.</li>
      <li><strong>Referral to Warmworks.</strong> If you pass the first check, they send your case to Warmworks and give you a case number.</li>
      <li><strong>Home survey.</strong> A Warmworks surveyor visits your home, checks your <G t="epc">EPC</G> score and notes any damp or repairs that could block the work.</li>
      <li><strong>Landlord sign off (if renting).</strong> Private tenants need written consent from their landlord before anything is booked.</li>
      <li><strong>Install and final check.</strong> An approved local firm fits the work. Warmworks then inspects the job to make sure it meets its standard.</li>
    </ol>

    <h2>How long will I wait?</h2>
    <p>The <a href={sources.warmer}>scheme guide</a> gives no single wait time for all homes. Waits vary by area and by how busy local firms are in winter. Ask for two dates: the date for your home survey, and the date for work to start.</p>
    <p>Keep a note of each call, the date and the name of the person you spoke to. If your heating breaks down completely while you wait, call straight away and tell them you have no heat.</p>

    <h2>What if you rent from a private landlord?</h2>
    <p>Your landlord must sign off the work before Warmworks can fit anything. They cannot use Warmer Homes Scotland to dodge their legal duty to fix broken heating or damp. If your heating has failed now, report it to your landlord in writing straight away.</p>
    <p>If your landlord refuses to let Warmworks fit insulation or new heating, Warmworks cannot go ahead. You can still check your <Link href="/struggling-right-now-scotland">help with fuel bills today</Link> or ask <Link href="/advice">for free housing advice</Link>.</p>

    <h2>Can I pick my own installer? What if I am turned down?</h2>
    <p>Only firms approved by Warmworks can carry out Warmer Homes work. The scheme will not pay for work you already booked or finished.</p>
    <p>If you are turned down, ask why in writing. If the reason is damp or a roof leak, fixing that fault first may let you re apply. If you own your home and do not meet the benefit rules, check the <Link href={funding.funding.href}>Home Energy Scotland grants and loans</Link> or search <a href={sources.finder}>local council funds</a>.</p>
  </Guide>;
}
