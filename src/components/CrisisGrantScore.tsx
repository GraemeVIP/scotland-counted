import type { prepareGrantDraft, GrantScoreTarget } from "@/lib/crisisGrantCheck";

type Application = ReturnType<typeof prepareGrantDraft>;

export default function CrisisGrantScore({ application, onAdd }: {
  application: Application;
  onAdd: (target: GrantScoreTarget) => void;
}) {
  const { earned, total, sections } = application;
  const breakdown = (
    <ul className="divide-y divide-[var(--rule)]">
      {sections.map(({ title, points }) => {
        const count = points.filter((item) => item.earned).length;
        const supplied = points.filter((item) => item.earned).map((item) => item.label);
        return (
          <li key={title} className="space-y-1 py-3">
            <div className="flex items-baseline justify-between gap-3 font-semibold">
              <span>{title}</span>
              <span className={`tnum shrink-0 ${count === 2 ? "text-[var(--good-text)]" : ""}`}>{count} / 2</span>
            </div>
            {supplied.length > 0 && <p className="text-[15px] leading-relaxed text-[var(--ink-2)]">
              <span aria-hidden="true" className="font-semibold text-[var(--good-text)]">✓ </span>
              {supplied.join(" · ")}
            </p>}
            {points.filter((item) => !item.earned).map(({ label, target }) => (
              <button key={label} type="button" onClick={() => onAdd(target)}
                className="flex items-baseline gap-2 py-1 text-left text-[15px] font-semibold text-[var(--action-text)]">
                <span className="shrink-0">+1</span>
                <span className="underline underline-offset-2">{label}</span>
              </button>
            ))}
          </li>
        );
      })}
    </ul>
  );

  return (
    <div className="rounded-xl border border-[var(--rule-strong)] bg-[var(--surface)] p-4 text-base sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-xl font-semibold">Your application score</h3>
        <strong role="status" aria-atomic="true" className="tnum text-2xl text-[var(--action-text)]">{earned} / {total} <span className="text-base">points</span></strong>
      </div>
      <div aria-hidden="true" className="my-3 flex gap-1">
        {Array.from({ length: total }, (_, index) => <span key={index} className={`h-2 flex-1 rounded-sm ${index < earned ? "bg-[var(--action-text)]" : "bg-[var(--rule)]"}`} />)}
      </div>
      <p className="text-[15px] leading-relaxed text-[var(--ink-2)]">We give one point for each detail you’ve covered. Yes and No count equally. The council doesn’t use this score. You can apply at any point.</p>
      {breakdown}
    </div>
  );
}
