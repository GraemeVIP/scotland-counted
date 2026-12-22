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
export default function WinterDigest({ title, path, result = false }: { title: string; path: string; result?: boolean }) {
  const session = useContext(CountSession);
  const panel = useRef<HTMLDetailsElement>(null);
  const placement = result ? "result" : title ? "article" : path === "/" ? "home" : "footer";
  const [visible, setVisible] = useState(false);
  const [started, setStarted] = useState(false);
  const [token, setToken] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState<"idle" | "pending" | "sent" | "error" | "preview" | "check" | "unavailable">("idle");
  const [count, setCount] = useState<number | null>(null);
  useEffect(() => {
    const element = panel.current;
    if (!element) return;
    function openFromLink() {
      if (location.hash === "#the-count" || location.hash === "#winter-email") {
        if (element) element.open = true;
      }
    }
    openFromLink();
    window.addEventListener("hashchange", openFromLink);
    let seen = false;
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
      if (seen || !entry.isIntersecting) return;
      seen = true;
      trackEvent("count_invitation_view", { placement });
    });
    observer.observe(element);
    return () => {
      window.removeEventListener("hashchange", openFromLink);
      observer.disconnect();
    };
  }, [placement]);

  useEffect(() => {
    if (!visible) return;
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
  }, [visible]);
  async function request(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "pending") return;
    setStarted(true);
    if (window.location.origin !== site.url) { setState("preview"); return; }
    const data = winterSignupData(new FormData(event.currentTarget), token, title, title ? site.url + path : "");
    if (!data) { setState("check"); return; }
    setState("pending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {method:"POST", body:data});
      if (response.ok && (await response.json()).success === true) {
        setState("sent");
        session?.markRegistered();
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
  return <details ref={panel} id="the-count" data-placement={placement}
    onToggle={event => {
      if (event.target !== event.currentTarget) return;
      const open = event.currentTarget.open;
      if (open) trackEvent("count_invitation_open", { placement });
      else if (location.hash === "#the-count" || location.hash === "#winter-email") {
        history.replaceState(history.state, "", location.pathname + location.search);
      }
    }}
    className="group/count @container no-print my-5 min-w-0 scroll-mt-28 overflow-hidden rounded-xl border border-[var(--rule-strong)] bg-[var(--surface)] text-[var(--ink)]">
    <summary id="winter-email" className="ui flex cursor-pointer list-none scroll-mt-28 flex-col gap-2 px-4 py-3 text-left hover:bg-[var(--action-tint)] focus-visible:outline-offset-[-4px] @2xl:flex-row @2xl:items-center @2xl:justify-between @2xl:gap-6 [&::-webkit-details-marker]:hidden">
      <span className="text-[16px] leading-snug">
        <strong className="mr-1 text-[var(--action-text)]">The Count</strong>{" "}
        {registered ? "Thanks, we’ve recorded your interest." : countHook(path)}
      </span>
      <span className="flex shrink-0 flex-wrap items-center gap-x-3 gap-y-1 text-[15px] font-semibold text-[var(--action-text)]">
        {count !== null && <span className="font-normal text-[var(--ink-2)] group-open/count:hidden">
          {count >= 100 ? "Target reached" : <>{count} of 100<span className="sr-only"> people interested</span></>}
        </span>}
        <span className="underline underline-offset-4 group-open/count:hidden">{registered ? "Details" : "Free newsletter"}</span>
        <span className="hidden underline underline-offset-4 group-open/count:inline">Close</span>
        <span aria-hidden="true" className="text-[20px] leading-none group-open/count:rotate-45">+</span>
      </span>
    </summary>
    <div data-clarity-mask="true" className="bg-[#092650] p-4 text-white @lg:p-6 @4xl:grid @4xl:grid-cols-[minmax(0,4fr)_minmax(0,5fr)] @4xl:gap-8">
    <div>
      <h2 className="text-[23px] font-semibold leading-tight">{registered ? "You’ve registered your interest" : "Register your interest"}</h2>
      <p className="mt-4 text-[17px] leading-relaxed">We plan to launch our free newsletter when 100 people register their interest.</p>
      <div className="my-5">
        <p className="ui mb-2 text-[17px] font-semibold">{count === null ? "Our target is 100 people" : count >= 100 ? `Target reached! ${count} people interested` : `${count} of 100 interested`}</p>
        {count !== null && <div role="progressbar" aria-label="Interest in The Count" aria-valuenow={Math.min(count,100)} aria-valuemax={100} className="h-3 overflow-hidden rounded-full bg-white/25">
          <div className="h-full rounded-full bg-[#ffdb82]" style={{width: Math.min(count,100) + "%"}} />
        </div>}
      </div>
      <p className="text-[16px] leading-relaxed text-[#d9e6ff]">In the meantime, follow us on <a className="font-semibold underline underline-offset-4" href={site.social.facebook}>Facebook</a> or <a className="font-semibold underline underline-offset-4" href={`https://x.com/${site.social.x}`}>X</a> for updates.</p>
    </div>
    <div className="mt-6 min-w-0 border-t border-white/30 pt-5 @4xl:mt-0 @4xl:border-t-0 @4xl:pt-0">
      {!registered && <form onSubmit={request}>
        <fieldset disabled={state === "pending"}>
          <label className="block text-[16px] font-semibold">Your email address
            <input type="email" name="email" required autoComplete="email" maxLength={254}
              className="mt-2 block min-h-12 w-full rounded-lg bg-white px-3 text-[17px] font-normal text-[#092650]"
              onFocus={() => setStarted(true)} onChange={() => setStarted(true)} />
          </label>
          <details className="mt-2">
            <summary className="cursor-pointer py-3 text-[16px] font-semibold underline underline-offset-4">Choose your topics (optional)</summary>
            <p className="mb-2 text-[15px] text-[#d9e6ff]">Tick as many as you like. Your choices help us decide what to cover.</p>
            <div className="grid gap-x-4 @xl:grid-cols-2">
              {topics.map(topic => <label key={topic} className="flex min-h-11 cursor-pointer items-center gap-3 py-1 text-[16px] leading-snug">
                <input type="checkbox" className="size-5 shrink-0 accent-[#ffdb82]" name="topics" value={topic} />{topic}
              </label>)}
            </div>
          </details>
          <input type="checkbox" name="botcheck" hidden aria-hidden="true" tabIndex={-1}/>
        </fieldset>
        <p className="mb-3 text-[15px] leading-relaxed text-[#d9e6ff]">We’ll email you when The Count launches so you can decide whether to subscribe. <Link className="underline underline-offset-4" href="/privacy">How we use your details</Link></p>
        {started && window.location.origin === site.url && <HCaptcha key={attempt} sitekey="50b2fe65-b00b-4b9e-ad62-3ba471098be2"
          reCaptchaCompat={false} size="compact" sentry={false}
          onVerify={value => { setToken(value); setState("idle"); }}
          onExpire={() => { setToken(""); setState("check"); }}
          onError={() => { setToken(""); setState("unavailable"); }} />}
        <button className="min-h-12 rounded-lg bg-[#ffdb82] px-5 py-3 text-[17px] font-bold text-[#092650] hover:bg-white disabled:opacity-70" type="submit" disabled={state === "pending"}>{state === "pending" ? "Sending…" : "Register my interest"}</button>
      </form>}
    <div role="status" className="mt-3 text-[17px] font-medium">
      {state === "check" && <p>Please complete the security check before sending your request.</p>}
      {state === "unavailable" && <p>The security check couldn’t load. <button type="button" onClick={() => { setAttempt(n => n + 1); setState("idle"); }}>Try again</button></p>}
      {registered && <p>We’ll let you know when The Count launches. You can decide then whether to subscribe.</p>}
      {state === "preview" && <p>This preview does not send email or save your address.</p>}
      {state === "error" && <p>We couldn’t send your request. Please try again later.</p>}
    </div>
    </div>
    </div>
  </details>;
}
