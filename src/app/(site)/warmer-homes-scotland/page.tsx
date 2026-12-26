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
    <p>In most cases the Scottish Government scheme pays the full cost of the work it approves. Some homes get upgrades worth £10,000 or more. You do not get cash in your bank. <G t="warmworks">Warmworks</G> arranges the work through firms it approves.</p>
    <p>In rare cases you may have to pay part of the bill. Ask how much before you agree. A loan may help with your share. There’s a credit check and a fee.</p>

    <h2>Who can get help?</h2>
    <p>Check the <a href={sources.warmer}>current household rules</a>. At least one person in the home must meet one of these tests.</p>
    <ul>
      <li>They get a qualifying benefit on the list below.</li>
      <li>They are 75 or over and the home has no working heating.</li>
      <li>A health worker has filled in a DS1500 or BASRiS form for end of life care. If you have an SR1, call the team to check how it applies to you.</li>
    </ul>
    <BenefitList />

    <h2>Home rules you must also meet</h2>
    <p>Getting a benefit on its own is not enough. Your home must also pass these four checks.</p>
    <ul>
      <li><strong>Owner or private tenant.</strong> You must own your main home or rent from a private landlord. Council and housing group tenants are not covered.</li>
      <li><strong>Six months in the home.</strong> You must usually have lived there for at least six months. Ask about an exception if you have an SR1, DS1500 or BASRiS form.</li>
      <li><strong>Council tax and size.</strong> The home must sit in <Link href="/check-council-tax-band">council tax band A to G</Link> and have no more than 230 square metres of floor space.</li>
      <li><strong>Poor energy rating.</strong> Warmworks checks how well your home holds heat. The home must meet basic living standards, or any faults must not stop the work from helping.</li>
    </ul>
    <p>For example, a private tenant in Ayr gets Universal Credit and lives in a Band C flat. Those facts alone don’t tell us if she can get help. Warmworks still checks the flat’s heat loss and condition before confirming any work.</p>

    <h2>What work can Warmworks fit?</h2>
    <p>You cannot pick items off a menu. A surveyor checks your home and recommends the mix of jobs that will warm it up best.</p>
    <GuideTable
      kicker="Approved measures"
      title="Types of work Warmer Homes Scotland can fund"
      columns={["Area of home", "Examples of work"]}
      rows={[
        ["Heating", "Air source heat pump, electric storage heaters or a new gas boiler"],
        ["Insulation", "Loft and wall insulation"],
        ["Heat loss", "Draught proofing around doors and windows"],
      ]}
      caption="Home Energy Scotland lists these examples. What you get depends on the survey and the scheme rules."
    />

    <h2>Step by step: what happens after you call?</h2>
    <ol className="list-decimal space-y-2.5 pl-6">
      <li><strong>Call Home Energy Scotland.</strong> Ring 0808 808 2282. They check your benefits, home type and council tax band over the phone.</li>
      <li><strong>Referral to Warmworks.</strong> If you pass the first checks, they pass your details to <a href="https://www.warmworks.co.uk/our-work/warmer-homes-scotland/">Warmworks</a>. Ask for your reference number.</li>
      <li><strong>Home survey.</strong> A Warmworks surveyor visits your home, checks your <G t="epc">EPC</G> score and notes any damp or repairs that could block the work.</li>
      <li><strong>Landlord sign off (if renting).</strong> Warmworks needs your landlord’s consent before it can fit anything.</li>
      <li><strong>Install and final check.</strong> An approved local firm fits the work. Warmworks then inspects the job to make sure it meets its standard.</li>
    </ol>

    <h2>How long will I wait?</h2>
    <p>The <a href={sources.warmer}>scheme guide</a> gives no single wait time for all homes. Ask when the team can visit your home. After the survey, ask when the work can start.</p>
    <p>Keep a note of each call, the date and the name of the person you spoke to. If your heating breaks down completely while you wait, call straight away and tell them you have no heat.</p>

    <h2>What if you rent from a private landlord?</h2>
    <p>Your landlord must sign off the work before Warmworks can fit anything. The scheme won’t take over the <a href="https://www.housingandpropertychamber.scot/apply-tribunal/repairs/repairs-faq">landlord’s duty to fix the heating</a>. If your heating has failed now, report it to your landlord in writing straight away.</p>
    <p>If your landlord refuses to let Warmworks fit insulation or new heating, Warmworks cannot go ahead. You can still check your <Link href="/struggling-right-now-scotland">help with fuel bills today</Link> or ask <Link href="/advice">for free housing advice</Link>.</p>

    <h2>Can I pick my own installer? What if I am turned down?</h2>
    <p>Only firms approved by Warmworks can carry out Warmer Homes work. The scheme won’t pay for work already done.</p>
    <p>If you are turned down, ask why in writing. Ask what you would need to change before the team could check again. If you own your home and do not meet the benefit rules, check the <Link href={funding.funding.href}>Home Energy Scotland grants and loans</Link> or search <a href={sources.finder}>local council funds</a>.</p>
  </Guide>;
}
