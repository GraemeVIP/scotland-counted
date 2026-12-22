import { HomeAnswer, HomeQuestions } from "@/components/HomeGuideAnswers";
import type { ReactNode } from "react";
import Link from "@/components/IntentLink";
import { Page, PageHeader, ContentFrame } from "@/components/Blocks";
import Breadcrumbs from "@/components/Breadcrumbs";
import PropertyLinks from "./PropertyLinks";
import { guides, type Guide } from "@/lib/lbtt/guides";

export const sources = {
  registration: "https://www.ros.gov.uk/?a=75265",
  security: "https://kb.ros.gov.uk/fees/registration-fees",
  home: "https://www.mygov.scot/buy-home/home-report",
  lbtt: "https://revenue.scot/taxes/land-buildings-transaction-tax/residential-property",
  first: "https://revenue.scot/taxes/land-buildings-transaction-tax/lbtt-legislation-guidance/lbtt3001-exemptions-reliefs/lbtt3010-tax-reliefs/lbtt3048-first-time-buyer-relief",
  ads: "https://revenue.scot/taxes/land-buildings-transaction-tax/additional-dwelling-supplement-ads",
};

export default function BuyingGuide({ current, title, intro, example, facts, tool, children }: {
  current: Exclude<Guide, "lbtt" | "report">; title: string; intro: string; example: string;
  facts: [string, string][]; tool: ReactNode; children: ReactNode;
}) {
  const guide = guides[current];
  return <>
    <Breadcrumbs crumbs={[{ name: "Home", path: "/" }, { name: "Homes & Energy", path: "/homes-and-energy" }, { name: guide.label, path: guide.href }]} />
    <Page>
      <PageHeader title={title} eyebrow="Buying a home · Scotland" lede={intro}>
        <a href="#calculator" className="btn btn-primary mt-4">Use the calculator ↓</a>
      </PageHeader>
      <ContentFrame>
        <nav
          aria-label="Buying a home guides"
          className="mb-8 flex flex-wrap gap-2 border-y border-[var(--rule)] py-3.5"
        >
          {Object.entries(guides).map(([key, item]) => {
            const active = key === current;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`ui rounded-full border px-3.5 py-1.5 text-[15px] font-[580] no-underline transition-colors ${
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
        <HomeAnswer topic={current} example={example} rows={facts.map(([value, label]) => ({ label, value }))} />
        <div id="calculator" className="scroll-mt-24">{tool}</div>
        <div className="mt-12 max-w-[72ch] space-y-5 text-[18px] leading-relaxed [&_a]:font-medium [&_a]:text-[var(--action-text)] [&_a]:underline [&_a]:underline-offset-4 [&_h2]:pt-4 [&_h2]:text-[26px] [&_h2]:font-semibold [&_h2]:leading-tight">
          {children}
        </div>
        <HomeQuestions topic={current} />
        <PropertyLinks current={current} />
      </ContentFrame>
    </Page>
  </>;
}
