import Link from "@/components/IntentLink";
import { guidePath, topics, type Topic } from "@/lib/casework/topics";
import s from "./casework.module.css";

const groups: [string, Topic[]][] = [
  ["Benefits and money", ["community-care-grant-scotland", "adp-redetermination", "missing-benefits-scotland", "council-tax-disputes-scotland"]],
  ["Your home", ["damp-and-mould-scotland", "eviction-notice-scotland", "rent-arrears-scotland", "rent-increase-and-deposit-scotland"]],
  ["Public services", ["council-complaints-scotland", "blue-badge-and-social-care", "school-appeals-scotland", "private-parking-fines-scotland"]],
  ["Work, bills and purchases", ["employment-rights-scotland", "energy-bill-complaints", "consumer-complaints-scotland", "simple-procedure-scotland"]],
];

export default function Directory() {
  return <section id="guides" className={s.directory}>
    <h2 className="h2">Which problem do you need help with?</h2>
    <p>Check the rules and prepare a letter in your own time. If you’d like us to get involved, <a href="#question">tell us what’s happened</a>.</p>
    <div>{groups.map(([name, slugs], i) => <section key={name}>
      <h3 className="h3">{name}</h3>
      {slugs.map(slug => <Link href={guidePath(slug)} key={slug}><strong>{topics[slug][0]} →</strong><span>{topics[slug][1]}</span></Link>)}
      {i === 0 && <Link href="/benefit-or-crisis-grant-rejected-scotland"><strong>Benefit or Crisis Grant refused →</strong><span>Check deadlines and build a review request</span></Link>}
      {i === 2 && <Link href="/nhs-patient-rights-scotland#letter"><strong>NHS complaints →</strong><span>Write to your practice, board or the SPSO</span></Link>}
    </section>)}</div>
  </section>;
}
