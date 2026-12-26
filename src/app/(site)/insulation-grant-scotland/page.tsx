import { G } from "@/components/Glossary";
import { GuideTable } from "@/components/GuideTable";
import Link from "@/components/IntentLink";
import Guide, { guideMeta } from "@/components/funding/Guide";
import { funding, sources } from "@/lib/funding/guides";

export const metadata = guideMeta("insulation", "Insulation grant Scotland | Loft and wall costs",
  "Check Home Energy Scotland grants for loft, floor and wall insulation. See how the 75% limit works, what each job can get and when you need an EPC.");

export default function Page() {
  return <Guide topic="insulation">
    <h2>How much of the bill can a grant pay?</h2>
    <p>Good loft and wall work keeps heat in your home. If you own and live in your home in Scotland, the <a href={sources.grant}>Home Energy Scotland Grant and Loan</a> can pay up to 75% of the cost.</p>
    <p>That is £3 in each £4, up to the cash cap for the job. The total cap for all jobs in one claim is £7,500. Homes with the <G t="rural-uplift">rural uplift</G> can get up to £9,000 in all.</p>
    <GuideTable
      kicker="Home Energy Scotland caps"
      title="Grant limits for each type of insulation"
      columns={["Job type", "Top grant (75% share)", "TrustMark firm?"]}
      rows={[
        ["Loft", "Up to £1,500", "Check offer rules"],
        ["Cavity wall", "Up to £1,500", "Check offer rules"],
        ["Floor", "Up to £1,500", "Yes"],
        ["Flat roof", "Up to £3,000", "Yes"],
        ["Room in roof", "Up to £3,000", "Yes"],
        ["Solid wall (inside or out)", "Up to £7,500", "Yes"],
      ]}
      caption="The scheme excludes spray foam. A loan may cover some of your share. Each job has a limit on the total grant and loan."
    />

    <h2>Worked examples: what you pay</h2>
    <p>For each job, compare 75% of the cost with the grant limit. The smaller figure is the most you could get. The limit for all your jobs together still applies.</p>
    <GuideTable
      kicker="Worked examples"
      title="How the 75% rule and job caps work"
      columns={["Job and quote", "Grant paid", "Your share"]}
      align={["left", "right", "right"]}
      rows={[
        ["Loft top up (£800)", "£600 (75%)", "£200"],
        ["Full loft job (£2,400)", "£1,500 (job cap)", "£900"],
        ["Solid wall (£10,000)", "£7,500 (75% and cap)", "£2,500"],
        ["Solid wall £10,000 + loft £2,000 (usual)", "£7,500 (total cap)", "£4,500"],
        ["Solid wall £10,000 + loft £2,000 (rural)", "£9,000 (rural cap)", "£3,000"],
      ]}
      caption="For a loan, allow for the fee of 1.5%, capped at £150. Borrowing depends on credit and affordability checks."
    />

    <p>Take the £2,400 loft example. The most you can get for the job is £2,000 in total. With a £1,500 grant, that leaves up to £500 as a loan. You would still need £400 of your own money. A £500 loan adds a £7.50 fee.</p>
    <h2>What to check before you apply</h2>
    <p>You need an <G t="epc">EPC</G> before you apply for an insulation grant. Home Energy Scotland uses it to see what your home needs.</p>
    <p>If your EPC says you need loft or <G t="cavity-wall">cavity wall</G> work, you must usually do that first. If your walls are not safe to fill, ask a trained surveyor for proof in writing. Read the <a href={sources.terms}>scheme rules</a> first.</p>

    <h2>Scottish flats, tenements and warrants</h2>
    <p>Flats and old stone blocks in Scotland have extra steps to check first.</p>
    <ul>
      <li><strong>Shared roofs and walls.</strong> Read your <a href="https://www.mygov.scot/tenement-repairs-common-areas">title deeds and the rules for shared areas</a>. Ask your factor or solicitor whose permission you need before you book work.</li>
      <li><strong>Building warrants.</strong> For an external wall insulation claim, the scheme asks for a copy of your building warrant. Check with the council before work starts.</li>
      <li><strong>Damp and fresh air.</strong> Ask the installer to check for damp and explain how fresh air will reach each room.</li>
      <li><strong>No spray foam.</strong> The scheme will not fund roof spray foam. If your home already has it, ask your lender what checks it needs.</li>
    </ul>

    <h2>Choosing a firm and checking quotes</h2>
    <p>For solid walls, flat roofs, floors or a room in the roof, your fitter must be on TrustMark. Check they are listed for the exact job you want. Get three quotes in writing. Check each one covers access, waste and plaster repairs.</p>
    <p>Wait for your written grant offer before work starts. Once the job is done, you need a new EPC to claim your money.</p>

    <h2>What if you rent?</h2>
    <p>If you rent from a private landlord and your home is cold, check <Link href={funding.warmer.href}>Warmer Homes Scotland</Link>. If you rent from the council or a housing group, ask them when they plan to upgrade your home. You can also ask Home Energy Scotland about council street schemes in your area.</p>
  </Guide>;
}
