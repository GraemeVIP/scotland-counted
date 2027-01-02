import PublicationTimeline from "@/components/grampian/PublicationTimeline";
import { Evidence } from "@/components/grampian/ReadingTools";
import styles from "@/components/grampian/Investigation.module.css";
import Link from "@/components/IntentLink";
import { ExplainText } from "@/components/ExplainServer";
import { G } from "@/components/Glossary";
import { H2, H3, Lead, P } from "@/components/Prose";

const link = "font-semibold text-[var(--action-text)] underline underline-offset-4";

const phonePairs = [
  ["Healthcare Improvement Scotland medical director", 43, 410],
  ["Chief executive’s office", 235, 322],
  ["Chief Nursing Officer’s directorate", 267, 352],
  ["NHS Grampian communications director", 570, 503],
];

const timeline = [
  ["27 November", "NHS Grampian publishes two reviews. The board says it has redacted the second to protect families."],
  ["4 December", "The Scottish Government publishes its first 120 pages of papers on surgery at NHS Grampian."],
  ["18 December", "The government publishes seven more files. We save all 1,337 pages at 9.32pm that night."],
  ["23 December", "The government says it has removed more names. It adds an eighth file, covering 2023."],
  ["30 December, 11.55am", "The government takes five files down for further checks and redactions."],
  ["30 December, 4.07pm", "The last three files come down. The page now carries a notice in place of the files."],
  ["30 December, 6.35pm", "We download the two earlier documents again, one from each website. Both still contain the passage about the patient."],
];

