"use client";

import { ExplainText } from "@/components/Glossary";
import { countTool } from "@/lib/toolCount";
import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "@/components/IntentLink";
import { useGuideTopic } from "./GuideHelpLink";
import { adviceEvent } from "@/lib/adviceAnalytics";
import { formKey as CONTACT_FORM_KEY } from "@/lib/webForm";

const topics = [
  "Benefits", "Bills and debt", "Housing", "Work and pay", "Family",
  "Health and care", "Shopping and scams", "Complaints", "Something else",
];

const field = "mt-2 block w-full rounded-xl border border-[var(--ink-3)] bg-[var(--paper)] px-4 py-3.5 text-[17px] leading-relaxed text-[var(--ink)] placeholder:text-[var(--muted)] focus:border-[var(--action-text)] focus:outline-2 focus:outline-offset-1 focus:outline-[var(--action-text)]";

export default function AdviceForm() {
  const guideTopic = useGuideTopic();
  const [urgent, setUrgent] = useState(false);
  const [service, setService] = useState("Advice");
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const confirmation = useRef<HTMLHeadingElement>(null);
  const [sending, setSending] = useState(false);
  const [reference, setReference] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (reference) confirmation.current?.focus();
  }, [reference]);

  // Keep only milestones, never a copy of the draft or any field values.
  const milestones = useRef(new Set<string>());
  const inFlight = useRef(false);
  const failed = useRef(false);

  function once(stage: "form_start" | "form_ready" | "topics_open" | "topics_used") {
    if (!milestones.current.has(stage) && adviceEvent(stage)) milestones.current.add(stage);
  }

  function progress(form: HTMLFormElement) {
    const message = form.elements.namedItem("message") as HTMLTextAreaElement;
    const email = form.elements.namedItem("email") as HTMLInputElement;
    once("form_start");
    if (message.value.trim() && email.validity.valid) once("form_ready");
  }

  const reportingInvalid = useRef(false);
  function invalid() {
    // The browser may flag both required fields in the same submission.
    if (reportingInvalid.current) return;
    reportingInvalid.current = true;
    adviceEvent("form_invalid");
    queueMicrotask(() => { reportingInvalid.current = false; });
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current || reference) return;
    const data = new FormData(event.currentTarget);
    if (data.get("botcheck")) return;
    if (!String(data.get("message") ?? "").trim()) {
      invalid();
      setError("Please tell us what you need help with.");
      return;
    }
    inFlight.current = true;
    progress(event.currentTarget);
    if (failed.current) adviceEvent("submit_retry");
    adviceEvent("submit_attempt");
    setError("");
    setSending(true);
    data.delete("botcheck");
    data.delete("support");
    const selected = data.getAll("topic");
    data.delete("topic");
    if (selected.length) data.set("topics", selected.join(", "));
    data.set("access_key", CONTACT_FORM_KEY);
    data.set("from_name", "Scotland Counted");
    data.set("replyto", String(data.get("email")));
    try {
      const enquiry = `SC-${crypto.randomUUID().replaceAll("-", "").slice(0, 12).toUpperCase()}`;
      data.set("subject", `[${enquiry}] Confidential advice request`);
      data.set("Help requested", service);
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST", body: data, referrerPolicy: "origin",
      });
      if (!response.ok || !(await response.json()).success) throw new Error();
      countTool("advice_accepted");
      setReference(enquiry);
      adviceEvent("request_sent");
    } catch {
      inFlight.current = false;
      failed.current = true;
      adviceEvent("submit_failed");
      setError("We could not send your message just now. Please check your connection and try again.");
      return;
    } finally {
      setSending(false);
    }
  }

  return (
    <section
      aria-labelledby="advice-heading"
      id="question"
      tabIndex={-1}
      className="ui min-w-0 scroll-mt-3 rounded-[22px] border border-[var(--rule-strong)] bg-[var(--surface)] p-5 shadow-[0_12px_38px_rgba(10,36,83,0.08)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--action-text)] focus-visible:ring-offset-4 sm:p-8 lg:p-9"
    >
      <div className="flex items-center gap-3">
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[var(--action-tint)] text-[var(--action-text)]">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
            {reference ? <path d="m4 12 5 5L20 6" /> : <><rect x="2" y="4" width="20" height="16" rx="3" /><path d="m3 6 9 7 9-7" /></>}
          </svg>
        </span>
        <h2 ref={confirmation} tabIndex={reference ? -1 : undefined} id="advice-heading" className="h2 scroll-mt-12 text-[clamp(26px,2.6vw,35px)]">
          {reference ? "We’ve received your request" : "Tell us what is going on"}
        </h2>
      </div>
      {reference ? (
        <div role="status" className="mt-5 space-y-4 text-[17px] leading-relaxed">
          <p><ExplainText>Your message is in. Your reference is <strong className="break-all">{reference}</strong>.</ExplainText></p>
          <p><ExplainText>We will email you within 48 hours, and often much sooner. Keep an eye on your junk folder just in case.</ExplainText></p>
          {service !== "Advice" && <p><ExplainText>We haven’t agreed to act for you yet. Please keep to any deadlines and attend any appointments.</ExplainText></p>}
          <p><ExplainText>Once we reply, just write back whenever you need to. Ask as many questions as you like. It is all free.</ExplainText></p>
        </div>
      ) : (
        <form
          method="post"
          onSubmit={submit}
          onInput={event => progress(event.currentTarget)}
          onInvalid={invalid}
          data-clarity-mask="true"
          className="mt-4 space-y-4 text-[16px] leading-normal sm:mt-6 sm:space-y-5"
        >
          <input hidden name="botcheck" autoComplete="off" />
          <p className="text-[16px] leading-relaxed text-[var(--ink-2)]">
            <ExplainText>We can’t advise on immigration or asylum. </ExplainText>
            <a href="https://www.gov.uk/find-an-immigration-adviser" className="font-semibold text-[var(--action-text)] underline underline-offset-2">Find an adviser on GOV.UK</a>
          </p>
          {guideTopic && (
            <label className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-[var(--rule-strong)] p-3 has-checked:border-[var(--action-text)] has-checked:bg-[var(--action-tint)]">
              <input type="checkbox" name="topic" value={guideTopic} defaultChecked className="size-5 shrink-0 accent-[var(--action)]" />
              <span>Topic from your guide<strong className="block">{guideTopic}</strong></span>
            </label>
          )}
          <fieldset className="space-y-2">
            <legend className="mb-2 text-[18px] font-semibold">What would you like us to do?</legend>
            {[
              ["Advice", "Explain my options or help me write"],
              ["Casework", "Consider taking this up for me"],
              ["Hearing", "Help me prepare or consider representing me"],
            ].map(([value, label]) => (
              <label key={value} className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-[var(--rule-strong)] p-3 has-checked:border-[var(--action-text)] has-checked:bg-[var(--action-tint)]">
                <input className="size-5 shrink-0 accent-[var(--action)]" name="support" type="radio" value={value} checked={service === value} onChange={() => { setService(value); if (value === "Advice") setUrgent(false); }} />
                {label}
              </label>
            ))}
          </fieldset>
          {service !== "Advice" && <div className="space-y-3" role="region" aria-label="Casework details">
            <p><ExplainText>We’ll confirm in writing if we can take this on. This request doesn’t authorise us to contact anyone. If time is short, follow the instructions in your letter now.</ExplainText></p>
            <label className="block font-semibold">Next deadline or hearing date (if known)
              <input className={field} type="date" name="Deadline" onChange={e => {
                const replyDay = new Date(Date.now() + 48 * 3_600_000).toLocaleDateString("en-CA", { timeZone: "Europe/London" });
                setUrgent(Boolean(e.target.value && e.target.value <= replyDay));
              }} />
            </label>
            {urgent &&
              <p role="alert" className="rounded-xl border border-[var(--rule-strong)] bg-[var(--action-tint)] p-4 font-semibold"><ExplainText>
                We may reply too late for this date. Contact the organisation, court or tribunal now, even if the deadline has already passed. Sending this request won’t extend it.
              </ExplainText></p>}
            <label className="block font-semibold">Who are you dealing with? (optional)
              <input className={field} name="Organisation" autoComplete="off" maxLength={120} placeholder="For example, your council or housing association" />
            </label>
          </div>}
          <div>
            <label htmlFor="advice-message" className="block text-[18px] font-semibold">How can we help?</label>
            <p id="advice-hint" className="mt-1 text-[15px] text-[var(--ink-2)]"><ExplainText>Tell us what happened and what you’d like changed. Please leave out names, addresses, bank details, medical records and reference numbers. Don’t paste in your letter.</ExplainText></p>
            <textarea id="advice-message" aria-describedby="advice-hint" name="message" placeholder="Here is what happened… What I need help with is…" required maxLength={3000} rows={3} className={field + " min-h-28 resize-y sm:min-h-44"} />
          </div>
          <div>
            <label htmlFor="advice-email" className="block text-[18px] font-semibold">Where should we send your reply?</label>
            <input id="advice-email" aria-describedby="email-hint" type="email" name="email" autoComplete="off" placeholder="you@example.com" required maxLength={254} className={field} />
            <p id="email-hint" className="mt-2 text-[15px] text-[var(--ink-2)]"><ExplainText>We need a working email so we can write back. Just note that your email address may show your name.</ExplainText></p>
          </div>
          <details onToggle={event => { if (event.currentTarget.open) once("topics_open"); }} className="group rounded-xl border border-[var(--rule-strong)]">
            <summary className="flex min-h-13 cursor-pointer list-none items-center justify-between gap-2 px-4 py-3 hover:text-[var(--action-text)] [&::-webkit-details-marker]:hidden">
              <span>
                <strong>{selectedTopics.length ? `${selectedTopics.length} ${selectedTopics.length === 1 ? "topic" : "topics"} selected` : guideTopic ? "Add other topics" : "Add topics"}</strong>
                {!selectedTopics.length && <span className="text-[15px] text-[var(--ink-2)]"> (optional)</span>}
              </span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="shrink-0 group-open:rotate-180"><path d="m5 9 7 7 7-7" /></svg>
            </summary>
            <fieldset className="mx-4 border-t border-[var(--rule)] pb-3">
              <legend className="sr-only">Choose all topics that apply</legend>
              <div className="grid gap-1 pt-3 sm:grid-cols-2">
                {topics.map(topic => (
                  <label key={topic} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg px-2 text-[16px] hover:bg-[var(--surface-2)] has-checked:bg-[var(--action-tint)]">
                    <input type="checkbox" name="topic" value={topic} className="size-5 shrink-0 accent-[var(--action)]" checked={selectedTopics.includes(topic)}
                      onChange={event => {
                        const checked = event.currentTarget.checked;
                        if (checked) once("topics_used");
                        setSelectedTopics(previous => checked ? [...previous, topic] : previous.filter(value => value !== topic));
                      }}
                    />
                    {topic}
                  </label>
                ))}
              </div>
            </fieldset>
          </details>
          <div className="space-y-2 text-[15px] leading-[1.45] text-[var(--ink-2)]">
            <p><ExplainText>A lay adviser will write back to you. <a href="#how-we-help" className="font-semibold text-[var(--action-text)] underline underline-offset-2">See how we help</a>. You still need to meet any deadlines.</ExplainText></p>
            <p><ExplainText>We keep your message private. Web3Forms sends it over an encrypted link and keeps an encrypted copy for up to three years by default. <Link href="/privacy" className="font-semibold text-[var(--action-text)] underline underline-offset-2">How we use your details</Link></ExplainText></p>
          </div>
          {error && <p role="alert" className="font-semibold text-[var(--bad)]"><ExplainText>{error}</ExplainText></p>}
          <button type="submit" disabled={sending} className="btn btn-primary w-full justify-center rounded-xl text-[18px] disabled:opacity-70">
            {sending ? "Sending…" : service === "Advice" ? "Send my question" : "Ask us to consider my case"}
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7" /></svg>
          </button>
        </form>
      )}
    </section>
  );
}
