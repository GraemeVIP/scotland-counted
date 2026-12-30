"use client";

import { useId, useState } from "react";
import styles from "./PublicationTimeline.module.css";

const checks = [
  { date: "2026-12-18", label: "18 December", title: "All three copies were online" },
  { date: "2026-12-30", label: "30 December", title: "Two copies were still online" },
];

const releases = [
  {
    date: "2026-11-27",
    publisher: "NHS Grampian",
    title: "Surgical review",
    contents: "The surgeon described what went wrong and said the patient should have been treated elsewhere.",
  },
  {
    date: "2026-12-04",
    publisher: "Scottish Government",
    title: "First release",
    contents: "The same account appeared in full, alongside details of a death after a separate operation.",
  },
  {
    date: "2026-12-18",
    publisher: "Scottish Government",
    title: "Second release",
    contents: "The sentence was hidden twice and printed in full on page 623. The papers also gave details of four deaths and nine staff mobile numbers.",
    revised: "2026-12-23",
  },
];

const daysBetween = (from: string, to: string) => (Date.parse(to) - Date.parse(from)) / 86_400_000;
const shortDate = (date: string) =>
  new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });

export default function PublicationTimeline() {
  const [selected, setSelected] = useState(1);
  const check = checks[selected];
  const after = selected === 1;
  const panelId = useId();
  const span = daysBetween(releases[0].date, checks[1].date);

  return (
    <div className={styles.frame}>
      <div className={styles.dates}>
        <div className={styles.switcher} role="group" aria-label="Compare our checks in December 2026">
          {checks.map(({ date, label }, index) => (
            <button key={date} type="button" aria-pressed={index === selected}
              aria-controls={panelId} onClick={() => setSelected(index)}>
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className={styles.head} aria-live="polite" aria-atomic="true">
        <strong>{check.title}</strong>
        <p>{after
          ? "The last files came down at 4.07pm. At 6.35pm we could still read the patient’s details on both websites."
          : "That night the government published seven new files. The same medical details were already on its website and NHS Grampian’s."}</p>
      </div>
      <div id={panelId}>
        <div className={styles.scale}>How long since each report was published?</div>
        <ol>
          {releases.map(({ date, publisher, title, contents, revised }) => {
            const withdrawn = after && !!revised;
            const days = daysBetween(date, check.date);
            return (
              <li key={date} className={styles.release} data-withdrawn={withdrawn}>
                <div className={styles.row}>
                  <div>
                    <span className={styles.publisher}>{publisher}</span>
                    <strong>{title}</strong>
                  </div>
                  <span className={styles.status}>{withdrawn ? "Taken down" : after ? "Still online" : "Online"}</span>
                </div>
                <p>{contents}</p>
                <div className={styles.range}>
                  <span><time dateTime={date}>{shortDate(date)}</time>{days > 0 && <> to <time dateTime={check.date}>{shortDate(check.date)}</time></>}</span>
                  <strong>{days ? `${days} days` : "Published that day"}</strong>
                </div>
                <div aria-hidden="true" className={styles.track}>
                  <span style={{ left: `${daysBetween(releases[0].date, date) / span * 100}%`, width: `${days / span * 100}%` }} />
                  {revised && after && <i style={{ right: `${daysBetween(revised, check.date) / span * 100}%` }} />}
                </div>
                {withdrawn && (
                  <div className={styles.revision}>
                    <strong>23 December</strong> The government removed more names and added an eighth file. We checked the seven originals saved on 18 December.
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </div>
      <div className={styles.check}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
          <circle cx="12" cy="12" r="9" /><path d="m7.5 12 3 3 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <p><strong>Checked 12 days apart.</strong> We saved the two earlier reports on 18 December. When we downloaded them again on 30 December, both were exact matches.</p>
      </div>
    </div>
  );
}
