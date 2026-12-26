"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "@/components/IntentLink";
import { binPath } from "@/lib/routeMap";
import { BinShare } from "@/components/bins/BinShare";
import Builder from "./Builder";
import styles from "./location.module.css";

type Council = { name: string; slug: string };
const example = "north-ayrshire";

export default function GuideLocation({ councils }: { councils: Council[] }) {
  const [council, setCouncil] = useState(example);
  const [postcode, setPostcode] = useState("");
  const [looking, setLooking] = useState(false);
  const [error, setError] = useState("");
  const [areaRequest, setAreaRequest] = useState<{ arran: boolean; postcode?: string; sequence: number }>({ arran: false, sequence: 0 });
  const pending = useRef<AbortController | null>(null);
  const selected = councils.find(item => item.slug === council)!;
  const available = council === example;

  useEffect(() => () => pending.current?.abort(), []);

  function cancelLookup() {
    pending.current?.abort();
    pending.current = null;
    setLooking(false);
    setError("");
  }

  function choose(slug: string, arran = false, code?: string) {
    cancelLookup();
    setPostcode("");
    setCouncil(slug);
    if (slug === example) setAreaRequest(prev => ({ arran, postcode: code, sequence: prev.sequence + 1 }));
  }

  async function find(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    cancelLookup();
    const value = postcode.trim();
    if (!value) {
      setError("Enter your postcode or choose a council.");
      return;
    }
    const controller = new AbortController();
    pending.current = controller;
    setLooking(true);
    try {
      const response = await fetch("/api/postcode-area", {
        method: "POST",
        cache: "no-store",
        signal: AbortSignal.any([controller.signal, AbortSignal.timeout(12000)]),
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ postcode: value }),
      });
      const result = await response.json();
      if (controller.signal.aborted) return;
      const match = councils.find(item => item.slug === result.council?.slug);
      if (!response.ok || !match) {
        setError(result.error || "We couldn’t find that postcode. Choose a council instead.");
        return;
      }
      choose(match.slug, /^KA27/i.test(result.postcode), result.postcode);
    } catch {
      if (!controller.signal.aborted) setError("Postcode lookup is unavailable. Choose a council instead.");
    } finally {
      if (pending.current === controller) {
        pending.current = null;
        setLooking(false);
      }
    }
  }

  return (
    <>
      <header className={styles.header}>
        <div className={styles.intro}>
          <h1>Free local guides</h1>
          <p>Print a PDF or save it on your phone.</p>
        </div>
        <form onSubmit={find} className={styles.finder} aria-label="Find your council" data-clarity-mask="true">
          <div className={styles.search}>
            <input type="text" aria-label="Your postcode" placeholder="Postcode" autoComplete="postal-code"
              autoCapitalize="characters" spellCheck={false} maxLength={10} value={postcode}
              aria-invalid={!!error} aria-describedby={error ? "postcode-message" : undefined}
              onChange={e => { cancelLookup(); setPostcode(e.target.value); }} />
            <button type="submit" disabled={looking} aria-label={looking ? "Finding your council" : "Find my council"}>
              <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
              <span>{looking ? "Finding…" : "Find council"}</span>
            </button>
          </div>
          <span className={styles.or}>or</span>
          <div className={styles.menu}>
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/></svg>
            <select aria-label="Choose your council" value={council} onChange={e => choose(e.target.value)}>
              {councils.map(item => <option key={item.slug} value={item.slug}>{item.name}</option>)}
            </select>
          </div>
        </form>
      </header>
      <div role="status" className="sr-only">
        {looking ? "Looking up your council" : available ? "Showing North Ayrshire guides" : `Showing local resources for ${selected.name}`}
      </div>
      {error && <p className={styles.error} id="postcode-message" role="alert">{error}</p>}
      {!available && (
        <section className={styles.unavailable}>
          <h2>{selected.name}</h2>
          <p>Print a two-page brief with local figures and sources for funding bids. Our editable one-page guides currently cover North Ayrshire.</p>
          <div>
            <Link href={`/briefs/${selected.slug}`}>Print or save the {selected.name} brief →</Link>
            <Link href={binPath(selected.slug)}>Check bin collections →</Link>
            <Link href={`/areas/${selected.slug}`}>Explore {selected.name} →</Link>
            <button type="button" onClick={() => choose(example)}>View the North Ayrshire example</button>
          </div>
        </section>
      )}
      <div hidden={!available}><Builder areaRequest={areaRequest} /></div>
      <div className={styles.share}><BinShare path="/local-guides" title="Free local guides to print and share" heading="Share the guide maker"/></div>
    </>
  );
}
