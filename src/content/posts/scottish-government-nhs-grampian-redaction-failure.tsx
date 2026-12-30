import PublicationTimeline from "@/components/grampian/PublicationTimeline";
import { Evidence } from "@/components/grampian/ReadingTools";
import styles from "@/components/grampian/Investigation.module.css";
import Link from "@/components/IntentLink";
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
        On page 204, a sentence about one patient’s care is missing from a surgeon’s report.
        In its place are the words “redacted under <G t="section-38">Section 38(1)(b)</G>”.
        The same sentence is missing on page 292.
      </Lead>
      <P><strong className={styles.finding}>On page 623, we could read every word.</strong></P>
      <P>
        All three pages were in the same file. We saved it on 18 December, the night the Scottish Government
        released the papers on surgery at Aberdeen Royal Infirmary.
      </P>
      <P>
        When the files came down on 30 December, we went back to both sites. We wanted to see what
        anyone could still read on the Scottish Government and NHS Grampian websites.
      </P>

      <H2 id="still-live">What was online and for how long?</H2>
      <P>
        We found the same words in three files. They described the care of a patient who survived surgery.
        Pick a date to see what was on each site.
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
        Chief executive Laura Skaife-Knight said the first was published in full. The board had
        redacted the second to protect the identities of patients and their families.
      </P>
      <P>
        We found the sentence in the second report. Why did the board leave it in? And why did the
        government remove it twice but leave it in the third time?
      </P>

      <H3>Could someone recognise the patient?</H3>
      <P>
        The <G t="clinical-review">clinical review</G> gives a sense of the team’s <G t="caseload">caseload</G>.
        For one type of surgery, it was just 20 to 25 cases a year.
      </P>
      <P>
        You might tell a workmate which hospital you’re going to, when and what the operation is for.
        If they recognise your case in the report, they can read what went wrong.
      </P>
      <P>
        The <G t="ico">Information Commissioner’s Office</G> (ICO) addresses this in its{" "}
        <a className={link} href="https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-sharing/anonymisation/how-do-we-ensure-anonymisation-is-effective/">guidance</a>.
        One test is what friends and family could work out. A record that looks <G t="anonymous">anonymous</G>{" "}
        to a stranger may be enough for them to recognise someone.
      </P>

      <H2 id="deaths">What the papers disclosed about deaths in surgery</H2>
      <P>
        We found two copies of a letter about a death during surgery. Both bore the same case reference.
        NHS Grampian sent it to Healthcare Improvement Scotland on 7 August 2026.
      </P>
      <P>
        On page 271, the subject line had been redacted. On page 356, we could read how the patient was hurt.
        The first copy left out the date of the <G t="adverse-event">adverse event</G>. The second gave it in full.
      </P>
      <Evidence
        name="same-pdf-deaths"
        title="Review letter"
        height={960}
        alt="The two copies of the August letter show different redactions in the subject line and the timeline. Scotland Counted has covered the sensitive text."
        caption="The letter appears on pages 271 and 356. Its timeline appears on pages 273 and 358."
      />
      <P>
        A separate briefing gave the exact date of a patient’s death. It raised concerns about the death
        certificate and set out plans for the board’s chief executive to meet the family.
      </P>
      <P>
        In March 2026 an independent adviser wrote about four deaths. His report described the surgery, the
        complications and a post mortem finding. Much of that text was missing from pages 245 and
        331. We found it in full on page 588. One of those deaths was also described in an earlier
        file still on the government’s website.
      </P>
      <P>
        On page 625, Healthcare Improvement Scotland set out what one family had agreed to share.
        They gave it permission to say their relative died during surgery in Aberdeen.
      </P>

      <H2 id="mobiles">Nine mobile numbers in staff emails</H2>
      <P>
        We found nine different mobile numbers in NHS and government emails. Four of them had been redacted elsewhere in the same file.
      </P>
      <P>
        On page 43, a doctor offered to take a call that evening. Where you’d expect to see his number,
        there’s a redaction. On page 410, the same email gives all 11 digits.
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
        On page 407, staff took out the sender’s name. They left the username from the email address
        right beside the gap. A doctor’s surname was missing on page 359. We found it in the same sentence
        on page 274.
      </P>
      <P>
        A meeting list gave four work email addresses. We also checked the <G t="metadata">metadata</G> in
        all seven PDFs. Four different names appeared in the author fields.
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
          On 23 December, the Scottish Government said it had removed more names.
          Its own <a className={link} href="https://www.gov.scot/publications/nhs-grampian-hpb-surgery-information-release-18-december-2026/">update log</a> says
          “further redaction of names under section 28”.
        </P>
        <dl>
          <div>
            <dt><G t="section-28">Section 28</G> <span>In the update log</span></dt>
            <dd>This covers harm to relations between governments in the UK, such as Holyrood and Westminster.</dd>
          </div>
          <div>
            <dt><G t="section-38">Section 38(1)(b)</G> <span>In the documents</span></dt>
            <dd>This is the exemption for other people’s personal information. It’s the one printed on pages 204 and 292.</dd>
          </div>
        </dl>
        <P>
          Both sections are in the Freedom of Information (Scotland) Act. Why does the log point to the wrong one?
        </P>
      </aside>

      <H2 id="questions">Five questions for the Scottish Government and NHS Grampian</H2>
      <P>
        We sent these questions to the Scottish Government and NHS Grampian when we
        published this investigation. We’ll add their replies here.
      </P>
      <ol className={styles.questions}>
        <li><span>Why was the same sentence withheld twice and published in full in the same file?</span></li>
        <li><span>When the eight files came down, what checks did each of you make on the copies on your own website?</span></li>
        <li><span>Have you told the patients, families and staff whose details appeared in the papers?</span></li>
        <li><span>Did you report a <G t="data-breach">personal data breach</G> to the <G t="ico">ICO</G>? If you decided against it, why?</span></li>
        <li><span>When will the papers go back online? Who will check each copy before then?</span></li>
      </ol>

      <section className={styles.action} id="action">
        <H2>Ask your MSP to follow up</H2>
        <P>
          You can send your MSP this investigation and ask them to put one question to the Health Secretary.
          When a file comes down to protect a patient, who checks where else the same details appear?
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
          <p>We used the seven original files we saved on 18 December, the earlier release of 120 pages and the board’s own reports. The page numbers refer to the withdrawn file marked 2026 part 1.</p>
          <p>For each gap, we checked the words just before it and just after it. That let us match the same passage even when it fell across different lines. In the three copies where we could read the sentence, every word was the same.</p>
          <p>At 6.35pm on 30 December, we downloaded both files again. Each matched the copy we had saved on 18 December, byte for byte.</p>
        </div>
      </details>
    </div>
  );
}
