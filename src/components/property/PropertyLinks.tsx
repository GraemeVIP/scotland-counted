import Link from "@/components/IntentLink";
import { guides, type Guide } from "@/lib/lbtt/guides";

export default function PropertyLinks({ current }: { current: Guide }) {
  return (
    <nav className="mt-10 border-y border-[var(--rule)] py-6" aria-label="Buying a home in Scotland">
      <h2 className="h3 mb-5">Buying a home in Scotland</h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {Object.entries(guides).filter(([key]) => key !== current).map(([, item]) => (
          <Link key={item.href} href={item.href} className="group block no-underline">
            <span className="font-semibold text-[var(--action-text)] group-hover:underline">{item.label} →</span>
            <span className="mt-1 block text-[16px] leading-snug text-[var(--ink-2)]">{item.detail}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
