import type { ReactNode } from "react";
import Link from "./IntentLink";
import styles from "./localAction.module.css";

const paths = {
  area: "M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  dates: "M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM7 3v4m10-4v4M3 10h18m-13 5 3 3 5-5",
  bins: "M3 6h18M9 6V3h6v3M5 6l1.5 15h11L19 6m-9 4v7m4-7v7",
  brief: "M5 3h10l4 4v14H5ZM14 3v5h5M9 16v-2m3 2v-5m3 5v-3",
};

export function LocalActions({children}: {children: ReactNode}) {
  return <div className={styles.actions}>{children}</div>;
}

export function LocalAction({href, icon, children}: {
  href: string;
  icon: keyof typeof paths;
  children: ReactNode;
}) {
  return <Link href={href} className={styles.action}>
    <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" aria-hidden="true">
      <path d={paths[icon]}/>
    </svg>
    <span>{children}</span>
    <svg width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" aria-hidden="true">
      <path d="M4 12h16m-7-7 7 7-7 7"/>
    </svg>
  </Link>;
}
