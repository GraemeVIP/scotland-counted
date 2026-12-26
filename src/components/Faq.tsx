import type { ReactNode } from "react";
import { ExplainText } from "@/components/ExplainServer";
import FaqRow from "./FaqRow";
import FaqList from "./FaqList";

export type FaqItem = { q: string; a: ReactNode };

export default function Faq({
  items,
  title = "Questions people ask",
  kicker = "Straight answers",
  id = "questions",
  className = "",
}: {
  items: FaqItem[];
  title?: string;
  kicker?: string;
  id?: string;
  className?: string;
}) {
  if (items.length === 0) return null;
  return (
    <FaqList id={id} title={title} kicker={kicker} className={className}>
      {items.map(item => (
        <FaqRow key={item.q} question={item.q}>
          <ExplainText>{item.a}</ExplainText>
        </FaqRow>
      ))}
    </FaqList>
  );
}
