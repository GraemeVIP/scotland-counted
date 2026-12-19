"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import Link from "@/components/IntentLink";
import { useSearchParams } from "next/navigation";
import {
  CONTACT_REASONS,
  getContactReason,
  type ContactReasonId,
} from "@/lib/contact";
import { formKey } from "@/lib/webForm";
import { trackEvent } from "@/lib/analytics";
import { measureAdvertEnquiry, type AdvertEnquiry } from "@/lib/advertisingAnalytics";

const inputCls =
  "ui w-full min-h-12 rounded-[var(--r-s)] bg-[var(--paper)] border border-[var(--rule-strong)] px-4 py-3 text-[16px] text-[var(--ink)] placeholder:text-[var(--muted)] focus:border-[var(--action)] focus:outline-none transition-colors";

const errorFieldStyle = {
  borderColor: "var(--bad)",
  boxShadow: "0 0 0 3px color-mix(in srgb, var(--bad) 15%, transparent)",
};

function ReasonIcon({ id }: { id: ContactReasonId }) {
  const props = {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  switch (id) {
    case "charity-help":
      return (
        <svg {...props}>
          <path d="M12 21s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9Z" />
        </svg>
      );
    case "correction":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 8v4" />
          <circle cx="12" cy="16" r="0.6" fill="currentColor" />
        </svg>
      );
    case "tip":
      return (
        <svg {...props}>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6M8 13h8M8 17h5" />
        </svg>
      );
    case "press":
      return (
        <svg {...props}>
          <path d="M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16" />
          <circle cx="5" cy="19" r="1.5" fill="currentColor" />
        </svg>
      );
    case "general":
      return (
        <svg {...props}>
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      );
  }
}

