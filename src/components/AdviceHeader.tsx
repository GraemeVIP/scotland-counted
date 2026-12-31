import type { ReactNode } from "react";
import { ExplainText } from "@/components/ExplainServer";
import ReviewStamp, { type Review } from "@/components/ReviewStamp";
import Link from "@/components/IntentLink";
import s from "./AdviceHeader.module.css";

type Fact = { label: string; value: string; pct?: number };
type Action = { href: string; label: string };

export default function AdviceHeader({
  section, title, intro, review, updated, action, facts, heading, more, children,
}: {
  section: string;
  title: string;
  intro: string;
  review?: Review;
  updated?: string;
  action?: Action;
  heading: string;
  facts?: readonly Fact[];
  more?: Action;
  children?: ReactNode;
}) {
  return (
    <header className={s.hero}>
      <div className={s.copy}>
        <p className={s.section}><ExplainText>{section}</ExplainText></p>
        <h1 className="display">{title}</h1>
        <ReviewStamp dark review={review} updated={updated} />
        <p className={s.intro}><ExplainText>{intro}</ExplainText></p>
        {action && <a className="btn" href={action.href}>{action.label} <span aria-hidden="true">↓</span></a>}
      </div>
      <aside>
        <h2 className="h3">{heading}</h2>
        {facts && <ul className={s.facts}>
          {facts.map(({ label, value, pct }) => (
            <li key={label}>
              <strong>{value}</strong>
              <span><ExplainText>{label}</ExplainText></span>
              {pct !== undefined && <div className={s.track} aria-hidden="true"><div style={{ width: pct + "%" }} /></div>}
            </li>
          ))}
        </ul>}
        {more && <Link href={more.href}>{more.label} →</Link>}
        {children}
      </aside>
    </header>
  );
}
