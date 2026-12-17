"use client";

import { useEffect, useState } from "react";
import { creditByCouncil, creditCheck, creditChecked } from "@/lib/data/energyCredit";
import { councils } from "@/lib/data/councils";
import { useWinterDigestOpen } from "./WinterDigest";
import SharePage from "@/components/SharePage";
import { trackEvent } from "@/lib/analytics";
import s from "./tools.module.css";

const areas = councils.map(({name, slug}) => ({name, slug, ...creditByCouncil[slug]}));
export default function CreditTracker() {
  const digestOpen = useWinterDigestOpen();
  const [postcode, setPostcode] = useState("");
  const [slug, setSlug] = useState("");
  const [band, setBand] = useState("");
  const [reduction, setReduction] = useState("");
  const [home, setHome] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const area = areas.find(a => a.slug === slug);
  useEffect(() => {
    function loadArea() {
      const local = areas.find(a => window.location.hash === "#credit-" + a.slug);
      if (local) {
        setPostcode(""); setError(""); setSlug(local.slug);
        document.getElementById("council-check")?.scrollIntoView();
      }
    }
    loadArea();
    window.addEventListener("hashchange", loadArea);
    return () => window.removeEventListener("hashchange", loadArea);
  }, []);
  function choose(value: string) {
    setSlug(value); setPostcode(""); setError("");
    if (value) trackEvent("energy_credit_lookup", { council: value });
  }
  async function lookup(event: React.FormEvent) {
    event.preventDefault();
    if (busy) return;
    setBusy(true); setError(""); setSlug("");
    try {
      const res = await fetch("/api/postcode-area", {
        method: "POST", cache: "no-store", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ postcode }),
      });
      const data = await res.json();
      if (!res.ok || !areas.some(a => a.slug === data.council?.slug)) {
        setError(data.error || "Choose your council from the list below.");
      } else choose(data.council.slug);
    } catch {
      setError("We could not check that postcode just now. Choose your council below.");
    } finally { setBusy(false); }
  }

  return <section id="council-check" className={s.panel} aria-labelledby="credit-title">
    <h2 id="credit-title">When will my council add the £100?</h2>
    <p>We checked all 32 councils on {creditChecked}. A target month can still change. You can share your council’s result without sharing your postcode.</p>
    <form onSubmit={lookup} className={s.grid} data-clarity-mask="true">
      <label>Scottish postcode<input autoComplete="postal-code" value={postcode} disabled={busy} required maxLength={10}
        onChange={e => {setPostcode(e.target.value); setSlug(""); setError("");}} placeholder="For example, G12 8QQ"/></label>
      <button disabled={busy}>{busy ? "Checking…" : "Find my council"}</button>
    </form>
    {error && <p role="alert">{error}</p>}
    <label>Or choose your council<select value={slug} disabled={busy} onChange={e => choose(e.target.value)}>
      <option value="">Choose a council</option>{areas.map(a => <option value={a.slug} key={a.slug}>{a.name}</option>)}
    </select></label>
    <div aria-live="polite">{area && <div className={s.result}>
      <strong>{area.name} · {area.timing ?? "No date verified yet"}</strong>
      <p>{area.update ?? "We could not find a local payment date or instructions on applying. We’ll add them here when we can confirm them."}</p>
      {area.paidInFull && <p><b>Already paid in full?</b> {area.paidInFull}</p>}
      <p><a onClick={() => trackEvent("energy_credit_source", { council: area.slug })} href={area.url}>{area.name} {area.update ? "payment notice" : "council website"}</a> · Checked {area.checked ?? creditChecked}</p>
      <SharePage key={area.slug} title={`£100 energy payment in ${area.name}`}
        text={`Here’s what we know about the £100 council tax credit in ${area.name}.`}
        path={`/100-energy-payment-scotland#credit-${area.slug}`}
        label="Share this council update" className="mt-4 [&_a]:text-[16px] [&_span]:text-[16px]" />
    </div>}</div>
    <div className={s.grid} data-clarity-mask="true">
      <label>Council tax band<select value={band} onChange={e => {setBand(e.target.value); setReduction("");}}>
        <option value="">I don’t know yet</option>{"ABCDEFGH".split("").map(b => <option value={b} key={b}>Band {b}</option>)}
      </select></label>
      <label>Which home is this?<select value={home} onChange={e => setHome(e.target.value)}>
        <option value="">Choose one</option><option value="main">My main home, with a bill</option><option value="other">Exempt or another situation</option>
      </select></label>
      {band && "EFGH".includes(band) && <label>Do you get Council Tax Reduction?<select value={reduction} onChange={e => setReduction(e.target.value)}>
        <option value="">I’m unsure</option><option value="yes">Yes</option><option value="no">No</option>
      </select></label>}
    </div>
    <p aria-live="polite"><b>{creditCheck(band, reduction, home)}</b></p>
    {!band && <p>A postcode can cover several bands. <a href="https://www.saa.gov.uk/">Find your exact address on the Scottish Assessors’ site</a>.</p>}
    {!area?.paidInFull && <details><summary>What if I’ve already paid my bill?</summary>
      <p>The £100 goes on your council tax account. If you’ve paid in full, check your balance and the council’s refund rules. We have no confirmed date for a cash refund. Keep paying your usual instalments unless your council changes your bill.</p>
    </details>}
    <details><summary>Compare all 32 councils</summary>
      <p>We link to each council’s notice where we found one. Elsewhere the link takes you to the council’s own site. A missing date does not mean you have missed out.</p>
      <ul className={s.list}>{areas.map(a => <li key={a.slug}><b>{a.name}</b> · {a.timing ?? "No date verified"}
        {a.update && <p>{a.update}</p>}{a.paidInFull && <p>{a.paidInFull}</p>}<div><a href={a.url}>{a.update ? "Read the council notice" : "Visit the council site"}</a></div>
      </li>)}</ul>
    </details>
    {digestOpen && <p><a href="#winter-email" onClick={() => trackEvent("energy_credit_digest_click")}>Get Scotland’s bills and payments update every Sunday</a> until 31 January 2027.</p>}
  </section>;
}
