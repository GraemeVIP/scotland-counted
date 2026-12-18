"use client";

import { type prepareGrantDraft, type CrisisGrantAnswers, type GrantDraft } from "@/lib/crisisGrantCheck";

const fieldClass = "block w-full min-w-0 rounded-lg border border-[var(--rule-strong)] bg-[var(--surface)] px-3 py-2.5 text-base font-normal text-[var(--ink)]";
const small = "text-[15px] font-normal leading-relaxed text-[var(--ink-2)]";
const pounds = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" });

type Props = {
  application: ReturnType<typeof prepareGrantDraft>;
  draft: GrantDraft;
  setDraft: (draft: GrantDraft) => void;
  answers: CrisisGrantAnswers;
};

export default function CrisisGrantDraft({ application, draft, setDraft, answers, part }: Props & {
  part: "event" | "need" | "risk" | "money" | "support";
}) {
  const { prompts, gap, conflict } = application;
  function field(key: keyof GrantDraft, title: string, hint?: string) {
    const numeric = key === "available" || key === "cost";
    const props = {
      id: `grant-draft-${key}`, value: draft[key], className: fieldClass, autoComplete: "off",
      onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setDraft({ ...draft, [key]: event.target.value });
      },
    };
    return (
      <label className="block min-w-0 space-y-1.5 text-base font-semibold">
        <span className="block">{title}</span>
        {hint && <span className={`block ${small}`}>{hint}</span>}
        {numeric ? <input {...props} inputMode="decimal" maxLength={16} /> :
          <textarea {...props} rows={key === "when" || key === "next" ? 1 : 2} maxLength={600} />}
        {(numeric || draft[key].trim()) && prompts[key] && (
          <span className="block text-[15px] font-medium text-[var(--warn-text)]">{prompts[key]}</span>
        )}
      </label>
    );
  }

  const needHint = {
    travel: "Where do you need to get to, why today and what does the fare cost?",
    disaster: "Which things can’t you use now? List what you need to replace first.",
    debt: "Most debts are excluded. List any urgent living costs separately from what you owe.",
    essentials: "What have you got left and how long will it last? List each cost.",
    other: "", unsure: "", "": "",
  }[answers.cost];

  if (part === "event") return (
    <div className="space-y-3">
      {field("event", "What’s left you short?", answers.sameRequest === "changed" ? "Include what’s changed since your last claim." : "A sentence or two is fine. Say what happened, even if it’s built up over time.")}
      {field("when", "When did this happen?", "A day or a rough date is fine.")}
      <details className="rounded-lg border border-[var(--rule)] bg-[var(--surface)] p-4">
        <summary className="cursor-pointer text-base font-semibold">What’s missing from “I’m skint and need money”?</summary>
        <div className="mt-3 space-y-3 text-base">
          <p>How long does the money have to last? What will you go without? The person reading your form won’t know unless you tell them.</p>
          <p><strong>Here’s a made up example.</strong> “My pay was due on Monday. Work says it’ll be Friday now. I’ve got £4 and enough food for tonight. Food for me until Friday will cost about £19. I’m £15 short and I’ve nothing for breakfast tomorrow.”</p>
          <p>Use your own dates and amounts. If you don’t know when you’ll get paid, say that. You don’t need a long story.</p>
        </div>
      </details>
    </div>
  );
  if (part === "need") return field("need", "What do you need to pay for?", needHint || "List what you need and how long it has to last.");
  if (part === "risk") return field("risk", "What will happen without help?", "Say who will be affected, what they’ll go without and how soon.");
  if (part === "support") return (
    <div className="space-y-4">
      {field("next", "When will you next have money?", "Give a day or date. If you don’t know, say so.")}
      {field("help", "Anything else about your money? (optional)", "Explain if a figure is a rough guess or if you can’t use money in an account.")}
    </div>
  );
  return (
      <fieldset className="min-w-0 space-y-3 rounded-xl border border-[var(--rule)] bg-[var(--surface)] p-4">
        <legend className="px-1 text-lg font-semibold">How much are you short?</legend>
        <p className={small}>Add up what you need until your next payment. Include savings or other help you can use in time. Put 0 if you have nothing. Leave a box blank if you’re unsure.</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {field("cost", "Total cost (£)")}
          {field("available", "Money you can use (£)")}
        </div>
        <div role="status" className="space-y-2">
          {gap !== null && <p className="text-base">{gap > 0 ? <>You’re short by <strong className="tnum text-xl">{pounds.format(gap / 100)}</strong>. This is the gap in your figures. The council decides what it can pay.</> : "Your figures cover the cost. Check you’ve used the same dates for both sums."}</p>}
          {conflict && <p className="text-base font-semibold text-[var(--warn-text)]">These figures don’t match your earlier answer about money you can use. Check both before copying.</p>}
        </div>
      </fieldset>
  );
}
