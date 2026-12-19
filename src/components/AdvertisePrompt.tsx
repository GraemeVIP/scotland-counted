import Link from "@/components/IntentLink";

export default function AdvertisePrompt({ placement }: { placement: "home" | "article" }) {
  return (
    <aside aria-label="Advertising on Scotland Counted" className={placement === "home" ? "mt-6 no-print" : "mx-auto mt-10 max-w-[1120px] no-print"}>
      <Link
        href="/advertise#examples"
        data-advertise={placement}
        className="group flex flex-col items-start gap-4 rounded-[var(--r-m)] border border-[var(--rule)] bg-[var(--action-tint)] p-5 no-underline hover:border-[var(--action-text)] sm:p-7 md:flex-row md:items-center md:gap-6"
      >
        <svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" className="hidden size-12 shrink-0 text-[var(--action-text)] sm:block">
          <path d="M5 19 10 7h28l5 12M8 24v17h32V24M5 19a4.75 5 0 0 0 9.5 0 4.75 5 0 0 0 9.5 0 4.75 5 0 0 0 9.5 0 4.75 5 0 0 0 9.5 0ZM14.5 19 17 7m7 12V7m9.5 12L31 7M15 41V30h8v11m6-11h5v5h-5z" />
        </svg>
        <div className="grow">
          <h2 className="text-2xl font-bold leading-tight tracking-tight text-[var(--ink)]">Run a business in Scotland?</h2>
          <p className="mt-1.5 max-w-[62ch] text-base leading-relaxed text-[var(--ink-2)]">Advertise on Scotland Counted. Choose the areas you cover or the pages your customers read.</p>
        </div>
        <span className="ui inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-[var(--action)] px-5 py-3 text-base font-semibold leading-tight text-white group-hover:underline">
          See adverts and prices <span aria-hidden="true">→</span>
        </span>
      </Link>
    </aside>
  );
}
