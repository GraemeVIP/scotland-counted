"use client";

import { useEffect, useState } from "react";
import Link from "@/components/IntentLink";
import dynamic from "next/dynamic";
import { winterSignupData } from "@/lib/winterSignup";
import { trackEvent } from "@/lib/analytics";
import { site } from "@/lib/site";
import { countHook, topics } from "@/lib/countTopics";

const HCaptcha = dynamic(() => import("@hcaptcha/react-hcaptcha"), { ssr: false });
export default function WinterDigest({ title, path }: { title: string; path: string }) {
  const [started, setStarted] = useState(false);
  const [token, setToken] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState<"idle" | "pending" | "sent" | "error" | "preview" | "check" | "unavailable">("idle");
  const [count, setCount] = useState<number | null>(null);
  useEffect(() => {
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
  }, []);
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
        trackEvent("winter_email_request", { article_path: title ? path : "site" });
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
  return <section id="the-count" aria-labelledby="winter-email" data-clarity-mask="true"
    className="no-print my-9 scroll-mt-28 rounded-2xl bg-[#092650] p-5 text-white sm:p-8 lg:grid lg:grid-cols-[minmax(0,4fr)_minmax(0,5fr)] lg:gap-10">
    <div>
      <p className="ui text-[15px] font-bold uppercase tracking-widest text-[#ffdb82]">Our free newsletter</p>
      <h2 id="winter-email" className="mt-2 scroll-mt-32 text-[38px] font-semibold leading-tight tracking-tight">The Count</h2>
      <p className="mt-3 text-[20px] font-medium leading-snug">{countHook(path)}</p>
      <p className="mt-4 text-[17px] leading-relaxed">We plan to start The Count once 100 people register their interest. Tell us what you’d find useful and we’ll use your answers to decide what to cover.</p>
      <div className="my-5">
        <p className="ui mb-2 text-[17px] font-semibold">{count === null ? "Our target is 100 people" : count >= 100 ? `Target reached! ${count} people interested` : `${count} of 100 interested`}</p>
        {count !== null && <div role="progressbar" aria-label="Interest in The Count" aria-valuenow={Math.min(count,100)} aria-valuemax={100} className="h-3 overflow-hidden rounded-full bg-white/25">
          <div className="h-full rounded-full bg-[#ffdb82]" style={{width: Math.min(count,100) + "%"}} />
        </div>}
      </div>
      <p className="text-[16px] leading-relaxed text-[#d9e6ff]">In the meantime, follow us on <a className="font-semibold underline underline-offset-4" href={site.social.facebook}>Facebook</a> or <a className="font-semibold underline underline-offset-4" href={`https://x.com/${site.social.x}`}>X</a> for updates.</p>
    </div>
    <div className="mt-6 min-w-0 border-t border-white/30 pt-5 lg:mt-0 lg:border-t-0 lg:pt-0">
      {state !== "sent" && <form onSubmit={request}>
        <fieldset disabled={state === "pending"}>
          <legend className="mb-2 text-[18px] font-semibold">What would you like to hear about?</legend>
          <p className="mb-3 text-[15px] text-[#d9e6ff]">Tick as many as you like, or leave them blank.</p>
          <div className="grid gap-x-4 sm:grid-cols-2">
            {topics.map(topic => <label key={topic} className="flex min-h-11 cursor-pointer items-center gap-3 py-1 text-[16px] leading-snug">
              <input type="checkbox" className="size-5 shrink-0 accent-[#ffdb82]" name="topics" value={topic} />{topic}
            </label>)}
          </div>
          <label className="mt-4 block text-[16px] font-semibold">Your email address
            <input type="email" name="email" required autoComplete="email" maxLength={254}
              className="mt-2 block min-h-12 w-full rounded-lg bg-white px-3 text-[17px] font-normal text-[#092650]"
              onFocus={() => setStarted(true)} onChange={() => setStarted(true)} />
          </label>
          <input type="checkbox" name="botcheck" hidden aria-hidden="true" tabIndex={-1}/>
        </fieldset>
        <p className="my-3 text-[15px] leading-relaxed text-[#d9e6ff]">We’ll email you when The Count launches so you can decide whether to subscribe. <Link className="underline underline-offset-4" href="/privacy">How we use your details</Link></p>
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
      {state === "sent" && <p>Thanks. We’ve recorded your interest. You haven’t been subscribed to a newsletter.</p>}
      {state === "preview" && <p>This preview does not send email or save your address.</p>}
      {state === "error" && <p>We couldn’t send your request. Please try again later.</p>}
    </div>
    </div>
  </section>;
}
