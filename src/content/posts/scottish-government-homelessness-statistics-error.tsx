import Link from "@/components/IntentLink";
import { ExplainText } from "@/components/ExplainServer";
import { G } from "@/components/Glossary";
import { Aside, BigStat, H2, LI, Lead, P, PostCTA, Prose, UL } from "@/components/Prose";
import HomelessnessSpreadsheetDiff from "@/components/HomelessnessSpreadsheetDiff";
import { AUDIT_TIMELINE, LIVE_SPREADSHEET_FLAWS } from "@/lib/data/homelessnessStatsAudit";

const link = "font-semibold text-[var(--action-text)] underline underline-offset-4";
const card = "my-7 rounded-[var(--r-m)] border border-[var(--rule)] bg-[var(--surface)] p-5 sm:p-6 text-base";

export default function ScottishGovernmentHomelessnessStatisticsError() {
  return (
    <Prose>
      <Lead>
        For 90 days, an official Scottish file printed five years of wrong rough sleeping rates. Some were more than six times too high.
      </Lead>

      <P>
        We spotted the fault while we checked the 2025/26 refugee housing file. Every rate in sheet RT2 failed basic sums.
      </P>
      <P>
        We emailed the Scottish Government’s housing <G t="official-statistics">statistics</G> team at 3.40am on 20 December. The next morning, they fixed the ten cells and put up a new file.
      </P>
      <P>
        They did not put a note on the webpage. They did not add a note inside the <G t="spreadsheet">spreadsheet</G>. Eleven days on, the page still looked like nothing had gone wrong.
      </P>
      <P>
        Nine days after that quiet swap, officials pulled eight NHS Grampian files over bad <G t="redaction">redactions</G>. Put both cases side by side. How many more Scottish figures are wrong right now?
      </P>

      <BigStat
        value="10 of 10"
        label="rates in the refugee rough sleeping tables were wrong for 90 days"
        exact="In 2022/23 the table printed 18.5% instead of 3.0%. In 2025/26 it printed 29.3% instead of 15.7%."
      />

      <H2 id="the-error">Five years of bad maths on gov.scot</H2>
      <P>
        On 22 September 2026, the Scottish Government put out its yearly homeless counts. One file covered refugees and people with leave to remain.
      </P>
      <P>
        In sheet RT2, Table 2a listed 6,995 claims in 2025/26. Right below it, the table showed 1,100 cases where someone slept rough the night before.
      </P>
      <P>
        Divide 1,100 by 6,995 and you get 15.7%. The official table printed 29% (29.3% in the cell).
      </P>
      <P>
        Older years were even worse. In 2022/23, 75 out of 2,500 is 3.0%. The table printed 18.5%. That was more than six times the true rate.
      </P>
      <P>
        The same fault hit Table 2b, which tracks rough sleeping over the last three months. In 2025/26, 1,105 out of 6,995 is 15.8%. The file printed 31.3%.
      </P>

      <HomelessnessSpreadsheetDiff />

      <P>
        We first flagged the gap in our{" "}
        <Link className={link} href="/blog/rough-sleeping-scotland-christmas">
          December rough sleeping piece
        </Link>. Those numbers sit at the heart of big rows at <G t="holyrood">Holyrood</G>. Yet no staff member spotted a basic maths slip for three full months.
      </P>

      <H2 id="silent-fix">We emailed. They fixed it quietly.</H2>
      <P>
        At 3.40am on 20 December, we wrote to the team’s inbox. We sent them the broken rates and noted there were no <G t="formula">formulas</G> in the cells.
      </P>
      <P>
        We pulled the live file from <span data-verbatim="true">gov.scot</span> after they wrote back. Its hidden <G t="metadata">metadata</G> shows what took place.
      </P>
      <P>
        At 9.04am on Monday 21 December, staff fixed the file and put basic sums into those ten cells. Three minutes later, at 9.07am, the new file went live on <span data-verbatim="true">gov.scot</span>.
      </P>
      <P>
        At 5.01pm that day, a staff member sent us two short lines. “My sincere apologies for the error. The figures have now been corrected.”
      </P>
      <P>
        They did not say how ten rates across five years went wrong. Worse still, they did not tell the public.
      </P>

      <Aside title="What the Scottish Government’s own rules say">
        <p>
          The Scottish Government has a clear{" "}
          <a
            className={link}
            href="https://www.gov.scot/publications/producing-official-statistics/pages/revisions-and-corrections/"
          >
            rulebook on fixing errors
          </a>
          , last updated on 2 July 2026. It follows the UK{" "}
          <G t="code-of-practice">Code of Practice for Statistics</G>.
        </p>
        <p>
          For mid-size errors, teams must put a note on the webpage, mark fixed tables and email regular users. For big errors, they must post a bold notice fast and tell the{" "}
          <G t="osr">Office for Statistics Regulation</G> (OSR).
        </p>
        <p>
          Even small slips must be logged and sent to the Chief Statistician. On 1 January 2027, the webpage still said “Published: 22 September 2026” with no note at all.
        </p>
      </Aside>

      <H2 id="timeline">How the error played out</H2>
      <ol className="my-7 divide-y divide-[var(--rule)] rounded-[var(--r-m)] border border-[var(--rule)] bg-[var(--surface)] px-5 py-2 sm:px-6">
        {AUDIT_TIMELINE.map(([when, what]) => (
          <li key={when} className="py-3.5">
            <p className="text-[16px] font-bold text-[var(--ink)]">{when}</p>
            <p className="mt-1 text-[16.5px] leading-relaxed text-[var(--ink-2)]">
              <ExplainText>{what}</ExplainText>
            </p>
          </li>
        ))}
      </ol>

      <H2 id="inside-the-file">Inside a shocking official spreadsheet</H2>
      <P>
        One small slip can happen anywhere. What sits inside this file points to a much bigger flaw. The way the team builds and checks public data is poor.
      </P>
      <P>
        In the file put out in September, none of the ten data sheets had a single <G t="formula">formula</G>. Staff had pasted every total and rate in by hand as plain text or raw numbers.
      </P>
      <P>
        When staff fixed our ten cells on 21 December, they added sums only to sheet RT2. The other nine sheets still have no formulas today.
      </P>
      <P>
        We checked the much larger main homeless file too. Thirteen of its 65 sheets also have no formulas at all.
      </P>
      <P>
        Even basic spelling and sense checks failed, and stayed wrong after the December fix. Look at what is still live on <span data-verbatim="true">gov.scot</span> on 1 January 2027:
      </P>

      <div className="my-7 overflow-x-auto rounded-[var(--r-m)] border border-[var(--rule)] bg-[var(--surface)]">
        <table className="w-full border-collapse text-left text-[15.5px]">
          <caption className="p-4 text-left text-[17px] font-bold text-[var(--ink)]">
            Seven problems still live in the official file on 1 January 2027
          </caption>
          <thead>
            <tr className="border-y border-[var(--rule)] bg-[var(--surface-2)] text-[var(--ink)]">
              <th scope="col" className="px-3.5 py-2.5 font-semibold">Where in the file</th>
              <th scope="col" className="px-3.5 py-2.5 font-semibold">What is still wrong</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--rule)]">
            {LIVE_SPREADSHEET_FLAWS.map((item) => (
              <tr key={item.where}>
                <th scope="row" className="px-3.5 py-3 align-top font-semibold text-[var(--ink)]">
                  {item.where}
                </th>
                <td className="px-3.5 py-3 text-[var(--ink-2)]">{item.issue}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <P>
        Look closely at that last row. For 2024/25, Table 2a says 705 refugee homes slept rough the night before they sought help. Table 2b says 670 slept rough in the last three months.
      </P>
      <P>
        Anyone who slept rough last night also slept rough in the last three months. Yet the file shows 35 fewer cases over 90 days than on the night before, with no note to say why.
      </P>
      <P>
        Other clashes sit in plain sight too. The main PDF puts total refugee and Ukrainian claims at 6,990. Sheets RT1 and RT2 put the count at 6,995.
      </P>
      <P>
        The main file’s own notes admit more council flaws. An IT change in East Dunbartonshire caused bad numbers across 31 tables in 2024/25. Orkney had open <G t="temporary-accommodation">temporary accommodation</G> files that were never shut. And counts for poor stays come with a warning to use care.
      </P>

      <H2 id="pattern">First homeless stats. Then NHS Grampian.</H2>
      <P>
        Even a one-off slip needs a clear public note. This is not a one-off.
      </P>
      <P>
        Just nine days after the quiet file swap, the Scottish Government pulled eight{" "}
        <Link className={link} href="/blog/scottish-government-nhs-grampian-redaction-failure">
          NHS Grampian files
        </Link>{" "}
        off its site.
      </P>
      <P>
        In one file, staff hid a patient’s care note twice under <G t="section-38">Section 38(1)(b)</G>. Then they printed every word in full on page 623. Their own log then cited <G t="section-28">Section 28</G>, which is about talks with UK ministers, not privacy.
      </P>
      <P>
        Both cases share the same bad habits. Copy and paste work, weak checks, and poor logs when things break.
      </P>
      <P>
        Scotland spends billions of pounds a year off the back of public tables. Councils, charities, press teams and MSPs trust <span data-verbatim="true">gov.scot</span> files each day.
      </P>
      <P>
        We checked one short sheet by hand and found ten wrong rates fast. We checked one NHS file and found private care notes in hours. How many more Scottish figures are wrong right now just because no one checked the sums?
      </P>

      <H2 id="questions">Five questions for ministers and the watchdog</H2>
      <P>
        The Chief Statistician and the <G t="osr">OSR</G> need to give straight answers to five questions:
      </P>
      <UL>
        <LI>How did ten wrong rates get pasted into sheet RT2 with no one spotting them?</LI>
        <LI>Why did staff swap the file on 21 December with no notice on <span data-verbatim="true">gov.scot</span>?</LI>
        <LI>Did the team log the fault with the Chief Statistician or the <G t="osr">OSR</G>?</LI>
        <LI>Why do 9 of the 10 data sheets still use pasted counts instead of live sums?</LI>
        <LI>Who will now check the rest of the live housing files for bad maths?</LI>
      </UL>

      <PostCTA
        title="Ask your MSP to call for open error logs"
        body="When official Scottish counts are wrong, the public should see a clear note, not a quiet swap. Ask your MSP to press ministers on data checks."
        href="/email-your-mp-and-msp"
        cta="Write to your MSP"
      />

      <H2 id="method">How we checked the files</H2>
      <details className={card}>
        <summary className="cursor-pointer font-bold text-[var(--ink)]">Our cell-by-cell checks</summary>
        <div className="mt-4 space-y-3 text-[16px] text-[var(--ink-2)]">
          <P>
            We kept our first copy of{" "}
            <span data-verbatim="true">Refugee_LtR_Ukrainian+Homelessness+in+Scotland+2025-26.xlsx</span>. We saved it from{" "}
            <span data-verbatim="true">gov.scot</span> on 22 October 2026 (file saved 15 September 2026 at 07:58 UTC).
          </P>
          <P>
            On 1 January 2027 we pulled the live file from the same link. We checked every sheet, cell, sum and file note against our saved copy.
          </P>
          <P>
            The live server log shows the new file went up on 21 December 2026 at 09:07 GMT. Excel had saved it three minutes before, at 09:04 GMT. Only ten cells changed: B9 to F9 and B15 to F15 on sheet RT2.
          </P>
        </div>
      </details>
    </Prose>
  );
}