export default function ScottishGovernmentNhsGrampianRedactionFailure() {
  return (
    <div className={styles.story}>
      <Lead>
        On page 204 of a surgeon’s report, a sentence about one patient’s care is missing.
        In its place are the words “redacted under <G t="section-38">Section 38(1)(b)</G>”.
        The exact same sentence is missing on page 292 as well.
      </Lead>
      <P><strong className={styles.finding}>On page 623, we could read every single word.</strong></P>
      <P>
        All three pages sat inside the exact same file. We downloaded it on 18 December, the night the Scottish Government
        released the papers on surgery at Aberdeen Royal Infirmary.
      </P>
      <P>
        When those files were pulled offline on 30 December, we went straight back to both websites to see what
        anyone could still open on the Scottish Government and NHS Grampian sites.
      </P>

      <H2 id="still-live">What was online and for how long?</H2>
      <P>
        We found those exact same words sitting in three separate files, describing the care of a patient who survived surgery.
        Pick a date below to see what was live on each website.
      </P>
      <PublicationTimeline />

      <H3>Inside the file that came down</H3>
      <Evidence
        name="surviving-patient"
        title="Clinical review"
        height={1040}
        alt="Three extracts from the archived file. Pages 204 and 292 have official redaction notices. On page 623 we have covered the sentence ourselves."
        caption="The government replaced the sentence with a legal reference on pages 204 and 292. On page 623 the sentence begins with the words “One patient”."
      />

      <H2 id="assurance">What NHS Grampian told families</H2>
      <P>
        On 27 November, NHS Grampian{" "}
        <a className={link} href="https://www.nhsgrampian.org/news/2026/november/publication-of-reports-into-hpb-services-at-aberdeen-royal-infirmary/">published two reports</a>.
        Chief executive Laura Skaife-Knight said the first was published in full, while the board had
        redacted the second to protect the identities of patients and their families.
      </P>
      <P>
        Yet we found the sentence sitting right there in that second report. So why did the health board leave it in, and why did the
        Scottish Government strip it out twice only to leave it completely readable the third time?
      </P>

      <H3>Could someone recognise the patient?</H3>
      <P>
        The <G t="clinical-review">clinical review</G> makes clear how small this team’s <G t="caseload">caseload</G> is.
        For one type of operation, it handled just 20 to 25 cases a year.
      </P>
      <P>
        Think about how real life works. You tell a colleague or neighbour which hospital you’re going into, roughly when and what the operation is for.
        If they spot your case inside the report, they can read exactly what went wrong.
      </P>
      <P>
        The <G t="ico">Information Commissioner’s Office</G> (ICO) spells this out in its{" "}
        <a className={link} href="https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-sharing/anonymisation/how-do-we-ensure-anonymisation-is-effective/">guidance</a>.
        One key test is what friends, colleagues and family could piece together. A record that looks <G t="anonymous">anonymous</G>{" "}
        to a complete stranger can still be more than enough for someone who knows you to identify you.
      </P>

      <H2 id="deaths">What the papers disclosed about deaths in surgery</H2>
      <P>
        We also found two copies of a letter about a death during surgery, both carrying the exact same case reference.
        NHS Grampian sent it to Healthcare Improvement Scotland on 7 August 2026.
      </P>
      <P>
        On page 271, the subject line was redacted, yet on page 356 we could read exactly how the patient was hurt.
        The first copy left out the date of the <G t="adverse-event">adverse event</G>, while the second printed it in full.
      </P>
      <Evidence
        name="same-pdf-deaths"
        title="Review letter"
        height={960}
        alt="The two copies of the August letter show different redactions in the subject line and the timeline. Scotland Counted has covered the sensitive text."
        caption="The letter appears on pages 271 and 356. Its timeline appears on pages 273 and 358."
      />
      <P>
        A separate briefing gave the exact date of a patient’s death, raised concerns about the death
        certificate and set out plans for the board’s chief executive to meet the family.
      </P>
      <P>
        In March 2026, an independent adviser wrote about four deaths, setting out the surgery, the
        complications and a post mortem finding. Much of that text was stripped out of pages 245 and
        331, only for us to find it printed in full on page 588. One of those deaths was also described in an earlier
        file that was still sitting live on the government’s website.
      </P>
      <P>
        On page 625, Healthcare Improvement Scotland set out what one family had actually agreed to share:
        they gave permission to say their relative died during surgery in Aberdeen, and nothing more.
      </P>

      <H2 id="mobiles">Nine mobile numbers in staff emails</H2>
      <P>
        We found nine different mobile numbers sitting in NHS and government emails, and four of them had been blacked out elsewhere in the exact same file.
      </P>
      <P>
        On page 43, a doctor offered to take a call that evening, and where you’d expect to see his number
        there’s a redaction. Flip to page 410 and the exact same email gives all 11 digits.
      </P>
      <div className={styles.tableFrame}>
        <table className="w-full border-collapse text-left text-base">
          <caption className="p-4 text-left font-semibold">Four comparisons from the withdrawn file</caption>
          <thead>
            <tr className="border-y border-[var(--rule)] bg-[var(--surface-2)] text-[var(--ink)]">
              <th scope="col" className="px-2 py-3 sm:px-3">Office or role in the email</th>
              <th scope="col" className="px-2 py-3 sm:px-3">Number withheld</th>
              <th scope="col" className="px-2 py-3 sm:px-3">Number visible</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--rule)]">
            {phonePairs.map(([office, hidden, visible]) => (
              <tr key={office}>
                <th scope="row" className="px-2 py-3 sm:px-3 font-medium">{office}</th>
                <td className="whitespace-nowrap px-2 py-3 sm:px-3">Page {hidden}</td>
                <td className="whitespace-nowrap px-2 py-3 sm:px-3">Page {visible}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Evidence
        name="mobile-numbers"
        title="Staff emails"
        height={1020}
        alt="Two examples of mobile numbers withheld in one copy of an email and visible in another. All numbers are covered here."
        caption="The first pair shows the doctor’s offer to take a call. The second shows the same email signature on pages 235 and 322."
      />
      <P>
        On page 407, staff removed the sender’s name, yet left the username from their email address
        sitting right next to the gap. A doctor’s surname was taken out on page 359, only to appear in the exact same sentence
        on page 274.
      </P>
      <P>
        A meeting list also printed four work email addresses, and when we checked the <G t="metadata">metadata</G> across
        all seven PDFs, four different staff names were still sitting in the author fields.
      </P>

      <H2 id="timeline">When the files went online and when they came down</H2>
      <P>
        The government’s{" "}
        <a className={link} href="https://www.gov.scot/publications/nhs-grampian-hpb-surgery-information-release-18-december-2026/">withdrawal notice</a>{" "}
        says it found a “limited number of instances” where names or other personal
        information should have been redacted.
      </P>
      <ol className={styles.timeline}>
        {timeline.map(([when, what]) => (
          <li key={when}>
            <p className="font-bold text-[var(--ink)]">{when}</p>
            <p>{what}</p>
          </li>
        ))}
      </ol>
      <aside id="wrong-section" className={styles.law} aria-labelledby="wrong-section-title">
        <h3 id="wrong-section-title">The government cited the wrong section for personal data</h3>
        <P>
          On 23 December, the Scottish Government said it had removed more names, yet
          its own <a className={link} href="https://www.gov.scot/publications/nhs-grampian-hpb-surgery-information-release-18-december-2026/">update log</a> reads
          “further redaction of names under section 28”.
        </P>
        <dl>
          <div>
            <dt><G t="section-28">Section 28</G> <span>In the update log</span></dt>
            <dd><ExplainText>This covers harm to relations between governments in the UK, such as Holyrood and Westminster.</ExplainText></dd>
          </div>
          <div>
            <dt><G t="section-38">Section 38(1)(b)</G> <span>In the documents</span></dt>
            <dd>This is the exemption for other people’s personal information, and it’s the one printed on pages 204 and 292.</dd>
          </div>
        </dl>
        <P>
          Both sections sit in the Freedom of Information (Scotland) Act, so why does the official update log point to the wrong one?
        </P>
      </aside>

      <H2 id="questions">Five questions for the Scottish Government and NHS Grampian</H2>
      <P>
        We sent these questions to the Scottish Government and NHS Grampian when we
        published this investigation, and we’ll add their replies here as soon as we hear back.
      </P>
      <ol className={styles.questions}>
        <li><span>Why was the exact same sentence withheld twice and published in full inside the same file?</span></li>
        <li><span>When the eight files came down, what checks did each of you carry out on the other copies still sitting on your own websites?</span></li>
        <li><span>Have you told the patients, families and staff whose details appeared in the papers?</span></li>
        <li><span>Did you report a <G t="data-breach">personal data breach</G> to the <G t="ico">ICO</G>, and if you decided against it, why?</span></li>
        <li><span>When will the papers go back online, and who is checking every single copy before they do?</span></li>
      </ol>

      <section className={styles.action} id="action">
        <H2>Ask your MSP to follow up</H2>
        <P>
          You can send your MSP this investigation and ask them to put one plain question to the Health Secretary:
          when a file gets pulled down to protect a patient, who actually checks where else those exact same details are sitting?
        </P>
        <div className="flex flex-wrap gap-3">
          <Link href="/email-your-mp-and-msp" className={styles.contact}>
            Write to your MSP <span aria-hidden="true">→</span>
          </Link>
          <Link href="/blog/nhs-grampian-cancer-surgery" className={styles.more}>
            Read the NHS Grampian surgery investigation
          </Link>
        </div>
      </section>

      <H2 id="method">How we checked the documents</H2>
      <details className={styles.method}>
        <summary className="cursor-pointer font-bold">Our sources and checks</summary>
        <div className="mt-4 space-y-3 text-base">
          <p>We worked from the seven original files we saved on 18 December, the earlier release of 120 pages and the health board’s own reports. Page numbers refer to the withdrawn file marked 2026 part 1.</p>
          <p>For each redaction gap, we checked the exact wording straight before and straight after it, which let us match the same passage even when it wrapped across different lines. In all three copies where we could read the sentence, every single word matched.</p>
          <p>At 6.35pm on 30 December, we downloaded both earlier files again, and each matched the copy we’d saved on 18 December byte for byte.</p>
        </div>
      </details>
    </div>
  );
}
