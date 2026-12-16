import Link from "@/components/IntentLink";
import { Prose, Lead, P, H2, UL, LI, PostCTA } from "@/components/Prose";
import { universityEntry } from "@/lib/data/universityEntry";

export default function Post() {
  return <Prose>
    <Lead>Say your postcode comes back as decile 3. The University of Strathclyde can take that into account on its own. Edinburgh asks about your school as well. So which grades should you aim for?</Lead>
    <H2 id="decile">Start with your home postcode</H2>
    <P>Use the <Link href="/simd-postcode-checker">free postcode checker</Link>. Look for a number from 1 to 10. That number is your decile. It tells you about the area you live in. It can’t tell anyone what your family earns.</P>
    <UL>
      <LI><strong>1 or 2.</strong> Your area falls in both SIMD20 and SIMD40.</LI>
      <LI><strong>3 or 4.</strong> Your area falls in SIMD40. Look out for rules that refer to the second group of 20%.</LI>
      <LI><strong>5 to 10.</strong> Check the other ways you could qualify. Your school or time spent caring for someone can count too.</LI>
    </UL>
    <P>Some places use the names MD20 and MD40. You might also see the word quintile. The first quintile means deciles 1 and 2. The second means 3 and 4.</P>
    <H2 id="choices">What does your university say?</H2>
    <P>We checked these pages on 14 December 2026. Each link goes straight to the university. Where we could only find an older rule, we’ve said so. The university makes the decision.</P>
    {universityEntry.map(u => <details key={u.name} className="border-b border-[var(--rule-strong)] pb-3">
      <summary className="cursor-pointer text-[18px] font-semibold leading-relaxed">{u.name}</summary>
      <p className="mt-3 text-[17px] leading-relaxed">{u.note}</p>
      <p className="mt-3 text-[16px]"><a href={u.url}>Read the entry rules</a>{u.checker && <> · <a href={u.checker}>Use the university’s checker</a></>}</p>
    </details>)}
    <H2 id="apply">Three things to check before you apply</H2>
    <P>Look for two sets of grades on the course page. The lower set is often called the minimum. If the course asks for Higher Maths, a lower offer may still ask for Higher Maths.</P>
    <P>Ask your school if it needs to add anything to your reference. If you have to finish an access course first, ask when it starts and how to join.</P>
    <P>For most courses, <a href="https://www.ucas.com/events/2027-entry-deadline-for-all-undergraduate-courses-except-those-with-a-15-october-deadline-475546">UCAS needs your application by 6pm on 13 January 2027</a> for equal consideration. Your school needs time to add its reference. Ask for its own deadline now. Some courses had an earlier deadline, including most medicine courses.</P>
    <PostCTA title="Which group is your street in?" body="Check your home postcode, then compare your choices with the rules above." href="/simd-postcode-checker" cta="Check my postcode" />
  </Prose>;
}
