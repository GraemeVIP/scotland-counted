"use client";

import { DiscountOption, PaymentAmounts } from "./BillComparison";
import { CountAfterResult } from "@/components/NewsletterSignup";
import Link from "@/components/IntentLink";
import { useEffect, useRef, useState } from "react";
import {
  chargesFor,
  COUNCIL_TAX_YEAR,
  PREVIOUS_COUNCIL_TAX_YEAR,
  WATER_YEAR,
  type BandCharge,
} from "@/lib/data/councilTax";
import { councils } from "@/lib/data/councils";
import { bandShares, DWELLINGS_YEAR } from "@/lib/data/dwellings";
import { trackEvent } from "@/lib/analytics";
import EnergyPaymentNote from "@/components/EnergyPaymentNote";
import { councilTaxPath, postPath } from "@/lib/routeMap";
import { YourMpExpenses } from "@/components/ExpenseNudges";

/**
 * Postcode to council tax charges.
 *
 * The band itself belongs to the property, not the postcode, only the
 * Scottish Assessors hold that, so this does the half that is actually hard:
 * it finds the council and shows every band's real bill, including the water
 * and waste water charges that appear on the same bill and that almost every
 * online figure leaves out.
 */

const exact = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
  minimumFractionDigits: 2,
});

type LocalMp = { name: string; constituency: string; slug: string };
type Result = { councilName: string; slug: string; charges: BandCharge[]; mp?: LocalMp };

const pct = (n: number) => `${Math.round(n)}%`;
const risePct = new Intl.NumberFormat("en-GB", { maximumFractionDigits: 1 });

