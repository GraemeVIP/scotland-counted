"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import styles from "./Investigation.module.css";

export function InvestigationContents({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState("");
  const mobile = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const headings = items.map(({ id }) => document.getElementById(id));
    const update = () => {
      const line = Math.min(190, window.innerHeight * 0.32);
      let current = "";
      for (const heading of headings) {
        if (heading && heading.getBoundingClientRect().top <= line) current = heading.id;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);

  const sections = (
    <ol>
      {items.map((item, i) => (
        <li key={item.id}>
          <a href={`#${item.id}`} aria-current={item.id === active ? "location" : undefined}
            onClick={() => { if (mobile.current) mobile.current.open = false; }}>
            <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            {item.label}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <aside className={styles.sidebar}>
        <nav aria-label="In this investigation">
          <div>In this investigation</div>
          {sections}
        </nav>
      </aside>
      <details className={styles.mobileNav} ref={mobile}>
        <summary>Jump to a section</summary>
        <nav aria-label="In this investigation">{sections}</nav>
      </details>
    </>
  );
}

export function Evidence({ name, title, alt, caption, height }: {
  name: string;
  title: string;
  alt: string;
  caption: string;
  height: number;
}) {
  const [zoom, setZoom] = useState(100);
  const region = useId();
  return (
    <figure className={styles.evidence}>
      <div className={styles.toolbar}>
        <strong>{title}</strong>
        <div role="group" aria-label={`Zoom for ${title}`}>
          <button type="button" aria-label="Zoom out" aria-controls={region} disabled={zoom === 100} onClick={() => setZoom(zoom - 50)}>−</button>
          <button type="button" aria-label={`Reset zoom, currently ${zoom}%`} aria-controls={region} onClick={() => setZoom(100)} disabled={zoom === 100}>
            <span aria-live="polite">{zoom}%</span>
          </button>
          <button type="button" aria-label="Zoom in" aria-controls={region} disabled={zoom === 300} onClick={() => setZoom(zoom + 50)}>+</button>
        </div>
      </div>
      <div className={styles.document} data-zoomed={zoom > 100} id={region} tabIndex={zoom > 100 ? 0 : undefined} role="region" aria-label={title}>
        <Image src={`/images/editorial/grampian-redaction-extracts-${name}.png`} alt={alt}
          width={1600} height={height} unoptimized style={{ width: `${zoom}%` }} />
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
