import AdviceHeader from "@/components/AdviceHeader";
import GuideAdvice from "@/components/GuideAdvice";
import LetterTool from "../advice/LetterTool";
import { nhsRoutes } from "@/lib/casework/guides";
import type { CSSProperties } from "react";
import Link from "@/components/IntentLink";
import InvestigationFeature from "@/components/InvestigationFeature";
import { Page, ContentFrame, SectionHead, CTA } from "@/components/Blocks";
import { ExplainText } from "@/components/ExplainServer";
import Breadcrumbs from "@/components/Breadcrumbs";
import { NHS_PAGES_UPDATED, NHS_SOURCES } from "@/lib/data/nhsScotland";
import { JsonLd, meta } from "@/lib/seo";
import { site } from "@/lib/site";
import { Icon, type IconName } from "../nhs-scotland-waiting-times/icons";
import s from "../nhs-scotland-waiting-times/nhs.module.css";
import NhsRightsFinder from "./NhsRightsFinder";

export const metadata = meta({
  title: "NHS complaints Scotland | Patient rights and free help",
  description:
    "Make an NHS complaint in Scotland, find your health board, write to your GP or hospital and check the SPSO deadline. Get free help taking your complaint further.",
  path: "/nhs-patient-rights-scotland",
  type: "article",
  modified: NHS_PAGES_UPDATED.iso,
});

const colorVar = (color: string) => ({ "--c": color }) as CSSProperties;
const tel = (phone: string) => `tel:${phone.replace(/[^0-9+]/g, "")}`;

const SIX_RIGHTS: {
  title: string;
  kicker: string;
  body: string;
  icon: IconName;
  color: string;
}[] = [
  {
    kicker: "Planned surgery",
    title: "12-week Treatment Time Guarantee",
    body: "The 12-week legal guarantee generally starts when you agree to eligible planned inpatient or day-case treatment. Rules on how the wait is counted and exceptions can apply. If you’re past the expected date, ask your Health Board to explain your wait and what it is doing to arrange treatment.",
    icon: "clock",
    color: "var(--bad-text)",
  },
  {
    kicker: "Raising concerns",
    title: "Right to complain safely",
    body: "You can complain about any GP, dentist, clinic or hospital. Your care should not suffer. The usual targets are 5 working days at stage 1 and 20 working days at stage 2.",
    icon: "chat",
    color: "var(--hub-tax)",
  },
  {
    kicker: "Independent referee",
    title: "Take it to the Ombudsman (SPSO)",
    body: "If the final response leaves concerns unresolved, ask the SPSO to investigate. It can recommend an apology or changes to care.",
    icon: "scale",
    color: "var(--hub-reps)",
  },
  {
    kicker: "Your own notes",
    title: "See your medical records for free",
    body: "You can ask for your full GP and hospital notes free. This is called a Subject Access Request. The NHS must send them within one month.",
    icon: "file",
    color: "var(--hub-benefits)",
  },
  {
    kicker: "Choices in care",
    title: "Ask for a second opinion",
    body: "You have a right to help choose your care. Staff must explain risks in plain words. You can also ask for a second opinion.",
    icon: "heart",
    color: "var(--hub-area)",
  },
  {
    kicker: "Free backup",
    title: "Independent help from PASS",
    body: "Scots law funds PASS so you are not alone. It is free and private. Staff can help you write letters or go to meetings.",
    icon: "shield",
    color: "var(--hub-schools)",
  },
];

const FREE_SERVICES = [
  {
    name: "PASS (Patient Advice and Support Service)",
    kicker: "Free NHS rights help",
    body: "Free, independent Scottish help with your NHS rights. Staff can help you write a complaint or go to meetings.",
    cta: "Visit PASS online",
    href: "https://pass-scotland.org.uk/",
    phone: "0800 917 2127",
    icon: "shield" as IconName,
    color: "var(--hub-benefits)",
  },
  {
    name: "Scottish Public Services Ombudsman (SPSO)",
    kicker: "Final independent referee",
    body: "Use the SPSO after Stage 2 if you are still not happy. It is free. Normally contact them within 12 months of first knowing about the problem. The final reply does not restart that clock.",
    cta: "Complain to SPSO online",
    href: "https://www.spso.org.uk/how-to-complain-about-public-services",
    phone: "0800 377 7330",
    icon: "scale" as IconName,
    color: "var(--hub-reps)",
  },
  {
    name: "Scottish Government patient rights charter",
    kicker: "Official Scottish charter",
    body: "Read the full official Charter of Patient Rights. It sets out the rules under the 2011 Act.",
    cta: "Read the official Charter",
    href: "https://www.gov.scot/publications/charter-patient-rights-responsibilities-revised-june-2022/",
    phone: "0800 22 44 88",
    icon: "file" as IconName,
    color: "var(--hub-tax)",
  },
  {
    name: "Care Inspectorate Scotland",
    kicker: "Care homes and home care",
    body: "Is someone stuck in hospital due to a delayed discharge? You can also report poor home care or care home standards here.",
    cta: "Report a care issue online",
    href: "https://www.careinspectorate.com/index.php/complaints",
    phone: "0345 600 9527",
    icon: "bed" as IconName,
    color: "var(--hub-area)",
  },
];

