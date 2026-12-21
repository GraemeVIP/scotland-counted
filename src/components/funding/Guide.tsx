import { HomeAnswer, HomeQuestions } from "@/components/HomeGuideAnswers";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "@/components/IntentLink";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Page } from "@/components/Blocks";
import PropertyLinks from "@/components/property/PropertyLinks";
import { checkerPath, funding, sources, type FundingPage } from "@/lib/funding/guides";
import { guides } from "@/lib/lbtt/guides";
import { meta } from "@/lib/seo";

type Topic = FundingPage | "report";
const pages = {
  ...funding,
  report: {
    ...guides.report, title: "Home Report cost Scotland",
    intro: "Selling your home? You’ll usually need to pay for a Home Report. If you’re buying, ask the seller for a copy before you pay for a survey of your own.",
    alt: "A surveyor checks a wall near the floor of a Scottish flat",
  },
};
const photo = (key: Topic) => `/images/editorial/sc-home-${key}.webp`;
export function guideMeta(key: Topic, title: string, description: string) {
  return meta({ title, description, path: pages[key].href, image: photo(key), imageAlt: pages[key].alt, imageType: "image/webp" });
}

export default function Guide({ topic, children, tool }: { topic: Topic; children: ReactNode; tool?: ReactNode }) {
  const page = pages[topic];
  const report = topic === "report";
  const hub = topic === "funding";
  return <>
    <Breadcrumbs crumbs={[
      { name: "Home", path: "/" },
      report ? { name: "Your money", path: "/money" } : { name: "Benefits", path: "/benefits" },
      ...(!hub && !report ? [{ name: "Home energy", path: funding.funding.href }] : []),
      { name: page.label, path: page.href },
    ]} />
    <Page>
      <header className="grid items-center gap-6 pb-9 pt-5 md:grid-cols-[1.25fr_1fr] md:gap-10 md:py-12">
        <div>
          <p className="mb-4 text-[15px] font-semibold text-[var(--action-text)]">{report ? "Buying and selling" : "Help with home costs"} · Checked 21 December 2026</p>
          <h1 className="text-[clamp(34px,4.5vw,60px)] font-semibold leading-[1.06] tracking-[-0.04em] text-balance">{page.title}</h1>
          <p className="mt-5 max-w-[52ch] text-[19px] leading-relaxed text-[var(--ink-2)]">{page.intro}</p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            {report ? <a className="btn btn-primary" href="#quote">Check your quote ↓</a>
              : <Link className="btn btn-primary" href={hub ? "#check" : checkerPath}>Check what help you could get {hub ? "↓" : "→"}</Link>}
            {!report && <a className="text-base font-semibold underline underline-offset-4" href="tel:08088082282">Call Home Energy Scotland</a>}
          </div>
        </div>
        <div className="relative aspect-[2/1] overflow-hidden rounded-[var(--r-m)] md:aspect-[3/2]">
          <Image src={photo(topic)} alt={page.alt} fill loading="eager" sizes="(min-width: 768px) 480px, 100vw" className="object-cover" />
        </div>
      </header>
      <nav
        aria-label={report ? "Buying a home guides" : "Home energy grant guides"}
        className="mb-8 flex flex-wrap gap-2 border-y border-[var(--rule)] py-3.5"
      >
        {(report
          ? Object.entries(guides).map(([key, item]) => ({ key, href: item.href, label: item.label }))
          : Object.entries(funding).map(([key, item]) => ({
              key,
              href: item.href,
              label: key === "funding" ? "All grants & checker" : item.label,
            }))
        ).map((item) => {
          const active = item.key === topic;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`ui rounded-full border px-3.5 py-1.5 text-[14.5px] font-[580] no-underline transition-colors ${
                active
                  ? "border-[var(--brand)] bg-[var(--brand)] text-white"
                  : "border-[var(--rule-strong)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--brand)] hover:text-[var(--action-text)]"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
      <HomeAnswer topic={topic} />
      {tool}
      <div className="grid items-start gap-10 border-t border-[var(--rule)] py-10 lg:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)]">
        <article className="min-w-0 max-w-[66ch] space-y-5 text-[18px] leading-[1.65] [&_a]:font-medium [&_a]:text-[var(--action-text)] [&_a]:underline [&_a]:underline-offset-4 [&_h2]:text-[27px] [&_h2]:font-semibold [&_h2]:leading-tight [&_h2:not(:first-child)]:pt-5 [&_li]:mb-2 [&_ul]:list-disc [&_ul]:pl-6">
          {children}
        </article>
        <aside className="rounded-[var(--r-m)] border border-[var(--rule)] bg-[var(--surface)] p-6 text-[17px] leading-relaxed">
          {report ? <>
            <h2 className="h3">Before you make an offer</h2>
            <p className="my-4">Use the value in the report and the price you want to pay. See what you may need in cash if the bank lends less than you hoped.</p>
            <Link className="font-semibold text-[var(--action-text)] underline" href={guides.costs.href}>Check your full buying costs →</Link>
          </> : <>
            <h2 className="h3">Get free advice</h2>
            <p className="my-3">Call Home Energy Scotland on <a className="font-semibold underline" href="tel:08088082282">0808 808 2282</a>. Ask what help you can get before you book work.</p>
            <a className="font-semibold text-[var(--action-text)] underline" href={sources.contact}>Ask for a call or email →</a>
            <p className="mt-5 border-t border-[var(--rule)] pt-5">Need money for heat today? <Link className="underline" href="/crisis-grant-scotland#numbers">Find your council’s Crisis Grant team</Link>.</p>
          </>}
        </aside>
      </div>
      <HomeQuestions topic={topic} />
      {report ? <PropertyLinks current="report" /> : <nav aria-label="Help to heat your home" className="border-t border-[var(--rule)] pt-8">
        <h2 className="h3 mb-5">More help for your home</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {Object.entries(funding).filter(([key]) => key !== topic).map(([, item]) =>
            <Link key={item.href} className="flex items-center justify-between gap-3 rounded-xl border border-[var(--rule)] bg-[var(--surface)] p-4 text-[17px] font-semibold text-[var(--action-text)] hover:underline" href={item.href}>
              {item.label}<span aria-hidden="true">→</span>
            </Link>)}
        </div>
      </nav>}
    </Page>
  </>;
}
