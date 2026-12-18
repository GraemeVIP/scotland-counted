"use client";

import { useEffect, useState } from "react";
import styles from "./CrisisGrantCheck.module.css";

const sections = [
  { id: "approval-check", label: "Council" },
  { id: "grant-situation", label: "Situation" },
  { id: "grant-money", label: "Money" },
  { id: "grant-rules", label: "Grant rules" },
  { id: "grant-review", label: "Review" },
];

export default function CrisisGrantNav({ guide }: { guide: { id: string; label: string }[] }) {
  const [active, setActive] = useState(guide[0].id);
  const index = sections.findIndex(({ id }) => id === active);
  const next = sections[index + 1] ?? { id: "grant-send", label: "Apply" };

  useEffect(() => {
    const targets = [...guide, ...sections].map(({ id }) => document.getElementById(id));
    let frame = 0;
    function update() {
      frame = 0;
      const visible = targets.filter((el) => el && el.getBoundingClientRect().top <= 175);
      setActive(visible.at(-1)?.id ?? guide[0].id);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [guide]);

  function jump(id: string) {
    if (!id) return;
    setActive(id);
    if (window.location.hash === "#" + id) document.getElementById(id)?.scrollIntoView();
    else window.location.hash = id;
  }

  return (
    <nav aria-label="Crisis Grant application and guide" className={`${styles.navigation} ${index < 0 ? styles.reading : ""}`}>
      {index < 0 && <span className={styles.guideLabel}>Crisis Grant guide</span>}
      <div className={styles.steps}>
        {sections.map(({ id, label }, i) => (
          <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}>
            <span>{i + 1}</span>{label}
          </a>
        ))}
      </div>
      <select className={styles.guideMenu} aria-label="Jump to the guide" value={index === -1 ? active : ""}
        onChange={(event) => jump(event.target.value)}>
        <option value="" disabled>Guide &amp; help</option>
        {guide.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
      </select>
      <select className={styles.phoneMenu} aria-label="Jump to a section" value={active}
        onChange={(event) => jump(event.target.value)}>
        <optgroup label="Guide and help">
          {guide.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
        </optgroup>
        <optgroup label="Your application">
          {sections.map(({ id, label }, i) => <option key={id} value={id}>{i + 1} of 5 · {label}</option>)}
        </optgroup>
      </select>
      <a className={styles.next} href={`#${next.id}`}>{index < 0 ? "Calculator" : index === 4 ? "Apply" : "Next"} <span aria-hidden="true">{index < 0 ? "↓" : "→"}</span></a>
    </nav>
  );
}
