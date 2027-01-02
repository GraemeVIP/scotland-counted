"use client";

import { createContext, useContext, useEffect, useId, useRef, useState } from "react";
import Link from "@/components/IntentLink";
import { winterSignupData } from "@/lib/winterSignup";
import { trackEvent } from "@/lib/analytics";
import { site } from "@/lib/site";
import { countHook, topics } from "@/lib/countTopics";

// Remember a successful sign up while navigating, without storing the address.
export const CountSession = createContext<{ registered: boolean; markRegistered: () => void } | null>(null);

export type CountVariant = "featured" | "inline" | "sidebar";

export default function WinterDigest({
  title,
  path,
  result = false,
  compact = false,
  variant,
  heading,
  anchorId = "the-count",
  placementOverride,
  afterDownload = false,
  onDismiss,
  onRegistered,
}: {
  title: string;
  path: string;
  result?: boolean;
  compact?: boolean;
  variant?: CountVariant;
  heading?: string;
  anchorId?: string | false;
  placementOverride?: string;
  afterDownload?: boolean;
  onDismiss?: () => void;
  onRegistered?: () => void;
}) {
  const session = useContext(CountSession);
  const panel = useRef<HTMLElement>(null);
  const uid = useId();
  const headingId = `${uid}-heading`;
  const inputId = `${uid}-email`;
  const resolvedVariant: CountVariant = variant ?? (result ? "inline" : "featured");
  const placement =
    placementOverride ??
    (afterDownload
      ? "guide_download"
      : resolvedVariant === "sidebar"
        ? "sidebar"
        : result
          ? "result"
          : title
            ? "article"
            : path === "/"
              ? "home"
              : path === "/the-count"
                ? "dedicated"
                : "footer");
  const [visible, setVisible] = useState(false);
  const [state, setState] = useState<"idle" | "pending" | "sent" | "error" | "preview" | "check">("idle");
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    const element = panel.current;
    if (!element) return;
    let seen = false;
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
      if (seen || !entry.isIntersecting) return;
      seen = true;
      trackEvent("count_invitation_view", { placement });
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
    };
  }, [placement, afterDownload]);

  useEffect(() => {
    if (!visible || afterDownload) return;
    const controller = new AbortController();
    async function refresh() {
      if (document.hidden) return;
      try {
        const res = await fetch("/api/count-interest", { signal: controller.signal });
        if (res.ok) {
          const payload = await res.json();
          if (Number.isSafeInteger(payload.count)) setCount(payload.count);
        }
      } catch {
        /* Keep the last known total if offline. */
      }
    }
    void refresh();
    const timer = setInterval(refresh, 60000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      controller.abort();
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [visible, afterDownload]);

  async function request(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "pending") return;
    const form = new FormData(event.currentTarget);
    const data = winterSignupData(form, title, title ? site.url + path : "", afterDownload);
    if (!data) {
      setState("check");
      return;
    }
    if (window.location.origin !== site.url) {
      setState("preview");
      return;
    }
    setState("pending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      if (response.ok && (await response.json()).success === true) {
        setState("sent");
        session?.markRegistered();
        onRegistered?.();
        trackEvent("winter_email_request", { article_path: title ? path : "site", placement });
        // Delivery succeeded. A counter outage must never prompt a second email.
        void fetch("/api/count-interest", { method: "POST", body: String(data.get("email")), keepalive: true })
          .then((res) => (res.ok ? res.json() : null))
          .then((payload) => {
            if (Number.isSafeInteger(payload?.count)) setCount(payload.count);
          })
          .catch(() => {});
        return;
      }
    } catch {
      /* Show the same retry option for network and provider errors. */
    }
    setState("error");
  }

  const registered = state === "sent" || session?.registered;

  if (afterDownload) {
    const saved = state === "sent" || state === "preview";
    const picks = [topics[0], topics[1], topics[2], topics[4], topics[6]];
    const topicChip = (topic: string) => (
      <label
        key={topic}
        className="relative inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-[#b9cbe2] bg-white px-3 py-2 text-[15px] font-semibold text-[#183454] has-checked:border-[#0b54c1] has-checked:bg-[#e9f2ff] has-checked:text-[#073f9b] has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-[#bf6a00]"
      >
        <input type="checkbox" className="peer sr-only" name="topics" value={topic} />
        <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 shrink-0 peer-checked:hidden" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M8 2v12M2 8h12" />
        </svg>
        <svg aria-hidden="true" viewBox="0 0 16 16" className="hidden size-4 shrink-0 peer-checked:block" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="m2 8 4 4 8-8" />
        </svg>
        {topic}
      </label>
    );
    return (
      <div
        className="no-print fixed inset-0 z-[200] grid place-items-center bg-[#04112f]/60 p-3 backdrop-blur-[3px]"
        onClick={(e) => {
          if (e.target === e.currentTarget) onDismiss?.();
        }}
      >
        <section
          ref={panel}
          id="the-count-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="guide-invite"
          data-clarity-mask="true"
          className="relative max-h-[94dvh] w-full max-w-[590px] overflow-y-auto overscroll-contain rounded-3xl bg-white p-5 text-[16px] leading-snug text-[#112744] shadow-2xl sm:p-7"
        >
          <button
            type="button"
            aria-label="Close newsletter invitation"
            onClick={onDismiss}
            className="absolute top-3 right-3 inline-flex size-11 cursor-pointer items-center justify-center rounded-full bg-[#eef3fb] hover:bg-[#e0eaf8]"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" stroke="currentColor" strokeWidth="2">
              <path d="m6 6 12 12M6 18 18 6" />
            </svg>
          </button>
          <p className="flex items-center gap-2 pr-10 text-[15px] font-semibold text-[#00664f]">
            <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <path d="m7 12 3 3 7-7" />
            </svg>
            Your download has started
          </p>
          <h2 id="guide-invite" className="mt-3 text-[26px] font-bold leading-tight tracking-tight text-[#0a1d3b] sm:text-[30px]">
            {saved ? "You are on the list" : "Get The Count free each week"}
          </h2>
          {saved ? (
            <p role="status" className="mt-3 font-semibold">
              {state === "preview"
                ? "Preview mode does not send or save your address."
                : "Thanks. You are signed up for The Count weekly email. You can unsubscribe any time."}
            </p>
          ) : (
            <form onSubmit={request}>
              <p className="mt-2 text-[#364d69]">
                One short email a week on pay, bills, benefits and council changes in Scotland. Pick topics below if you want, or leave them blank for everything.
              </p>
              <fieldset disabled={state === "pending"} className="mt-4 min-w-0">
                <legend className="sr-only">Pick optional topics</legend>
                <div className="flex flex-wrap gap-2">{picks.map(topicChip)}</div>
                <details className="mt-1">
                  <summary className="cursor-pointer py-2 text-[15px] font-semibold text-[#074caa]">More topics</summary>
                  <div className="mb-2 flex flex-wrap gap-2">{topics.filter((t) => !picks.includes(t)).map(topicChip)}</div>
                </details>
                <label className="mt-1 block font-semibold">
                  Your email address
                  <input
                    type="email"
                    name="email"
                    required
                    maxLength={254}
                    autoComplete="email"
                    placeholder="you@example.com"
                    className="mt-1.5 block min-h-12 w-full rounded-lg border border-[#9aafca] bg-white px-3 text-[16px] font-normal text-[#092650] placeholder:text-[#556580]"
                  />
                </label>
                <input type="checkbox" name="botcheck" hidden aria-hidden="true" tabIndex={-1} />
              </fieldset>
              <p className="mt-3 text-[15px] leading-snug text-[#3c526b]">
                Free forever, no spam, unsubscribe any time.{" "}
                <Link href="/privacy#the-count-privacy" className="!text-[#0649ab] underline underline-offset-4">
                  Privacy
                </Link>
              </p>
              <div role="alert" className="mt-2 text-[15px] font-semibold text-[#9b2316]">
                {state === "check" && "Please enter a valid email address."}
                {state === "error" && "We could not save your sign up just now. Please try again."}
              </div>
              <button
                className="mt-2 min-h-12 w-full cursor-pointer rounded-xl bg-[#0b54c1] px-3 py-2 font-bold text-white hover:bg-[#053e94] disabled:opacity-70"
                disabled={state === "pending"}
                type="submit"
              >
                {state === "pending" ? "Signing you up…" : "Join The Count free"}
              </button>
            </form>
          )}
          <button
            type="button"
            className="mt-1 min-h-11 w-full cursor-pointer text-[15px] font-semibold text-[#294565] underline underline-offset-4"
            onClick={onDismiss}
          >
            {saved ? "Close" : "No thanks"}
          </button>
        </section>
      </div>
    );
  }

  // Only show the reader total once it passes 100 so early numbers never create reverse social proof.
  const badgeText =
    count !== null && count >= 100 ? `${count.toLocaleString("en-GB")} readers` : "Free weekly email";
  const headline = heading ?? countHook(path);

  if (resolvedVariant === "sidebar") {
    return (
      <section
        ref={panel}
        id={anchorId || undefined}
        data-placement={placement}
        aria-labelledby={headingId}
        data-clarity-mask="true"
        className="no-print mt-4 rounded-[var(--r-m)] bg-[#082459] p-4.5 text-white shadow-[0_14px_34px_-18px_rgba(4,17,47,0.55)]"
      >
        <p className="ui text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#ffda80]">
          The Count · {badgeText}
        </p>
        <h2 id={headingId} className="!mt-1.5 !mb-0 !text-[17px] !font-[650] !leading-[1.3] !tracking-[-0.015em] text-white">
          {registered ? "You are signed up." : "Get Scotland’s key changes in one short email"}
        </h2>
        <p className="mt-2 text-[14px] leading-[1.45] text-[#d6e4ff]">
          {registered
            ? "Look out for The Count in your inbox. Unsubscribe any time."
            : "Pay, benefits, bills and council spending, checked against official records."}
        </p>
        {!registered && (
          <form onSubmit={request} className="mt-3.5 grid gap-2">
            <fieldset disabled={state === "pending"} className="grid gap-2 min-w-0">
              <label className="sr-only" htmlFor={inputId}>
                Your email address
              </label>
              <input
                id={inputId}
                type="email"
                name="email"
                required
                autoComplete="email"
                maxLength={254}
                placeholder="you@example.com"
                className="min-h-10 w-full rounded-lg border border-white/25 bg-white px-3 text-[15px] text-[#082459] placeholder:text-[#526581] focus:border-[#ffda80] focus:outline-none"
              />
              <input type="checkbox" name="botcheck" hidden aria-hidden="true" tabIndex={-1} />
              <button
                className="min-h-10 w-full cursor-pointer rounded-lg bg-[#ffda80] px-3 py-2 text-[15px] font-[700] text-[#061d46] transition-colors hover:bg-[#ffe6ac] disabled:opacity-60"
                type="submit"
                disabled={state === "pending"}
              >
                {state === "pending" ? "Signing up…" : "Join The Count free"}
              </button>
            </fieldset>
            <p className="text-[12.5px] leading-snug text-[#c6d6f3]">
              Free, no spam, unsubscribe any time.{" "}
              <Link className="!text-[#ffda80] underline underline-offset-2" href="/the-count">
                See what you get
              </Link>
            </p>
          </form>
        )}
        {(state === "check" || state === "preview" || state === "error") && (
          <div role="status" className="mt-2 text-[13px] font-medium text-[#ffda80]">
            {state === "check" && <p>Please enter a valid email address.</p>}
            {state === "preview" && <p>Preview mode does not send or save your address.</p>}
            {state === "error" && <p>Could not save your sign up. Please try again.</p>}
          </div>
        )}
      </section>
    );
  }

  const featured = resolvedVariant === "featured";

  return (
    <section
      ref={panel}
      id={anchorId || undefined}
      data-placement={placement}
      aria-labelledby={headingId}
      data-clarity-mask="true"
      className={
        featured
          ? "@container no-print my-6 min-w-0 scroll-mt-28 rounded-[var(--r-m)] bg-[#082459] px-5 py-6 text-white shadow-[0_18px_42px_-24px_rgba(4,17,47,0.6)] sm:px-7 sm:py-7"
          : "@container no-print my-5 min-w-0 scroll-mt-28 rounded-[var(--r-m)] border-2 border-[var(--brand)] bg-[var(--action-tint)] px-4 py-5 text-[var(--ink)] sm:px-6 sm:py-5"
      }
    >
      <div className="flex flex-col gap-4 @3xl:flex-row @3xl:items-center @3xl:justify-between @3xl:gap-7">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span
              className={
                featured
                  ? "ui inline-flex items-center rounded-full bg-[#ffda80]/18 px-2.5 py-0.5 text-[12px] font-bold uppercase tracking-[0.1em] text-[#ffda80]"
                  : "ui inline-flex items-center rounded-full bg-[var(--brand)] px-2.5 py-0.5 text-[12px] font-bold uppercase tracking-[0.1em] text-white"
              }
            >
              The Count
            </span>
            <span className={featured ? "ui text-[13.5px] font-semibold text-[#c6d6f3]" : "ui text-[13.5px] font-semibold text-[var(--action-text)]"}>
              {badgeText}
            </span>
          </div>
          <h2
            id={headingId}
            className={
              featured
                ? "!mt-2.5 !mb-0 scroll-mt-32 !text-[clamp(20px,2.2vw,26px)] !font-[650] !leading-[1.2] !tracking-[-0.02em] text-white"
                : "!mt-2 !mb-0 scroll-mt-32 !text-[clamp(18px,1.9vw,22px)] !font-[650] !leading-[1.25] !tracking-[-0.015em] text-[var(--ink)]"
            }
          >
            {registered ? "You are signed up for The Count." : headline}
          </h2>
          {!compact && (
            <p className={featured ? "mt-2 max-w-[58ch] text-[15.5px] leading-[1.5] text-[#d6e4ff]" : "mt-1.5 max-w-[58ch] text-[15px] leading-[1.5] text-[var(--ink-2)]"}>
              {registered
                ? "Look out for our weekly Scottish update in your inbox. You can unsubscribe any time."
                : "One short email a week on pay, bills, benefits and council decisions in Scotland. Free, no ads, unsubscribe any time."}
            </p>
          )}
        </div>

        {!registered && (
          <form onSubmit={request} className="min-w-0 shrink-0 @3xl:w-[410px]">
            <fieldset disabled={state === "pending"} className="min-w-0">
              <div className="flex flex-col gap-2.5 @sm:flex-row @sm:items-stretch">
                <label className="sr-only" htmlFor={inputId}>
                  Your email address
                </label>
                <input
                  id={inputId}
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  maxLength={254}
                  placeholder="Enter your email"
                  className={
                    featured
                      ? "min-h-12 min-w-0 flex-1 rounded-xl border border-white/25 bg-white px-3.5 text-[16px] text-[#082459] placeholder:text-[#526581] focus:border-[#ffda80] focus:outline-none"
                      : "min-h-12 min-w-0 flex-1 rounded-xl border border-[var(--rule-strong)] bg-[var(--surface)] px-3.5 text-[16px] text-[var(--ink)] placeholder:text-[var(--muted)] focus:border-[var(--brand)] focus:outline-none"
                  }
                />
                <button
                  className={
                    featured
                      ? "min-h-12 shrink-0 cursor-pointer rounded-xl bg-[#ffda80] px-5 py-2.5 text-[15.5px] font-[700] text-[#061d46] transition-colors hover:bg-[#ffe6ac] disabled:opacity-60"
                      : "min-h-12 shrink-0 cursor-pointer rounded-xl bg-[var(--action)] px-5 py-2.5 text-[15.5px] font-[650] text-white transition-colors hover:bg-[var(--action-hover)] disabled:opacity-60"
                  }
                  type="submit"
                  disabled={state === "pending"}
                >
                  {state === "pending" ? "Signing up…" : "Join The Count"}
                </button>
              </div>
              <input type="checkbox" name="botcheck" hidden aria-hidden="true" tabIndex={-1} />
              <div
                className={
                  featured
                    ? "mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13.5px] text-[#c6d6f3]"
                    : "mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13.5px] text-[var(--ink-2)]"
                }
              >
                <details className="w-full">
                  <summary
                    className={
                      featured
                        ? "inline-flex cursor-pointer list-none items-center gap-1 font-medium text-[#ffda80] hover:underline underline-offset-4"
                        : "inline-flex cursor-pointer list-none items-center gap-1 font-medium text-[var(--action-text)] hover:underline underline-offset-4"
                    }
                  >
                    <span>Pick topics (optional)</span>
                    <span aria-hidden="true">▾</span>
                  </summary>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {topics.map((topic) => (
                      <label
                        key={topic}
                        className={
                          featured
                            ? "inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-2.5 py-1 text-[13px] text-white has-checked:border-[#ffda80] has-checked:bg-[#ffda80] has-checked:text-[#061d46]"
                            : "inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--rule)] bg-[var(--surface)] px-2.5 py-1 text-[13px] text-[var(--ink)] has-checked:border-[var(--brand)] has-checked:text-[var(--brand)]"
                        }
                      >
                        <input type="checkbox" className="size-3.5 accent-[var(--brand)]" name="topics" value={topic} />
                        {topic}
                      </label>
                    ))}
                  </div>
                </details>
                <span>
                  Free weekly email, no spam.{" "}
                  <Link
                    className={featured ? "!text-white underline underline-offset-2 hover:!text-[#ffda80]" : "underline underline-offset-2 hover:text-[var(--ink)]"}
                    href="/the-count"
                  >
                    What you get
                  </Link>
                  {" · "}
                  <Link
                    className={featured ? "!text-white underline underline-offset-2 hover:!text-[#ffda80]" : "underline underline-offset-2 hover:text-[var(--ink)]"}
                    href="/privacy#the-count-privacy"
                  >
                    Privacy
                  </Link>
                </span>
              </div>
            </fieldset>
          </form>
        )}
      </div>

      {(state === "check" || registered || state === "preview" || state === "error") && (
        <div role="status" className={featured ? "mt-3 text-[14.5px] font-medium text-[#ffda80]" : "mt-2.5 text-[14.5px] font-medium text-[var(--action-text)]"}>
          {state === "check" && <p>Please enter a valid email address.</p>}
          {registered && compact && <p>Look out for The Count in your inbox. You can unsubscribe any time.</p>}
          {state === "preview" && <p>Preview mode does not send or save your address.</p>}
          {state === "error" && <p>We could not save your sign up just now. Please try again later.</p>}
        </div>
      )}
    </section>
  );
}
