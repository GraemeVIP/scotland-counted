import Link from "@/components/IntentLink";
import { GuideTable } from "@/components/GuideTable";
import { Aside, H2, H3, LI, P, PostCTA, Prose, UL } from "@/components/Prose";
import { crisisGrantScotland } from "@/lib/data/crisisGrants";
import {
  CRISIS_REVIEWS_CSV_URL,
  CRISIS_REVIEWS_SOURCE_URL,
  SPSO_STATISTICS_URL,
  changedShare,
  comparableReviewCouncils,
  crisisReviewsScotland as r,
  ombudsmanHistory,
} from "@/lib/data/crisisGrantReviews";

const n = (value: number) => value.toLocaleString("en-GB");

function Steps() {
  const steps = [
    { count: crisisGrantScotland.rejections, label: "Crisis Grant claims turned down", tone: "bg-[var(--bad)]" },
    { count: r.reviews, label: "times someone asked the council to look again", tone: "bg-[var(--brand)]" },
    { count: r.changed, label: "decisions the council then changed", tone: "bg-[var(--good)]" },
    { count: r.ombudsmanDecided, label: "cases the Ombudsman decided", tone: "bg-[var(--brand)]" },
    { count: r.ombudsmanChanged, label: "decisions the Ombudsman changed", tone: "bg-[var(--good)]" },
  ];
  return (
    <figure className="not-prose my-8 rounded-[var(--r-m)] border border-[var(--rule)] bg-[var(--surface)] p-5 sm:p-7">
      <p className="ui text-[15px] font-[600] text-[var(--brand)]">Scotland, 2025/26</p>
      <h3 className="mt-1 text-[21px] font-[600] leading-[1.25]">Very few people ask for a second look</h3>
      <ul className="mt-5 space-y-4">
        {steps.map((step) => (
          <li key={step.label}>
            <p className="ui text-[16px] leading-[1.4] text-[var(--ink-2)]">
              <strong className="mr-2 text-[21px] font-[640] text-[var(--ink)] tnum">{n(step.count)}</strong>
              {step.label}
            </p>
            <div className="mt-1.5 h-3 overflow-hidden rounded-full bg-[var(--surface-2)]" aria-hidden="true">
              <div className={`h-full min-w-[2px] rounded-full ${step.tone}`} style={{ width: `${(step.count / steps[0].count) * 100}%` }} />
            </div>
          </li>
        ))}
      </ul>
      <figcaption className="mt-5 text-[15px] leading-[1.5] text-[var(--muted)]">
        These are separate totals for 2025/26. Some people asked for a review because the grant was too small. Council
        figures are rounded to the nearest five. Sources: Scottish Government and the Scottish Public Services Ombudsman.
      </figcaption>
    </figure>
  );
}

function OmbudsmanTrend() {
  return (
    <figure className="not-prose my-8 rounded-[var(--r-m)] border border-[var(--rule)] bg-[var(--surface)] p-5 sm:p-7">
      <p className="ui text-[15px] font-[600] text-[var(--brand)]">Nine years of Ombudsman decisions</p>
      <h3 className="mt-1 text-[21px] font-[600] leading-[1.25]">It used to change 1 in 3. Now it’s 1 in 5</h3>
      <ul className="mt-5 space-y-2.5">
        {ombudsmanHistory.map((row) => (
          <li key={row.year} className="grid grid-cols-[68px_1fr_44px] items-center gap-3">
            <span className="ui text-[15px] text-[var(--ink-2)] tnum">{row.year}</span>
            <span className="h-5 overflow-hidden rounded-[4px] bg-[var(--surface-2)]" aria-hidden="true">
              <span className="block h-full rounded-[4px] bg-[var(--brand)]" style={{ width: `${row.pct * 2.5}%` }} />
            </span>
            <span className="ui text-right text-[16px] font-[620] text-[var(--ink)] tnum">{row.pct}%</span>
          </li>
        ))}
      </ul>
      <figcaption className="mt-5 text-[15px] leading-[1.5] text-[var(--muted)]">
        Share of the Crisis Grant cases it decided where the Ombudsman changed the council’s answer. Bars are drawn
        against 40%. Source: Scottish Public Services Ombudsman, yearly figures.
      </figcaption>
    </figure>
  );
}

