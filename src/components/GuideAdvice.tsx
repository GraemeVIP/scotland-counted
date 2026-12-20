import Link from "@/components/IntentLink";

export default function GuideAdvice({ question, children }: { question: string; children: string }) {
  return (
    <aside
      id="guide-advice"
      data-advice-guide=""
      aria-label="Free advice from Scotland Counted"
      className="ui no-print my-6 flex flex-wrap items-center gap-x-5 gap-y-3 rounded-xl border border-[var(--rule)] bg-[var(--action-tint)] p-5"
    >
      <div className="min-w-0 flex-[1_1_22rem]">
        <strong className="block text-[17px] leading-snug text-[var(--ink)]">{question}</strong>
        <span className="mt-1 block text-[16px] leading-normal text-[var(--ink-2)]">{children}</span>
      </div>
      <Link href="/advice" className="btn btn-primary shrink-0 justify-center max-sm:w-full">
        Ask for free advice <span aria-hidden="true">→</span>
      </Link>
    </aside>
  );
}
