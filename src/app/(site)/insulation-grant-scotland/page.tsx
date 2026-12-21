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
      caption="The scheme will not fund spray foam. You can add a 0% loan to pay the rest."
    />

    <h2>Worked examples: what you pay</h2>
    <p>Each job has a 75% rule and a fixed pound cap. You get the lower of the two sums.</p>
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
      caption="If you borrow your share on the 0% loan, add the 1.5% fee (up to £150)."
    />

    <h2>What to check before you apply</h2>
    <p>You need an <G t="epc">EPC</G> before you apply for an insulation grant. Home Energy Scotland uses it to see what your home needs.</p>
    <p>If your EPC says you need loft or <G t="cavity-wall">cavity wall</G> work, you must usually do that first. If your walls are not safe to fill, ask a trained surveyor for proof in writing. Read the <a href={sources.terms}>scheme rules</a> first.</p>

    <h2>Scottish flats, tenements and warrants</h2>
    <p>Flats and old stone blocks in Scotland have extra steps to check first.</p>
    <ul>
      <li><strong>Shared roofs and walls.</strong> In a tenement, all owners often share the roof and outer walls. Check your title deeds or ask your factor before you book work.</li>
      <li><strong>Building warrants.</strong> Outside wall work needs a council building warrant. Ask the firm who gets it and pays the fee. You need a copy to claim your grant.</li>
      <li><strong>Damp and fresh air.</strong> Old stone walls need to breathe. Ask the firm how they check for damp and keep air moving in each room.</li>
      <li><strong>No spray foam.</strong> The scheme will not fund roof spray foam. Many banks will not lend on a house that has spray foam on roof beams.</li>
    </ul>

    <h2>Choosing a firm and checking quotes</h2>
    <p>For solid walls, flat roofs, floors or a room in the roof, your fitter must be on TrustMark. Check they are listed for the exact job you want. Get three quotes in writing. Check each one covers access, waste and plaster repairs.</p>
    <p>Wait for your written grant offer before work starts. Once the job is done, you need a new EPC to claim your money.</p>

    <h2>What if you rent?</h2>
    <p>If you rent from a private landlord and your home is cold, check <Link href={funding.warmer.href}>Warmer Homes Scotland</Link>. If you rent from the council or a housing group, ask them when they plan to upgrade your home. You can also ask Home Energy Scotland about council street schemes in your area.</p>
  </Guide>;
}
