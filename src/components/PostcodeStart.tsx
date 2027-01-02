"use client";

import { HomeBins } from "@/components/bins/CouncilFinder";
import WinterDigest from "@/components/winter/WinterDigest";

import Link from "@/components/IntentLink";
import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  POSTCODE_SESSION_KEY,
  localAreaLinks,
  representativePagePath,
  type Representative,
  type RepresentativeLookup,
} from "@/lib/representatives";
import { councilTaxPath } from "@/lib/routeMap";
import type { LocalFacts, ResponsibilitySplit } from "@/lib/localFacts";

/**
 * The homepage postcode box, and what it does with the answer.
 *
 * It used to take the postcode and go straight to the email composer, under a
 * hero promising figures for your area, what your council spends, what you
 * keep from your pay and who decides each of it. The reader was told about
 * four things and shown the fifth. Nothing was broken in a way any test could
 * see: the code was right and the sentence above it was not.
 *
 * The postcode now resolves in place and the local result comes first.
 * Writing to a representative is the last thing offered rather than the only
 * thing delivered, and nothing navigates on the reader's behalf.
 *
 * The postcode goes into a POST body and into component state. It never
 * enters the URL and never enters storage, unless the reader chooses the
 * email step, which needs it to build the letter.
 */
export default function PostcodeStart({
  facts,
  split,
}: {
  facts: Record<string, LocalFacts>;
  split: ResponsibilitySplit;
}) {
  const router = useRouter();
  const inputId = useId();
  const [postcode, setPostcode] = useState("");
  const [lookup, setLookup] = useState<RepresentativeLookup | null>(null);
  const [tab, setTab] = useState<"money" | "nhs" | "council">("money");
  const [band, setBand] = useState("D");
  const [state, setState] = useState<"idle" | "loading" | "error">("idle");
  const [error, setError] = useState("");
  const resultRef = useRef<HTMLElement>(null);
  /*
   * Where the answer goes: a slot the homepage puts just below the hero. In
   * the card it stretched the blue hero to twice its height on a desktop,
   * with the headline left floating in the middle. Below the hero it gets
   * the full page width, so it lays out in columns and the hero keeps its
   * shape. Without the slot it falls back to rendering in place. A result
   * only exists after a lookup in the browser, so the server never looks.
   */

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = postcode.trim().toUpperCase();
    if (!value) return;

    setState("loading");
    setError("");
    setLookup(null);

    try {
      const response = await fetch("/api/representatives", {
        method: "POST",
        cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ postcode: value }),
      });
      const result = (await response.json()) as RepresentativeLookup | { error?: string };
      if (!response.ok || !("mp" in result)) {
        throw new Error(
          "error" in result && result.error
            ? result.error
            : "That lookup did not work. Please try again shortly.",
        );
      }
      setLookup(result);
      setTab("money");
      setBand("D");
      setState("idle");
    } catch (reason) {
      setState("error");
      setError(reason instanceof Error ? reason.message : "The lookup is unavailable just now.");
    }
  }

  /* Opt-in, and the only thing here that stores the postcode. */
  function openLetterBuilder() {
    if (!lookup) return;
    sessionStorage.setItem(POSTCODE_SESSION_KEY, lookup.postcode);
    router.push("/email-your-mp-and-msp#letter-builder");
  }

  /*
   * Move to the answer once it has actually rendered.
   *
   * This was a requestAnimationFrame inside the submit handler, which focused
   * a node React had not committed yet under load, and the keyboard test
   * failed in WebKit roughly one run in three. An effect keyed on the result
   * runs after commit, which is when there is something to focus.
   */
  useEffect(() => {
    if (!lookup) return;
    const node = resultRef.current;
    node?.focus({ preventScroll: true });
    node?.scrollIntoView({ block: "start", behavior: "smooth" });
    // Some phones drop a smooth scroll that starts while the page is still
    // settling. If the answer is still well down the screen, jump to it.
    const timer = window.setTimeout(() => {
      if (node && node.getBoundingClientRect().top > 300) node.scrollIntoView({ block: "start", behavior: "instant" });
    }, 900);
    return () => window.clearTimeout(timer);
  }, [lookup]);

  const local = lookup ? facts[lookup.council.slug] : undefined;
  const slot = lookup ? document.getElementById(RESULT_SLOT_ID) : null;

  const panel = lookup && (
    <section
      ref={resultRef}
      id={RESULT_ID}
      tabIndex={-1}
      data-testid="local-result"
      aria-labelledby="local-council-name"
      className="text-left outline-none"
    >
      <div className={slot ? "mx-auto max-w-[1232px] px-5 pt-10 sm:px-8 sm:pt-14 lg:px-14" : "mt-7"}>
        <div className="tile p-5 sm:p-8 lg:p-10">
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4 border-b border-[var(--rule)] pb-6">
            <div className="min-w-0">
              <p className="kicker text-[var(--brand)]">Your area</p>
              <h2
                id="local-council-name"
                className="display-stat mt-2 text-[clamp(30px,4vw,48px)] leading-[1.05]"
                data-testid="local-council"
              >
                {lookup.council.name}
              </h2>
              {local && (
                <p className="ui mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px] text-[var(--ink-2)]">
                  <span>{local.nhsBoardName}</span>
                  <span aria-hidden="true" className="text-[var(--muted)]">•</span>
                  <span>Pop. {local.population.toLocaleString("en-GB")}</span>
                  <span aria-hidden="true" className="text-[var(--muted)]">•</span>
                  <span>Council rank #{local.councilRank} of 32</span>
                </p>
              )}
            </div>
            <Link href={`/areas/${lookup.council.slug}`} className="btn btn-ghost">
              Everything on {lookup.council.name} <span aria-hidden="true">→</span>
            </Link>
          </div>

          {local && (
            <div className="mt-7">
              <div
                role="tablist"
                aria-label="Local facts by topic"
                className="inline-flex max-w-full flex-wrap gap-1.5 rounded-[14px] border border-[var(--rule)] bg-[var(--paper)] p-1.5"
              >
                {(
                  [
                    { id: "money", label: "Money & homes" },
                    { id: "nhs", label: "NHS & health" },
                    { id: "council", label: "Council, crime & schools" },
                  ] as const
                ).map((item) => {
                  const active = tab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setTab(item.id)}
                      className={`ui min-h-10 cursor-pointer rounded-[10px] px-4 py-2 text-[15px] font-[630] transition-colors ${
                        active
                          ? "bg-[var(--action)] text-[var(--action-ink)] shadow-xs"
                          : "text-[var(--ink-2)] hover:bg-[var(--surface)] hover:text-[var(--ink)]"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              {tab === "money" && (
                <div className="mt-4 grid gap-3.5 sm:grid-cols-2" role="tabpanel" aria-label="Money and homes">
                  {(() => {
                    const picked = local.bands.find((b) => b.band === band) ?? local.bands[3] ?? local.bands[0];
                    return (
                      <div className="flex flex-col justify-between rounded-[var(--r-s)] border border-[var(--rule)] bg-[var(--paper)] p-4.5">
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="ui text-[13px] font-[650] uppercase tracking-[0.04em] text-[var(--muted)]">
                              Council tax + water (2026/27)
                            </span>
                            <span className="ui text-[12.5px] font-[600] text-[var(--muted)]">
                              Pick your band
                            </span>
                          </div>
                          <div
                            role="group"
                            aria-label="Pick your council tax band"
                            className="mt-2.5 flex flex-wrap gap-1"
                          >
                            {local.bands.map((item) => {
                              const selected = item.band === band;
                              return (
                                <button
                                  key={item.band}
                                  type="button"
                                  aria-pressed={selected}
                                  onClick={() => setBand(item.band)}
                                  className={`ui h-8 min-w-8 cursor-pointer rounded-[8px] border px-2 text-[14px] font-[650] transition-colors ${
                                    selected
                                      ? "border-[var(--action)] bg-[var(--action)] text-[var(--action-ink)]"
                                      : "border-[var(--rule-strong)] bg-[var(--surface)] text-[var(--ink-2)] hover:border-[var(--brand)] hover:text-[var(--ink)]"
                                  }`}
                                >
                                  {item.band}
                                </button>
                              );
                            })}
                          </div>
                          {picked && (
                            <>
                              <p className="display-stat mt-3 text-[32px] leading-none text-[var(--ink)] tnum">
                                £{picked.total.toLocaleString("en-GB")}
                                <span className="ml-1 text-[16px] font-[550] text-[var(--ink-2)]">/ yr</span>
                              </p>
                              <p className="mt-2 text-[15px] leading-[1.48] text-[var(--ink-2)]">
                                Band {picked.band}: £{picked.tax.toLocaleString("en-GB")} council tax plus £{picked.water} water
                                (council tax rose {local.bandDRisePct}% this year).
                              </p>
                            </>
                          )}
                        </div>
                        <Link
                          href={councilTaxPath(lookup.council.slug)}
                          className="cta-link mt-3.5"
                        >
                          Check your band and discounts <span aria-hidden="true">→</span>
                        </Link>
                      </div>
                    );
                  })()}
                  <StatCard
                    eyebrow="Average house price"
                    value={`£${local.homePrice.toLocaleString("en-GB")}`}
                    body={`Average home sold in ${lookup.council.name} (UK House Price Index, Oct 2026).`}
                    href="/house-purchase-costs-scotland"
                    linkLabel="See buying costs and tax"
                  />
                  <StatCard
                    eyebrow="Average private rent"
                    value={`£${local.monthlyRent.toLocaleString("en-GB")}`}
                    unit="/ mo"
                    body={`Typical monthly private rent in this area. Scotland average is £${local.scotlandMonthlyRent.toLocaleString("en-GB")}/mo.`}
                    href={`/compare-areas?a=${lookup.council.slug}`}
                    linkLabel="Compare local housing costs"
                  />
                  {local.weeklyPay !== null && (
                    <StatCard
                      eyebrow="Typical full-time pay"
                      value={`£${local.weeklyPay.toLocaleString("en-GB")}`}
                      unit="/ wk"
                      body={`About £${(Math.round((local.weeklyPay * 52) / 100) * 100).toLocaleString("en-GB")} a year before tax. Scotland median is £${local.scotlandWeeklyPay}/wk.`}
                      href="/take-home-pay-calculator-scotland"
                      linkLabel="Work out take-home pay"
                    />
                  )}
                </div>
              )}

              {tab === "nhs" && (
                <div className="mt-4" role="tabpanel" aria-label="NHS and health">
                  <p className="ui mb-3 text-[15px] text-[var(--ink-2)]">
                    Figures for <strong className="text-[var(--ink)]">{local.nhsBoardName}</strong> (Public Health Scotland).
                  </p>
                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <StatCard
                      eyebrow="A&E seen within 4 hours"
                      value={`${local.nhsAe4hPct.toFixed(1)}%`}
                      body={`The national standard is 95%. ${local.nhsAeOver12h.toLocaleString("en-GB")} visits lasted over 12 hours in the past year.`}
                      href="/nhs-scotland-waiting-times"
                      linkLabel="See NHS waiting times"
                    />
                    <StatCard
                      eyebrow="Waiting for hospital care"
                      value={local.nhsTotalWaiting.toLocaleString("en-GB")}
                      body={`Ongoing inpatient and outpatient waits. ${local.nhsOver52w.toLocaleString("en-GB")} have already lasted more than a year.`}
                      href="/nhs-scotland-waiting-times"
                      linkLabel="Full health board breakdown"
                    />
                    {local.nhsCancer62Pct !== null ? (
                      <StatCard
                        eyebrow="Cancer 62-day standard"
                        value={`${local.nhsCancer62Pct.toFixed(1)}%`}
                        body="Share of eligible patients starting treatment within 62 days of urgent referral (target 95%)."
                        href="/nhs-patient-rights-scotland"
                        linkLabel="Know your NHS rights"
                      />
                    ) : (
                      <StatCard
                        eyebrow="Cancelled planned ops"
                        value={local.nhsCancelledOps.toLocaleString("en-GB")}
                        body="Planned hospital operations cancelled in the past 12 months across this health board."
                        href="/nhs-patient-rights-scotland"
                        linkLabel="Know your NHS rights"
                      />
                    )}
                    <StatCard
                      eyebrow="Delayed hospital beds"
                      value={local.nhsDelayedBedsDaily.toLocaleString("en-GB")}
                      unit="beds / day"
                      body="Hospital beds occupied each day by patients medically ready to leave who are waiting on care."
                      href="/nhs-scotland-waiting-times"
                      linkLabel="See hospital pressures"
                    />
                  </div>
                </div>
              )}

              {tab === "council" && (
                <div className="mt-4 grid gap-3.5 sm:grid-cols-2" role="tabpanel" aria-label="Council, crime and schools">
                  <StatCard
                    eyebrow="Council ranking"
                    value={`#${local.councilRank}`}
                    unit="of 32"
                    body={`Overall rank across services, finances and value for money. Resident verdict #${local.residentRank}.${
                      local.budgetGapM !== undefined
                        ? ` 2026/27 budget ${local.budgetGapM > 0 ? "shortfall" : "surplus"}: £${Math.abs(local.budgetGapM)}m.`
                        : ""
                    }`}
                    href="/best-council-in-scotland"
                    linkLabel="See all 32 councils"
                  />
                  <StatCard
                    eyebrow="Child poverty"
                    value={`${local.childPovertyPct}%`}
                    body={`${local.childPovertyCount.toLocaleString("en-GB")} children after housing costs, compared with ${local.scotlandPct}% across Scotland.`}
                    href={`/areas/${lookup.council.slug}`}
                    linkLabel="See full area profile"
                  />
                  <StatCard
                    eyebrow="Crisis Grant approvals"
                    value={`${local.crisisRate}%`}
                    body={`Average emergency award is £${local.crisisAward}. Ranked #${local.crisisRank} of 32 Scottish councils.`}
                    href="/crisis-grant-scotland"
                    linkLabel="How to apply for a grant"
                  />
                  <StatCard
                    eyebrow="Crime & school leavers"
                    value={local.crimePer10k.toLocaleString("en-GB")}
                    unit="crimes / 10k"
                    body={`Recorded crimes per 10,000 people (Scotland ${local.scotlandCrimePer10k}). ${local.leaversPositivePct}% of school leavers go into work, study or training.`}
                    href={`/compare-areas?a=${lookup.council.slug}`}
                    linkLabel={`Compare ${lookup.council.name}`}
                  />
                </div>
              )}

              {/* Area comparison tool spotlight */}
              <div className="mt-5 rounded-[var(--r-s)] border border-[var(--rule-strong)] bg-[var(--surface-2)] p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <p className="kicker text-[var(--brand)]">Area comparison tool</p>
                    <h3 className="mt-1 text-[18px] font-[700] leading-snug text-[var(--ink)]">
                      Compare {lookup.council.name} side by side with anywhere in Scotland
                    </h3>
                    <p className="mt-1 text-[15px] leading-[1.45] text-[var(--ink-2)]">
                      See 28 official measures side by side: pay, house prices, rent, crime, life expectancy, schools, roads and council costs.
                    </p>
                  </div>
                  <Link
                    href={`/compare-areas?a=${lookup.council.slug}`}
                    className="btn btn-primary shrink-0 !min-h-10 !px-4 !py-2 !text-[15px]"
                  >
                    Open area checker <span aria-hidden="true">→</span>
                  </Link>
                </div>
                <div className="mt-3.5 flex flex-wrap items-center gap-2 border-t border-[var(--rule)] pt-3.5">
                  <span className="ui text-[14px] font-[600] text-[var(--muted)]">Quick compare:</span>
                  {comparePeers(lookup.council.slug).map((peer) => (
                    <Link
                      key={peer.slug}
                      href={comparePairHref(lookup.council.slug, peer.slug)}
                      className="ui inline-flex min-h-9 items-center rounded-full border border-[var(--rule-strong)] bg-[var(--surface)] px-3 py-1 text-[14.5px] font-[600] text-[var(--ink)] no-underline transition-colors hover:border-[var(--brand)] hover:text-[var(--brand)]"
                    >
                      vs {peer.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Everyday local tools: compact bin check beside the 5 printable guides for this council. */}
          <div className="mt-7 grid gap-5 border-t border-[var(--rule)] pt-7 lg:grid-cols-2 lg:items-stretch">
            <div className="min-w-0 rounded-[var(--r-s)] border border-[var(--rule)] bg-[var(--paper)] p-5">
              <HomeBins key={lookup.postcode} slug={lookup.council.slug} postcode={lookup.postcode} />
            </div>

            <div className="flex min-w-0 flex-col justify-between rounded-[var(--r-s)] border border-[var(--rule)] bg-[var(--paper)] p-5">
              <div>
                <p className="kicker text-[var(--brand)]">Free to print and share</p>
                <h3 className="mt-1.5 text-[20px] font-[700] leading-snug text-[var(--ink)]">
                  Printable guides for {lookup.council.name}
                </h3>
                <p className="mt-2 text-[15px] leading-[1.5] text-[var(--ink-2)]">
                  Five ready made one page PDFs and phone images for fridges, noticeboards and group chats.
                  Organisations can add their own logo, details and QR code in seconds.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {[
                    { key: "home", label: "Home fridge sheet" },
                    { key: "family", label: "2027 school dates" },
                    { key: "work", label: "2027 staff leave" },
                    { key: "housing", label: "Tenant guide" },
                    { key: "charity", label: "Free local advice" },
                  ].map((item) => (
                    <Link
                      key={item.key}
                      href={`/local-guides?council=${lookup.council.slug}&for=${item.key}`}
                      className="ui inline-flex min-h-10 items-center rounded-full border border-[var(--rule-strong)] bg-[var(--surface)] px-3.5 py-1.5 text-[14.5px] font-[600] text-[var(--ink)] no-underline transition-colors hover:border-[var(--brand)] hover:text-[var(--brand)]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--rule)] pt-4">
                <span className="ui text-[14px] text-[var(--muted)]">PDF or WhatsApp image · No email needed</span>
                <Link
                  href={`/local-guides?council=${lookup.council.slug}`}
                  className="btn btn-primary !min-h-10 !px-4 !py-2 !text-[15px]"
                >
                  Open guide builder <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-7 grid gap-x-7 gap-y-7 border-t border-[var(--rule)] pt-7 lg:grid-cols-2">
            <div className="min-w-0">
              <h3 className="ui mb-3 text-[16px] font-[650] text-[var(--ink)]">Who represents you</h3>
              <ul className="grid gap-2" data-testid="local-representatives">
                <RepLine label="Your MP at Westminster" representative={lookup.mp} area={lookup.mp.constituency} />
                {lookup.constituencyMsp ? (
                  <RepLine
                    label="Your constituency MSP at Holyrood"
                    representative={lookup.constituencyMsp}
                    area={lookup.holyrood.constituency ?? lookup.constituencyMsp.constituency}
                  />
                ) : (
                  <li className="rounded-[var(--r-s)] border border-[var(--rule)] bg-[var(--paper)] p-3.5 text-[15.5px] leading-[1.5] text-[var(--ink-2)]">
                    {lookup.mspUnavailable ?? "Your MSP details could not be read just now."}
                  </li>
                )}
              </ul>

              {lookup.regionalMsps.length > 0 && (
                <details className="mt-3 rounded-[var(--r-s)] border border-[var(--rule)] bg-[var(--paper)]">
                  <summary className="ui cursor-pointer px-4 py-3 text-[15px] font-[580] text-[var(--ink)]">
                    You also have {lookup.regionalMsps.length} regional MSPs
                    {lookup.holyrood.region ? ` for ${lookup.holyrood.region}` : ""}
                  </summary>
                  <ul className="grid gap-1.5 border-t border-[var(--rule)] px-4 py-3">
                    {lookup.regionalMsps.map((msp) => (
                      <li key={`${msp.name}-${msp.party}`} className="text-[15px] leading-[1.45]">
                        <Link href={representativePagePath(msp)}>{msp.name}</Link>
                        <span className="text-[var(--ink-2)]"> · {msp.party}</span>
                      </li>
                    ))}
                  </ul>
                </details>
              )}

              <p className="mt-4 text-[15px] leading-[1.55] text-[var(--ink-2)]">
                Of the {split.total} things people most often want changed, {split.uk} are decided at Westminster,{" "}
                {split.scotland} at Holyrood and {split.council} by your council.{" "}
                <Link href="/who-decides">See which is which</Link>.
              </p>
            </div>

            <div className="min-w-0">
              <h3 className="ui mb-3 text-[16px] font-[650] text-[var(--ink)]">Go deeper in {lookup.council.name}</h3>
              {local?.budgetGapM !== undefined && (
                <div className="mb-3 rounded-[var(--r-s)] border border-[var(--rule)] bg-[var(--paper)] px-4 py-3">
                  <span className="ui text-[13px] font-[650] uppercase tracking-[0.04em] text-[var(--muted)]">
                    2026/27 council budget
                  </span>
                  <p className="mt-1 text-[15px] leading-[1.45] text-[var(--ink-2)]">
                    <strong className="text-[var(--ink)] tnum">
                      £{Math.abs(local.budgetGapM).toLocaleString("en-GB")}m
                    </strong>{" "}
                    {local.budgetGapM > 0
                      ? "shortfall reported before setting this year’s budget (Audit Scotland)."
                      : "surplus reported before setting this year’s budget (Audit Scotland)."}
                  </p>
                </div>
              )}
              <ul className="grid gap-1.5 sm:grid-cols-2 lg:grid-cols-1">
                {[
                  ...localAreaLinks(lookup),
                  {
                    href: `/compare-areas?a=${lookup.council.slug}`,
                    label: `Compare ${lookup.council.name} with anywhere`,
                    blurb: "Pay, homes, crime, health and schools, side by side with any other area.",
                  },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group flex min-h-[48px] h-full items-center justify-between gap-3 rounded-[var(--r-s)] border border-[var(--rule)] bg-[var(--paper)] px-4 py-2.5 no-underline transition-colors hover:border-[var(--brand)]"
                    >
                      <span className="ui block text-[15px] font-[600] leading-[1.35] text-[var(--ink)]">
                        {link.label}
                      </span>
                      <span className="sr-only">{link.blurb}</span>
                      <span aria-hidden="true" className="shrink-0 text-[var(--brand)]">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Only now, and only if they want it. */}
          <div className="mt-8 rounded-[var(--r-s)] border border-[var(--action)] bg-[var(--action-tint)] p-4 sm:flex sm:items-center sm:justify-between sm:gap-5 sm:p-5">
            <p className="text-[15.5px] leading-[1.5] text-[var(--ink-2)]">
              <strong className="text-[var(--ink)]">Want something changed?</strong> We can put your area&rsquo;s figures
              into an email to the right person. You read it before anything is sent.
            </p>
            <button
              type="button"
              onClick={openLetterBuilder}
              data-testid="write-email"
              className="btn btn-primary mt-3 w-full shrink-0 justify-center sm:mt-0 sm:w-auto"
            >
              Write the emails
            </button>
          </div>

          <WinterDigest
            title=""
            path={`/areas/${lookup.council.slug}`}
            result
            variant="inline"
            compact
            anchorId={false}
            placementOverride="home_postcode"
            heading={`Want free weekly updates on ${lookup.council.name}, bills and benefits?`}
          />

          <p className="ui mt-4 text-[15px] leading-[1.5] text-[var(--muted)]">
            Representatives from {lookup.holyrood.source.name}
            {lookup.holyrood.source.checkedAt
              ? `, checked ${new Date(lookup.holyrood.source.checkedAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}`
              : ""}
            . Your postcode was not saved.
          </p>
        </div>
      </div>
    </section>
  );

  return (
    <div className="w-full">
      <form onSubmit={submit} className="grid gap-2.5 sm:grid-cols-[minmax(0,1fr)_auto]">
        <label className="sr-only" htmlFor={inputId}>
          Your Scottish postcode
        </label>
        {/*
          No name attribute, on purpose. If the form is sent before the page's
          script has loaded, the browser submits it the old way and would put
          a named field in the address bar (/?postcode=G12+8QQ), where it ends
          up in browser history and analytics. Unnamed, nothing is sent.
        */}
        <input
          id={inputId}
          type="text"
          value={postcode}
          onChange={(event) => {
            setPostcode(event.target.value.toUpperCase());
            if (lookup) setLookup(null);
            if (state === "error") setState("idle");
          }}
          placeholder="Your postcode, e.g. G12 8QQ"
          data-clarity-mask="true"
          autoComplete="postal-code"
          inputMode="text"
          required
          className="ui min-h-[52px] w-full rounded-[var(--r-s)] bg-[var(--surface)] border border-[var(--rule-strong)] px-4 py-3 text-[16px] font-[500] text-[var(--ink)] placeholder:font-normal placeholder:text-[var(--muted)] focus:border-[var(--brand)] outline-none transition-colors"
        />
        {/*
          "Check my area", not "Find my MP and MSP". The button now names what
          pressing it produces. Readers who want the email tool directly have
          the header CTA, which still says exactly that.
        */}
        <button
          type="submit"
          disabled={state === "loading"}
          className="btn btn-primary min-h-[52px] w-full sm:w-auto justify-center whitespace-nowrap disabled:cursor-wait disabled:opacity-70"
        >
          {state === "loading" ? "Looking it up…" : "Check my area"}
          <span aria-hidden="true">→</span>
        </button>
      </form>

      <p className="mt-3 text-[14px] text-[var(--ink-2)] leading-[1.5]">
        Free and instant. We never save your postcode or send anything unless you ask.
      </p>

      <div aria-live="polite">
        {state === "error" && (
          <p role="alert" className="ui mt-4 text-[16px] font-[540] text-[var(--bad-text)]">
            {error}
          </p>
        )}

        {lookup && slot && (
          <p className="ui mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 rounded-[var(--r-s)] bg-[var(--surface-2)] px-4 py-3 text-[15.5px] text-[var(--ink)]">
            <span aria-hidden="true" className="text-[var(--good-text)]">✓</span>
            <span>
              <strong className="font-[650]">{lookup.council.name}</strong>. Your area is below.
            </span>
            <a href={`#${RESULT_ID}`} className="font-[600]">
              See it <span aria-hidden="true">↓</span>
            </a>
          </p>
        )}
        {lookup && !slot && panel}
      </div>
      {lookup && slot && createPortal(panel, slot)}
    </div>
  );
}

/** The slot the homepage renders just below the hero, and the result's own id. */
export const RESULT_SLOT_ID = "local-result-slot";
const RESULT_ID = "local-result";

const COMPARE_LABELS: Record<string, string> = {
  "glasgow-city": "Glasgow",
  "city-of-edinburgh": "Edinburgh",
  fife: "Fife",
  "aberdeen-city": "Aberdeen",
  aberdeenshire: "Aberdeenshire",
  "dundee-city": "Dundee",
  angus: "Angus",
  "north-ayrshire": "North Ayrshire",
  "south-ayrshire": "South Ayrshire",
  "east-ayrshire": "East Ayrshire",
  "north-lanarkshire": "North Lanarkshire",
  "south-lanarkshire": "South Lanarkshire",
  renfrewshire: "Renfrewshire",
  inverclyde: "Inverclyde",
  "east-dunbartonshire": "East Dunbartonshire",
  "west-dunbartonshire": "West Dunbartonshire",
  "east-renfrewshire": "East Renfrewshire",
  "east-lothian": "East Lothian",
  midlothian: "Midlothian",
  "west-lothian": "West Lothian",
  stirling: "Stirling",
  falkirk: "Falkirk",
  highland: "Highland",
  "perth-and-kinross": "Perth and Kinross",
};

const PEER_GROUPS: Record<string, string[]> = {
  "north-ayrshire": ["south-ayrshire", "east-ayrshire", "glasgow-city", "city-of-edinburgh"],
  "south-ayrshire": ["north-ayrshire", "east-ayrshire", "glasgow-city", "city-of-edinburgh"],
  "east-ayrshire": ["north-ayrshire", "south-ayrshire", "south-lanarkshire", "glasgow-city"],
  "glasgow-city": ["city-of-edinburgh", "renfrewshire", "north-lanarkshire", "east-dunbartonshire"],
  "city-of-edinburgh": ["fife", "east-lothian", "midlothian", "glasgow-city"],
  fife: ["city-of-edinburgh", "dundee-city", "perth-and-kinross", "stirling"],
  "aberdeen-city": ["aberdeenshire", "dundee-city", "city-of-edinburgh", "glasgow-city"],
  aberdeenshire: ["aberdeen-city", "highland", "angus", "perth-and-kinross"],
  "dundee-city": ["angus", "fife", "perth-and-kinross", "aberdeen-city"],
  "east-lothian": ["city-of-edinburgh", "midlothian", "fife", "west-lothian"],
  midlothian: ["city-of-edinburgh", "east-lothian", "west-lothian", "fife"],
  "west-lothian": ["city-of-edinburgh", "falkirk", "north-lanarkshire", "midlothian"],
  renfrewshire: ["glasgow-city", "inverclyde", "east-renfrewshire", "west-dunbartonshire"],
  inverclyde: ["renfrewshire", "north-ayrshire", "west-dunbartonshire", "glasgow-city"],
  "east-renfrewshire": ["glasgow-city", "renfrewshire", "south-lanarkshire", "east-dunbartonshire"],
  "east-dunbartonshire": ["glasgow-city", "west-dunbartonshire", "stirling", "east-renfrewshire"],
  "west-dunbartonshire": ["glasgow-city", "east-dunbartonshire", "renfrewshire", "inverclyde"],
  "north-lanarkshire": ["south-lanarkshire", "glasgow-city", "falkirk", "west-lothian"],
  "south-lanarkshire": ["north-lanarkshire", "glasgow-city", "east-ayrshire", "east-renfrewshire"],
  stirling: ["falkirk", "perth-and-kinross", "fife", "city-of-edinburgh"],
  falkirk: ["stirling", "west-lothian", "fife", "north-lanarkshire"],
};

function comparePeers(slug: string) {
  const fallback = ["glasgow-city", "city-of-edinburgh", "fife", "aberdeen-city", "highland"];
  const list = (PEER_GROUPS[slug] ?? fallback).filter((id) => id !== slug).slice(0, 4);
  return list.map((id) => ({ slug: id, name: COMPARE_LABELS[id] ?? id }));
}

function comparePairHref(a: string, b: string) {
  if ([a, b].sort().join() === "city-of-edinburgh,glasgow-city") return "/glasgow-vs-edinburgh";
  return `/compare-areas?a=${a}&b=${b}`;
}

function StatCard({
  eyebrow,
  value,
  unit,
  body,
  href,
  linkLabel,
}: {
  eyebrow: string;
  value: string;
  unit?: string;
  body: string;
  href: string;
  linkLabel: string;
}) {
  return (
    <Link
      href={href}
      className="group flex flex-col justify-between rounded-[var(--r-s)] border border-[var(--rule)] bg-[var(--paper)] p-4.5 no-underline transition-colors hover:border-[var(--brand)]"
    >
      <div>
        <span className="ui text-[13px] font-[650] uppercase tracking-[0.04em] text-[var(--muted)]">
          {eyebrow}
        </span>
        <p className="display-stat mt-1.5 text-[32px] leading-none text-[var(--ink)] tnum">
          {value}
          {unit && <span className="ml-1 text-[16px] font-[550] text-[var(--ink-2)]">{unit}</span>}
        </p>
        <p className="mt-2 text-[15px] leading-[1.48] text-[var(--ink-2)]">{body}</p>
      </div>
      <span className="ui mt-3.5 inline-flex items-center gap-1 text-[14.5px] font-[620] text-[var(--action-text)] group-hover:underline">
        {linkLabel} <span aria-hidden="true">→</span>
      </span>
    </Link>
  );
}

function RepLine({
  label,
  representative,
  area,
}: {
  label: string;
  representative: Representative;
  area: string | null;
}) {
  return (
    <li className="rounded-[var(--r-s)] border border-[var(--rule)] bg-[var(--paper)] p-3.5">
      <p className="ui text-[15px] font-[580] text-[var(--brand)]">{label}</p>
      <p className="mt-1 text-[16px] leading-[1.4]">
        <Link href={representativePagePath(representative)} className="font-[600]">
          {representative.name}
        </Link>
        <span className="text-[var(--ink-2)]"> · {representative.party}</span>
      </p>
      {area && <p className="text-[14.5px] leading-[1.4] text-[var(--ink-2)]">{area}</p>}
    </li>
  );
}
