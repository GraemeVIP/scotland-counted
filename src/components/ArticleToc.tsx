import type { ReactNode } from "react";

type TocItem = { id: string; label: string };

function Links({ items }: { items: TocItem[] }) {
  return (
    <ol className="grid gap-2.5 mt-3">
      {items.map((item, index) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            className="group grid grid-cols-[24px_minmax(0,1fr)] gap-2.5 no-underline text-[15px] leading-[1.4] text-[var(--ink-2)] hover:text-[var(--brand)]"
          >
            <span className="tnum text-[var(--muted)] group-hover:text-[var(--brand)]">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span>{item.label}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}

export default function ArticleToc({ items, sidebarExtra }: { items: TocItem[]; sidebarExtra?: ReactNode }) {
  if (items.length === 0 && !sidebarExtra) return null;

  return (
    <>
      {items.length > 0 && (
        <details className="lg:hidden rounded-[var(--r-s)] border border-[var(--rule)] bg-[var(--surface-2)] p-5 mb-8">
          <summary className="ui cursor-pointer text-[16px] font-[600] text-[var(--ink)]">
            On this page
          </summary>
          <nav aria-label="Article contents">
            <Links items={items} />
          </nav>
        </details>
      )}

      <aside className="hidden lg:block min-w-0 lg:col-start-2 lg:row-start-1">
        <div className="sticky top-24">
          {items.length > 0 && (
            <nav
              aria-label="Article contents"
              className="rounded-[var(--r-m)] border border-[var(--rule)] bg-[var(--surface-2)] p-5"
            >
              <p className="ui text-[15px] font-[620] text-[var(--ink)]">On this page</p>
              <Links items={items} />
            </nav>
          )}
          {sidebarExtra}
        </div>
      </aside>
    </>
  );
}
