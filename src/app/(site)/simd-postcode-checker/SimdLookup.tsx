"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { rankSentence, simdFromRank, splitPostcode, zoneCode, zoneFromCode, SIMD_TOTAL_DATA_ZONES } from "@/lib/simd";
import { loadZone, postcodeDetails, zoneForPostcode, type Zone } from "@/lib/simdData";

export type LookupResult = Zone & {
  /** Null when someone opened an area from the map or a link. */
  postcode: string | null;
  ward: string | null;
  seat: string | null;
  at: [number, number] | null;
  /** Royal Mail no longer uses it, but the official list still scores it. */
  retired: boolean;
  /** Too new for the official list, so matched through postcodes.io. */
  tooNew: boolean;
  /** Set when the newer postcode directory puts it in a different area. */
  otherZone: { name: string; decile: number } | null;
};

type State = { status: "idle" | "loading" | "error"; error: string; result: LookupResult | null };

const Checker = createContext<(State & { run: (raw: string) => void; openZone: (zone: number) => void }) | null>(null);

export function useChecker() {
  const value = useContext(Checker);
  if (!value) throw new Error("useChecker needs SimdProvider");
  return value;
}

const EXAMPLES = ["G12 8QQ", "EH1 1YZ", "DD1 4HN"];
const START: State = { status: "idle", error: "", result: null };
const NO_CONNECTION = "We could not load the SIMD figures. Check your connection and try again.";

async function find(raw: string): Promise<LookupResult | string> {
  const blank = { ward: null, seat: null, at: null, retired: false, tooNew: false, otherZone: null };
  const typedZone = zoneFromCode(raw);
  if (typedZone !== null) return { ...(await loadZone(typedZone)), postcode: null, ...blank };

  const parts = splitPostcode(raw);
  if (!parts) return "Enter a full Scottish postcode, for example G12 8QQ.";
  const zone = await zoneForPostcode(parts.text);
  if (zone !== null) return { ...(await loadZone(zone)), postcode: parts.text, ...blank };

  const details = await postcodeDetails(parts.text);
  if (details === undefined) return "That postcode is not in the official SIMD list. Check it for typing mistakes and try again.";
  if (details === null) return "We could not find that postcode. Check it for typing mistakes and try again.";
  if (details.country !== "Scotland") return "That postcode is outside Scotland. SIMD only covers Scotland.";
  if (details.zone === null) return "That postcode does not have a SIMD score yet.";
  return { ...(await loadZone(details.zone)), postcode: parts.text, ...blank, ...details, zone: details.zone, tooNew: true };
}

export function SimdProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(START);
  const latest = useRef(0);

  const run = useCallback(async (raw: string) => {
    const ticket = ++latest.current;
    // Clear the last answer first, so a mistyped postcode never sits above someone else's result.
    setState({ status: "loading", error: "", result: null });
    let found: LookupResult | string;
    try {
      found = await find(raw);
    } catch {
      found = NO_CONNECTION;
    }
    if (ticket !== latest.current) return;
    if (typeof found === "string") {
      setState({ status: "error", error: found, result: null });
      return;
    }
    setState({ status: "idle", error: "", result: found });
    if (!found.postcode || found.tooNew) return;

    // The score is already on screen. This only adds the MP, ward and map pin.
    const details = await postcodeDetails(found.postcode);
    if (details === undefined || ticket !== latest.current) return;
    let otherZone: LookupResult["otherZone"] = null;
    if (details?.zone != null && details.zone !== found.zone) {
      const other = await loadZone(details.zone).catch(() => null);
      if (other) otherZone = { name: other.row[0], decile: simdFromRank(other.row[1])!.decile };
    }
    if (ticket !== latest.current) return;
    setState((s) => (s.result ? {
      ...s,
      result: {
        ...s.result,
        ward: details?.ward ?? null,
        seat: details?.seat ?? null,
        at: details?.at ?? null,
        retired: details === null,
        otherZone,
      },
    } : s));
  }, []);

  // A shared link carries the area's code, never anyone's postcode.
  useEffect(() => {
    const open = () => {
      const code = window.location.hash.slice(1);
      if (zoneFromCode(code) !== null) void run(code);
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, [run]);

  return (
    <Checker.Provider value={{ ...state, run: (raw) => void run(raw), openZone: (zone) => void run(zoneCode(zone)) }}>
      {children}
    </Checker.Provider>
  );
}

export default function SimdLookup() {
  const { status, error, result, run } = useChecker();
  const [postcode, setPostcode] = useState("");
  const summary = result && simdFromRank(result.row[1]);

  return (
    <section
      id="checker"
      className="rounded-[var(--r-l)] border border-[var(--rule)] bg-[var(--surface)] p-5 shadow-[var(--shadow-3)] sm:p-8"
      aria-label="SIMD postcode checker"
    >
      <h2 className="sr-only">Check a Scottish postcode</h2>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          run(postcode);
        }}
      >
        <label htmlFor="simd-postcode" className="ui mb-3 block text-[21px] font-[640] tracking-[-0.01em]">
          Enter a Scottish postcode
        </label>
        <div className="grid gap-2.5 sm:grid-cols-[minmax(0,1fr)_auto]">
          <input
            id="simd-postcode"
            type="text"
            maxLength={12}
            value={postcode}
            onChange={(e) => setPostcode(e.target.value.toUpperCase())}
            placeholder="G12 8QQ"
            data-clarity-mask="true"
            autoComplete="postal-code"
            autoCapitalize="characters"
            spellCheck={false}
            enterKeyHint="search"
            aria-invalid={status === "error"}
            aria-describedby="simd-status"
            className="ui min-h-14 w-full rounded-[var(--r-s)] border-2 border-[var(--rule-strong)] bg-[var(--paper)] px-4 text-[21px] font-[600] tracking-[0.02em] text-[var(--ink)] outline-none placeholder:font-[450] placeholder:text-[var(--muted)] focus:border-[var(--brand)]"
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className="btn btn-primary min-h-14 cursor-pointer justify-center whitespace-nowrap"
          >
            {status === "loading" ? "Checking…" : "Check SIMD"}
          </button>
        </div>
      </form>

      <p id="simd-status" role="status" className={status === "error" ? "mt-3 text-[16px] font-[560] text-[var(--bad-text)]" : "sr-only"}>
        {status === "error"
          ? error
          : result && summary
            ? `${result.postcode ?? result.row[0]} is in SIMD decile ${summary.decile} of 10. Rank ${summary.rank} of ${SIMD_TOTAL_DATA_ZONES}. ${rankSentence(summary.rank)}`
            : ""}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-2 text-[15px] text-[var(--muted)]">
        <span>Or try:</span>
        {EXAMPLES.map((example) => (
          <button
            key={example}
            type="button"
            onClick={() => {
              setPostcode(example);
              run(example);
            }}
            className="ui min-h-9 cursor-pointer rounded-full border border-[var(--rule-strong)] bg-[var(--paper)] px-3.5 text-[15px] font-[560] text-[var(--ink-2)] hover:border-[var(--brand)] hover:text-[var(--ink)]"
          >
            {example}
          </button>
        ))}
      </div>
      <p className="mt-5 border-t border-[var(--rule)] pt-4 text-[16px] leading-[1.5] text-[var(--ink-2)]">
        Checked against the Scottish Government&apos;s own list of 227,066 postcodes, old ones included. Got lots to check? <a href="#list" className="font-[580] text-[var(--action-text)]">Paste in a whole list</a>.
      </p>
    </section>
  );
}
