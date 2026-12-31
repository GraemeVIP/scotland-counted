import AdviceHeader from "@/components/AdviceHeader";
import GuideAdvice from "@/components/GuideAdvice";
import type { ReactNode } from "react";
import { Page, ContentFrame, CTA } from "@/components/Blocks";
import { ExplainText } from "@/components/ExplainServer";
import Breadcrumbs from "@/components/Breadcrumbs";
import Link from "@/components/IntentLink";
import { ADP_STATS_URL, TRIBUNAL_STATS_URL, adpStats } from "@/lib/data/adpStats";
import { crisisGrantScotland } from "@/lib/data/crisisGrants";
import { CRISIS_REVIEWS_SOURCE_URL, SPSO_STATISTICS_URL, crisisReviewsScotland as reviews } from "@/lib/data/crisisGrantReviews";
import { meta } from "@/lib/seo";
import ChallengeWizardClient from "./ChallengeWizardClient";
import { Icon, type IconName } from "./icons";
import s from "./challenge.module.css";

export const metadata = meta({
  title: "Benefit appeals and Crisis Grant reviews in Scotland",
  description:
    "Crisis Grant refused or benefit cut? Check your review deadline, compare all 32 councils, write a challenge and ask us for free help with your case.",
  path: "/benefit-or-crisis-grant-rejected-scotland",
});

const tel = (phone: string) => `tel:${phone.replace(/[^0-9+]/g, "")}`;

/** The header figures, each drawn as a bar out of 100. */
const OVERTURN_RATES = [
  { pct: reviews.changedPct, label: "of Crisis Grant reviews led to a change by the council in 2025/26." },
  { pct: reviews.ombudsmanPct, label: `of Crisis Grant cases the SPSO ruled on changed in 2025/26. That’s ${reviews.ombudsmanChanged} out of ${reviews.ombudsmanDecided}.` },
  { pct: adpStats.checksChangedPct, label: "of ADP re-determinations went in favour of the claimant from April to October 2026." },
  { pct: adpStats.appealsWonPct, label: "of ADP appeals heard from April to October 2026 went in favour of the claimant." },
];

const WORDING: {
  claim: string;
  icon: IconName;
  weak: { quote: string; why: string };
  strong: { quote: string; why: string };
}[] = [
  {
    claim: "Disability claim",
    icon: "heart",
    weak: {
      quote: "I have bad eyesight and pain in my knees.",
      why: "Staff cannot score a health label on its own. They score what you cannot do safely, in good time, and again and again.",
    },
    strong: {
      quote:
        "I cannot read food labels or the dials on my cooker, so I need someone with me to make a meal safely. That is every day. After ten minutes on my feet my legs give way, and I have fallen twice this month.",
      why: "Says what you cannot do, how often, the help you need, and what happens when you try.",
    },
  },
  {
    claim: "Crisis Grant",
    icon: "pound",
    weak: {
      quote: "I am skint and need help before payday.",
      why: "Councils often turn down general money claims. Name the sudden hit or urgent risk to health.",
    },
    strong: {
      quote:
        "My hours were cut this week and I have £4 left. My pre-pay power meter runs out tonight with two kids at home.",
      why: "Names the sudden drop, shows exact cash left, and proves urgent risk to heat or food.",
    },
  },
];

function HelpCard({
  icon,
  name,
  body,
  phone,
  href,
  cta,
}: {
  icon: IconName;
  name: string;
  body: ReactNode;
  phone: string;
  href: string;
  cta: string;
}) {
  return (
    <div className={s.adviceCard}>
      <span className={`${s.chip} ${s.chipLg}`}>
        <Icon name={icon} size={24} />
      </span>
      <h3 className={s.adviceName}>{name}</h3>
      <p className={s.adviceBody}><ExplainText>{body}</ExplainText></p>
      <div className={s.adviceActions}>
        <a href={href} target="_blank" rel="noopener noreferrer" className={s.onlineBtn}>
          {cta} <span aria-hidden="true">→</span>
        </a>
        <p className={s.phoneSmall}><ExplainText>
          Or phone <a href={tel(phone)}>{phone}</a>
        </ExplainText></p>
      </div>
    </div>
  );
}

