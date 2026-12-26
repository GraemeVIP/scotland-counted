"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { binCouncil } from "@/lib/data/binCouncils";
import { BinShare } from "@/components/bins/BinShare";
import { CouncilChoice } from "@/components/CouncilChoice";
import Builder from "./Builder";
import styles from "./location.module.css";

type Council = { name: string; slug: string };


export default function GuideLocation({ councils, initial }: { councils: Council[]; initial:string }) {
  const [council, setCouncil] = useState(initial);
  const [postcode, setPostcode] = useState("");
  const [looking, setLooking] = useState(false);
  const [error, setError] = useState("");
  const [areaRequest, setAreaRequest] = useState<{ arran: boolean; postcode?: string; sequence: number }>({ arran: false, sequence: 0 });
  const pending = useRef<AbortController | null>(null);
  const selected = councils.find(item => item.slug === council)!;
  const service = binCouncil(council).provider;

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
    const url=new URL(window.location.href);
    url.searchParams.set("council",slug);
    url.searchParams.delete("street");
    history.replaceState(history.state,"",url.pathname+url.search);
    setAreaRequest(prev => ({ arran:slug==="north-ayrshire" && arran, postcode:code, sequence:prev.sequence+1 }));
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
          <p>{service==="council"?"Pick your council. Make a free one page sheet to print or share.":"Enter your postcode or pick a council. Make a free one page sheet."}</p>
        </div>
        <div className={styles.areaStrip}>
          <div className={styles.currentArea}>
            <span>Council area</span>
            <strong>{selected.name}</strong>
          </div>
          <form onSubmit={find} className={styles.finder} aria-label="Find your council" data-clarity-mask="true">
            <div className={styles.search}>
              <input id="guide-postcode" type="text" aria-label="Your postcode" placeholder="Postcode" autoComplete="postal-code"
                autoCapitalize="characters" spellCheck={false} maxLength={10} value={postcode}
                aria-invalid={!!error} aria-describedby={error ? "postcode-message" : undefined}
                onChange={e => { cancelLookup(); setPostcode(e.target.value); }} />
              <button type="submit" disabled={looking} aria-label={looking ? "Finding your council" : "Find my council and bin days"}>
                <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
                <span>{looking ? "Finding…" : "Find area"}</span>
              </button>
            </div>
            <span className={styles.or}>or</span>
            <div className={styles.menu}>
              <CouncilChoice councils={councils} value={council} label="Choose your council" onChoose={slug=>choose(slug)}/>
            </div>
          </form>
        </div>
      </header>
      <div role="status" className="sr-only">
        {looking ? "Looking up your council" : `Showing guides for ${selected.name}`}
      </div>
      {error && <p className={styles.error} id="postcode-message" role="alert">{error}</p>}
      <Builder key={council} slug={council} areaRequest={areaRequest} />
      <div className={styles.share}><BinShare path={"/local-guides?council="+council} title={"Free local guides for "+selected.name} heading="Share the guide maker"/></div>
    </>
  );
}
