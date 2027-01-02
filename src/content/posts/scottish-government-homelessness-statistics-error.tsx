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
        For 90 days, an official Scottish Government spreadsheet published five years of wrong rough sleeping percentages, some of them more than six times too high.
      </Lead>

      <P>
        We caught the mistake while checking the 2025/26 refugee homelessness workbook. Every single percentage in sheet RT2 failed basic division.
      </P>
      <P>
        We emailed the Scottish Government’s homelessness <G t="official-statistics">statistics</G> team at 3.40am on 20 December. The very next morning, they fixed those ten cells and quietly uploaded a fresh file.
      </P>
      <P>
        They didn’t put a correction notice on the webpage. They didn’t add a note inside the <G t="spreadsheet">spreadsheet</G>. Eleven days later, the page still looked as if nothing had ever gone wrong.
      </P>
      <P>
        And just nine days after that quiet file swap, officials pulled eight NHS Grampian files offline over botched <G t="redaction">redactions</G>. Put the two side by side and it begs an obvious question: how many other official Scottish figures are sitting out there wrong right now?
      </P>

      <BigStat
        value="10 of 10"
        label="percentages in the refugee rough sleeping tables were wrong for 90 days"
        exact="In 2022/23 the table printed 18.5% instead of 3.0%. In 2025/26 it printed 29.3% instead of 15.7%."
      />

      <H2 id="the-error">Five years of bad maths on gov.scot</H2>
      <P>
        On 22 September 2026, the Scottish Government published its annual homelessness statistics, including a dedicated workbook covering refugees and people with leave to remain.
      </P>
      <P>
        In sheet RT2, Table 2a listed 6,995 applications in 2025/26. Right underneath it, the table recorded 1,100 cases where someone had slept rough the night before applying.
      </P>
      <P>
        Divide 1,100 by 6,995 and you get 15.7%. The official table printed 29% (29.3% in the raw cell).
      </P>
      <P>
        Earlier years were even further off. In 2022/23, 75 out of 2,500 is 3.0%, yet the table printed 18.5%. That’s more than six times the actual rate.
      </P>
      <P>
        The exact same blunder hit Table 2b, which tracks rough sleeping over the previous three months. In 2025/26, 1,105 out of 6,995 works out at 15.8%, but the file printed 31.3%.
      </P>

      <HomelessnessSpreadsheetDiff />

      <P>
        We first spotted the mismatch while putting together our{" "}
        <Link className={link} href="/blog/rough-sleeping-scotland-christmas">
          December rough sleeping investigation
        </Link>. These figures sit right at the centre of major rows at <G t="holyrood">Holyrood</G>, yet nobody inside the department caught a basic arithmetic error for three full months.
      </P>

      <H2 id="silent-fix">We emailed. They fixed it quietly.</H2>
      <P>
        At 3.40am on 20 December, we emailed the homelessness statistics inbox, laying out the broken percentages and pointing out there wasn’t a single <G t="formula">formula</G> in those cells.
      </P>
      <P>
        Once they replied, we downloaded the live workbook from <span data-verbatim="true">gov.scot</span> again. Its built in <G t="metadata">metadata</G> shows exactly what happened next.
      </P>
      <P>
        At 9.04am on Monday 21 December, someone opened the workbook, fixed the ten broken cells and finally put real formulas into them. Three minutes later, at 9.07am, the replacement file went live on <span data-verbatim="true">gov.scot</span>.
      </P>
      <P>
        At 5.01pm that afternoon, a statistician sent us a two line reply: “My sincere apologies for the error. The figures have now been corrected.”
      </P>
      <P>
        There was no explanation of how ten percentages across five years went wrong in the first place. Worse still, they didn’t tell the public a thing.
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
          , last updated on 2 July 2026, based on the UK{" "}
          <G t="code-of-practice">Code of Practice for Statistics</G>.
        </p>
        <p>
          For moderate errors, teams are meant to put a notice on the webpage, flag the corrected tables and let regular users know. For major errors, they’re supposed to post a prominent notice quickly and notify the{" "}
          <G t="osr">Office for Statistics Regulation</G> (OSR).
        </p>
        <p>
          Even minor mistakes have to be logged and reported to the Chief Statistician. Yet on 1 January 2027, the webpage still simply read “Published: 22 September 2026” with zero correction notice anywhere.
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
        An honest one off mistake can happen anywhere. What sits inside this workbook points to something far worse: the way the team builds and checks public data is shockingly sloppy.
      </P>
      <P>
        In the file published in September, not one of the ten data sheets contained a single <G t="formula">formula</G>. Every total and percentage had been pasted in by hand as static text or raw numbers.
      </P>
      <P>
        When staff fixed our ten cells on 21 December, they added formulas only to sheet RT2. The other nine sheets still don’t have a single formula today.
      </P>
      <P>
        We checked the much larger main homelessness workbook too, and thirteen of its 65 sheets have zero formulas as well.
      </P>
      <P>
        Even basic spelling and sense checks were missed, and stayed broken after the December fix. Here is what was still sitting live on <span data-verbatim="true">gov.scot</span> on 1 January 2027:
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
        Look closely at that last row. For 2024/25, Table 2a says 705 refugee households slept rough the night before they asked for help, while Table 2b says 670 slept rough over the previous three months.
      </P>
      <P>
        Anyone who slept rough last night obviously also slept rough in the last three months. Yet the official workbook records 35 fewer cases across 90 days than on the single night before, with no footnote explaining why.
      </P>
      <P>
        Other clashes sit right in plain sight too. The main PDF report puts total refugee and Ukrainian applications at 6,990, whereas sheets RT1 and RT2 put the total at 6,995.
      </P>
      <P>
        The main workbook’s own notes admit further council reporting flaws. An IT change in East Dunbartonshire caused wrong figures across 31 tables in 2024/25, Orkney left open <G t="temporary-accommodation">temporary accommodation</G> cases unclosed, and breach counts come with a warning to treat them with caution.
      </P>

      <H2 id="pattern">First homelessness stats. Then NHS Grampian.</H2>
      <P>
        Even a genuine one off slip deserves a clear public correction notice. This isn’t a one off.
      </P>
      <P>
        Nine days after quietly swapping out the homelessness workbook, the Scottish Government had to yank eight{" "}
        <Link className={link} href="/blog/scottish-government-nhs-grampian-redaction-failure">
          NHS Grampian files
        </Link>{" "}
        off its website.
      </P>
      <P>
        In one file, officials blacked out a sentence about a patient’s care twice under <G t="section-38">Section 38(1)(b)</G>, then left every single word readable on page 623. Their own update log then cited <G t="section-28">Section 28</G>, which covers relations with UK ministers rather than personal privacy.
      </P>
      <P>
        Both cock ups come down to the exact same sloppy habits: manual copy and paste workflows, weak checking, and poor public transparency when things go wrong.
      </P>
      <P>
        Scotland spends billions of pounds every year off the back of official tables. Councils, charities, journalists and MSPs rely on <span data-verbatim="true">gov.scot</span> files every day assuming the basic maths has at least been checked.
      </P>
      <P>
        We checked one short workbook by hand and found ten broken percentages straight away. We checked one NHS release and spotted unredacted patient details within hours. So it’s a fair question: how many more official Scottish numbers are wrong right now simply because nobody bothered checking the sums?
      </P>

      <H2 id="questions">Five questions for ministers and the watchdog</H2>
      <P>
        The Chief Statistician and the <G t="osr">OSR</G> need to give straight answers to five questions:
      </P>
      <UL>
        <LI>How did ten wrong percentages get pasted into sheet RT2 without a single person catching them?</LI>
        <LI>Why did officials swap the workbook on 21 December with zero correction notice on <span data-verbatim="true">gov.scot</span>?</LI>
        <LI>Did the team log the error with the Chief Statistician or report it to the <G t="osr">OSR</G>?</LI>
        <LI>Why do 9 of the 10 data sheets still rely on hand pasted figures instead of live formulas?</LI>
        <LI>Who is now going to audit the rest of the live housing spreadsheets for basic maths errors?</LI>
      </UL>

      <PostCTA
        title="Ask your MSP to call for open error logs"
        body="When official Scottish statistics are wrong, the public deserves a clear correction notice, not a quiet file swap. Ask your MSP to press ministers on data quality checks."
        href="/email-your-mp-and-msp"
        cta="Write to your MSP"
      />

      <H2 id="method">How we checked the files</H2>
      <details className={card}>
        <summary className="cursor-pointer font-bold text-[var(--ink)]">Our cell by cell checks</summary>
        <div className="mt-4 space-y-3 text-[16px] text-[var(--ink-2)]">
          <P>
            We kept our original copy of{" "}
            <span data-verbatim="true">Refugee_LtR_Ukrainian+Homelessness+in+Scotland+2025-26.xlsx</span>, downloaded from{" "}
            <span data-verbatim="true">gov.scot</span> on 22 October 2026 (originally saved 15 September 2026 at 07:58 UTC).
          </P>
          <P>
            On 1 January 2027 we downloaded the live workbook from the exact same URL and compared every sheet, cell, formula and file timestamp against our archived copy.
          </P>
          <P>
            The server headers show the new file went live on 21 December 2026 at 09:07 GMT, three minutes after Excel saved it at 09:04 GMT. Only ten cells were touched: B9 to F9 and B15 to F15 on sheet RT2.
          </P>
        </div>
      </details>
    </Prose>
  );
}
