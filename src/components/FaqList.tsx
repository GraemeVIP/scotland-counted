import type { ReactNode } from "react";
import styles from "./faq.module.css";

export default function FaqList({ children, id, title, kicker, intro, className = "" }: {
  children: ReactNode[];
  id: string;
  title: string;
  kicker?: string;
  intro?: string;
  className?: string;
}) {
  // Independent columns keep the other questions in place when an answer opens.
  const split = Math.ceil(children.length / 2);
  const columns = [children.slice(0, split), children.slice(split)].filter(column => column.length);

  return (
    <section className={`${styles.section} ${className}`} aria-labelledby={id}>
      <div className={styles.heading}>
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 3h12a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H9l-5 4V6a3 3 0 0 1 3-3Z"/>
          <path d="M10 8a2.5 2.5 0 1 1 4 2c-1 .6-1.5 1-1.5 2m0 3h.01"/>
        </svg>
        <div>
          {kicker && <p>{kicker}</p>}
          <h2 id={id}>{title}</h2>
        </div>
      </div>
      {intro && <p className={styles.intro}>{intro}</p>}
      <div className={styles.columns}>
        {columns.map((column, index) => (
          <div className={styles.column} key={index}>
            {column}
          </div>
        ))}
      </div>
    </section>
  );
}
