"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import Link from "@/components/IntentLink";
import { YourMpExpenses } from "@/components/ExpenseNudges";
import { CountAfterResult } from "@/components/NewsletterSignup";
import { placeSlug } from "@/lib/expenseNudges";
import { band, QUINTILE_COLOURS, rankSentence, simdDomains, simdFromRank, SIMD_TOTAL_DATA_ZONES, zoneCode } from "@/lib/simd";
import { useChecker, type LookupResult } from "./SimdLookup";

const SimdMap = dynamic(() => import("./SimdMap"), { ssr: false });

/** Slimmed down on the server so the page stays light. */
export type MpLite = { name: string; constituency: string; slug: string };
export type CouncilLite = { code: string; name: string; slug: string; tax: string };

const KEY = ["Most deprived", "Middle", "Least deprived"];
const card = "rounded-[var(--r-m)] border border-[var(--rule)] bg-[var(--surface)]";

/** Ten steps from most to least deprived, with this area's step standing out. */
function Scale({ decile, big = false }: { decile: number; big?: boolean }) {
  return (
    <div className={`grid grid-cols-10 items-end ${big ? "gap-1.5" : "gap-1"}`} aria-hidden="true">
      {Array.from({ length: 10 }, (_, i) => {
        const on = i + 1 === decile;
        return (
          <div key={i} className="min-w-0 text-center">
            {big && <div className={`mb-1.5 text-[15px] tnum ${on ? "font-[700] text-[var(--ink)]" : "text-[var(--muted)]"}`}>{i + 1}</div>}
            <div
              className={`rounded-[4px] ${big ? "h-5" : "h-3"} ${on ? "outline-3 outline-offset-2 outline-[var(--ink)]" : "opacity-40"}`}
              style={{ background: QUINTILE_COLOURS[Math.floor(i / 2)] }}
            />
          </div>
        );
      })}
    </div>
  );
}

function Counts({ name, yes }: { name: string; yes: boolean }) {
  return (
    <li className={`flex items-center gap-3 rounded-[var(--r-s)] border px-4 py-3 ${yes ? "border-[var(--good-text)]" : "border-[var(--rule-strong)]"}`}>
      <span aria-hidden="true" className={`text-[20px] font-[700] ${yes ? "text-[var(--good-text)]" : "text-[var(--muted)]"}`}>{yes ? "✓" : "✕"}</span>
      <span className="text-[16.5px] leading-tight">
        <strong className="block font-[640]">{name}: {yes ? "yes" : "no"}</strong>
        <span className="text-[15px] text-[var(--ink-2)]">Most deprived {name.slice(-2)}%</span>
      </span>
    </li>
  );
}

function CopyButton({ label, text }: { label: string; text: () => string }) {
  const [said, setSaid] = useState("");
  return (
    <button
      type="button"
      className="btn btn-ghost cursor-pointer"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text());
          setSaid("Copied");
        } catch {
          setSaid("Could not copy");
        }
        setTimeout(() => setSaid(""), 2500);
      }}
    >
      <span aria-live="polite">{said || label}</span>
    </button>
  );
}

function asText(r: LookupResult, council: string) {
  const s = simdFromRank(r.row[1])!;
  return [
    r.postcode && `Postcode: ${r.postcode}`,
    `Data zone: ${zoneCode(r.zone)} (${r.row[0]}, ${council})`,
    `SIMD 2020v2 rank: ${s.rank.toLocaleString("en-GB")} of ${SIMD_TOTAL_DATA_ZONES.toLocaleString("en-GB")}`,
    `Decile: ${s.decile} of 10`,
    `Quintile: ${s.quintile} of 5`,
    `Vigintile: ${s.vigintile} of 20`,
    `SIMD20: ${s.quintile === 1 ? "yes" : "no"}`,
    `SIMD40: ${s.quintile <= 2 ? "yes" : "no"}`,
    `Source: Scottish Government, SIMD 2020v2, checked at https://scotlandcounted.org.uk/simd-postcode-checker#${zoneCode(r.zone)}`,
  ].filter(Boolean).join("\n");
}

