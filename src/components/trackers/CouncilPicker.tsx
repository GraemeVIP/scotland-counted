"use client";

import { useEffect, useState } from "react";
import { councils } from "@/lib/data/councils";
import s from "./guide.module.css";

export default function CouncilPicker({ value, onPick }: { value: string; onPick: (value: string) => void }) {
  const [postcode, setPostcode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  function pick(slug: string) {
    onPick(slug);
    setPostcode("");
    setError("");
  }
  async function find(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    onPick("");
    try {
      const response = await fetch("/api/postcode-area", {
        method: "POST", headers: { "Content-Type": "application/json" },
        cache: "no-store", body: JSON.stringify({ postcode }),
      });
      const data = await response.json();
      if (response.ok && councils.some(c => c.slug === data.council?.slug)) pick(data.council.slug);
      else setError(data.error || "Choose your council from the list.");
    } catch {
      setError("The postcode service is unavailable. Choose your council from the list.");
    } finally { setLoading(false); }
  }
  return <>
    <div className={s.fields}>
      <label>Choose your council
        <select value={value} disabled={loading} onChange={e => pick(e.target.value)}>
          <option value="">All 32 councils</option>
          {councils.map(c => <option key={c.slug} value={c.slug}>{c.name}</option>)}
        </select>
      </label>
      <details>
        <summary>Find my council by postcode</summary>
        <form data-clarity-mask="true" onSubmit={find} className={s.fields}>
          <label>Scottish postcode<input required autoComplete="postal-code" maxLength={10} disabled={loading} value={postcode}
            onChange={e => {setPostcode(e.target.value); setError(""); onPick("");}} placeholder="G12 8QQ" /></label>
          <button disabled={loading}>{loading ? "Looking up…" : "Find council"}</button>
        </form>
        {error && <p role="alert">{error}</p>}
      </details>
    </div>
  </>;
}

export function useCouncilHash(prefix: string) {
  const [slug, setSlug] = useState("");
  useEffect(() => {
    function read() {
      const selected = councils.find(c => window.location.hash === "#" + prefix + "-" + c.slug);
      if (selected) {
        setSlug(selected.slug);
        document.getElementById(prefix)?.scrollIntoView();
      }
    }
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [prefix]);
  return [slug, setSlug] as const;
}