export default function BenefitRejectedScotlandPage() {
  return (
    <div className={s.page}>
      <Breadcrumbs
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Benefits", path: "/benefits" },
          { name: "Benefit or Crisis Grant refused", path: "/benefit-or-crisis-grant-rejected-scotland" },
        ]}
      />
      <Page>
        <ContentFrame>
          <AdviceHeader
            section="Benefit reviews in Scotland"
            title="Turned down for a benefit or Crisis Grant?"
            intro="You can ask for a review if you think the decision is wrong. Check how long you have, then use our tool to write back. We can help you make your case."
            review={{ date: "2026-12-31", subject: "Review deadlines and Scottish benefits figures" }}
            more={{ href: "/blog/crisis-grant-refused-review-scotland", label: "See the figures for your council" }}
            action={{ href: "#check-decision", label: "Check my deadline" }}
            heading="How often decisions changed"
            facts={OVERTURN_RATES.map(f => ({ ...f, value: `${f.pct}%` }))}
          />

          {/* Interactive deadline checker + letter builder + 32-council refusal table */}
          <section id="check-decision" data-clarity-mask="true" className={s.section}>
            <div className="mb-6 flex flex-wrap gap-3">
              <Link className="cta-link" href="/advice/community-care-grant-scotland#letter">Community Care Grant review →</Link>
              <Link className="cta-link" href="/advice/adp-redetermination">ADP cut or stopped? Check Short-term Assistance →</Link>
            </div>
            <ChallengeWizardClient />
            <GuideAdvice question="Would you like us to help challenge the decision?">
              Tell us which payment it was, when you heard and the reason given. We can check the decision with you and, if we agree to take it on, pursue it with your permission.
            </GuideAdvice>
            <p className="text-[17px]"><ExplainText><Link className="cta-link" href="/advice/missing-benefits-scotland">Missing payment or Universal Credit sanction?</Link></ExplainText></p>
          </section>

          {/* What fails vs what wins: concrete examples split clearly by claim type */}
          <section className={s.section}>
            <p className={s.kicker}><ExplainText>
              <Icon name="xCircle" size={16} />
              Why claims fail
            </ExplainText></p>
            <h2 className={`display-stat ${s.sectionTitle}`}>
              What gets turned down vs what wins a review
            </h2>
            {WORDING.map((w) => (
              <div key={w.claim} className={s.group}>
                <h3 className={s.groupTitle}>
                  <span className={s.chip}>
                    <Icon name={w.icon} size={20} />
                  </span>
                  {w.claim}
                </h3>
                <div className={s.compare}>
                  <div className={s.weak}>
                    <p className={s.badge}><ExplainText>
                      <Icon name="xCircle" size={16} />
                      Weak wording
                    </ExplainText></p>
                    <p className={s.quote}><ExplainText>&ldquo;{w.weak.quote}&rdquo;</ExplainText></p>
                    <p className={s.why}><ExplainText>{w.weak.why}</ExplainText></p>
                  </div>
                  <div className={s.strong}>
                    <p className={s.badge}><ExplainText>
                      <Icon name="checkCircle" size={16} />
                      Strong wording
                    </ExplainText></p>
                    <p className={s.quote}><ExplainText>&ldquo;{w.strong.quote}&rdquo;</ExplainText></p>
                    <p className={s.why}><ExplainText>{w.strong.why}</ExplainText></p>
                  </div>
                </div>
              </div>
            ))}
          </section>

          {/* Free Scottish appeal & review help (online first + phone reference) */}
          <section className={s.section}>
            <p className={s.kicker}><ExplainText>
              <Icon name="shield" size={16} />
              Free appeal help
            </ExplainText></p>
            <h2 className={`display-stat ${s.sectionTitle}`}>
              Who can back you up for free in Scotland
            </h2>
            <div className={s.advice}>
              <HelpCard
                icon="scale"
                name="SPSO (Crisis Grants)"
                body="Free independent check if your council still says no after Tier 1. Urgent cases often answered in 1 working day."
                phone="0800 014 7299"
                href="https://swf.spso.org.uk/"
                cta="Request a review"
              />
              <HelpCard
                icon="heart"
                name="VoiceAbility Scotland"
                body="Free help for disabled Scots challenging Scottish disability benefit decisions."
                phone="0300 303 1660"
                href="https://www.voiceability.org/in-scotland"
                cta="Request help online"
              />
              <HelpCard
                icon="eye"
                name="RNIB Scotland"
                body="Sight loss advisers who help blind and partially sighted Scots challenge refused claims."
                phone="0303 123 9999"
                href="https://www.rnib.org.uk/about-us/contact-us/"
                cta="Send RNIB a message"
              />
              <HelpCard
                icon="chat"
                name="Citizens Advice Scotland"
                body="Free help with DWP checks, tribunal forms, and council tax reviews in all 32 areas."
                phone="0800 028 1456"
                href="https://www.cas.org.uk/bureaux"
                cta="Find local office"
              />
            </div>
          </section>

          <section className="pb-4">
            <div className={s.note}>
              <span className={s.chip}>
                <Icon name="info" size={20} />
              </span>
              <p className={`m-0 ${s.noteText}`}>
                <strong>Data sources and plain note:</strong> Across Scotland,{" "}
                {crisisGrantScotland.rejections.toLocaleString("en-GB")} Crisis Grants were turned
                down in 2025/26. Rates come from the <a href={CRISIS_REVIEWS_SOURCE_URL}>Scottish Government</a>, <a href={SPSO_STATISTICS_URL}>SPSO</a>, <a href={ADP_STATS_URL}>Social Security Scotland</a> and the <a href={TRIBUNAL_STATS_URL}>tribunal service</a>. This
                page shares free public facts, not legal advice.{" "}
                <ExplainText>
                  You can also ask our lay adviser for free help with your case.
                </ExplainText>
              </p>
            </div>
          </section>

          <CTA
            title="Need the direct official link to apply instead?"
            body="Browse 24 direct Scottish links sorted by topic so you never get stuck in government website loops."
            href="/where-to-apply-scotland"
            cta="Open Where to Apply directory"
            secondaryHref="/struggling-right-now-scotland"
            secondaryCta="Open urgent help hub"
          />
        </ContentFrame>
      </Page>
    </div>
  );
}