export default function SimdResult({ mps, councils }: { mps: MpLite[]; councils: CouncilLite[] }) {
  const { result, openZone } = useChecker();
  const heading = useRef<HTMLHeadingElement>(null);
  const shown = result ? `${result.postcode ?? ""}${result.zone}` : "";

  useEffect(() => {
    if (!shown || !heading.current) return;
    heading.current.focus({ preventScroll: true });
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    heading.current.closest("section")?.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
  }, [shown]);

  if (!result) return null;
  const { row, zone, councilCode, near, postcode, ward, seat, at, retired, tooNew, otherZone } = result;
  const s = simdFromRank(row[1])!;
  const council = councils.find((c) => c.code === councilCode)!;
  const mp = seat ? mps.find((m) => m.slug === placeSlug(seat)) : undefined;

  return (
    <section aria-label="Your SIMD result" className="mx-auto max-w-[1120px] scroll-mt-[calc(var(--header-h)+24px)] pb-12">
      <div className={`${card} overflow-hidden shadow-[var(--shadow-3)] lg:grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]`}>
        <div className="p-5 sm:p-8">
          <p className="ui text-[16px] font-[600] text-[var(--brand)]" data-clarity-mask="true">
            {postcode ? `${postcode} · ` : ""}{council.name}
          </p>
          <h2 ref={heading} tabIndex={-1} className="mt-1 text-[clamp(38px,6vw,60px)] font-[700] leading-[1.02] tracking-[-0.03em] outline-none">
            Decile {s.decile} <span className="text-[0.5em] font-[560] tracking-[-0.01em] text-[var(--muted)]">of 10</span>
          </h2>
          <p className="mt-3 text-[19px] leading-[1.45]">
            <strong className="font-[620]">{row[0].replace(/ - \d+$/, "")}.</strong> {rankSentence(s.rank)}
          </p>

          <div className="mt-6">
            <Scale decile={s.decile} big />
            <div className="mt-2.5 flex justify-between text-[15px] text-[var(--ink-2)]">
              <span>Most deprived</span>
              <span>Least deprived</span>
            </div>
          </div>

          <ul className="mt-6 grid list-none gap-3 p-0 min-[420px]:grid-cols-2">
            <Counts name="SIMD20" yes={s.quintile === 1} />
            <Counts name="SIMD40" yes={s.quintile <= 2} />
          </ul>

          <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-[var(--rule)] pt-5 sm:grid-cols-3">
            {[
              ["Rank", `${s.rank.toLocaleString("en-GB")} of ${SIMD_TOTAL_DATA_ZONES.toLocaleString("en-GB")}`],
              ["Quintile", `${s.quintile} of 5`],
              ["Vigintile", `${s.vigintile} of 20`],
              ["Data zone", zoneCode(zone)],
              ["People", row[9].toLocaleString("en-GB")],
              ...(ward ? [["Council ward", ward]] : []),
            ].map(([name, value]) => (
              <div key={name} className="min-w-0">
                <dt className="text-[15px] text-[var(--muted)]">{name}</dt>
                <dd className="m-0 break-words text-[17px] font-[620] tnum">{value}</dd>
              </div>
            ))}
          </dl>

          {(retired || tooNew || otherZone) && (
            <p className="mt-5 rounded-[var(--r-s)] bg-[var(--surface-2)] p-4 text-[16px] leading-[1.5]">
              {retired && "Royal Mail has retired this postcode. This is the score the official list still gives it."}
              {tooNew && "This postcode is newer than the official SIMD list, so we matched it to its area using the UK postcode directory."}
              {otherZone && `This one sits near a boundary. The official SIMD list, used here, says decile ${s.decile}. A newer postcode directory puts it in ${otherZone.name}, which is decile ${otherZone.decile}. If a university place or funding depends on it, ask which one they go by.`}
            </p>
          )}

          <div className="mt-6 flex flex-wrap gap-3">
            <CopyButton label="Copy result" text={() => asText(result, council.name)} />
            <CopyButton label="Copy link to this area" text={() => `${window.location.origin}${window.location.pathname}#${zoneCode(zone)}`} />
          </div>
        </div>

        <div className="flex flex-col border-t border-[var(--rule)] lg:border-l lg:border-t-0">
          <div className="min-h-[340px] flex-1 bg-[var(--surface-2)]" data-clarity-mask="true">
            <SimdMap zone={zone} councilCode={councilCode} at={at} onOpen={openZone} />
          </div>
          <div className="border-t border-[var(--rule)] px-5 py-4">
            <div className="grid grid-cols-5 gap-1" aria-hidden="true">
              {QUINTILE_COLOURS.map((c) => <span key={c} className="h-3 rounded-[4px]" style={{ background: c }} />)}
            </div>
            <div className="mt-1.5 flex justify-between text-[15px] text-[var(--ink-2)]">
              {KEY.map((k) => <span key={k}>{k}</span>)}
            </div>
            <p className="mt-2 text-[15px] text-[var(--muted)]">Each colour is a fifth of Scotland. Tap any area to see its score.</p>
          </div>
        </div>
      </div>

      <div className={`${card} mt-6 p-5 sm:p-8`}>
        <h3 className="text-[25px] font-[660] leading-tight tracking-[-0.015em]">The seven scores behind it</h3>
        <p className="mt-2 max-w-[66ch] text-[17px] text-[var(--ink-2)]">
          An area can do well on one and badly on another. Each score is made from a few different figures and we show one of them here.
        </p>
        <ul className="mt-4 list-none p-0">
          {simdDomains(row).map((d) => (
            <li key={d.name} className="grid gap-x-8 gap-y-2.5 border-t border-[var(--rule)] py-4 md:grid-cols-[minmax(0,1fr)_minmax(0,300px)_84px] md:items-center">
              <div>
                <p className="text-[17.5px] font-[640]">
                  {d.name} <span className="text-[15px] font-[450] text-[var(--muted)]">{d.weight} of the total</span>
                </p>
                <p className="text-[16.5px] leading-[1.45] text-[var(--ink-2)]">{d.fact}</p>
              </div>
              <Scale decile={d.decile} />
              <p className="text-[17px] font-[640] tnum md:text-right">Decile {d.decile}</p>
            </li>
          ))}
        </ul>
        <p className="border-t border-[var(--rule)] pt-4 text-[15.5px] text-[var(--muted)]">
          Most of these figures are from 2014 to 2018. The ones on qualifications and overcrowding come from the 2011 census.
        </p>
      </div>

      {near.length > 0 && (
        <div className={`${card} mt-6 p-5 sm:p-8`}>
          <h3 className="text-[25px] font-[660] leading-tight tracking-[-0.015em]">Areas next door</h3>
          <ul className="mt-4 grid list-none gap-2.5 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {near.map((n) => (
              <li key={n.zone}>
                <button
                  type="button"
                  onClick={() => openZone(n.zone)}
                  className="flex min-h-14 w-full cursor-pointer items-center gap-3 rounded-[var(--r-s)] border border-[var(--rule)] bg-[var(--paper)] px-3.5 py-2.5 text-left hover:border-[var(--brand)]"
                >
                  <span aria-hidden="true" className="h-9 w-2 flex-none rounded-full" style={{ background: QUINTILE_COLOURS[band(n.rank, 5) - 1] }} />
                  <span className="min-w-0 text-[16px] leading-tight">
                    <span className="block font-[600]">{n.name}</span>
                    <span className="text-[15px] text-[var(--ink-2)]">Decile {band(n.rank, 10)}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className={`${card} mt-6 p-5 sm:p-8`}>
        <h3 className="text-[25px] font-[660] leading-tight tracking-[-0.015em]">What this can mean for you</h3>
        <p className="mt-3 max-w-[66ch] text-[17.5px] leading-[1.55]">
          {s.quintile === 1
            ? "This postcode is in SIMD20 and SIMD40. A lot of Scottish universities can lower the grades they ask for if you live here."
            : s.quintile === 2
              ? "This postcode is in SIMD40 but not SIMD20. Some Scottish universities count that and others only look at SIMD20."
              : "This postcode is not in SIMD20 or SIMD40, so it will not lower your grades for university by itself. Your school, time in care or caring for someone still can."}{" "}
          <Link href="/blog/simd-university-entry-scotland#choices">Check the rules for your university</Link>.
        </p>
        <p className="mt-3 max-w-[66ch] text-[17.5px] leading-[1.55] text-[var(--ink-2)]">
          The score is for the area, not for you or your home. Plenty of people on low incomes live in areas with a high score.
        </p>
        <div className="mt-5 flex flex-wrap gap-x-7 gap-y-3 border-t border-[var(--rule)] pt-5 text-[16.5px] font-[580]">
          <Link href={`/areas/${council.slug}`}>{council.name} area facts</Link>
          <Link href={`/councils/${council.slug}`}>{council.name} council record</Link>
          <Link href={council.tax}>{council.name} council tax</Link>
        </div>
      </div>

      {mp && <YourMpExpenses name={mp.name} constituency={mp.constituency} constituencySlug={mp.slug} className="mt-6" />}
      <CountAfterResult />
    </section>
  );
}
