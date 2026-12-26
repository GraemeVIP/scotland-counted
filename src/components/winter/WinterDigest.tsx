"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import Link from "@/components/IntentLink";
import dynamic from "next/dynamic";
import { winterSignupData } from "@/lib/winterSignup";
import { trackEvent } from "@/lib/analytics";
import { site } from "@/lib/site";
import { countHook, topics } from "@/lib/countTopics";

// Remember a successful request while navigating, without storing the address.
export const CountSession = createContext<{ registered: boolean; markRegistered: () => void } | null>(null);

const HCaptcha = dynamic(() => import("@hcaptcha/react-hcaptcha"), { ssr: false });
export default function WinterDigest({
  title,
  path,
  result = false,
  compact = false,
  afterDownload = false,
  onDismiss,
  onRegistered,
}: {
  title: string;
  path: string;
  result?: boolean;
  compact?: boolean;
  afterDownload?: boolean;
  onDismiss?: () => void;
  onRegistered?: () => void;
}) {
  const session = useContext(CountSession);
  const panel = useRef<HTMLElement>(null);
  const isCompact = result || compact;
  const placement = afterDownload ? "guide_download" : result ? "result" : title ? "article" : path === "/" ? "home" : "footer";
  const [visible, setVisible] = useState(false);
  const [started, setStarted] = useState(false);
  const [token, setToken] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState<"idle" | "topics" | "pending" | "sent" | "error" | "preview" | "check" | "unavailable">("idle");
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
          const result = await res.json();
          if (Number.isSafeInteger(result.count)) setCount(result.count);
        }
      } catch { /* Keep the last known total if offline. */ }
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
    if (afterDownload && !topics.some(topic => form.getAll("topics").includes(topic))) {
      setState("topics");
      return;
    }
    setStarted(true);
    if (window.location.origin !== site.url) { setState("preview"); return; }
    const data = winterSignupData(form, token, title, title ? site.url + path : "", afterDownload);
    if (!data) { setState("check"); return; }
    setState("pending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {method:"POST", body:data});
      if (response.ok && (await response.json()).success === true) {
        setState("sent");
        session?.markRegistered();
        onRegistered?.();
        trackEvent("winter_email_request", { article_path: title ? path : "site", placement });
        // Delivery succeeded. A counter outage must never prompt a second email.
        void fetch("/api/count-interest", { method: "POST", body: String(data.get("email")), keepalive: true })
          .then(res => res.ok ? res.json() : null)
          .then(result => { if (Number.isSafeInteger(result?.count)) setCount(result.count); })
          .catch(() => {});
        return;
      }
    } catch { /* Show the same retry option for network and provider errors. */ }
    setToken("");
    setAttempt(n => n + 1);
    setState("error");
  }
  const registered = state === "sent" || session?.registered;
  const countLabel =
    count === null
      ? "Target: 100 people"
      : count >= 100
        ? `Target reached: ${count} interested`
        : `${count} of 100 interested`;
  const progressWidth = count === null ? 0 : Math.max(count > 0 ? 4 : 0, Math.min(count, 100));

  if (afterDownload) {
    const saved = state === "sent" || state === "preview";
    const picks = [topics[0], topics[1], topics[2], topics[4], topics[6]];
    const topicChip = (topic: string) => (
      <label key={topic} className="relative inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-[#b9cbe2] bg-white px-3 py-2 text-[15px] font-semibold text-[#183454] has-checked:border-[#0b54c1] has-checked:bg-[#e9f2ff] has-checked:text-[#073f9b] has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-[#bf6a00]">
        <input type="checkbox" className="peer sr-only" name="topics" value={topic} />
        <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 shrink-0 peer-checked:hidden" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M8 2v12M2 8h12"/></svg>
        <svg aria-hidden="true" viewBox="0 0 16 16" className="hidden size-4 shrink-0 peer-checked:block" fill="none" stroke="currentColor" strokeWidth="2"><path d="m2 8 4 4 8-8"/></svg>
        {topic}
      </label>
    );
    return (
      <div className="no-print fixed inset-0 z-[200] grid place-items-center bg-[#04112f]/60 p-3 backdrop-blur-[3px]"
        onClick={e => { if (e.target === e.currentTarget) onDismiss?.(); }}>
        <section ref={panel} id="the-count" role="dialog" aria-modal="true" aria-labelledby="guide-invite" data-clarity-mask="true"
          className="relative max-h-[94dvh] w-full max-w-[590px] overflow-y-auto overscroll-contain rounded-3xl bg-white p-5 text-[16px] leading-snug text-[#112744] shadow-2xl sm:p-7">
          <button type="button" aria-label="Close newsletter invitation" onClick={onDismiss}
            className="absolute top-3 right-3 inline-flex size-11 cursor-pointer items-center justify-center rounded-full bg-[#eef3fb] hover:bg-[#e0eaf8]">
            <svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" stroke="currentColor" strokeWidth="2"><path d="m6 6 12 12M6 18 18 6"/></svg>
          </button>
          <p className="flex items-center gap-2 pr-10 text-[15px] font-semibold text-[#00664f]">
            <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="m7 12 3 3 7-7"/></svg>
            Your download has started
          </p>
          <h2 id="guide-invite" className="mt-3 text-[26px] font-bold leading-tight tracking-tight text-[#0a1d3b] sm:text-[30px]">
            {saved ? "The Count" : "Want a weekly email from us?"}
          </h2>
          {saved ? <p role="status" className="mt-3 font-semibold">
            {state === "preview" ? "Preview only. Nothing was sent or saved." : "Thanks. We’ll send you The Count on your chosen topics if it launches."}
          </p> : (
            <form onSubmit={request}>
              <p className="mt-2 text-[#364d69]">Pick what interests you. If we launch The Count, we’ll send you one email a week on those topics.</p>
              <fieldset disabled={state === "pending"} className="mt-4 min-w-0" onChange={() => { if (state === "topics") setState("idle"); }}>
                <legend className="sr-only">Pick one or more topics</legend>
                <div className="flex flex-wrap gap-2">{picks.map(topicChip)}</div>
                <details className="mt-1">
                  <summary className="cursor-pointer py-2 text-[15px] font-semibold text-[#074caa]">More topics</summary>
                  <div className="mb-2 flex flex-wrap gap-2">{topics.filter(t => !picks.includes(t)).map(topicChip)}</div>
                </details>
                <label className="mt-1 block font-semibold">Your email address
                  <input type="email" name="email" required maxLength={254} autoComplete="email" onFocus={() => setStarted(true)}
                    onChange={() => setStarted(true)} placeholder="you@example.org"
                    className="mt-1.5 block min-h-12 w-full rounded-lg border border-[#9aafca] bg-white px-3 text-[16px] font-normal text-[#092650] placeholder:text-[#556580]" />
                </label>
                <input type="checkbox" name="botcheck" hidden aria-hidden="true" tabIndex={-1} />
              </fieldset>
              <p className="mt-3 text-[15px] leading-snug text-[#3c526b]">
                We’ll only use your email for The Count. No spam, no sales emails. We’ll never pass your details to anyone for their own use.
              </p>
              <p className="mt-2 text-[15px] text-[#3c526b]">
                Web3Forms delivers your request to us. Opt out at any time.{" "}
                <Link href="/privacy#the-count-privacy" className="!text-[#0649ab] underline underline-offset-4">Privacy</Link>
              </p>
              {started && window.location.origin === site.url && <div className="mt-3">
                <HCaptcha key={attempt} sitekey="50b2fe65-b00b-4b9e-ad62-3ba471098be2" size="compact"
                  reCaptchaCompat={false} sentry={false} onVerify={value => { setToken(value); setState("idle"); }}
                  onExpire={() => { setToken(""); setState("check"); }}
                  onError={() => { setToken(""); setState("unavailable"); }} />
              </div>}
              <div role="alert" className="mt-3 text-[15px] font-semibold text-[#9b2316]">
                {state === "topics" && "Please pick at least one topic."}
                {state === "check" && "Check your email address and complete the security check."}
                {state === "error" && "We couldn’t save your request. Please try again."}
                {state === "unavailable" && <>The security check didn’t load. <button type="button" className="underline" onClick={() => { setAttempt(n => n+1); setState("idle"); }}>Try again</button></>}
              </div>
              <button className="mt-1 min-h-12 w-full cursor-pointer rounded-xl bg-[#0b54c1] px-3 py-2 font-bold text-white hover:bg-[#053e94] disabled:opacity-70" disabled={state === "pending"} type="submit">
                {state === "pending" ? "Sending…" : "Sign me up for The Count"}
              </button>
            </form>
          )}
          <button type="button" className="mt-1 min-h-11 w-full cursor-pointer text-[15px] font-semibold text-[#294565] underline underline-offset-4" onClick={onDismiss}>
            {saved ? "Close" : "No thanks"}
          </button>
        </section>
      </div>
    );
  }

  if (isCompact) {
    return (
      <section
        ref={panel}
        id="the-count"
        data-placement={placement}
        aria-labelledby="winter-email"
        data-clarity-mask="true"
        className="@container no-print min-w-0 scroll-mt-28 overflow-hidden rounded-2xl border border-[#244a84] bg-[#092650] text-white my-6 p-5 shadow-[0_12px_28px_rgba(9,38,80,0.16)] @lg:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="ui text-[15px] font-bold uppercase tracking-[0.14em] text-[#ffdb82]">
            The Count · Planned free email
          </p>
          <p className="ui rounded-full bg-white/12 px-3 py-1 text-[15px] font-semibold text-white">
            {countLabel}
          </p>
        </div>
        <h2 id="winter-email" className="mt-2 scroll-mt-32 text-[22px] font-semibold leading-snug text-white">
          {registered ? "You’ve registered your interest in The Count" : countHook(path)}
        </h2>
        <p className="mt-2 text-[15.5px] leading-relaxed text-[#dbe7ff]">
          When 100 people register their interest, we’ll review whether to start The Count.
        </p>
        {!registered && (
          <form onSubmit={request} className="mt-4">
            <fieldset disabled={state === "pending"}>
              <div className="grid gap-3 @xl:grid-cols-[minmax(0,1fr)_auto] @xl:items-end">
                <label className="block text-[15px] font-semibold text-white">
                  Your email address
                  <input
                    type="email"
                    name="email"
                    required
                    autoComplete="email"
                    maxLength={254}
                    placeholder="your@email.com"
                    className="mt-1.5 block min-h-12 w-full rounded-lg bg-white px-3.5 text-[16px] font-normal text-[#092650] placeholder:text-[#556580]"
                    onFocus={() => setStarted(true)}
                    onChange={() => setStarted(true)}
                  />
                </label>
                <button
                  className="min-h-12 shrink-0 cursor-pointer rounded-lg bg-[#ffdb82] px-5 py-3 text-[16px] font-bold text-[#092650] transition-colors hover:bg-white disabled:opacity-70"
                  type="submit"
                  disabled={state === "pending"}
                >
                  {state === "pending" ? "Sending…" : "Register my interest"}
                </button>
              </div>
              <details className="mt-2">
                <summary className="cursor-pointer py-2 text-[15px] font-semibold text-[#ffdb82] underline underline-offset-4">
                  Choose your topics (optional)
                </summary>
                <div className="mt-1 grid gap-x-4 @lg:grid-cols-2">
                  {topics.map(topic => (
                    <label key={topic} className="flex min-h-10 cursor-pointer items-center gap-2.5 py-1 text-[15px] leading-snug text-white">
                      <input type="checkbox" className="size-4.5 shrink-0 accent-[#ffdb82]" name="topics" value={topic} />
                      {topic}
                    </label>
                  ))}
                </div>
              </details>
              <input type="checkbox" name="botcheck" hidden aria-hidden="true" tabIndex={-1} />
            </fieldset>
            {started && window.location.origin === site.url && (
              <div className="mt-3">
                <HCaptcha
                  key={attempt}
                  sitekey="50b2fe65-b00b-4b9e-ad62-3ba471098be2"
                  reCaptchaCompat={false}
                  size="compact"
                  sentry={false}
                  onVerify={value => { setToken(value); setState("idle"); }}
                  onExpire={() => { setToken(""); setState("check"); }}
                  onError={() => { setToken(""); setState("unavailable"); }}
                />
              </div>
            )}
            <p className="mt-2.5 text-[15px] leading-relaxed text-[#d9e6ff]">
              This only records your interest. It doesn’t subscribe you to emails.{" "}
              <Link className="underline underline-offset-4 hover:text-[#ffdb82]" href="/privacy">How we use your details</Link>
            </p>
          </form>
        )}
        <div role="status" className="mt-3 text-[16px] font-medium">
          {state === "check" && <p className="text-[#ffdb82]">Please complete the security check before sending your request.</p>}
          {state === "unavailable" && <p>The security check couldn’t load. <button type="button" className="underline underline-offset-4" onClick={() => { setAttempt(n => n + 1); setState("idle"); }}>Try again</button></p>}
          {registered && <p className="text-[#ffdb82]">Thanks for letting us know. You haven’t been subscribed to emails.</p>}
          {state === "preview" && <p className="text-[#ffdb82]">This preview does not send email or save your address.</p>}
          {state === "error" && <p className="text-[#ffdb82]">We couldn’t send your request. Please try again later.</p>}
        </div>
      </section>
    );
  }

  return (
    <section
      ref={panel}
      id="the-count"
      data-placement={placement}
      aria-labelledby="winter-email"
      data-clarity-mask="true"
      className="@container no-print my-8 min-w-0 scroll-mt-28 overflow-hidden rounded-2xl border border-[#244a84] bg-[#092650] p-5 text-white shadow-[0_14px_34px_rgba(9,38,80,0.16)] @lg:p-8 @4xl:grid @4xl:grid-cols-[minmax(0,4fr)_minmax(0,5fr)] @4xl:gap-10"
    >
      <div>
        <p className="ui text-[15px] font-bold uppercase tracking-[0.14em] text-[#ffdb82]">
          Planned free email
        </p>
        <h2 id="winter-email" className="mt-2 scroll-mt-32 text-[clamp(30px,4vw,38px)] font-semibold leading-tight tracking-tight text-white">
          The Count
        </h2>
        <p className="mt-3 text-[19px] font-medium leading-snug text-white">
          {registered ? "Thanks, we’ve recorded your interest." : countHook(path)}
        </p>
        <p className="mt-3 text-[16.5px] leading-relaxed text-[#dbe7ff]">
          When 100 people register their interest, we’ll review whether to start The Count. Tell us what you’d like us to cover.
        </p>
        <div className="my-5">
          <p className="ui mb-2 text-[16.5px] font-semibold text-white">
            {count === null ? "Our target is 100 people" : count >= 100 ? `Target reached! ${count} people interested` : `${count} of 100 interested`}
          </p>
          {count !== null && (
            <div role="progressbar" aria-label="Interest in The Count" aria-valuenow={Math.min(count, 100)} aria-valuemax={100} className="h-3 overflow-hidden rounded-full bg-white/25">
              <div className="h-full rounded-full bg-[#ffdb82] transition-[width] duration-300" style={{ width: `${progressWidth}%` }} />
            </div>
          )}
        </div>
        <p className="text-[15.5px] leading-relaxed text-[#d9e6ff]">
          In the meantime, follow us on{" "}
          <a className="font-semibold text-white underline underline-offset-4 hover:text-[#ffdb82]" href={site.social.facebook}>Facebook</a>{" "}
          or{" "}
          <a className="font-semibold text-white underline underline-offset-4 hover:text-[#ffdb82]" href={`https://x.com/${site.social.x}`}>X</a>{" "}
          for updates.
        </p>
      </div>
      <div className="mt-6 min-w-0 border-t border-white/25 pt-6 @4xl:mt-0 @4xl:border-t-0 @4xl:pt-0">
        {!registered && (
          <form onSubmit={request}>
            <fieldset disabled={state === "pending"}>
              <label className="block text-[16px] font-semibold text-white">
                Your email address
                <input
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  maxLength={254}
                  placeholder="your@email.com"
                  className="mt-2 block min-h-12 w-full rounded-lg bg-white px-3.5 text-[17px] font-normal text-[#092650] placeholder:text-[#556580]"
                  onFocus={() => setStarted(true)}
                  onChange={() => setStarted(true)}
                />
              </label>
              <p className="mt-4 text-[16px] font-semibold text-white">
                What would you like to hear about? <span className="font-normal text-[#d9e6ff]">(optional)</span>
              </p>
              <div className="mt-2 grid gap-x-4 @lg:grid-cols-2">
                {topics.map(topic => (
                  <label key={topic} className="flex min-h-10 cursor-pointer items-center gap-2.5 py-1 text-[15px] leading-snug text-white">
                    <input type="checkbox" className="size-4.5 shrink-0 accent-[#ffdb82]" name="topics" value={topic} />
                    {topic}
                  </label>
                ))}
              </div>
              <input type="checkbox" name="botcheck" hidden aria-hidden="true" tabIndex={-1} />
            </fieldset>
            <p className="my-3 text-[15px] leading-relaxed text-[#d9e6ff]">
              This only records your interest. It doesn’t subscribe you to emails.{" "}
              <Link className="underline underline-offset-4 hover:text-[#ffdb82]" href="/privacy">How we use your details</Link>
            </p>
            {started && window.location.origin === site.url && (
              <div className="mb-3">
                <HCaptcha
                  key={attempt}
                  sitekey="50b2fe65-b00b-4b9e-ad62-3ba471098be2"
                  reCaptchaCompat={false}
                  size="compact"
                  sentry={false}
                  onVerify={value => { setToken(value); setState("idle"); }}
                  onExpire={() => { setToken(""); setState("check"); }}
                  onError={() => { setToken(""); setState("unavailable"); }}
                />
              </div>
            )}
            <button
              className="min-h-12 cursor-pointer rounded-lg bg-[#ffdb82] px-6 py-3 text-[17px] font-bold text-[#092650] transition-colors hover:bg-white disabled:opacity-70"
              type="submit"
              disabled={state === "pending"}
            >
              {state === "pending" ? "Sending…" : "Register my interest"}
            </button>
          </form>
        )}
        <div role="status" className="mt-3 text-[17px] font-medium">
          {state === "check" && <p className="text-[#ffdb82]">Please complete the security check before sending your request.</p>}
          {state === "unavailable" && <p>The security check couldn’t load. <button type="button" className="underline underline-offset-4" onClick={() => { setAttempt(n => n + 1); setState("idle"); }}>Try again</button></p>}
          {registered && <p className="text-[#ffdb82]">Thanks for letting us know. You haven’t been subscribed to emails.</p>}
          {state === "preview" && <p className="text-[#ffdb82]">This preview does not send email or save your address.</p>}
          {state === "error" && <p className="text-[#ffdb82]">We couldn’t send your request. Please try again later.</p>}
        </div>
      </div>
    </section>
  );
}