export default function NhsPatientRightsScotlandPage() {
  const heroFacts = [
    {
      value: "12 weeks",
      label: "legal guarantee for eligible planned inpatient or day-case treatment.",
    },
    {
      value: "5 or 20 working days",
      label: "usual time for a first reply or a full investigation.",
    },
    {
      value: "Free",
      label: "independent backup from PASS and the SPSO.",
    },
  ];

  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "NHS complaints Scotland | Patient rights and free help",
        url: `${site.url}/nhs-patient-rights-scotland`,
        dateModified: NHS_PAGES_UPDATED.iso,
      }} />
      <Breadcrumbs
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Your area", path: "/areas" },
          { name: "NHS patient rights in Scotland", path: "/nhs-patient-rights-scotland" },
        ]}
      />
      <Page>
        <AdviceHeader
          section="Patient rights in Scotland"
          title="Your NHS rights in Scotland, in plain English"
          intro="Choose your health board and tell us what went wrong. We’ll show you which rules apply, who to contact and how to make a complaint."
          updated={NHS_PAGES_UPDATED.iso} review={{ date: "2026-12-31", subject: "Complaints procedure and NHS figures" }}
          action={{ href: "#rights-checker", label: "Check my rights" }}
          heading="Your rights at a glance"
          facts={heroFacts}
        />

        <ContentFrame>
          {/* Cross-link banner back to NHS Waiting Times */}
          <section className="pt-10 pb-12 sm:pt-12">
            <div className={s.banner}>
              <span className={s.bannerIcon}>
                <Icon name="hospital" />
              </span>
              <div className="min-w-0">
                <p className={s.bannerKicker}><ExplainText>Official PHS data</ExplainText></p>
                <h2 className={s.bannerTitle}>See how your local Health Board performs</h2>
                <p className={s.bannerBody}><ExplainText>
                  Check A&amp;E waits over 12 hours, treatment waits over 12 weeks, cancer waits
                  and cancelled operations for all 14 Scottish Health Boards.
                </ExplainText></p>
              </div>
              <Link href="/nhs-scotland-waiting-times" className={s.bannerBtn}>
                Open NHS data hub
                <Icon name="arrow" className="h-[18px] w-[18px]" />
              </Link>
            </div>
          </section>

          {/* Interactive Rights & Action Picker */}
          <section className="pb-14">
            <NhsRightsFinder />
            <LetterTool routes={nhsRoutes} heading="Write your NHS complaint" />
            <p className="text-[17px] leading-relaxed"><ExplainText>If you’re complaining for someone else, check what permission the practice or board needs. See <a href="https://www.nhsinform.scot/care-support-and-rights/health-rights/feedback-and-complaints/feedback-complaints-and-your-rights/" className="cta-link">NHS complaint time limits</a> and the <a href="https://www.spso.org.uk/there-time-limit-for-sending-complaint-to-you" className="cta-link">SPSO rules</a>.</ExplainText></p>
            <GuideAdvice question="Would you like help taking your NHS complaint further?">
              Tell us who you’ve contacted and what you want put right. Leave out medical details. We can help draft a reply or discuss taking it up with your permission.
            </GuideAdvice>
          </section>

          {/* 6 Plain-English Rights under Scots Law */}
          <section className="pb-14">
            <SectionHead
              eyebrow="Patient Rights (Scotland) Act 2011"
              title="Six clear rights every patient in Scotland has"
            />
            <div className={s.grid3}>
              {SIX_RIGHTS.map((r) => (
                <div key={r.title} className={s.card} style={colorVar(r.color)}>
                  <span className={s.iconChip}>
                    <Icon name={r.icon} />
                  </span>
                  <p className={s.cardKicker}>{r.kicker}</p>
                  <h3 className={s.cardHeading}>{r.title}</h3>
                  <p className={s.cardText}>
                    <ExplainText>{r.body}</ExplainText>
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Free official help directory */}
          <section className="pb-14">
            <SectionHead
              eyebrow="Independent and free"
              title="Where to get real help if the NHS lets you down"
            />
            <p className={s.cardText} style={{ maxWidth: "66ch", marginTop: 8 }}>
              <ExplainText>
                Scotland Counted does not give personal medical or legal advice. These official
                bodies are free to use and have real powers to help you.
              </ExplainText>
            </p>
            <div className={s.grid2}>
              {FREE_SERVICES.map((svc) => (
                <div key={svc.name} className={s.card} style={colorVar(svc.color)}>
                  <span className={s.iconChip}>
                    <Icon name={svc.icon} />
                  </span>
                  <p className={s.cardKicker}>{svc.kicker}</p>
                  <h3 className={s.cardHeading}>{svc.name}</h3>
                  <p className={s.cardText}>
                    <ExplainText>{svc.body}</ExplainText>
                  </p>
                  <div className="mt-auto pt-2">
                    <a
                      href={svc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={s.onlineBtn}
                    >
                      {svc.cta}
                      <Icon name="arrow" size={16} />
                    </a>
                    <p className={s.phoneNote}><ExplainText>
                      Or phone <a href={tel(svc.phone)}>{svc.phone}</a>
                    </ExplainText></p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <div className="pb-12"><InvestigationFeature compact /></div>

          {/* Official Sources */}
          <section className="pb-14">
            <div className={s.sourceBox}>
              <h2 className={s.cardHeading}>Official laws and sources</h2>
              <ul className={s.sourceList}>
                {NHS_SOURCES.slice(5).map((src) => (
                  <li key={src.href}>
                    <a href={src.href} target="_blank" rel="noopener noreferrer">
                      {src.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <CTA
            title="Tell your MSP what happened to you"
            body="MSPs can chase a Health Board chief executive directly on your behalf. Use our free tool to find and email all eight of your MSPs."
            href="/email-your-mp-and-msp"
            cta="Email your MSP"
            secondaryHref="/nhs-scotland-waiting-times"
            secondaryCta="Check NHS wait times"
          />
        </ContentFrame>
      </Page>
    </>
  );
}
