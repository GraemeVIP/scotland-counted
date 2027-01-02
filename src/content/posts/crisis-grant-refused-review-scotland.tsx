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
        If your claim has just been knocked back and you need money for food or heating right now,{" "}
        <Link href="/benefit-or-crisis-grant-rejected-scotland">write your review letter here</Link>.
        It only takes a few minutes.
      </P>

      <H2 id="ask-again">What happens when you ask again?</H2>
      <P>
        A Crisis Grant is emergency money from your council that you don&apos;t have to pay back.
        In 2025/26, Scottish councils approved {crisisGrantScotland.acceptanceRate}% of claims and
        turned down the rest.
      </P>
      <P>
        If they tell you no, you have the right to ask the council to look at it again, and a
        different member of staff has to make that second decision. Last year people asked for a
        review {n(r.reviews)} times across Scotland, and councils ended up overturning roughly{" "}
        {n(r.changed)} of those decisions.
      </P>
      <Steps />
      <P>
        That isn&apos;t a fluke from one strange year either: the overturn rate has sat between
        32% and 38% in every single one of the past five years.
      </P>

      <H2 id="new-information">Tell them something new</H2>
      <P>
        We dug into the reasons councils gave when they changed their mind. In{" "}
        {n(r.newInformation)} cases, the council recorded that it had been given fresh
        information, which works out at 54% of every overturned decision.
      </P>
      <P>
        So don&apos;t just write back saying the refusal feels unfair. Spell out the concrete
        details they didn&apos;t have the first time: exactly how much is sitting in your bank
        account today, when the meter runs dry, when your next payment lands, and who else lives
        in the house with you.
      </P>

      <H2 id="councils">Does it matter where you live?</H2>
      <P>
        It matters massively. Renfrewshire overturned roughly 9 in 10 of the decisions it was
        asked to look at again, whereas East Dunbartonshire overturned fewer than 1 in 10.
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
        A high overturn rate can mean a council gets far too many decisions wrong on the first
        pass, or it can mean staff are willing to listen when people come back with extra details.
        A low rate could mean accurate first decisions, different kinds of applications, or a
        harder line on reviews, and the national figures alone can&apos;t tell us which one it is.
      </P>
      <P>
        Midlothian still stands out, though. It turned down 48% of initial claims, the highest
        refusal rate in Scotland, and then only changed around 15 of the 195 decisions it was
        asked to check again. On top of that, the Ombudsman decided 10 Midlothian cases and
        overturned just one.
      </P>

      <H2 id="glasgow">Why is Glasgow taking so long?</H2>
      <P>
        By law, councils have two working days to finish a Crisis Grant review, for the obvious
        reason that someone waiting on an answer may have no food in the cupboard or power on the
        meter.
      </P>
      <P>
        Glasgow missed that two working day limit on 1,305 of its 2,070 reviews, which is 63%.
        Put the other 31 Scottish councils together and the late rate was roughly 3%, meaning
        nearly 9 out of every 10 late reviews in the whole country happened in Glasgow.
      </P>
      <P>
        And it still hadn&apos;t been sorted out by the summer: between April and June 2026,
        Glasgow was late on 315 out of 525 reviews, or 60%.
      </P>
      <P>
        The official figures don&apos;t explain why it&apos;s happening. Glasgow does handle more
        reviews than any other council, sure, but Edinburgh handled 1,655 and was only late on 45.
      </P>

      <H2 id="ombudsman">What if the council says no twice?</H2>
      <P>
        You can take it to the Scottish Public Services Ombudsman. It&apos;s completely free,
        independent of the council, and has the power to overrule them. Last year it decided{" "}
        {r.ombudsmanDecided} Crisis Grant cases and overturned {r.ombudsmanChanged} of them, which
        comes to {r.ombudsmanPct}%, or roughly 1 in 5.
      </P>
      <OmbudsmanTrend />
      <P>
        Why has that overturn rate come down over time? A{" "}
        <a href="https://www.gov.scot/publications/review-scottish-welfare-fund-final-report/pages/10/">
          Scottish Government report
        </a>{" "}
        in 2023 reckoned councils were applying the rules more consistently, while the Ombudsman
        noted that more people were coming back after already hitting the usual limit of three
        grants in 12 months.
      </P>
      <P>
        Where you live still plays a huge part at this stage as well. The Ombudsman overturned 27
        of 84 Glasgow cases and 24 of 76 from Edinburgh, which is 32% for both cities, compared
        with just 2 out of 43 in Perth and Kinross.
      </P>
      <Aside title="Turned down by two councils while helping family">
        <p>
          One applicant was staying in a different council area to help a seriously ill family
          member when they ran out of money for food and bills. Their home council knocked them
          back saying they didn&apos;t live there, and stuck to that on review, while the second
          council told them the exact same thing.
        </p>
        <p>
          The Ombudsman spoke to them directly, confirmed they were only away temporarily, and
          ordered their home council to pay £141.45. It&apos;s one of the{" "}
          <a href="https://www.spso.org.uk/news-and-media/scottish-welfare-fund-update-october-2025">
            cases it published in October 2025
          </a>
          .
        </p>
      </Aside>

      <H2 id="why">Why do so few people ask?</H2>
      <P>
        When the Scottish Government&apos;s 2023 review asked applicants directly, the reasons
        were straightforward. Plenty of people didn&apos;t realise they were allowed to ask for a
        review in the first place, while others figured there was no point, couldn&apos;t face
        getting knocked back a second time, or ran out of time.
      </P>
      <P>
        Some people who&apos;d been offered a smaller grant than they asked for worried that
        challenging it might cost them what they&apos;d already got. That can&apos;t happen: the{" "}
        <a href="https://www.gov.scot/publications/scottish-welfare-fund-statutory-guidance-2/pages/10/">
          statutory rules make clear
        </a>{" "}
        that a review can never cut or take back a grant you&apos;ve already been awarded.
      </P>

      <H2 id="how">How do I ask for a review?</H2>
      <UL>
        <LI><strong>Ask quickly.</strong> You have 20 working days from the date you were refused, though if you&apos;ve missed that window, ask anyway and explain why you were late.</LI>
        <LI><strong>Put it in writing if you can.</strong> A straightforward email is plenty, and if writing isn&apos;t possible, phone the council and ask what other way they&apos;ll take it.</LI>
        <LI><strong>Tell them what they missed.</strong> State exactly how much cash you have left, the date it runs out, and what you need to bridge the gap until your next income.</LI>
        <LI><strong>Heard nothing after two working days?</strong> Get on the phone and ask when your decision is coming through.</LI>
        <LI><strong>Still turned down?</strong> Call the Ombudsman on <a href="tel:08000147299">0800 014 7299</a> within one month. Calls are free from mobiles.</LI>
      </UL>
      <P>
        And if your situation has got worse since you applied, say you had £20 left then and
        you&apos;ve got nothing now, the council is supposed to treat that as a fresh application.
        Make sure you tell them that when you ring.
      </P>
      <P>
        If you have no food or heating tonight, don&apos;t sit waiting on a review.{" "}
        <Link href="/struggling-right-now-scotland">Find local emergency help right now</Link>.
      </P>

      <H2 id="questions">What councils should tell us</H2>
      <UL>
        <LI>Why is Glasgow missing the legal two day limit on most reviews, and when is that actually going to stop?</LI>
        <LI>Why does East Dunbartonshire overturn 7% of reviewed decisions while Renfrewshire overturns 91%?</LI>
        <LI>Does every refusal letter spell out clearly that you can ask for a review and how to do it?</LI>
        <LI>What was the extra information that tipped over half of changed decisions, and could staff have asked for it on the first call?</LI>
      </UL>
      <P>We&apos;ll publish any proper response a council sends us.</P>

      <H2 id="data">Where the figures come from</H2>
      <P>
        The council numbers come from the Scottish Government&apos;s{" "}
        <a href={CRISIS_REVIEWS_SOURCE_URL}>Scottish Welfare Fund statistics</a> covering April
        2025 to March 2026, and the Ombudsman numbers come straight from its own{" "}
        <a href={SPSO_STATISTICS_URL}>yearly results</a>.
      </P>
      <P>
        The Scottish Government notes that a few councils may not have sent in every review
        return. Four councils show zero in the national table: Na h-Eileanan Siar, Orkney,
        Shetland and Scottish Borders. Since the Ombudsman decided two cases from Scottish
        Borders, we don&apos;t read a zero there as meaning nobody asked for a review.
      </P>
      <P>
        We count a decision as changed unless the council recorded that the original refusal
        stood. Keep in mind too that the 21% figure only covers cases that went all the way to the
        Ombudsman, not your overall odds of getting a Crisis Grant, which sat at{" "}
        {crisisGrantScotland.acceptanceRate}% last year.{" "}
        <Link href="/blog/crisis-grant-acceptance-rates-scotland-councils">
          See the approval and refusal rates for all 32 councils
        </Link>
        .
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