export default function ContactForm({ advertising }: {
  advertising?: {
    title: string;
    selection: string;
    hint: string;
    business: string;
    setBusiness: (value: string) => void;
    listed: boolean;
    kind: AdvertEnquiry;
    months: 6 | 12;
  };
} = {}) {
  const params = useSearchParams();
  const startedAdvert = useRef(false);
  const initialReason = advertising ? "general" : getContactReason(params.get("reason")).id;
  const initialPage = advertising ? "" : params.get("page") ?? "";

  const [reasonId, setReasonId] = useState<ContactReasonId>(initialReason);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [pageUrl, setPageUrl] = useState(initialPage);
  const [timeframe, setTimeframe] = useState("");
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<{ text: string; field?: string } | null>(null);
  const [sent, setSent] = useState<{
    reference: string;
    reasonLabel: string;
    email: string;
  } | null>(null);

  const messageRef = useRef<HTMLTextAreaElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const sentRef = useRef<HTMLDivElement>(null);
  const orgUid = useId();
  const pageUid = useId();
  const timeUid = useId();
  const msgUid = useId();
  const emailUid = useId();
  const nameUid = useId();

  useEffect(() => {
    if (sent && sentRef.current) {
      sentRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
      sentRef.current.focus({ preventScroll: true });
    }
  }, [sent]);

  // Keep an in-progress message when a new topic or referring page is selected.
  const [previousQuery, setPreviousQuery] = useState(params.toString());
  if (previousQuery !== params.toString()) {
    setPreviousQuery(params.toString());
    if (params.get("reason")) setReasonId(initialReason);
    if (initialPage) setPageUrl(initialPage);
  }

  const activeReason = advertising ? {
    ...getContactReason("general"),
    label: `${advertising.title} · ${advertising.selection}`,
    shortLabel: advertising.title,
    messageHint: advertising.hint,
    showOrganisation: true,
    organisationLabel: "Business name (optional)",
  } : getContactReason(reasonId);
  const company = (advertising?.business ?? organisation).trim();
  const messageChars = message.trim().length;
  const hasMessage = messageChars >= 15;
  const hasValidDetails = name.trim().length >= 2 && /^\S+@\S+\.\S+$/.test(email.trim());
  const doneSteps = 1 + (hasValidDetails ? 1 : 0) + (hasValidDetails && hasMessage ? 1 : 0);
  const progressPct = Math.round((doneSteps / 3) * 100);

  function selectReason(id: ContactReasonId) {
    setReasonId(id);
    setError(null);
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);

    const trimmedMsg = message.trim();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setError({ text: "Add your name so we know who we are speaking with.", field: "name" });
      nameRef.current?.focus();
      return;
    }
    if (!trimmedEmail) {
      setError({ text: "Add your email address so we can reply.", field: "email" });
      emailRef.current?.focus();
      return;
    }
    if (trimmedEmail.length < 5 || !/^\S+@\S+\.\S+$/.test(trimmedEmail)) {
      setError({ text: "Enter a valid email address.", field: "email" });
      emailRef.current?.focus();
      return;
    }
    if (trimmedMsg.length < 15) {
      setError({ text: "Write at least 15 characters so we know how to help.", field: "message" });
      messageRef.current?.focus();
      return;
    }

    setSubmitting(true);
    try {
      const reference = `SC-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
      if (botcheck.trim()) {
        setSent({
          reference,
          reasonLabel: activeReason.label,
          email: trimmedEmail,
        });
        return;
      }

      const formData = new FormData();
      formData.append("access_key", formKey);
      formData.append("subject", `[${reference}] ${activeReason.shortLabel}${company ? `: ${company}` : ""}`);
      formData.append("from_name", "Scotland Counted Contact");
      formData.append("reference", reference);
      formData.append("topic", activeReason.label);
      formData.append("name", trimmedName);
      formData.append("email", trimmedEmail);
      formData.append("replyto", trimmedEmail);
      if (company) formData.append("organisation", company);
      if (pageUrl.trim()) formData.append("page_url", pageUrl.trim());
      if (timeframe.trim()) formData.append("timeframe", timeframe.trim());
      formData.append("message", trimmedMsg);

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const result = (await response.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
      } | null;

      if (!response.ok || !result?.success) {
        setError({
          text: result?.message || "Your message could not be sent right now. Please try again shortly.",
        });
        return;
      }

      trackEvent("contact_submitted", { reason: advertising ? "advertising" : reasonId, wants_reply: "yes" });
      if (advertising) measureAdvertEnquiry("lead", advertising.kind, advertising.months);
      setSent({
        reference,
        reasonLabel: activeReason.label,
        email: trimmedEmail,
      });
    } catch {
      setError({ text: "Could not reach the form service. Check your connection and try again." });
    } finally {
      setSubmitting(false);
    }
  }

  function resetForm() {
    setSent(null);
    setError(null);
    setMessage("");
    setTimeframe("");
    setPageUrl("");
  }

  if (sent) {
    return (
      <div
        ref={sentRef}
        tabIndex={-1}
        role="status"
        className="rounded-[var(--r-m)] border border-[var(--rule)] border-t-[4px] border-t-[var(--good)] bg-[var(--surface)] p-6 sm:p-9 focus:outline-none"
        style={{ boxShadow: "var(--shadow-2)" }}
      >
        <div
          className="inline-flex items-center gap-2 rounded-[var(--r-pill)] px-3.5 py-1.5 text-[14px] font-[620]"
          style={{
            background: "color-mix(in srgb, var(--good) 14%, var(--surface))",
            color: "var(--good-text)",
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true">
            <path d="M5 12l5 5L20 7" />
          </svg>
          Message sent
        </div>

        <h2 className="h3 mt-4 text-[var(--ink)]">Thank you. We have your message.</h2>
        <p className="mt-3 max-w-[54ch] text-[17px] leading-[1.6] text-[var(--ink-2)]">
          Your note has gone straight to the Scotland Counted desk. We will reply to {sent.email}.
        </p>

        <dl className="mt-6 grid gap-4 rounded-[var(--r-s)] border border-[var(--rule)] bg-[var(--paper)] p-4 sm:grid-cols-2">
          <div>
            <dt className="kicker">Topic</dt>
            <dd className="ui mt-1 text-[16px] font-[580] text-[var(--ink)]">{sent.reasonLabel}</dd>
          </div>
          <div>
            <dt className="kicker">Reference</dt>
            <dd className="ui mt-1 font-mono text-[15px] font-[600] text-[var(--action-text)] tabular-nums">
              {sent.reference}
            </dd>
          </div>
        </dl>

        <div className="mt-7 flex flex-wrap gap-3">
          <button type="button" onClick={resetForm} className="btn btn-primary">
            Send another message
          </button>
          <Link href="/" className="btn btn-ghost">
            Back to home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      onChangeCapture={advertising ? () => {
        if (!startedAdvert.current) {
          startedAdvert.current = measureAdvertEnquiry("start", advertising.kind, advertising.months);
        }
      } : undefined}
      noValidate
      className="rounded-[var(--r-m)] border border-[var(--rule)] bg-[var(--surface)] p-6 sm:p-8"
      style={{ boxShadow: "var(--shadow-2)" }}
    >
      <input
        type="text"
        name="botcheck"
        value={botcheck}
        onChange={(e) => setBotcheck(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="sr-only"
      />

      {advertising ? (
        <div>
          <h3>{advertising.title} enquiry</h3>
          <p aria-live="polite" className="mt-2 font-semibold text-[var(--action-text)]">{advertising.selection}</p>
          {advertising.listed && <a href="#placements" className="underline underline-offset-4">Change your selection</a>}
        </div>
      ) : <>
      <div className="mb-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="kicker text-[var(--action-text)]">Write to Scotland Counted</p>
          <p className="ui text-[13.5px] font-[560] text-[var(--muted)] tabular-nums">
            Step {doneSteps} of 3 ready
          </p>
        </div>
        <div
          aria-hidden="true"
          className="mt-3 h-1.5 w-full overflow-hidden rounded-[var(--r-pill)] bg-[var(--surface-2)]"
        >
          <div
            className="h-full rounded-[var(--r-pill)] bg-[var(--action)] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      <fieldset>
        <legend className="kicker text-[var(--action-text)]">1. Pick a topic</legend>
        <p className="mt-1.5 text-[15.5px] leading-[1.55] text-[var(--ink-2)]">
          Choose what fits best. Extra fields below adjust to match.
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {CONTACT_REASONS.map((reason, idx) => {
            const active = reason.id === reasonId;
            const spanFull = idx === CONTACT_REASONS.length - 1;
            return (
              <button
                key={reason.id}
                type="button"
                aria-pressed={active}
                onClick={() => selectReason(reason.id)}
                className={`group flex items-start gap-3.5 rounded-[var(--r-s)] border p-4 text-left transition-all cursor-pointer ${
                  spanFull ? "sm:col-span-2" : ""
                } ${
                  active
                    ? "border-[var(--action)] bg-[var(--action-tint)]"
                    : "border-[var(--rule-strong)] bg-[var(--paper)] hover:border-[var(--action)]"
                }`}
              >
                <span
                  className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] transition-colors ${
                    active
                      ? "bg-[var(--action)] text-[var(--action-ink)]"
                      : "bg-[var(--surface-2)] text-[var(--ink-2)] group-hover:text-[var(--action-text)]"
                  }`}
                >
                  <ReasonIcon id={reason.id} />
                </span>

                <span className="min-w-0 flex-1">
                  <span className="ui block text-[15.5px] font-[620] leading-[1.3] text-[var(--ink)]">
                    {reason.label}
                  </span>
                  <span className="mt-1 block text-[14.5px] leading-[1.45] text-[var(--ink-2)]">
                    {reason.summary}
                  </span>
                </span>

                <span
                  aria-hidden="true"
                  className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                    active
                      ? "border-[var(--action)] bg-[var(--action)] text-[var(--action-ink)]"
                      : "border-[var(--rule-strong)] bg-transparent"
                  }`}
                >
                  {active && (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2">
                      <path d="M5 12l5 5L20 7" />
                    </svg>
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </fieldset>
      </>}

      <div className="mt-8 border-t border-[var(--rule)] pt-7">
        <p className="kicker text-[var(--action-text)]">{advertising ? "Your details" : "2. Your details"}</p>
        <p className="mt-1.5 text-[15.5px] leading-[1.55] text-[var(--ink-2)]">
          Add your name and email address so we can reply to you.
        </p>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={nameUid} className="ui mb-2 block text-[15px] font-[580] text-[var(--ink)]">
              Your name
            </label>
            <input
              ref={nameRef}
              id={nameUid}
              type="text"
              required
              autoComplete="name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error?.field === "name") setError(null);
              }}
              maxLength={80}
              placeholder="First name or full name"
              className={inputCls}
              style={error?.field === "name" ? errorFieldStyle : undefined}
            />
          </div>

          <div>
            <label htmlFor={emailUid} className="ui mb-2 block text-[15px] font-[580] text-[var(--ink)]">
              Email address
            </label>
            <input
              ref={emailRef}
              id={emailUid}
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error?.field === "email") setError(null);
              }}
              maxLength={254}
              placeholder="you@example.org.uk"
              className={inputCls}
              style={error?.field === "email" ? errorFieldStyle : undefined}
            />
          </div>

          {activeReason.showOrganisation && (
            <div className="sm:col-span-2">
              <label htmlFor={orgUid} className="ui mb-2 block text-[15px] font-[580] text-[var(--ink)]">
                {activeReason.organisationLabel}
              </label>
              <input
                id={orgUid}
                type="text"
                value={advertising?.business ?? organisation}
                onChange={(e) => (advertising?.setBusiness ?? setOrganisation)(e.target.value)}
                maxLength={advertising ? 100 : 120}
                placeholder={advertising ? "Your business name" : "For example, Ayrshire food bank or local paper"}
                className={inputCls}
              />
            </div>
          )}
        </div>
      </div>

      <div className="mt-8 border-t border-[var(--rule)] pt-7">
        <p className="kicker text-[var(--action-text)]">{advertising ? "About your business" : "3. Write your note"}</p>
        <p className="mt-1.5 text-[15.5px] leading-[1.55] text-[var(--ink-2)]">
          {activeReason.messageHint}
        </p>

        {(activeReason.showPageUrl || activeReason.showTimeframe) && (
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {activeReason.showPageUrl && (
              <div className={activeReason.showTimeframe ? "" : "sm:col-span-2"}>
                <label htmlFor={pageUid} className="ui mb-2 block text-[15px] font-[580] text-[var(--ink)]">
                  Page link or title (optional)
                </label>
                <input
                  id={pageUid}
                  type="text"
                  value={pageUrl}
                  onChange={(e) => setPageUrl(e.target.value)}
                  maxLength={300}
                  placeholder="Paste the page link or name the council"
                  className={inputCls}
                />
              </div>
            )}

            {activeReason.showTimeframe && (
              <div className={activeReason.showPageUrl ? "" : "sm:col-span-2"}>
                <label htmlFor={timeUid} className="ui mb-2 block text-[15px] font-[580] text-[var(--ink)]">
                  {activeReason.timeframeLabel}
                </label>
                <input
                  id={timeUid}
                  type="text"
                  value={timeframe}
                  onChange={(e) => setTimeframe(e.target.value)}
                  maxLength={80}
                  placeholder="For example, Friday or next month"
                  className={inputCls}
                />
              </div>
            )}
          </div>
        )}

        <div className="mt-4">
          <div className="mb-2 flex items-baseline justify-between gap-2">
            <label htmlFor={msgUid} className="ui text-[15px] font-[580] text-[var(--ink)]">
              Your message
            </label>
            <span className="ui text-[13.5px] text-[var(--muted)] tabular-nums">
              {messageChars} / 4000
            </span>
          </div>
          <textarea
            ref={messageRef}
            id={msgUid}
            required
            rows={5}
            maxLength={4000}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              if (error?.field === "message") setError(null);
            }}
            placeholder="Type your message here..."
            className={`${inputCls} min-h-[144px] resize-y`}
            style={error?.field === "message" ? errorFieldStyle : undefined}
          />
          <p className="mt-2 text-[14px] leading-[1.45] text-[var(--muted)]">
            {advertising ? "Please use at least 15 characters. This is an enquiry only." : "Please leave out private bank or case details."}
          </p>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="mt-6 rounded-[var(--r-s)] border border-[var(--bad)] px-4 py-3 text-[15px] font-[580] text-[var(--bad-text)]"
          style={{ background: "color-mix(in srgb, var(--bad) 10%, var(--surface))" }}
        >
          {error.text}
        </div>
      )}

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--rule)] pt-6">
        <button
          type="submit"
          disabled={submitting}
          className="btn btn-primary justify-center px-7 disabled:opacity-60"
        >
          {submitting ? "Sending message..." : advertising ? "Send enquiry" : "Send message"}
        </button>

        <p className="ui text-[14px] text-[var(--muted)]">
          {advertising ? "We’ll reply by email." : "Read by our editorial team only."}
        </p>
      </div>
    </form>
  );
}