export default function CouncilTaxLookup() {
  const [postcode, setPostcode] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "error">("idle");
  const [message, setMessage] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [openBand, setOpenBand] = useState<string | null>(null);

  const resultHeading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (!result) return;
    resultHeading.current?.focus({ preventScroll: true });
    resultHeading.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [result]);

  function show(slug: string, councilName: string, method: "postcode" | "council_list", mp?: LocalMp) {
    const charges = chargesFor(slug);
    if (!charges) {
      setState("error");
      setMessage("There are no charges listed for that council yet.");
      trackEvent("council_tax_lookup_error", { method });
      return;
    }
    setResult({ councilName, slug, charges, mp });
    setOpenBand(null);
    setMessage("");
    setState("idle");
    trackEvent("council_tax_lookup_success", { council: slug, method });
  }

  async function lookup(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = postcode.trim();
    if (!value) {
      if (result) {
        setState("idle");
        setMessage("");
        resultHeading.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        resultHeading.current?.focus({ preventScroll: true });
        return;
      }
      setState("error");
      setMessage("Enter a postcode or choose your council below.");
      return;
    }
    setState("loading");
    setMessage("");
    setResult(null);
    try {
      const response = await fetch("/api/postcode-area", {
        method: "POST",
        cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ postcode: value }),
      });
      const data = (await response.json()) as
        | { council: { name: string; slug: string }; mp?: LocalMp }
        | { error?: string };
      if (!response.ok || !("council" in data)) {
        throw new Error("error" in data && data.error ? data.error : "That lookup failed.");
      }
      show(data.council.slug, data.council.name, "postcode", data.mp);
    } catch (caught) {
      setState("error");
      setMessage(caught instanceof Error ? caught.message : "That lookup failed.");
      trackEvent("council_tax_lookup_error", { method: "postcode" });
    }
  }

  return (
    <div id="find-charges">
      <div className="rounded-[var(--r-m)] border border-[var(--rule)] bg-[var(--surface-2)] p-5 sm:p-6">
        <h2 className="h3 mb-4">What will my bill be?</h2>
        <form onSubmit={lookup} className="grid gap-2.5 sm:grid-cols-[minmax(0,320px)_auto] sm:justify-start">
          <label className="sr-only" htmlFor="ct-postcode">
            Your postcode
          </label>
          {/*
            No name attribute, on purpose. If the form is sent before the page's
            script has loaded, the browser submits it the old way and a named
            field lands in the address bar (?postcode=G12+8QQ), and from there in
            browser history and analytics. Unnamed, nothing is sent.
          */}
          <input
            id="ct-postcode"
            maxLength={16}
            aria-describedby={state === "error" ? "ct-error" : "ct-help"}
            aria-invalid={state === "error" || undefined}
            type="text"
            value={postcode}
            onChange={(event) => setPostcode(event.target.value.toUpperCase())}
            placeholder="Your postcode, e.g. G12 8QQ"
            data-clarity-mask="true"
            autoComplete="postal-code"
            className="ui min-h-12 w-full rounded-[var(--r-s)] border border-[var(--rule-strong)] bg-[var(--paper)] px-4 text-[16px] text-[var(--ink)] outline-none transition-colors placeholder:text-[var(--muted)] focus:border-[var(--brand)]"
          />
          <button type="submit" disabled={state === "loading"} className="btn btn-primary cursor-pointer justify-center whitespace-nowrap">
            {state === "loading" ? "Looking…" : "Show my charges"}
            {state !== "loading" && <span aria-hidden="true">→</span>}
          </button>
        </form>

        <div aria-live="polite">
          {state === "error" && (
            <p id="ct-error" className="mt-3 text-[15px] leading-[1.5] text-[var(--bad-text)]">{message}</p>
          )}
        </div>

        <label htmlFor="ct-council" className="ui mt-4 block text-[15px] font-semibold">Or choose your council</label>
        <select id="ct-council" value={result?.slug ?? ""} onChange={(event) => {
          const council = councils.find((c) => c.slug === event.target.value);
          if (council) show(council.slug, council.name, "council_list");
        }} className="ui mt-2 min-h-12 w-full max-w-[440px] cursor-pointer rounded-[var(--r-s)] border border-[var(--rule-strong)] bg-[var(--paper)] px-3 text-[16px]">
          <option value="" disabled>Select a council</option>
          {councils.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
        </select>
        <p className="mt-2 text-[14.5px] text-[var(--muted)]">
          Picking a council shows your prices below straight away.
        </p>
        <p id="ct-help" className="mt-3 text-[15px] leading-relaxed text-[var(--ink-2)]">
          Your postcode finds the council, not your property’s band. <a href="https://www.saa.gov.uk/" target="_blank" rel="noopener noreferrer">Find your exact band with the Scottish Assessors ↗</a>.
        </p>
      </div>

      {!result && <EnergyPaymentNote />}

      {result && (
        <div className="mt-8">
          <h2 ref={resultHeading} tabIndex={-1} className="h2 mb-2 scroll-mt-24">{result.councilName}</h2>
          <DiscountOption />
          <div className="overflow-hidden rounded-[var(--r-m)] border border-[var(--rule)]">
            {result.charges.map((c) => {
              const open = openBand === c.band;
              return (
                <div key={c.band} className="border-b border-[var(--rule)] last:border-0">
                  <button
                    type="button"
                    onClick={() => setOpenBand(open ? null : c.band)}
                    aria-expanded={open}
                    className="grid w-full cursor-pointer items-center gap-3 bg-[var(--surface)] px-4 py-4 text-left transition-colors hover:bg-[var(--surface-2)] sm:px-5 lg:grid-cols-[1fr_2fr]"
                  >
                    <span className="flex flex-wrap items-center justify-between gap-x-3 lg:block">
                      <span className="display-stat block text-[21px] text-[var(--ink)]">Band {c.band}</span>
                      <span className="ui block text-[15px] font-semibold text-[var(--brand)]">
                        {open ? "Hide breakdown −" : "See breakdown +"}
                      </span>
                    </span>
                    <PaymentAmounts total={c.total} weekly={open} />
                  </button>
                  {open && (
                    <div className="border-t border-[var(--rule)] bg-[var(--paper-2)] px-5 py-4">
                      <p className="mb-3 text-[16px] font-semibold">Annual charges before discounts</p>
                      <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-5">
                        {[
                          ["Council tax", c.previousCouncilTax, PREVIOUS_COUNCIL_TAX_YEAR],
                          ["Council tax", c.councilTax, COUNCIL_TAX_YEAR],
                          ["Council tax rise", c.councilTaxRise, `${risePct.format(c.councilTaxRisePct)}%`],
                          ["Water supply", c.water, WATER_YEAR],
                          ["Waste water", c.wasteWater, WATER_YEAR],
                        ].map(([label, value, year]) => (
                          <div key={`${label}-${year}`}>
                            <dt className="ui text-[15px] font-[580] text-[var(--muted)]">
                              {label as string} · {year as string}
                            </dt>
                            <dd className="text-[17px] font-[560] tnum">{exact.format(value as number)}</dd>
                          </div>
                        ))}
                      </dl>
                      <Link
                        href={`${councilTaxPath(result.slug)}#band-${c.band.toLowerCase()}`}
                        className="cta-link mt-4"
                      >
                        Full {result.councilName} Band {c.band} page →
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <CountAfterResult />
          <EnergyPaymentNote />

          <details className="mt-5 rounded-[var(--r-s)] border border-[var(--rule)] bg-[var(--surface)] px-4 py-3"><summary className="cursor-pointer text-[16px] font-semibold text-[var(--brand)]">How common is each band in this area?</summary>          {(() => {
            const shares = bandShares(result.slug);
            if (!shares) return null;
            const top = [...shares].sort((a, b) => b.share - a.share)[0];
            const lowThree = shares.slice(0, 3).reduce((sum, s) => sum + s.share, 0);
            return (
              <div className="mt-6 rounded-[var(--r-m)] border border-[var(--rule)] bg-[var(--surface-2)] p-5 sm:p-6">
                <p className="ui text-[16px] font-[600] mb-1.5">Not sure which band you are?</p>
                <p className="max-w-[62ch] text-[15.5px] leading-[1.55] text-[var(--ink-2)]">
                  The distribution below describes the area, not the band of any individual home. In {result.councilName},{" "}
                  <strong className="text-[var(--ink)]">{pct(lowThree)} of homes are Band A, B or C</strong>{" "}
                  and the most common single band is <strong className="text-[var(--ink)]">Band {top.band}</strong>.
                </p>

                <div className="mt-5 space-y-2">
                  {shares.map((s) => (
                    <div key={s.band} className="grid grid-cols-[2.5rem_minmax(0,1fr)_3rem] items-center gap-3">
                      <span className="ui text-[15px] font-[580] text-[var(--ink-2)]">Band {s.band}</span>
                      <span className="h-2.5 overflow-hidden rounded-full bg-[var(--paper-3)]">
                        <span
                          className="block h-full rounded-full"
                          style={{
                            width: `${Math.max(1, (s.share / Math.max(...shares.map((x) => x.share))) * 100)}%`,
                            background: s.band === top.band ? "var(--brand)" : "var(--rule-strong)",
                          }}
                        />
                      </span>
                      <span className="ui text-right text-[15px] tnum text-[var(--muted)]">{pct(s.share)}</span>
                    </div>
                  ))}
                </div>

                {/* The weakest text on the page was carrying the one link that
                    tells someone how to find their own band. Both fixed. */}
                <p className="mt-4 text-[15px] leading-[1.55] text-[var(--ink-2)]">
                  Share of homes in each band, {DWELLINGS_YEAR}. For the exact band of one
                  property, look it up free on the{" "}
                  <a href="https://www.saa.gov.uk/" target="_blank" rel="noopener noreferrer">
                    Scottish Assessors
                  </a>{" "}
                  site. They are the only people who hold it.
                </p>
              </div>
            );
          })()}</details>

          {/* Most people who land on this page leave from it. These are the
              questions a bill raises next, so the answer is one tap away. */}
          <div className="mt-8">
            <h3 className="h3">What to do next</h3>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {[
                {
                  href: postPath("check-council-tax-band"),
                  label: "Which band is my home?",
                  blurb: "The band belongs to the property, not the postcode. Check yours free in about a minute.",
                },
                {
                  href: postPath("council-tax-reduction-scotland"),
                  label: "Can I pay less on a low income?",
                  blurb: "Council Tax Reduction can cut the bill, and up to 35% off the water charges too.",
                },
                {
                  href: postPath("single-person-discount-council-tax-scotland"),
                  label: "Do I live alone?",
                  blurb: "Single adults living alone get 25% off. Apply through your council. It is free.",
                },
                {
                  href: councilTaxPath(result.slug),
                  label: `${result.councilName} council tax in full`,
                  blurb: "Every band explained, and how your council compares with the rest of Scotland.",
                },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="block h-full rounded-[var(--r-s)] border border-[var(--rule)] bg-[var(--surface)] p-4 no-underline transition-colors hover:border-[var(--brand)]"
                  >
                    <span className="ui block text-[16px] font-[600] leading-[1.35] text-[var(--ink)]">
                      {link.label}
                      <span aria-hidden="true" className="text-[var(--brand)]"> →</span>
                    </span>
                    <span className="mt-1 block text-[15px] leading-[1.45] text-[var(--ink-2)]">
                      {link.blurb}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* A postcode also tells us the MP. Their receipts are the next
              thing a local taxpayer is likely to want to see. */}
          {result.mp && (
            <YourMpExpenses
              name={result.mp.name}
              constituency={result.mp.constituency}
              constituencySlug={result.mp.slug}
              className="mt-6"
            />
          )}

          <p className="mt-5 text-[15px] leading-[1.55] text-[var(--muted)]">
            Council tax figures for {PREVIOUS_COUNCIL_TAX_YEAR} and {COUNCIL_TAX_YEAR} are the
            complete official sets for all 32 councils. Water is a separate {WATER_YEAR} charge
            published by Scottish Water.{" "}
            <Link href="/methods">How we source this</Link>.
          </p>
        </div>
      )}
    </div>
  );
}
