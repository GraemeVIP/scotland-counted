import AdviceHeader from "@/components/AdviceHeader";
import type { CSSProperties } from "react";
import Link from "@/components/IntentLink";
import InvestigationFeature from "@/components/InvestigationFeature";
import { Page, ContentFrame, SectionHead, CTA } from "@/components/Blocks";
import { ExplainText } from "@/components/ExplainServer";
import Breadcrumbs from "@/components/Breadcrumbs";
import {
  CANCER_62_BY_TYPE,
  CANCER_LATEST_QUARTER as Q,
  NHS_PERIODS,
  NHS_TRACKER_UPDATED,
  PLANNED_CARE_DEPRIVATION,
  NHS_SCOTLAND_SUMMARY as S,
  NHS_SOURCES,
  WORST_AE_HOSPITALS,
} from "@/lib/data/nhsScotland";
import { JsonLd, faqJsonLd, meta } from "@/lib/seo";
import Faq from "@/components/Faq";
import { nhsWaitingFaqs } from "@/lib/data/hubFaqs";
import { site } from "@/lib/site";
import NhsBoardExplorer from "./NhsBoardExplorer";
import { Icon } from "./icons";
import s from "./nhs.module.css";

export const metadata = meta({
  title: "NHS Scotland Waiting Times, Hospital Data & Buried Figures (2026)",
  description:
    `NHS Scotland waiting times by health board. In the year to October 2026, ${S.ae.over12h12m.toLocaleString("en-GB")} A&E visits lasted over 12 hours. Compare hospitals, treatment delays and cancellations.`,
  path: "/nhs-scotland-waiting-times",
  type: "article",
  modified: NHS_TRACKER_UPDATED.iso,
});

const colorVar = (color: string) => ({ "--c": color }) as CSSProperties;
const fmt = (n: number) => n.toLocaleString("en-GB");

