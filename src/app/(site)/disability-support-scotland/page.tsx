import AdviceHeader from "@/components/AdviceHeader";
import Link from "@/components/IntentLink";
import type { CSSProperties } from "react";
import { Page, ContentFrame, SectionHead, CTA } from "@/components/Blocks";
import { ExplainText } from "@/components/ExplainServer";
import Breadcrumbs from "@/components/Breadcrumbs";
import {
  ADULT_DISABILITY_PAYMENT as ADP,
  CARER_SUPPORT_PAYMENT as CSP,
  SOCIAL_SECURITY_SCOTLAND as SSS,
} from "@/lib/data/benefits";
import { ADP_STATS_URL, adpStats } from "@/lib/data/adpStats";
import { meta } from "@/lib/seo";
import { Icon, type IconName } from "./icons";
import styles from "./disability.module.css";

export const metadata = meta({
  title: "Disability Support, ADP Data & Rights in Scotland (2026/27)",
  description:
    "Official Social Security Scotland approval rates, wait times, 2026/27 Adult Disability Payment rates, free VoiceAbility advocacy, sight loss support, and workplace rights.",
  path: "/disability-support-scotland",
});

const colorVar = (color: string) => ({ "--c": color }) as CSSProperties;

type HelpAction = { label: string; href: string };

/**
 * Each card ends in something to do, not just a fact: the official place to
 * apply, or free help when someone says no.
 */
const EXTRA_HELP: { title: string; body: string; icon: IconName; color: string; actions: HelpAction[] }[] = [
  {
    title: "Access to Work",
    body: "Your health makes work harder? This UK grant can pay for kit, software, a support worker or taxis to get you there. You apply yourself, online.",
    icon: "briefcase",
    color: "var(--hub-tax)",
    actions: [{ label: "Apply online", href: "https://www.gov.uk/access-to-work/apply" }],
  },
  {
    title: "Ask for changes at work or in shops",
    body: "The law says employers, councils and shops must make fair changes for your health, sight or hearing. Ask them in writing. If they say no, a free service can tell you what to do next.",
    icon: "scale",
    color: "var(--hub-reps)",
    actions: [{ label: "Get free advice online", href: "https://www.equalityadvisoryservice.com/" }],
  },
  {
    title: "Blue Badge and bus pass",
    body: "A Blue Badge lets you park closer, and hidden conditions count too. Disabled people in Scotland can also get a free bus pass.",
    icon: "bus",
    color: "var(--hub-area)",
    actions: [
      { label: "Apply for a Blue Badge", href: "https://www.gov.uk/apply-blue-badge" },
      { label: "Apply for a bus pass", href: "https://getyournec.scot/" },
    ],
  },
  {
    title: "Help to adapt your home",
    body: "Your council can fit grab rails, ramps or a shower you can walk into, and lend you equipment. Start by asking them for a care needs assessment.",
    icon: "home",
    color: "var(--hub-schools)",
    actions: [{ label: "How to ask your council", href: "https://www.mygov.scot/care-equipment-adapt-home" }],
  },
];

