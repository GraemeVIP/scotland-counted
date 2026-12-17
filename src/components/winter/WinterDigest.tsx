"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "@/components/IntentLink";
import { formKey } from "@/lib/webForm";
import { site } from "@/lib/site";
import s from "./tools.module.css";

const deadline = Date.UTC(2027, 0, 31, 10);
const accepting = () => Date.now() < deadline;
function watchDeadline(refresh: () => void) {
  const timer = window.setInterval(refresh, 60000);
  return () => window.clearInterval(timer);
}

export function useWinterDigestOpen() {
  return useSyncExternalStore(watchDeadline, accepting, () => false);
}

export default function WinterDigest() {
  const [state, setState] = useState<"idle" | "pending" | "sent" | "error" | "preview">("idle");
  const open = useWinterDigestOpen();
  if (!open) return null;
  async function request(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "pending" || !accepting()) return;
    if (window.location.hostname !== new URL(site.url).hostname) { setState("preview"); return; }
    const data = new FormData(event.currentTarget);
    if (data.get("botcheck")) return;
    data.set("access_key", formKey);
    data.set("subject", "The Count | Winter email request");
    data.set("from_name", "Scotland Counted");
    data.set("message", "Please ask me to confirm one weekly Scotland Counted email until 31 January 2027.");
    setState("pending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {method:"POST", body:data});
      setState(response.ok && (await response.json()).success ? "sent" : "error");
    } catch { setState("error"); }
  }
  return <section className={s.panel} aria-labelledby="winter-email" data-clarity-mask="true">
    <h2 id="winter-email">The Count, once a week</h2>
    <p>Get the week’s changes to bills and payments in Scotland, plus our latest council figures. Free until the last email on 31 January 2027. Reply with Stop at any time.</p>
    {state !== "sent" && <form onSubmit={request}>
      <div className={s.grid}>
        <label>Your email address<input type="email" name="email" required autoComplete="email" maxLength={254}/></label>
        <input type="checkbox" name="botcheck" hidden aria-hidden="true" tabIndex={-1}/>
        <button type="submit" disabled={state==="pending"}>{state==="pending" ? "Sending…" : "Request the weekly email"}</button>
      </div>
    </form>}
    <div role="status">
      {state === "sent" && <p>We’ve got your request. We’ll email you to check it’s you. Reply to confirm before we send your first issue.</p>}
      {state === "preview" && <p>This preview does not send email or save your address.</p>}
      {state === "error" && <p>We couldn’t send your request. Please try again later.</p>}
    </div>
    <p>We’ll ask you to confirm by email. <Link href="/privacy">How we use your address</Link>.</p>
  </section>;
}
