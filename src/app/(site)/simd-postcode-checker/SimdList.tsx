"use client";

import { useState } from "react";
import { councilCodeForZone, postcodesFromText, QUINTILE_COLOURS, simdFromRank, band, zoneCode } from "@/lib/simd";
import { loadAllZones, zonesForPostcodes, type AllZones } from "@/lib/simdData";

const LIMIT = 20_000;
const PREVIEW = 25;
const DOMAINS = ["Income", "Employment", "Health", "Education", "Access", "Crime", "Housing"];
const HEAD = ["Postcode", "Data zone", "Area", "Council", "Rank", "Vigintile", "Decile", "Quintile", "SIMD20", "SIMD40", ...DOMAINS.map((d) => `${d} decile`)];

type Done = { rows: string[][]; found: number; skipped: number; deciles: number[] };

function build(postcodes: string[], zones: (number | null)[], all: AllZones, councils: Record<string, string>, skipped: number): Done {
  const deciles = Array<number>(10).fill(0);
  let found = 0;
  const rows = postcodes.map((postcode, i) => {
    const zone = zones[i];
    if (zone === null) return [postcode, "Not in the official list", ...Array<string>(HEAD.length - 2).fill("")];
    const [name, rank, ...domains] = all[zone];
    const s = simdFromRank(rank)!;
    found += 1;
    deciles[s.decile - 1] += 1;
    return [
      postcode, zoneCode(zone), name, councils[councilCodeForZone(zone)],
      ...[rank, s.vigintile, s.decile, s.quintile].map(String),
      s.quintile === 1 ? "Yes" : "No", s.quintile <= 2 ? "Yes" : "No",
      ...domains.map((d) => String(band(d, 10))),
    ];
  });
  return { rows, found, skipped, deciles };
}