export default function DisabilitySupportScotlandPage() {
  const heroFacts = [
    { value: `${adpStats.claimsRefusedPct}%`, label: "of new claims were turned down from April to October 2026." },
    { value: `${adpStats.waitWorkingDays}`, label: "working days was the median wait after Part 2 in October 2026." },
    { value: `£${ADP.dailyLiving.enhanced.toFixed(2)}`, label: "top weekly care rate in 2026/27." },
  ];

  return (
    <>
      <Breadcrumbs
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Benefits", path: "/benefits" },
          { name: "Disability support in Scotland", path: "/disability-support-scotland" },
        ]}
      />
      <Page>
        <AdviceHeader
          section="Disability support in Scotland"
          title="Disability help, benefits and rights in Scotland"
          intro="Find out what you can claim and what proof to send. If you need help with an Adult Disability Payment claim, we can help you fill in the form or ask for a review."
          review={{ date: "2026-12-31", subject: "Adult Disability Payment rates and decisions" }}
          action={{ href: "#disability-payments", label: "Check the payments" }}
          heading="Adult Disability Payment"
          facts={heroFacts}
        />

        <ContentFrame>
          {/* Sight loss prominent cross-link */}
          <section className="pt-10 pb-12 sm:pt-12">
            <div className={styles.sight}>
              <span className={styles.sightIcon}>
                <Icon name="eye" />
              </span>
              <div className="min-w-0">
                <p className={styles.sightKicker}><ExplainText>Sight loss hub</ExplainText></p>
                <h2 className={styles.sightTitle}>Losing your sight or blind in Scotland?</h2>
                <p className={styles.sightBody}><ExplainText>
                  Open our Sight Loss page. It has one tap high contrast dark and big text mode, a
                  tax savings checker, and direct Scottish phone lines.
                </ExplainText></p>
              </div>
              <Link href="/sight-loss-scotland" className={styles.sightBtn}>
                Open Sight Loss guide
                <Icon name="arrow" className="h-[18px] w-[18px]" />
              </Link>
            </div>
          </section>

          {/* Section 1: Data led reality of ADP */}
          <section className="pb-14">
            <SectionHead
              eyebrow="What the Scottish data shows"
              title="Why most new ADP claims are turned down, and how to prepare"
            />
            <div className={styles.grid3}>
              <div className={styles.card} style={colorVar("var(--hub-benefits)")}>
                <span className={styles.iconChip}>
                  <Icon name="chart" />
                </span>
                <p className={styles.cardKicker}><ExplainText>Yes vs no</ExplainText></p>
                <p className={styles.bigFig}><ExplainText>{adpStats.claimsAwardedPct}% yes</ExplainText></p>
                <div aria-hidden="true">
                  <div className={styles.split}>
                    <span className={styles.splitYes} />
                    <span className={styles.splitNo} />
                  </div>
                  <div className={styles.splitKey}>
                    <span>Yes</span>
                    <span>No</span>
                  </div>
                </div>
                <p className={styles.cardText}>
                  <ExplainText>
                    From April to October 2026, 32% of new ADP claims got a yes and 67% got a no.
                    Across all ADP challenges, 34% of rechecks and 54% of appeal hearings went the
                    claimant’s way.
                  </ExplainText>{" "}
                  <a href={ADP_STATS_URL}>Social Security Scotland figures</a>
                </p>
              </div>

              <div className={styles.card} style={colorVar("var(--hub-area)")}>
                <span className={styles.iconChip}>
                  <Icon name="clipboard" />
                </span>
                <p className={styles.cardKicker}><ExplainText>Why claims fail</ExplainText></p>
                <p className={styles.cardHeading}><ExplainText>Daily life beats a label</ExplainText></p>
                <p className={styles.cardText}>
                  <ExplainText>
                    Naming an illness is not enough. Say what goes wrong on bad days, how long tasks
                    take, and if you are safe.
                  </ExplainText>
                </p>
              </div>

              <div className={styles.card} style={colorVar("var(--hub-reps)")}>
                <span className={styles.iconChip}>
                  <Icon name="phone" />
                </span>
                <p className={styles.cardKicker}><ExplainText>Free form help</ExplainText></p>
                <p className={styles.cardHeading}><ExplainText>VoiceAbility Scotland</ExplainText></p>
                <p className={styles.cardText}>
                  <ExplainText>
                    Scotland funds VoiceAbility to help you fill in ADP forms for free. Call 0300
                    303 1660, Monday to Friday, 9am to 5pm.
                  </ExplainText>
                </p>
              </div>
            </div>
          </section>

          {/* Section 2: Main Scottish disability benefits 2026/27 */}
          <section id="disability-payments" className="scroll-mt-28 pb-14">
            <SectionHead
              eyebrow="2026/27 Scottish payments"
              title="Main disability and carer payments in Scotland"
            />
            <div className={styles.grid2}>
              <div className={styles.card} style={colorVar("var(--hub-benefits)")}>
                <div className={styles.payHead}>
                  <span className={styles.iconChip}>
                    <Icon name="person" />
                  </span>
                  <h3 className={styles.payTitle}>Adult Disability Payment (ADP)</h3>
                </div>
                <div className={styles.payBody}>
                  <p className={styles.cardText}><ExplainText>For ages 16 to pension age. Tax free, no means test.</ExplainText></p>
                  <ul className={styles.rates}>
                    <li className={styles.rate}>
                      <span>Daily care is</span>
                      <span>
                        <strong className={styles.fig}>£{ADP.dailyLiving.standard.toFixed(2)}</strong>{" "}
                        or{" "}
                        <strong className={styles.fig}>£{ADP.dailyLiving.enhanced.toFixed(2)}</strong>{" "}
                        a week.
                      </span>
                    </li>
                    <li className={styles.rate}>
                      <span>Getting around is</span>
                      <span>
                        <strong className={styles.fig}>£{ADP.mobility.standard.toFixed(2)}</strong>{" "}
                        or{" "}
                        <strong className={styles.fig}>£{ADP.mobility.enhanced.toFixed(2)}</strong>{" "}
                        a week.
                      </span>
                    </li>
                  </ul>
                </div>
                <Link href="/adult-disability-payment" className={styles.cardLink}>
                  Full ADP guide and rates
                  <Icon name="arrow" />
                </Link>
              </div>

              <div className={styles.card} style={colorVar("var(--hub-reps)")}>
                <div className={styles.payHead}>
                  <span className={styles.iconChip}>
                    <Icon name="heart" />
                  </span>
                  <h3 className={styles.payTitle}>Carer Support Payment</h3>
                </div>
                <div className={styles.payBody}>
                  <p className={styles.leadFig}><ExplainText>
                    <strong className={styles.fig}>£{CSP.weekly.toFixed(2)}</strong> a week in
                    2026/27.
                  </ExplainText></p>
                  <p className={styles.cardText}><ExplainText>
                    For people who care for someone for at least {CSP.hours} hours a week and earn £
                    {CSP.earningsLimit} or less a week after tax and some other costs.
                  </ExplainText></p>
                </div>
                <Link href="/carer-support-payment" className={styles.cardLink}>
                  See Carer Support Payment guide
                  <Icon name="arrow" />
                </Link>
              </div>

              <div className={styles.card} style={colorVar("var(--hub-area)")}>
                <div className={styles.payHead}>
                  <span className={styles.iconChip}>
                    <Icon name="family" />
                  </span>
                  <h3 className={styles.payTitle}>Child and Pension Age payments</h3>
                </div>
                <p className={`${styles.cardText} ${styles.payBody}`}><ExplainText>
                  Child Disability Payment helps under 16s. Pension Age Disability Payment helps
                  older Scots who need care or watching over.
                </ExplainText></p>
                <div className={styles.linkRow}>
                  <a
                    href="https://www.mygov.scot/child-disability-payment/how-to-apply"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.cardLink}
                  >
                    Apply for a child <Icon name="arrow" />
                  </a>
                  <a
                    href="https://www.mygov.scot/pension-age-disability-payment/how-to-apply"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.cardLink}
                  >
                    Apply for an older person <Icon name="arrow" />
                  </a>
                </div>
                <p className={styles.phoneSmall}><ExplainText>
                  Or phone <a href={SSS.phoneHref}>{SSS.phone}</a>
                </ExplainText></p>
              </div>

              <div
                className={`${styles.card} ${styles.warnCard}`}
                style={colorVar("var(--hub-investigations)")}
              >
                <div className={styles.payHead}>
                  <span className={styles.iconChip}>
                    <Icon name="clock" />
                  </span>
                  <h3 className={styles.payTitle}>Turned down? You have 42 days</h3>
                </div>
                <div className={styles.payBody}>
                  <p className={styles.leadFig}><ExplainText>
                    You get <strong className={styles.fig}>42 days</strong>
                  </ExplainText></p>
                  <p className={styles.cardText}><ExplainText>
                    from your letter to ask for a fresh look. Call Citizens Advice or VoiceAbility
                    first so you can send clear proof.
                  </ExplainText></p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 3: Practical rights beyond benefits */}
          <section className="pb-14">
            <SectionHead eyebrow="Rights, travel and work" title="Extra help people often miss" />
            <div className={styles.grid4}>
              {EXTRA_HELP.map((item) => (
                <div key={item.title} className={styles.card} style={colorVar(item.color)}>
                  <span className={styles.iconChip}>
                    <Icon name={item.icon} />
                  </span>
                  <h3 className={styles.miniTitle}>{item.title}</h3>
                  <p className={styles.miniText}><ExplainText>{item.body}</ExplainText></p>
                  <div className={styles.helpActions}>
                    {item.actions.map((action, i) => (
                      <a
                        key={action.href}
                        href={action.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={i === 0 ? styles.helpBtn : styles.helpBtnAlt}
                      >
                        {action.label} <span aria-hidden="true">→</span>
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="pb-10">
            <div className={styles.note}>
              <span className={styles.noteIcon}>
                <Icon name="info" />
              </span>
              <p><ExplainText>
                <strong>Plain note:</strong> Figures come from Social Security Scotland and
                mygov.scot for 2026/27. This is public guide info, not personal legal advice. For
                free form help call VoiceAbility on <a href="tel:03003031660">0300 303 1660</a>.
              </ExplainText></p>
            </div>
          </section>

          <CTA
            title="Need cash or bill help today?"
            body="Check your council's Crisis Grant rate, phone number, and free debt help."
            href="/struggling-right-now-scotland"
            cta="Open urgent help hub"
            secondaryHref="/sight-loss-scotland"
            secondaryCta="Open Sight Loss hub"
          />
        </ContentFrame>
      </Page>
    </>
  );
}
