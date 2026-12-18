"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { mergeGrantLetter, type prepareGrantDraft } from "@/lib/crisisGrantCheck";
import { GrantContact } from "./CrisisGrantCouncil";
import styles from "./CrisisGrantCheck.module.css";

type Part = "subject" | "message";
type Edits = Partial<Record<Part, { original: string; text: string }>>;
const field = "block w-full rounded-lg border border-[var(--rule-strong)] bg-[var(--surface)] px-3 py-2 text-base leading-relaxed text-[var(--ink)]";
const link = "text-[15px] font-semibold text-[var(--action-text)] underline underline-offset-2";

export default function CrisisGrantEmail({ application, slug, expanded, onToggle, onReview, onAmounts, chance, nextDetail }: {
  nextDetail?: { label: string; go: () => void };
  application: ReturnType<typeof prepareGrantDraft>;
  slug: string;
  expanded: boolean;
  onToggle: () => void;
  onReview: () => void;
  onAmounts: () => void;
  chance: string;
}) {
  const subjectInput = useRef<HTMLInputElement>(null);
  const messageInput = useRef<HTMLTextAreaElement>(null);
  const [edits, setEdits] = useState<Edits>({});
  const [copied, setCopied] = useState<{ text: string; status: string } | null>(null);
  const generated = { subject: application.subject, message: application.preview };
  const subject = edits.subject?.text ?? generated.subject;
  const merged = edits.message ? mergeGrantLetter(edits.message.original, edits.message.text, generated.message) : generated.message;
  const message = merged ?? edits.message?.text ?? "";
  const subjectChanged = edits.subject && edits.subject.original !== generated.subject && edits.subject.text !== generated.subject;
  const changed = merged === null || subjectChanged;
  const blocked = application.hasErrors || changed;

  // Follow the changed line without taking the cursor away from the answer.
  // A matching hidden block measures wrapping at the editor’s actual width.
  const previous = useRef(message);
  const measure = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const input = messageInput.current;
    const mirror = measure.current;
    if (!input || !mirror || !input.clientWidth || document.activeElement === input) {
      if (document.activeElement === input) previous.current = message;
      return;
    }
    const before = previous.current;
    if (before === message) return;
    previous.current = message;
    let at = 0;
    while (at < before.length && before[at] === message[at]) at++;
    mirror.style.width = input.clientWidth + "px";
    mirror.textContent = message.slice(0, at) + "M";
    const bottom = mirror.offsetHeight;
    const top = bottom - parseFloat(getComputedStyle(input).lineHeight);
    if (top < input.scrollTop || bottom > input.scrollTop + input.clientHeight) {
      input.scrollTop = Math.max(0, top - input.clientHeight / 3);
    }
    mirror.textContent = "";
  }, [message, expanded]);

  function edit(key: Part, text: string) {
    setCopied(null);
    const original = (key === "message" ? merged === null : subjectChanged) ? edits[key]!.original : generated[key];
    setEdits({ ...edits, [key]: text === generated[key] ? undefined : { original, text } });
  }

  function resolve(keep: boolean) {
    const resolved = { ...edits };
    if (subjectChanged) resolved.subject = keep ? { original: generated.subject, text: subject } : undefined;
    if (merged === null) resolved.message = keep ? { original: generated.message, text: message } : undefined;
    setEdits(resolved);
    setCopied(null);
  }

  async function copy(key: Part) {
    const isSubject = key === "subject";
    const text = isSubject ? subject : message;
    try {
      await navigator.clipboard.writeText(text);
      setCopied({ text, status: isSubject ? "Subject copied." : "Letter copied. Paste it into your email or the council form." });
    } catch {
      const input = isSubject ? subjectInput.current : messageInput.current;
      input?.focus();
      input?.select();
      setCopied({ text, status: "The text is selected. Choose Copy on your device." });
    }
  }

  return (
    <aside id="grant-letter" aria-label="Your letter" className={`${styles.letter} ${expanded ? styles.expanded : ""}`}>
      <div className="flex items-center justify-between gap-2 rounded-t-[15px] bg-[#142c54] px-4 py-2 text-white">
        <div>
          <h3 className="text-lg font-semibold">Your letter</h3>
          <button type="button" className="text-[15px] font-medium text-[#c4eaff] underline underline-offset-2" onClick={onReview}>
            {application.earned}/{application.total} points · Review
          </button>
        </div>
        <button className={`${styles.mobile} shrink-0 rounded-full bg-white px-3 py-2 text-base font-semibold text-[#142c54]`} type="button"
          aria-expanded={expanded} aria-controls="grant-paper" onClick={onToggle}>{expanded ? "Hide letter" : "View & edit"}</button>
        <span className="hidden text-right text-[15px] font-medium min-[920px]:block">{chance}</span>
      </div>
      <div id="grant-paper" className={styles.paper}>
        {application.hasErrors ? (
          <div role="alert" className="text-base">Check the two amounts before copying. <button type="button" className={link} onClick={onAmounts}>Check my figures</button></div>
        ) : changed ? (
          <div className="space-y-2 rounded-lg border border-[var(--rule-strong)] bg-[var(--surface-2)] p-3 text-[15px]">
            <p role="alert">You edited a part that’s changed. We’ve kept your text below.</p>
            <details><summary className="cursor-pointer font-semibold">Compare the new wording</summary>
              <p className="mt-2 whitespace-pre-wrap">{generated.subject}{"\n\n"}{generated.message}</p>
            </details>
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              <button type="button" className={link} onClick={() => resolve(true)}>Keep my edits</button>
              <button type="button" className={link} onClick={() => resolve(false)}>Use new wording</button>
            </div>
          </div>
        ) : null}
        <div className="space-y-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label htmlFor="grant-email-subject" className="font-semibold">Email subject</label>
            <button type="button" className={link} disabled={!subject.trim() || blocked} onClick={() => copy("subject")}>Copy subject</button>
          </div>
          <input id="grant-email-subject" className={field} ref={subjectInput} autoComplete="off"
            value={subject} onChange={(e) => edit("subject", e.target.value)} />
        </div>
        <div className="space-y-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label htmlFor="grant-email-message" className="block text-[15px] font-semibold">Edit your letter here</label>
            <button className={link} disabled={!message.trim() || blocked} type="button" onClick={() => copy("message")}>Copy letter</button>
          </div>
          <div ref={measure} aria-hidden="true" className="pointer-events-none invisible absolute whitespace-pre-wrap px-3 py-2 text-base leading-relaxed [overflow-wrap:anywhere]" />
          <textarea id="grant-email-message" ref={messageInput} autoComplete="off" className={`${field} ${styles.message}`}
            value={message} onChange={(e) => edit("message", e.target.value)} />
        </div>
        <p className="text-[15px] leading-snug text-[var(--ink-2)]" role="status">
          {copied && !blocked && (copied.text === message || copied.text === subject) ? copied.status :
            message.includes("[Your name]") ? "Check the facts and replace [Your name] before sending." : "Read it through and check all the details are right."}
        </p>
        {nextDetail && !blocked && (
          <button type="button" onClick={nextDetail.go} className="rounded-lg bg-[var(--surface-2)] px-3 py-2 text-left text-[15px] font-semibold text-[var(--action-text)] underline underline-offset-2">
            +1 · {nextDetail.label}
          </button>
        )}
        <div id="grant-contact" className="space-y-1 border-t border-[var(--rule)] pt-2">
          <GrantContact slug={slug} />
          <p className="text-[15px] leading-snug text-[var(--ink-2)]">Only email a claim if the council accepts it. Nothing is sent from here.</p>
        </div>
      </div>
    </aside>
  );
}
