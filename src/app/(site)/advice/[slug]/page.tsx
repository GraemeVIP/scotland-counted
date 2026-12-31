import AdviceHeader from "@/components/AdviceHeader";
import { ExplainText } from "@/components/ExplainServer";
import { notFound } from "next/navigation";
import { Page } from "@/components/Blocks";
import Link from "@/components/IntentLink";
import { JsonLd, breadcrumbJsonLd, meta } from "@/lib/seo";
import { guidePath, isTopic, topicSlugs, topics } from "@/lib/casework/topics";
import { guides } from "@/lib/casework/guides";
import GuideHelpLink from "../GuideHelpLink";
import RentGap from "../RentGap";
import CommunityFinder from "../CommunityFinder";
import LetterTool from "../LetterTool";
import s from "../casework.module.css";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return topicSlugs.map(slug => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  if (!isTopic(slug)) notFound();
  const { title, description } = guides[slug];
  return meta({ title, description, path: guidePath(slug), modified: guides[slug].updated });
}

export default async function AdviceGuide({ params }: Props) {
  const { slug } = await params;
  if (!isTopic(slug)) notFound();
  const guide = guides[slug];
  const grant = slug === "community-care-grant-scotland";
  const damp = slug === "damp-and-mould-scotland";
  return <Page>
    <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Free advice", path: "/advice" }, { name: topics[slug][0], path: guidePath(slug) }])} />
    <article className={s.page}>
      <nav aria-label="Advice guides"><Link href="/advice#guides">← All advice guides</Link></nav>
      <AdviceHeader
        section="Free advice in Scotland"
        title={guide.heading}
        intro={guide.intro}
        updated={guide.updated}
        review={{ date: guide.checked, subject: "Guidance and sources" }}
        heading="What to do first"
      >
        <p><ExplainText>{guide.priority}</ExplainText></p>
        <a className="btn" href={grant ? "#apply" : "#letter"}>{grant ? "Find my council" : damp ? "Check dates and write" : "Prepare my draft"} ↓</a>
        {grant && <a href="#letter">Write a review request</a>}
        <a href="#help">Ask us to help</a>
      </AdviceHeader>
      <div className={s.layout}>
        <div className={s.main}>
          {grant && <CommunityFinder />}
          {slug === "rent-arrears-scotland" && <RentGap />}
          <div className={s.steps}>
            {guide.steps.map(([heading, body]) => <section key={heading}>
              <h2 className="h2">{heading}</h2>
              <p><ExplainText>{body}</ExplainText></p>
            </section>)}
          </div>
          <LetterTool routes={guide.routes} damp={damp} heading={damp ? "Check repair dates and write to your landlord" : "Prepare your draft"} />
        </div>
        <div className={s.side}>
          <section>
            <h2 className="h3">What to have handy</h2>
            <ul>{guide.evidence.map(item => <li key={item}><ExplainText>{item}</ExplainText></li>)}</ul>
          </section>
          <section id="help" data-advice-guide="" className={s.offer}>
            <h2 className="h3">Want us to take a look?</h2>
            <p>Tell us what went wrong and what you want put right. Include any date you need to act by. We can help you write back. We may be able to take up your case too.</p>
            <p>We reply within 48 hours. We’ll agree what we can do. We’ll ask you first before we contact anyone.</p>
            <GuideHelpLink topic={topics[slug][0]} />
            <Link href="/struggling-right-now-scotland">Need help today?</Link>
          </section>
          <section>
            <h2 className="h3">Contacts and sources</h2>
            <ul>{guide.sources.map(([name, href]) => <li key={name}><a href={href}>{name}{href.startsWith("https:") && " ↗"}</a></li>)}</ul>
          </section>
        </div>
      </div>
      <footer className={s.related}>
        <h2 className="h2">More help</h2>
        {guide.related.map(key => <Link key={key} href={guidePath(key)}>{topics[key][0]} →</Link>)}
        <Link href="/advice#guides">All advice guides →</Link>
      </footer>
    </article>
  </Page>;
}