export default function Post() {
  return (
    <Prose>
      <P>
        Been turned down and need money for food or heat now?{" "}
        <Link href="/benefit-or-crisis-grant-rejected-scotland">Write your review letter here</Link>. It takes a few minutes.
      </P>

      <H2 id="ask-again">What happens when you ask again?</H2>
      <P>
        A Crisis Grant is emergency money from your council. You don’t pay it back. In 2025/26 councils said yes to{" "}
        {crisisGrantScotland.acceptanceRate}% of claims and no to the rest.
      </P>
      <P>
        If you’re told no, you can ask the council to look again. A different member of staff has to make the new decision.
        Last year that happened {n(r.reviews)} times, and about {n(r.changed)} decisions were changed.
      </P>
      <Steps />
      <P>
        This isn’t a one off. The share changed has been between 32% and 38% in every one of the last five years.
      </P>

      <H2 id="new-information">Tell them something new</H2>
      <P>
        We looked at why decisions were changed. In {n(r.newInformation)} cases, the council wrote down that it had been given
        new information. That’s 54% of all the changes.
      </P>
      <P>
        So don’t just say the decision was unfair. Tell them what they didn’t know. How much is in the bank today? When does the
        meter run out? When do you next get paid? Who else is in the house?
      </P>

      <H2 id="councils">Does it matter where you live?</H2>
      <P>
        Yes, a lot. Renfrewshire changed about 9 in 10 of the decisions it was asked to check. East Dunbartonshire changed fewer
        than 1 in 10.
      </P>
      <GuideTable
        kicker="Councils with 100 or more reviews, 2025/26"
        title="How often did each council change its mind?"
        columns={["Council", "Share changed", "Decisions changed", "Asked to look again"]}
        align={["left", "right", "right", "right"]}
        rows={comparableReviewCouncils.map((row) => [
          <Link key={row.slug} href={`/councils/${row.slug}`}>{row.council}</Link>,
          `${changedShare(row)}%`,
          n(row.changed),
          n(row.reviews),
        ])}
        caption={
          <>
            Scotland: {r.changedPct}%. We worked out each share from counts rounded to the nearest five, so they can be a few
            points out for the smaller councils. Source: <a href={CRISIS_REVIEWS_SOURCE_URL}>Scottish Government</a>.
          </>
        }
      />
      <P>
        A high figure can mean a council gets a lot wrong the first time. It can also mean it listens when people come back.
        A low one can mean good first decisions, different kinds of cases or a different way of checking them. These
        figures can’t tell us which.
      </P>
      <P>
        Midlothian is worth a look though. It turned down 48% of claims, more than any other council, and changed only about 15 of
        the 195 decisions it checked. The Ombudsman decided 10 Midlothian cases and changed one.
      </P>

      <H2 id="glasgow">Why is Glasgow taking so long?</H2>
      <P>
        Councils have two working days to finish a Crisis Grant review. That’s the law, because the person waiting may have no
        food or power.
      </P>
      <P>
        Glasgow was late with 1,305 of its 2,070 reviews. That’s 63%. In the other 31 councils put together, it was about 3%.
        Nearly 9 out of 10 late reviews in Scotland were in Glasgow.
      </P>
      <P>
        It hadn’t been fixed by the summer. From April to June 2026 Glasgow was late with 315 out of 525, which is 60%.
      </P>
      <P>
        The published figures don’t say why. Glasgow does deal with more reviews than anyone else, but Edinburgh had 1,655 and
        was late with 45.
      </P>

      <H2 id="ombudsman">What if the council says no twice?</H2>
      <P>
        You can go to the Scottish Public Services Ombudsman. It’s free, it’s separate from the council and it can overrule the
        council. Last year it decided {r.ombudsmanDecided} Crisis Grant cases and changed {r.ombudsmanChanged} of them. That’s{" "}
        {r.ombudsmanPct}%, or about 1 in 5.
      </P>
      <OmbudsmanTrend />
      <P>
        Why has it dropped? A <a href="https://www.gov.scot/publications/review-scottish-welfare-fund-final-report/pages/10/">Scottish Government report</a>{" "}
        in 2023 said councils seemed to be following the rules better. The Ombudsman said part of it was down to more people applying
        again after they’d reached the usual limit of three grants in 12 months.
      </P>
      <P>
        Your council matters here too. The Ombudsman changed 27 of 84 Glasgow cases and 24 of 76 from Edinburgh. That’s 32% for both.
        In Perth and Kinross it changed 2 out of 43.
      </P>
      <Aside title="Turned down by two councils while helping family">
        <p>
          One person was staying in another area to help a seriously ill relative and ran short of money for food and bills. Their
          own council said they didn’t live there, and said it again when asked to look twice. The other council said the same.
        </p>
        <p>
          The Ombudsman spoke to them, found they were only away for a while and told their home council to pay £141.45. It’s one of the{" "}
          <a href="https://www.spso.org.uk/news-and-media/scottish-welfare-fund-update-october-2025">cases it published in October 2025</a>.
        </p>
      </Aside>

      <H2 id="why">Why do so few people ask?</H2>
      <P>
        The Scottish Government’s 2023 report asked people who’d applied. Some didn’t know they could ask for a review. Others thought
        there was no point, didn’t want to be told no again, or had run out of time.
      </P>
      <P>
        Some who’d been given part of what they asked for were scared they’d lose it. That can’t happen. The{" "}
        <a href="https://www.gov.scot/publications/scottish-welfare-fund-statutory-guidance-2/pages/10/">rules say</a> a review
        can’t cut or take away a grant you’ve been given.
      </P>

      <H2 id="how">How do I ask for a review?</H2>
      <UL>
        <LI><strong>Do it soon.</strong> You have 20 working days from when you were told no. If you’re late, ask anyway and say why.</LI>
        <LI><strong>Put it in writing if you can.</strong> An email is fine. If you can’t write, phone and ask how else you can do it.</LI>
        <LI><strong>Say what they missed.</strong> Give the money you have, the date it runs out and what you need until then.</LI>
        <LI><strong>Heard nothing after two working days?</strong> Phone and ask when you’ll get an answer.</LI>
        <LI><strong>Still a no?</strong> Call the Ombudsman on <a href="tel:08000147299">0800 014 7299</a> within one month. It’s free from mobiles.</LI>
      </UL>
      <P>
        Has something changed since you applied? If you had £20 then and you’ve nothing now, the council should treat it as a new claim.
        Tell them that when you call.
      </P>
      <P>
        If you’ve no food or heat tonight, don’t wait on the review.{" "}
        <Link href="/struggling-right-now-scotland">Find help near you now</Link>.
      </P>

      <H2 id="questions">What councils should tell us</H2>
      <UL>
        <LI>Why does Glasgow miss the limit in most reviews, and when will that stop?</LI>
        <LI>Why does East Dunbartonshire change 7% of the decisions it checks when Renfrewshire changes 91%?</LI>
        <LI>Does every refusal letter say clearly that you can ask for a review, and how?</LI>
        <LI>What was the new information? Could staff have asked for it the first time?</LI>
      </UL>
      <P>We’ll publish any answer a council sends us.</P>

      <H2 id="data">Where the figures come from</H2>
      <P>
        The council figures are from the Scottish Government’s{" "}
        <a href={CRISIS_REVIEWS_SOURCE_URL}>Scottish Welfare Fund statistics</a> for April 2025 to March 2026. The Ombudsman figures are
        from its own <a href={SPSO_STATISTICS_URL}>yearly results</a>.
      </P>
      <P>
        The government says some councils may not have sent in every review. The table shows zero for four of them: Na h-Eileanan
        Siar, Orkney, Shetland and Scottish Borders. The Ombudsman decided two cases from Scottish Borders, so we don’t read a nought as
        nobody asking.
      </P>
      <P>
        We count a decision as changed unless the council recorded that it stood. The 21% is only for cases that reached the Ombudsman.
        It isn’t your chance of getting a Crisis Grant, which was {crisisGrantScotland.acceptanceRate}% last year.{" "}
        <Link href="/blog/crisis-grant-acceptance-rates-scotland-councils">See the yes and no rate for all 32 councils</Link>.
      </P>
      <H3>Get the data</H3>
      <P>
        <a href={CRISIS_REVIEWS_CSV_URL} download>Download reviews and Ombudsman results for all 32 councils</a> as a spreadsheet file.
      </P>

      <PostCTA
        title="Been told no? Write your review letter"
        body="Pick your council and what happened. We’ll put the letter together and work out your last day to send it."
        href="/benefit-or-crisis-grant-rejected-scotland"
        cta="Start my letter"
      />
    </Prose>
  );
}
