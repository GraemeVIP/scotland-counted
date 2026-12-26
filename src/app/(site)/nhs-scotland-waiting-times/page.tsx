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
    "Official Public Health Scotland CSV data for all 14 Health Boards: 91,717 over 12 hours in A&E, 96,339 waits over 12 weeks for inpatient or day-case treatment, 585,953 removed without treatment, cancer waits and delayed discharges.",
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
      label: "A&E visits with waits over 12 hours in 12 months.",
      alert: true,
    },
    {
      value: fmt(S.waitingLists.inpatientOver12w),
      label: `inpatient or day-case waits over 12 weeks, as at ${NHS_PERIODS.sotLatest}.`,
      alert: false,
    },
    {
      value: fmt(S.delayedDischarges.bedDaysLost12m),
      label: "hospital bed days lost to delayed discharge.",
      alert: false,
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
        <header className={s.hero}>
          <div className="min-w-0">
            <p className={s.eyebrow}>
              <Icon name="hospital" />
              NHS Scotland
              <span className={s.eyebrowExtra}> · Official PHS data</span>
            </p>
            <h1 className={`h1 ${s.heroTitle}`}>
              NHS Scotland waiting times and the numbers they bury
            </h1>
            <div className={`lede ${s.heroLede}`}>
              <ExplainText>
                Health Boards publish raw CSV files each month. Few people ever open them. Here is
                what Public Health Scotland data shows on A&amp;E waits, planned treatment delays,
                blocked beds and waits removed from lists.
              </ExplainText>
            </div>
            <p className="ui mt-4 text-sm text-[var(--muted)]">
              Last updated <time dateTime={NHS_TRACKER_UPDATED.iso}>{NHS_TRACKER_UPDATED.label}</time>
            </p>
          </div>

          <div className="min-w-0">
            <p className={s.panelLabel}>Key waiting-time figures</p>
            <ul className={s.stats}>
              {heroFacts.map((f) => (
                <li key={f.value} className={`${s.stat} ${f.alert ? s.statAlert : ""}`}>
                  <span className={s.statValue}>{f.value}</span>
                  <span className={s.statLabel}>
                    <ExplainText>{f.label}</ExplainText>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </header>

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
                  Scots law gives you clear rights. See the 12-week rule, how to get your medical
                  notes free, and how to use PASS and the Ombudsman.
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
                <p className={s.cardKicker}>Removed without care</p>
                <p className={`${s.bigFig} ${s.bigFigBad}`}>
                  {fmt(S.removalsWithoutTreatment.totalRemovedWithoutTreatment)}
                </p>
                <h3 className={s.cardHeading}>Waits cleared without treatment</h3>
                <p className={s.cardText}>
                  <ExplainText>
                    In 12 months, over half a million outpatient and inpatient waits ended with no
                    hospital care. {fmt(S.removalsWithoutTreatment.outpatientSentBackToGp)} clinic
                    waits were sent back to a GP.{" "}
                    {fmt(
                      S.removalsWithoutTreatment.outpatientOtherReasons +
                        S.removalsWithoutTreatment.inpatientOtherReasons,
                    )}{" "}
                    were listed as other reasons, which can include death or moving away.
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
                  {S.cancelledOps.dailyHospitalCapacityCancellations} ops scrapped each day
                </h3>
                <p className={s.cardText}>
                  <ExplainText>
                    Hospitals cancelled {fmt(S.cancelledOps.totalCancelled12m)} planned operations
                    in 12 months. {fmt(S.cancelledOps.cancelledByHospitalCapacity12m)} were axed due
                    to no bed, no staff or theatre delays, not because the patient was unwell.
                  </ExplainText>
                </p>
              </div>

              <div className={s.card} style={colorVar("var(--hub-tax)")}>
                <span className={s.iconChip}>
                  <Icon name="bed" />
                </span>
                <p className={s.cardKicker}>Delayed discharge</p>
                <p className={s.bigFig}>{fmt(S.delayedDischarges.averageDailyBedsBlocked)}</p>
                <h3 className={s.cardHeading}>Beds blocked every single day</h3>
                <p className={s.cardText}>
                  <ExplainText>
                    Nearly 2,000 hospital beds hold people who are fit to leave. They wait for home
                    care or a care home place. That cost {fmt(S.delayedDischarges.bedDaysLost12m)}{" "}
                    bed days in 12 months and clogs up A&amp;E corridors.
                  </ExplainText>
                </p>
              </div>

              <div className={s.card} style={colorVar("var(--hub-reps)")}>
                <span className={s.iconChip}>
                  <Icon name="scale" />
                </span>
                <p className={s.cardKicker}>Complaints and harm payouts</p>
                <p className={s.bigFig}>£{S.accountability.cnorisAnnualPayoutsM}m</p>
                <h3 className={s.cardHeading}>
                  {fmt(S.accountability.nhsComplaintsAnnual)} NHS complaints a year
                </h3>
                <p className={s.cardText}>
                  <ExplainText>
                    NHS Scotland pays around £{S.accountability.cnorisAnnualPayoutsM} million a year
                    through CNORIS when poor care harms patients. Total future claim costs sit near
                    £{S.accountability.cnorisLiabilityProvisionBn} billion.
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
              Public Health Scotland estimates that {fmt(S.waitingLists.estimatedIndividuals)} people
              were on at least one new outpatient, inpatient or day-case list. Someone on more than
              one list can be counted more than once in the waits total.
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
                    exceeded 12 weeks. This is a count of waits, not individually established
                    breaches of the legal guarantee.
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
              <figcaption className="mt-4 text-sm text-[var(--ink-2)]">
                <p>
                  The most deprived fifth had fewer year-long waits per resident for a first
                  outpatient appointment, but more for inpatient or day-case treatment. The
                  treatment gap narrowed from {previousTreatment.most - previousTreatment.least} to{" "}
                  {currentTreatment.most - currentTreatment.least} waits per 100,000 over the year
                  as both rates fell.
                </p>
                <p className="mt-3">
                  These figures count waits, not individual people. They use the whole resident
                  population, not only people on a waiting list. They do not tell you your chance
                  of waiting a year after referral or by themselves establish unfair access to care.
                </p>
                <p className="mt-3">
                  Source: <a className="underline" href={PLANNED_CARE_DEPRIVATION.source}>
                    Public Health Scotland, planned care waiting times and inequalities
                  </a> (15 December 2026; official statistics in development).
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
                The national target is 95% seen within 4 hours. Across Scotland, main A&amp;E units
                hit {S.ae.type1Within4hPct}%, with {S.ae.dailyOver12h} people waiting over 12 hours
                every single day.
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
                {fmt(S.cancer.standard62TreatedWithin)} of {fmt(S.cancer.standard62Eligible)} eligible
                patients ({S.cancer.standard62Pct}%) started their first cancer treatment within 62
                days of an eligible referral. {fmt(S.cancer.standard62Missed)} took longer. The
                separate 31-day standard starts at the decision to treat, not at diagnosis. On
                that measure, {fmt(S.cancer.standard31TreatedWithin)} of {fmt(S.cancer.standard31Eligible)}{" "}
                eligible patients ({S.cancer.standard31Pct}%) started within 31 days. Both standards
                aim for {S.cancer.standard62TargetPct}%. These figures cover patients who started
                treatment, not those still waiting.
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
                <p className={s.cardKicker}>Radiology (MRI, CT, barium studies and non-obstetric ultrasound)</p>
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
                  Every number on this page comes straight from official Public Health Scotland open
                  data CSVs and statutory reports.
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