function download(rows: string[][]) {
  const csv = [HEAD, ...rows].map((r) => r.map((c) => (/[",\n]/.test(c) ? `"${c.replaceAll('"', '""')}"` : c)).join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob(["\ufeff", csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "simd-results.csv";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function SimdList({ councils }: { councils: Record<string, string> }) {
  const [text, setText] = useState("");
  const [progress, setProgress] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [done, setDone] = useState<Done | null>(null);

  async function check(source: string) {
    setDone(null);
    setError("");
    const { postcodes, skipped } = postcodesFromText(source);
    if (!postcodes.length) return setError("We could not see any full postcodes there. Put one on each line.");
    if (postcodes.length > LIMIT) return setError(`That is ${postcodes.length.toLocaleString("en-GB")} postcodes. The most we can do in one go is ${LIMIT.toLocaleString("en-GB")}.`);
    setProgress(0);
    try {
      const [all, zones] = await Promise.all([loadAllZones(), zonesForPostcodes(postcodes, setProgress)]);
      setDone(build(postcodes, zones, all, councils, skipped));
    } catch {
      setError("We could not load the SIMD figures. Check your connection and try again.");
    }
    setProgress(null);
  }

  const share = (n: number) => (done?.found ? `${((n / done.found) * 100).toFixed(1)}%` : "0%");
  const in20 = done ? done.deciles[0] + done.deciles[1] : 0;
  const in40 = done ? in20 + done.deciles[2] + done.deciles[3] : 0;
  const most = done ? Math.max(...done.deciles, 1) : 1;

  return (
    <div className="rounded-[var(--r-m)] border border-[var(--rule)] bg-[var(--surface)] p-5 sm:p-8">
      <label htmlFor="simd-list" className="ui block text-[17px] font-[620]">Your postcodes, one on each line</label>
      <textarea
        id="simd-list"
        rows={6}
        value={text}
        onChange={(e) => setText(e.target.value)}
        data-clarity-mask="true"
        spellCheck={false}
        placeholder={"G12 8QQ\nEH1 1YZ\nKA13 6SA"}
        className="ui mt-2 w-full rounded-[var(--r-s)] border-2 border-[var(--rule-strong)] bg-[var(--paper)] p-4 text-[17px] leading-[1.6] text-[var(--ink)] outline-none placeholder:text-[var(--muted)] focus:border-[var(--brand)]"
      />
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button type="button" onClick={() => void check(text)} disabled={progress !== null} className="btn btn-primary cursor-pointer">
          {progress === null ? "Check the list" : `Checking… ${Math.round(progress * 100)}%`}
        </button>
        <label className="btn btn-ghost cursor-pointer focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--brand)]">
          Open a CSV file
          <input
            type="file"
            accept=".csv,.txt,text/csv,text/plain"
            className="sr-only"
            onChange={async (e) => {
              const file = e.target.files?.[0];
              e.target.value = "";
              if (file) await check(await file.text());
            }}
          />
        </label>
      </div>
      <p className="mt-4 text-[16px] leading-[1.5] text-[var(--ink-2)]">
        Your list stays on your own device. We only load our figures for the first half of each postcode.
      </p>

      <div role="status">
        {error && <p className="mt-4 text-[16.5px] font-[560] text-[var(--bad-text)]">{error}</p>}
        {done && (
          <p className="mt-6 border-t border-[var(--rule)] pt-6 text-[19px] leading-[1.45]">
            <strong className="font-[650]">{in20.toLocaleString("en-GB")} of {done.found.toLocaleString("en-GB")} postcodes ({share(in20)}) are in SIMD20.</strong>{" "}
            {in40.toLocaleString("en-GB")} ({share(in40)}) are in SIMD40.
            {done.rows.length > done.found && ` ${(done.rows.length - done.found).toLocaleString("en-GB")} ${done.rows.length - done.found === 1 ? "is" : "are"} not in the official list.`}
            {done.skipped > 0 && ` We skipped ${done.skipped.toLocaleString("en-GB")} line${done.skipped === 1 ? "" : "s"} with no postcode.`}
          </p>
        )}
      </div>

      {done && (
        <div data-clarity-mask="true">
          <figure className="mt-6">
            <figcaption className="text-[16.5px] font-[620]">How many are in each decile</figcaption>
            <ol className="mt-3 grid list-none gap-2 p-0">
              {done.deciles.map((n, i) => (
                <li key={i} className="grid grid-cols-[76px_minmax(0,1fr)_64px] items-center gap-3 text-[16px]">
                  <span className="text-[var(--ink-2)]">Decile {i + 1}</span>
                  <span className="h-4"><span className="block h-full rounded-r-[4px]" style={{ width: `${(n / most) * 100}%`, background: QUINTILE_COLOURS[Math.floor(i / 2)] }} /></span>
                  <span className="text-right font-[600] tnum">{n.toLocaleString("en-GB")}</span>
                </li>
              ))}
            </ol>
          </figure>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button type="button" onClick={() => download(done.rows)} className="btn btn-primary cursor-pointer">Download the results</button>
            <span className="text-[16px] text-[var(--ink-2)]">Opens in Excel or Google Sheets, with all seven scores.</span>
          </div>

          <div className="mt-6 overflow-x-auto" tabIndex={0} role="region" aria-label="Results table">
            <table className="w-full min-w-[620px] text-[16px]">
              <thead>
                <tr className="text-left">
                  {["Postcode", "Area", "Council", "Rank", "Decile", "SIMD20"].map((h) => (
                    <th key={h} className="border-b border-[var(--rule-strong)] py-2.5 pr-4 text-[15px] font-[600] text-[var(--muted)]">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {done.rows.slice(0, PREVIEW).map((r, i) => (
                  <tr key={i}>
                    {(r[2] ? [r[0], r[2], r[3], Number(r[4]).toLocaleString("en-GB"), r[6], r[8]] : [r[0], r[1], "", "", "", ""]).map((c, j) => (
                      <td key={j} className="border-b border-[var(--rule)] py-2.5 pr-4 tnum">{c}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {done.rows.length > PREVIEW && (
            <p className="mt-3 text-[16px] text-[var(--ink-2)]">
              Showing the first {PREVIEW}. The download has all {done.rows.length.toLocaleString("en-GB")}.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
