"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "@/components/IntentLink";
import dynamic from "next/dynamic";
import { winterSignupData } from "@/lib/winterSignup";
import { trackEvent } from "@/lib/analytics";
import { site } from "@/lib/site";
import s from "./tools.module.css";

const HCaptcha = dynamic(() => import("@hcaptcha/react-hcaptcha"), { ssr: false });
const deadline = Date.UTC(2027, 0, 31, 10);
const accepting = () => Date.now() < deadline;
function watchDeadline(refresh: () => void) {
  const timer = window.setInterval(refresh, 60000);
  return () => window.clearInterval(timer);
}

export function useWinterDigestOpen() {
  return useSyncExternalStore(watchDeadline, accepting, () => false);
}

export default function WinterDigest({ title, path }: { title: string; path: string }) {
  const [started, setStarted] = useState(false);
  const [token, setToken] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState<"idle" | "pending" | "sent" | "error" | "preview" | "check" | "unavailable">("idle");
  const open = useWinterDigestOpen();
  if (!open) return null;
  async function request(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "pending" || !accepting()) return;
    setStarted(true);
    if (window.location.origin !== site.url) { setState("preview"); return; }
    const data = winterSignupData(new FormData(event.currentTarget), token, title, site.url + path);
    if (!data) { setState("check"); return; }
    setState("pending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {method:"POST", body:data});
      if (response.ok && (await response.json()).success === true) {
        setState("sent");
        trackEvent("winter_email_request", { article_path: path });
        return;
      }
    } catch { /* Show the same retry option for network and provider errors. */ }
    setToken("");
    setAttempt(n => n + 1);
    setState("error");
  }
  return <section className={s.panel} aria-labelledby="winter-email" data-clarity-mask="true">
    <h2 id="winter-email">The Count, once a week</h2>
    <p>Get the week’s changes to bills and payments in Scotland, plus our latest council figures. Free until the last email on 31 January 2027. Reply with Stop at any time.</p>
    {state !== "sent" && <form onSubmit={request}>
      <label className="mt-4">Your email address
        <input type="email" name="email" required autoComplete="email" maxLength={254}
          disabled={state === "pending"} onFocus={() => setStarted(true)} onChange={() => setStarted(true)} />
      </label>
      <input type="checkbox" name="botcheck" hidden aria-hidden="true" tabIndex={-1}/>
      <div className={s.grid}>
        {started && <HCaptcha key={attempt} sitekey="50b2fe65-b00b-4b9e-ad62-3ba471098be2"
          reCaptchaCompat={false} size="compact" sentry={false}
          onVerify={value => { setToken(value); setState("idle"); }}
          onExpire={() => { setToken(""); setState("check"); }}
          onError={() => { setToken(""); setState("unavailable"); }} />}
        <button type="submit" disabled={state === "pending"}>{state === "pending" ? "Sending…" : "Request the weekly email"}</button>
      </div>
    </form>}
    <div role="status">
      {state === "check" && <p>Please complete the security check before sending your request.</p>}
      {state === "unavailable" && <p>The security check couldn’t load. <button type="button" onClick={() => { setAttempt(n => n + 1); setState("idle"); }}>Try again</button></p>}
      {state === "sent" && <p>We’ve got your request. We’ll email you to check it’s you. Reply to confirm before we send your first issue.</p>}
      {state === "preview" && <p>This preview does not send email or save your address.</p>}
      {state === "error" && <p>We couldn’t send your request. Please try again later.</p>}
    </div>
    <p>We’ll see which article you signed up from and ask you to confirm by email. <Link href="/privacy">How we use your address</Link>.</p>
  </section>;
}