export default function NhsScotlandWaitingTimesPage() {
  const previousTreatment = PLANNED_CARE_DEPRIVATION.treatmentPreviousYear;
  const currentTreatment = PLANNED_CARE_DEPRIVATION.rows[1];
  const heroFacts = [
    {
      value: fmt(S.ae.over12h12m),
      label: `A&E visits lasting over 12 hours, ${NHS_PERIODS.ae12m}.`,
    },
    {
      value: fmt(S.waitingLists.inpatientOver12w),
      label: `inpatient or day-case waits over 12 weeks, as at ${NHS_PERIODS.sotLatest}.`,
    },
    {
      value: fmt(S.delayedDischarges.bedDaysLost12m),
      label: `bed days lost to delayed discharge, ${NHS_PERIODS.delayedDischarges12m}.`,
    },
  ];

  const faqs = nhsWaitingFaqs();
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "NHS Scotland Waiting Times, Hospital Data & Buried Figures (2026)",
        url: `${site.url}/nhs-scotland-waiting-times`,
        dateModified: NHS_TRACKER_UPDATED.iso,
      }} />
      <Breadcrumbs
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Your area", path: "/areas" },
          { name: "NHS Scotland waiting times", path: "/nhs-scotland-waiting-times" },
        ]}
      />
      <Page>
        <AdviceHeader
          section="NHS Scotland"
          title="NHS Scotland waiting times and the numbers they bury"
          intro="See how long people wait for care in your area. Compare A&E waits, cancelled operations and delays in getting home from hospital."
          updated={NHS_TRACKER_UPDATED.iso} review={{ date: "2026-12-31", subject: "Waiting times, operations and delayed discharge" }}
          action={{ href: "#board-checker", label: "Check my health board" }}
          heading="Waiting times in Scotland"
          facts={heroFacts}
        />

        <ContentFrame>
          {/* Prominent cross-link to Patient Rights */}
          <section className="pt-10 pb-12 sm:pt-12">
            <div className={s.banner}>
              <span className={s.bannerIcon}>
                <Icon name="shield" />
              </span>
              <div className="min-w-0">
                <p className={s.bannerKicker}>Your legal rights</p>
                <h2 className={s.bannerTitle}>Stuck on an NHS list or treated badly?</h2>
                <p className={s.bannerBody}>
                  <ExplainText>Check the 12 week rule and find out how to get your notes. See how PASS and the Ombudsman can help.</ExplainText>
                </p>
              </div>
              <Link href="/nhs-patient-rights-scotland" className={s.bannerBtn}>
                See your NHS rights
                <Icon name="arrow" className="h-[18px] w-[18px]" />
              </Link>
            </div>
          </section>

          {/* Interactive 14 Health Boards Explorer */}
          <section className="pb-14">
            <NhsBoardExplorer />
          </section>

          {/* Section 1: The numbers they do not shout about */}
          <section className="pb-14">
            <SectionHead
              eyebrow="Buried in the raw CSVs"
              title="Four NHS figures that rarely make the headlines"
            />
            <div className={s.grid2}>
              <div className={`${s.card} ${s.cardAlert}`} style={colorVar("var(--bad-text)")}>
                <span className={s.iconChip}>
                  <Icon name="alert" />
                </span>
                <p className={s.cardKicker}>Waiting list removals</p>
                <p className={`${s.bigFig} ${s.bigFigBad}`}>
                  {fmt(S.removalsWithoutTreatment.totalRemovedWithoutTreatment)}
                </p>
                <h3 className={s.cardHeading}>Waits that ended without attendance</h3>
                <p className={s.cardText}>
                  <ExplainText>
                    From {NHS_PERIODS.removals4q}, more than half a million waits ended without a recorded visit or stay.
                    Staff sent {fmt(S.removalsWithoutTreatment.outpatientSentBackToGp)} cases back to a GP. They gave other reasons for {fmt(S.removalsWithoutTreatment.outpatientOtherReasons + S.removalsWithoutTreatment.inpatientOtherReasons)} more.
                    These can include a death or a move away.
                  </ExplainText>
                </p>
              </div>

              <div className={s.card} style={colorVar("var(--hub-area)")}>
                <span className={s.iconChip}>
                  <Icon name="scissors" />
                </span>
                <p className={s.cardKicker}>Cancelled by the hospital</p>
                <p className={s.bigFig}>{fmt(S.cancelledOps.cancelledByHospitalCapacity12m)}</p>
                <h3 className={s.cardHeading}>
                  {S.cancelledOps.dailyHospitalCapacityCancellations} hospital cancellations a day on average
                </h3>
                <p className={s.cardText}>
                  <ExplainText>
                    From {NHS_PERIODS.cancelledOps12m}, staff and patients called off {fmt(S.cancelledOps.totalCancelled12m)} planned operations.
                    Hospitals called off {fmt(S.cancelledOps.cancelledByHospitalCapacity12m)} for lack of space, staff or other nonclinical reasons.
                  </ExplainText>
                </p>
              </div>

              <div className={s.card} style={colorVar("var(--hub-tax)")}>
                <span className={s.iconChip}>
                  <Icon name="bed" />
                </span>
                <p className={s.cardKicker}>Delayed discharge</p>
                <p className={s.bigFig}>{fmt(S.delayedDischarges.averageDailyBedsBlocked)}</p>
                <h3 className={s.cardHeading}>Beds occupied each day on average</h3>
                <p className={s.cardText}>
                  <ExplainText>
                    Some people are well enough to leave but still need care. In {NHS_PERIODS.delayedDischargesLatest} they used {fmt(S.delayedDischarges.averageDailyBedsBlocked)} beds a day on average.
                    From {NHS_PERIODS.delayedDischarges12m} the total was {fmt(S.delayedDischarges.bedDaysLost12m)} bed days.
                  </ExplainText>
                </p>
              </div>

              <div className={s.card} style={colorVar("var(--hub-reps)")}>
                <span className={s.iconChip}>
                  <Icon name="scale" />
                </span>
                <p className={s.cardKicker}>NHS complaints</p>
                <p className={s.bigFig}>{fmt(S.accountability.nhsComplaintsAnnual)}</p>
                <h3 className={s.cardHeading}>Complaints received in {S.accountability.complaintsPeriod}</h3>
                <p className={s.cardText}>
                  <ExplainText>
                    NHS boards got {fmt(S.accountability.boardComplaints)} complaints. Other services, such as GP practices and pharmacies, got {fmt(S.accountability.independentComplaints)}.
                    We count each complaint, whatever the outcome.
                  </ExplainText>
                </p>
              </div>
            </div>
          </section>

          {/* Section 2: Waiting-list snapshot */}
          <section className="pb-14">
            <SectionHead
              eyebrow={`Snapshot as at ${NHS_PERIODS.sotLatest}`}
              title={`${fmt(S.waitingLists.totalOngoing)} waits on hospital lists across Scotland`}
            />
            <p className="mb-5 text-[var(--ink-2)]">
              <ExplainText>Public Health Scotland puts the number of people at {fmt(S.waitingLists.estimatedIndividuals)}.
              You can be on more than one list. If you’re on two lists, that counts as two waits.</ExplainText>
            </p>
            <div className={s.grid3}>
              <div className={s.card} style={colorVar("var(--bad-text)")}>
                <span className={s.iconChip}>
                  <Icon name="clock" />
                </span>
                <p className={s.cardKicker}>Treatment waits over 12 weeks</p>
                <p className={`${s.bigFig} ${s.bigFigBad}`}>
                  {S.waitingLists.inpatientOver12wPct}%
                </p>
                <p className={s.cardText}>
                  <ExplainText>
                    {fmt(S.waitingLists.inpatientOver12w)} of{" "}
                    {fmt(S.waitingLists.inpatientOngoing)} ongoing inpatient or day-case waits
                    lasted more than 12 weeks. The legal guarantee only covers certain types of care.
                    We can’t tell from these figures how many times it was broken.
                  </ExplainText>
                </p>
              </div>

              <div className={s.card} style={colorVar("var(--hub-area)")}>
                <span className={s.iconChip}>
                  <Icon name="hospital" />
                </span>
                <p className={s.cardKicker}>Waiting over a year</p>
                <p className={s.bigFig}>{fmt(S.waitingLists.totalOver52w)}</p>
                <p className={s.cardText}>
                  <ExplainText>
                    {fmt(S.waitingLists.inpatientOver52w)} waits for inpatient or day-case
                    treatment and {fmt(S.waitingLists.outpatientOver52w)} waits for a first
                    outpatient appointment exceeded 52 weeks.
                  </ExplainText>
                </p>
              </div>

              <div className={s.card} style={colorVar("var(--hub-investigations)")}>
                <span className={s.iconChip}>
                  <Icon name="alert" />
                </span>
                <p className={s.cardKicker}>Waiting over 2 and 3 years</p>
                <p className={s.bigFig}>{fmt(S.waitingLists.totalOver104w)}</p>
                <p className={s.cardText}>
                  <ExplainText>
                    {fmt(S.waitingLists.totalOver104w)} waits exceeded two years, including{" "}
                    {fmt(S.waitingLists.totalOver156w)} that exceeded three years.
                  </ExplainText>
                </p>
              </div>
            </div>
          </section>

          <section className="pb-14" aria-labelledby="nhs-deprivation">
            <SectionHead
              eyebrow={`Separate PHS release · Snapshot at ${PLANNED_CARE_DEPRIVATION.snapshot}`}
              title="Year-long waits by area deprivation"
            />
            <figure className={s.sourceBox}>
              <table className="w-full table-fixed border-collapse text-sm sm:text-base tnum">
                <caption id="nhs-deprivation" className="pb-3 text-left font-semibold">
                  Ongoing waits over 52 weeks per 100,000 residents
                </caption>
                <thead>
                  <tr className="border-b border-[var(--rule)]">
                    <th scope="col" className="w-[44%] pb-2 pr-2 text-left">Type of care</th>
                    <th scope="col" className="pb-2 pl-1 text-right">Most deprived fifth</th>
                    <th scope="col" className="pb-2 pl-1 text-right">Least deprived fifth</th>
                  </tr>
                </thead>
                <tbody>
                  {PLANNED_CARE_DEPRIVATION.rows.map(({ stage, most, least }) => (
                    <tr key={stage} className="border-b border-[var(--rule)]">
                      <th scope="row" className="py-3 pr-2 text-left font-medium">{stage}</th>
                      <td className="py-3 text-right">{most}</td>
                      <td className="py-3 text-right">{least}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <figcaption className="mt-4 text-[15px] text-[var(--ink-2)]">
                <p>
                  <ExplainText>We compared the poorest fifth of areas with the least deprived fifth.
                  In the poorest areas, there were fewer long waits per 100,000 for a first outpatient visit.
                  There were more long waits for inpatient or day case care. The gap fell from {previousTreatment.most - previousTreatment.least} to {currentTreatment.most - currentTreatment.least} waits per 100,000 in a year. Both rates fell.</ExplainText>
                </p>
                <p className="mt-3">
                  <ExplainText>We count waits. One person can have more than one. The rate is per 100,000 people who live there.
                  It can’t tell you how long you’ll wait after a referral. The gap alone can’t tell us why the waits differ.</ExplainText>
                </p>
                <p className="mt-3">
                  <ExplainText>
                    Source: <a className="underline" href={PLANNED_CARE_DEPRIVATION.source}>
                      Public Health Scotland, planned care waiting times and inequalities
                    </a> (15 December 2026; official statistics in development).
                  </ExplainText>
                </p>
              </figcaption>
            </figure>
          </section>

          {/* Section 3: Worst Type 1 A&E Hospitals */}
          <section className="pb-14">
            <SectionHead
              eyebrow={`Main A&E units · ${NHS_PERIODS.ae12m}`}
              title="The 10 hardest-hit emergency departments in Scotland"
            />
            <p className={s.cardText} style={{ maxWidth: "66ch", marginTop: 8 }}>
              <ExplainText>
                The aim is for 95% of visits to end within four hours.
                By then, staff should have sent you home, moved you to another unit or admitted you to hospital.
                The main A&amp;E units met that time in {S.ae.type1Within4hPct}% of visits.
                On average, {Math.round(S.ae.type1Over12h12m / 365)} visits a day lasted over 12 hours.
              </ExplainText>
            </p>
            <div className={s.rankList}>
              {WORST_AE_HOSPITALS.map((h) => (
                <div key={h.code} className={s.rankRow}>
                  <div>
                    <p className={s.rankName}>{h.name}</p>
                    <p className={s.rankMeta}>
                      NHS {h.board} · {fmt(h.attendances)} visits
                    </p>
                  </div>
                  <div className={s.rankBarWrap}>
                    <div className={s.barTrack} aria-hidden="true">
                      <div
                        className={`${s.barFill} ${s.barFillBad}`}
                        style={{ width: `${Math.min(100, h.within4hPct)}%` }}
                      />
                    </div>
                    <p className={s.rankMeta}>
                      {fmt(h.over12h)} waited over 12 hours · {fmt(h.over8h)} over 8 hours
                    </p>
                  </div>
                  <div className={s.rankStat}>
                    <p className={s.rankPct}>{h.within4hPct}%</p>
                    <p className={s.rankSub}>within 4 hours</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Section 4: Cancer waits & Diagnostic scans */}
          <section className="pb-14">
            <SectionHead
              eyebrow={`Cancer treatment · ${NHS_PERIODS.cancer4q}`}
              title="How long people waited to start cancer treatment"
            />
            <p className={s.cardText} style={{ maxWidth: "66ch", marginTop: 8 }}>
              <ExplainText>
                The NHS uses two clocks. One starts with an eligible referral.
                Of {fmt(S.cancer.standard62Eligible)} people, {fmt(S.cancer.standard62TreatedWithin)} started care within 62 days ({S.cancer.standard62Pct}%).
                The other {fmt(S.cancer.standard62Missed)} waited longer.
                The second clock starts when the team agrees to treat you.
                Of {fmt(S.cancer.standard31Eligible)} people, {fmt(S.cancer.standard31TreatedWithin)} started within 31 days ({S.cancer.standard31Pct}%).
                Both targets are {S.cancer.standard62TargetPct}%. People still waiting for care aren’t in these figures.
              </ExplainText>
            </p>

            <p className={s.cardText} style={{ maxWidth: "66ch", marginTop: 8 }}>
              <ExplainText>
                In {Q.period} alone, the 62-day rate fell from {Q.previous62Pct}% to
                {" "}{Q.standard62Pct}%, and no NHS board reached 95%. The 31-day rate fell
                from {Q.previous31Pct}% to {Q.standard31Pct}%.
              </ExplainText>
            </p>

            <div className={s.rankList}>
              {CANCER_62_BY_TYPE.map((c) => (
                <div key={c.type} className={s.rankRow}>
                  <div>
                    <p className={s.rankName}>{c.type}</p>
                    <p className={s.rankMeta}>{fmt(c.eligible)} eligible cases in 12 months</p>
                  </div>
                  <div className={s.rankBarWrap}>
                    <div className={s.barTrack} aria-hidden="true">
                      <div
                        className={`${s.barFill} ${c.pct < 70 ? s.barFillBad : s.barFillWarn}`}
                        style={{ width: `${Math.min(100, c.pct)}%` }}
                      />
                    </div>
                  </div>
                  <div className={s.rankStat}>
                    <p className={s.rankPct}>{c.pct}%</p>
                    <p className={s.rankSub}>within 62 days</p>
                  </div>
                </div>
              ))}
            </div>

            <SectionHead
              eyebrow={`Snapshot at ${NHS_PERIODS.diagnosticsLatest}`}
              title="Ongoing waits for eight key diagnostic tests"
            />

            <div className={s.grid2}>
              <div className={s.card} style={colorVar("var(--hub-tax)")}>
                <span className={s.iconChip}>
                  <Icon name="scan" />
                </span>
                <p className={s.cardKicker}><ExplainText>Radiology (MRI, CT scans, barium studies and non-obstetric ultrasound)</ExplainText></p>
                <p className={s.bigFig}>{fmt(S.diagnostics.imagingOver6w)}</p>
                <p className={s.cardText}>
                  <ExplainText>
                    Of {fmt(S.diagnostics.imagingTotal)} ongoing radiology waits,
                    {" "}{S.diagnostics.imagingOver6wPct}% were already over six weeks.
                  </ExplainText>
                </p>
              </div>

              <div className={s.card} style={colorVar("var(--bad-text)")}>
                <span className={s.iconChip}>
                  <Icon name="alert" />
                </span>
                <p className={s.cardKicker}>Endoscopy camera tests</p>
                <p className={`${s.bigFig} ${s.bigFigBad}`}>
                  {S.diagnostics.endoscopyOver6wPct}%
                </p>
                <p className={s.cardText}>
                  <ExplainText>
                    {fmt(S.diagnostics.endoscopyOver6w)} of {fmt(S.diagnostics.endoscopyTotal)} ongoing
                    endoscopy waits were already over six weeks.
                  </ExplainText>
                </p>
              </div>
            </div>
            <p className={s.cardText}>
              These figures count waits, not individual people or tests completed late.
            </p>
          </section>

          <div className="pb-12"><InvestigationFeature compact /></div>

          {/* Official Sources */}
          <section className="pb-14">
            <div className={s.sourceBox}>
              <h2 className={s.cardHeading}>Check the raw CSV files yourself</h2>
              <p className={s.cardText} style={{ marginTop: 6 }}>
                <ExplainText>
                  We use full months of data from Public Health Scotland. Some people get care outside the 14 local boards. Their waits, cancer care and cancelled operations count in the Scottish totals too.
                </ExplainText>
              </p>
              <ul className={s.sourceList}>
                <li><a href="https://publichealthscotland.scot/publications/cancer-waiting-times/cancer-waiting-times-1-july-to-30-september-2026/">Public Health Scotland: July to September 2026 cancer release</a></li>
                <li><a href="https://publichealthscotland.scot/publications/nhs-waiting-times-diagnostics/diagnostic-waiting-times-waits-for-key-diagnostic-tests-8-december-2026/">Public Health Scotland: October 2026 diagnostics release</a></li>
                {NHS_SOURCES.map((src) => (
                  <li key={src.href}>
                    <a href={src.href} target="_blank" rel="noopener noreferrer">
                      {src.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <Faq
            items={faqs}
            title="Questions about NHS waiting times in Scotland"
            kicker="Common questions"
            className="pb-14 pt-2"
          />

          <CTA
            title="Put these figures in front of your MSP"
            body="NHS Scotland is run by Holyrood. Your MSPs set the budget and oversee every Health Board. Send them a short email in two minutes."
            href="/email-your-mp-and-msp"
            cta="Email your MSP"
            secondaryHref="/nhs-patient-rights-scotland"
            secondaryCta="See your NHS rights"
          />
        </ContentFrame>
      </Page>
    </>
  );
}
