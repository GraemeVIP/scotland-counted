import type { ReactNode } from "react";
import styles from "./faq.module.css";

export default function FaqRow({ question, children, id, open }: {
  question: string;
  children: ReactNode;
  id?: string;
  open?: boolean;
}) {
  return (
    <details className={styles.row} id={id} open={open}>
      <summary>
        <span>{question}</span>
        <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M6 12h12" />
          <path d="M12 6v12" />
        </svg>
      </summary>
      <div className={styles.answer}>{children}</div>
    </details>
  );
}
