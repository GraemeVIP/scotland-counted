import Link from "@/components/IntentLink";
import { Aside, H2, H3, Lead, LI, P, PostCTA, Prose, UL } from "@/components/Prose";
import {
  CRISIS_GRANT_CSV_URL,
  CRISIS_GRANT_SOURCE_URL,
  CRISIS_GRANT_TABLES_URL,
  CRISIS_GRANT_YEARS,
  crisisGrantCouncilsByAcceptance,
  crisisGrantScotland,
} from "@/lib/data/crisisGrants";

const inverclyde = crisisGrantCouncilsByAcceptance[0];
const midlothian = crisisGrantCouncilsByAcceptance.at(-1)!;

function signed(value: number) {
  if (value === 0) return "same as Scotland";
  return `${value > 0 ? "+" : "−"}${Math.abs(value)} ${Math.abs(value) === 1 ? "point" : "points"}`;
}

function ExtremeHistory() {
  return (
    <figure className="not-prose my-8 rounded-[var(--r-m)] border border-[var(--rule)] bg-[var(--surface)] p-5 sm:p-7">
      <div className="border-b border-[var(--rule)] pb-4">
        <p className="ui text-[15px] font-[620] text-[var(--brand)]">Five years of the same comparison</p>
        <h3 className="mt-1 text-[22px] font-[620] leading-[1.25]">The two ends of the table stay far apart</h3>
      </div>

      <div className="mt-6 space-y-6">
        {CRISIS_GRANT_YEARS.map((year, index) => (
          <div key={year}>
            <p className="ui text-[15px] font-[600] text-[var(--ink)]">{year}</p>
            <div className="mt-2 space-y-2.5">
              {[
                { name: "Inverclyde", value: inverclyde.acceptanceHistory[index], color: "bg-[var(--brand)]" },
                { name: "Midlothian", value: midlothian.acceptanceHistory[index], color: "bg-[var(--action)]" },
              ].map((row) => (
                <div key={row.name}>
                  <div className="flex items-baseline justify-between gap-4 text-[15px] leading-[1.4]">
                    <span className="font-[540] text-[var(--ink-2)]">{row.name}</span>
                    <span className="tnum font-[620] text-[var(--ink)]">{row.value}%</span>
                  </div>
                  <div className="mt-1 h-3 overflow-hidden rounded-full bg-[var(--surface-2)]" aria-hidden="true">
                    <div className={`h-full rounded-full ${row.color}`} style={{ width: `${row.value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <figcaption className="mt-6 border-t border-[var(--rule)] pt-4 text-[15px] leading-[1.6] text-[var(--ink-2)]">
        Inverclyde&apos;s rate sat between 77% and 89% in every year shown, while Midlothian&apos;s
        stayed between 49% and 57%. A gap that lasts five years straight deserves a straight answer,
        even though the table on its own can&apos;t prove what causes it. Source: Scottish
        Government, Table 28.
      </figcaption>
    </figure>
  );
}

function CouncilTable() {
  return (
    <figure className="not-prose my-8 rounded-[var(--r-m)] border border-[var(--rule)] bg-[var(--surface)] p-5 sm:p-7">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[var(--rule)] pb-4">
        <div>
          <p className="ui text-[15px] font-[620] text-[var(--brand)]">All 32 councils</p>
          <h3 className="mt-1 text-[22px] font-[620] leading-[1.25]">Crisis Grant decisions resulting in an award</h3>
        </div>
        <p className="ui text-[15px] text-[var(--muted)]">Financial year 2025/26</p>
      </div>

      <div className="mt-5 overflow-x-auto">
        <table className="min-w-[720px] border-collapse text-[15px] tnum">
          <thead>
            <tr>
              <th className="border-b-2 border-[var(--ink)] pb-2 pr-4 text-left font-[580]">#</th>
              <th className="border-b-2 border-[var(--ink)] pb-2 pr-4 text-left font-[580]">Council</th>
              <th className="border-b-2 border-[var(--ink)] pb-2 pr-4 text-right font-[580]">Award rate</th>
              <th className="border-b-2 border-[var(--ink)] pb-2 pr-4 text-right font-[580]">vs Scotland</th>
              <th className="border-b-2 border-[var(--ink)] pb-2 pr-4 text-right font-[580]">Awards / decisions</th>
              <th className="border-b-2 border-[var(--ink)] pb-2 text-right font-[580]">On time*</th>
            </tr>
          </thead>
          <tbody>
            {crisisGrantCouncilsByAcceptance.map((row) => {
              const extreme = row.slug === "inverclyde" || row.slug === "midlothian";
              return (
                <tr key={row.slug} className={extreme ? "bg-[var(--surface-2)]" : undefined}>
                  <td className="border-b border-[var(--rule)] py-2.5 pr-4 text-[var(--muted)]">{row.rank}</td>
                  <td className="border-b border-[var(--rule)] py-2.5 pr-4 font-[540]">
                    <Link href={`/councils/${row.slug}`}>{row.council}</Link>
                  </td>
                  <td className="border-b border-[var(--rule)] py-2.5 pr-4 text-right font-[620]">{row.acceptanceRate}%</td>
                  <td className="border-b border-[var(--rule)] py-2.5 pr-4 text-right text-[var(--ink-2)]">{signed(row.differenceFromScotland)}</td>
                  <td className="border-b border-[var(--rule)] py-2.5 pr-4 text-right text-[var(--ink-2)]">
                    {row.awards.toLocaleString("en-GB")} / {row.decisions.toLocaleString("en-GB")}
                  </td>
                  <td className="border-b border-[var(--rule)] py-2.5 text-right text-[var(--ink-2)]">{row.processedByNextWorkingDay}%</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <figcaption className="mt-5 border-t border-[var(--rule)] pt-4 text-[15px] leading-[1.6] text-[var(--ink-2)]">
        Scotland: {crisisGrantScotland.acceptanceRate}%. Rates are ordered highest to lowest; ties
        share a rank. Counts are published rounded to the nearest five. *On time is the share of
        initial decisions made by the end of the next working day in the latest quarter, January to
        March 2026, not the whole financial year.
      </figcaption>
    </figure>
  );
}

export default function Post() {
  return (
    <Prose>
      <Lead>
        In 2025/26, the share of Crisis Grant claims that ended in a payout ran from 89% in
        Inverclyde all the way down to 52% in Midlothian, compared with{" "}
        {crisisGrantScotland.acceptanceRate}% across Scotland. Yet someone in a money crisis is
        applying to the exact same Scottish Welfare Fund scheme no matter where they live.
      </Lead>

      <P>
        That 37 point gap is real and it isn&apos;t small. It shows up across thousands of
        decisions and it has lasted five years straight. Official figures can&apos;t prove every
        applicant was in the exact same boat. What they do rule out is brushing this off as a
        handful of odd cases.
      </P>

      <P>
        Need to apply right now?{" "}
        <Link href="/crisis-grant-scotland#approval-check">Check your council’s rules and draft your Crisis Grant application</Link>.
      </P>

      <H2 id="short-answer">The story in three numbers</H2>

      <div className="not-prose my-8 grid gap-4 sm:grid-cols-3">
        {[
          { value: "89%", label: "Inverclyde award rate", note: "1,765 awards · about 1,980 decisions" },
          { value: "52%", label: "Midlothian award rate", note: "3,815 awards · about 7,320 decisions" },
          { value: "37", label: "percentage point gap", note: `Scotland overall: ${crisisGrantScotland.acceptanceRate}%` },
        ].map((stat) => (
          <div key={stat.label} className="rounded-[var(--r-m)] border border-[var(--rule)] bg-[var(--surface)] p-5">
            <p className="display-stat text-[38px] leading-none text-[var(--action-text)]">{stat.value}</p>
            <p className="mt-3 text-[16px] font-[580] leading-[1.4] text-[var(--ink)]">{stat.label}</p>
            <p className="mt-2 text-[15px] leading-[1.5] text-[var(--muted)]">{stat.note}</p>
          </div>
        ))}
      </div>

      <Aside title="The clearest honest conclusion">
        <p>
          The numbers prove there is a lasting postcode gap in who gets paid out. They don&apos;t
          prove that one council is kind, another is harsh, or that every claim should have got the
          same answer. To say whether decisions were fair or unfair, you need case files the
          national table simply doesn&apos;t have.
        </p>
      </Aside>

      <H2 id="every-council">Crisis Grant acceptance rates: every council compared</H2>
      <P>
        The official stat measures how many decided claims led to a grant. And the word
        &quot;claim&quot; matters here: these aren&apos;t 258,490 separate people. One person can
        apply more than once, though the rules normally cap awards at three in any rolling 12
        months unless there is a clear exception.
      </P>

      <CouncilTable />

      <P>
        This isn&apos;t just one council sitting out on its own at each end either. Angus and
        Dundee City were both well above Scotland, at 79% and 78%. Highland sat second from bottom
        on 53%. On the published whole percentages, 15 councils were above Scotland&apos;s 65%,
        one matched it, and 16 came in below.
      </P>

      <H2 id="persistent">Why one year is not enough</H2>
      <P>
        A single year&apos;s numbers can easily be thrown off by a sudden surge in claims, a
        backlog or a small tally. The two councils at opposite ends of the 2025/26 table
        don&apos;t fit that excuse. Inverclyde stayed high and Midlothian stayed low in every year
        from 2021/22 to 2025/26.
      </P>

      <ExtremeHistory />

      <P>
        These aren&apos;t tiny samples either. The latest yearly table logs roughly 1,980
        decisions in Inverclyde and 7,320 in Midlothian. Differences between applicants may still
        matter. Even so, five straight years across thousands of cases raises a real question
        about how the fund runs on the ground.
      </P>

      <H2 id="explanations">What might explain the gap</H2>
      <P>
        Councils run the fund under the same national guidance, yet local teams still judge each
        claim and juggle local demand. A few different factors can push a council&apos;s rate up
        or down, and the national stats can&apos;t split them apart:
      </P>

      <UL>
        <LI><strong>Different claims coming through the door.</strong> The mix of emergencies, cash left in the bank, repeat claims and paperwork can vary from area to area.</LI>
        <LI><strong>Different local habits.</strong> Teams working under the exact same guidance may ask different questions, ask for more proof, weigh priority differently or log outcomes differently.</LI>
        <LI><strong>What happens before a claim is even logged.</strong> Advice, signposting or informal checks on the phone can shape who makes it into the official decision count.</LI>
        <LI><strong>Tight budgets.</strong> The Scottish Government&apos;s own report notes that budget squeeze pulled award rates down before extra cash was put in. That&apos;s a national point rather than proof of why one council sits where it does.</LI>
        <LI><strong>Reviews and missing returns.</strong> Refusals can be overturned on review, though the official workbook warns that review totals can be patchy where councils haven&apos;t sent in full records.</LI>
      </UL>

      <P>
        That&apos;s exactly why this gap is a story rather than an open and shut verdict. A 37
        point spread should force councils to open their books and explain it, not invite people
        to guess motives without proof.
      </P>

      <H2 id="limits">What the figures cannot prove</H2>
      <UL>
        <LI>They can&apos;t tell us whether people applying in different councils faced the same urgency or facts.</LI>
        <LI>They don&apos;t show how many people were put off, pointed elsewhere or helped before a formal decision was logged.</LI>
        <LI>They don&apos;t measure whether the grant paid out was actually enough to get someone through the crisis.</LI>
        <LI>A high approval rate doesn&apos;t automatically mean better decisions, and a low rate doesn&apos;t automatically mean cruelty or rule breaking.</LI>
        <LI>This table compares outcomes across councils; it isn&apos;t a simple good or bad council scoreboard.</LI>
      </UL>

      <Aside title="Speed is a separate question">
        <p>
          Crisis Grant claims are supposed to be decided by the end of the next working day.
          Across Scotland, 98% met that mark in January to March 2026, though local rates ran from
          67% in Shetland up to 100% in nine councils. A quick no and a slow yes raise two
          different questions, so our table keeps speed separate from the payout rate.
        </p>
      </Aside>

      <H2 id="questions">The questions every council should answer</H2>
      <P>
        Saying &quot;every case is judged on its own merits&quot; doesn&apos;t cut it here.
        Councils should put out the real evidence so local people can see why their area looks so
        different from the rest of Scotland.
      </P>

      <H3>Questions for the council</H3>
      <UL>
        <LI>Why does your award rate sit above or below the Scottish average, and what local checks back that up?</LI>
        <LI>What local notes, priority rules and proof checks are staff actually using day to day?</LI>
        <LI>How many people get turned away or pointed elsewhere before a formal claim is logged?</LI>
        <LI>How do tight budgets and cash left in the pot affect decisions as the year goes on?</LI>
        <LI>How many refusals go to review, how many get overturned, and are your review figures complete?</LI>
        <LI>What checks make sure two staff members give the same answer on two very similar claims?</LI>
        <LI>Will you publish anonymous reasons for approvals and refusals in a format people can compare across Scotland?</LI>
      </UL>

      <P>
        Scotland Counted will publish a clear reply from any council that comes back to us, and
        we&apos;ll fix any number that doesn&apos;t match the official file. The issue isn&apos;t
        whether staff can defend one single refusal on its own. It&apos;s why one national safety
        net gives you very different odds depending on which council picks up the phone.
      </P>

      <H2 id="refused">If your Crisis Grant application was refused</H2>
      <P>
        Ask for the refusal reason in writing and put in for a first tier review with the council.
        Under the rules, you normally have 20 working days from the decision to ask. A Crisis
        Grant review should be decided within two working days. Asking can never cut or take away
        a grant you&apos;ve already been given. Councils overturned 36% of the decisions they
        checked in 2025/26.{" "}
        <Link href="/blog/crisis-grant-refused-review-scotland">See how often each council changed its mind</Link>.
      </P>
      <P>
        Spell out anything they got wrong, send over missing proof, and be blunt about the
        immediate harm if you don&apos;t get help. Our{" "}
        <Link href="/crisis-grant-scotland">Crisis Grant application guide</Link> has a plain
        English checklist. Each <Link href="/councils">council page</Link> also puts the local
        rate next to Scotland&apos;s with the five year trend. To reach your local team, use our{" "}
        <Link href="/crisis-grant-scotland#numbers">Crisis Grant phone number</Link> list covering
        every council.
      </P>

      <H2 id="data">Download the data and check the method</H2>
      <P>
        The Scottish Government put out this update on 28 July 2026. We pulled Tables 6, 18, 24,
        28 and 36 straight from the official workbook. Councils are ranked highest to lowest on
        the published whole percentages, with ties sharing a place. All gaps and yearly shifts are
        percentage points rather than percent changes.
      </P>
      <P>
        Each council&apos;s counts are rounded to the nearest five on their own. That&apos;s why
        awards plus refusals can sit slightly off the decision total, and why the 32 councils
        don&apos;t always add up to the exact Scotland total. Latest quarter speeds can also shift
        once late cases are logged. Nothing here replaces the facts of a single case.
      </P>

      <div className="not-prose my-8 grid gap-4 sm:grid-cols-2">
        <a href={CRISIS_GRANT_CSV_URL} download className="rounded-[var(--r-m)] border border-[var(--rule)] bg-[var(--surface)] p-5 no-underline hover:border-[var(--brand)]">
          <span className="label">Prepared CSV · 32 councils</span>
          <strong className="mt-2 block text-[19px] leading-[1.3]">Download the journalist ready table</strong>
          <span className="mt-2 block text-[15px] leading-[1.5] text-[var(--ink-2)]">Five years of rates, decisions, awards, spending, average awards and latest processing speed.</span>
          <span className="ui mt-4 block text-[15px] font-[560] text-[var(--brand)]">Download CSV ↓</span>
        </a>
        <a href={CRISIS_GRANT_TABLES_URL} className="rounded-[var(--r-m)] border border-[var(--rule)] bg-[var(--surface)] p-5 no-underline hover:border-[var(--brand)]">
          <span className="label">Official source workbook</span>
          <strong className="mt-2 block text-[19px] leading-[1.3]">Check every number at source</strong>
          <span className="mt-2 block text-[15px] leading-[1.5] text-[var(--ink-2)]">The Scottish Government Excel workbook, with notes, definitions and all Scottish Welfare Fund tables.</span>
          <span className="ui mt-4 block text-[15px] font-[560] text-[var(--brand)]">Open workbook →</span>
        </a>
      </div>

      <P>
        You can read the full release and official notes on the{" "}
        <a href={CRISIS_GRANT_SOURCE_URL}>Scottish Government website</a>. If you use our cleaned
        spreadsheet, please credit the Scottish Government for the data and Scotland Counted for
        the table and ranking.
      </P>

      <PostCTA
        title="Ask your council to explain its rate"
        body="Open your council's page, set its five year trend next to Scotland's and put the questions above to them. The point of this table is to get a proper backed up answer, not to guess one."
        href="/councils"
        cta="Choose a council"
      />
    </Prose>
  );
}
