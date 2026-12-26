import Image from "next/image";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Page } from "@/components/Blocks";
import Link from "@/components/IntentLink";
import { SectionTile } from "@/components/SectionIcon";
import { councils } from "@/lib/data/councils";
import { COUNCIL_TAX_YEAR } from "@/lib/data/councilTax";
import { metricById } from "@/lib/data/compareAreas";
import { HOMES, hubColor } from "@/lib/data/navigation";
import { bandFor } from "@/lib/data/quickAnswers";
import { guides } from "@/lib/lbtt/guides";
import { checkerPath } from "@/lib/funding/guides";
import { meta } from "@/lib/seo";
import LocalCosts from "./LocalCosts";

const image = "/images/editorial/homes-and-energy-scotland.webp";
const alt = "Solar panels on the roof of a seaside home in Scotland";

export const metadata = meta({
  title: "Homes & Energy Scotland | Buying costs, grants and bills",
  description: "Work out what you need to buy a home in Scotland. Check energy grants, compare local rents and house prices, and see what your household bills could cost.",
  path: HOMES.href,
  image, imageAlt: alt, imageWidth: 1440, imageHeight: 1080, imageType: "image/webp",
});

const prices = metricById("house_price");
const rents = metricById("rent");
const areas = councils.map(({ slug, name }) => ({
  slug, name,
  price: prices?.values[slug] ?? null,
  rent: rents?.values[slug] ?? null,
  rentalArea: rents?.groups?.[slug] ?? null,
  bill: bandFor(slug, "D").total,
})).sort((a, b) => a.name.localeCompare(b.name, "en-GB"));

const sections = [
  { id: "buying", icon: "tax", color: "tax", text: "From your first offer to the day you get the keys, see how much cash you’ll need." },
  { id: "grants", icon: "homes", color: "benefits", text: "Find out which jobs a grant could cover and when you’d need to pay money back." },
  { id: "bills", icon: "money", color: "money", text: "Check what costs most to run at home, or compare places before you move." },
] as const;

export default function HomesAndEnergy() {
  return (
    <>
      <Breadcrumbs crumbs={[{ name: "Home", path: "/" }, { name: HOMES.label, path: HOMES.href }]} />
      <Page>
        <header className="grid items-center gap-6 py-6 md:grid-cols-[1.15fr_1fr] md:gap-10 md:py-10">
          <div>
            <p className="ui mb-4 text-[15px] font-semibold text-[var(--hub-homes)]">Scottish guides and calculators</p>
            <h1 className="text-[clamp(44px,5.4vw,72px)] font-semibold leading-[1.05] tracking-[-0.05em]">
              Homes <span className="serif-accent text-[var(--action-text)]">&amp; Energy</span>
            </h1>
            <p className="mt-5 max-w-[44ch] text-[19px] leading-relaxed text-[var(--ink-2)]">
              Check the cost of a move, find grants to keep your home warm or see how much you could pay in rent and council tax.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 max-sm:[&>a]:w-full max-sm:[&>a]:justify-center">
              <Link href={guides.costs.href} className="btn btn-primary">Work out buying costs <span aria-hidden="true">→</span></Link>
              <Link href={checkerPath} className="btn btn-ghost">Check energy grants <span aria-hidden="true">→</span></Link>
            </div>
            <a href="#local-costs" className="mt-5 inline-block text-base font-semibold text-[var(--action-text)] underline underline-offset-4">Check prices and bills in your area ↓</a>
          </div>
          <Image src={image} alt={alt} width={1440} height={1080} loading="eager" sizes="(min-width: 768px) 510px, 100vw"
            className="aspect-[2/1] w-full rounded-[var(--r-m)] object-cover md:aspect-[4/3]" />
        </header>

        <LocalCosts areas={areas} periods={{ price: prices?.period ?? "", rent: rents?.period ?? "", bill: COUNCIL_TAX_YEAR }} />
        <nav aria-label="Homes and energy guides" className="my-10 grid gap-9 lg:my-14 lg:grid-cols-3 lg:gap-7">
          {HOMES.groups.map(({ heading, items }, index) => {
            const section = sections[index];
            return (
              <section key={heading} id={section.id} className="scroll-mt-24">
                <div className="flex items-center gap-3">
                  <SectionTile name={section.icon} color={hubColor(section.color)} size={42} />
                  <h2 className="text-[24px] font-semibold leading-tight tracking-tight">{heading}</h2>
                </div>
                <p className="my-4 text-[17px] leading-relaxed text-[var(--ink-2)]">{section.text}</p>
                <ul className="divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
                  {items.map(({ href, label }) => (
                    <li key={href}>
                      <Link href={href} className="group flex min-h-14 items-center justify-between gap-3 py-3 text-[17px] font-semibold text-[var(--action-text)] no-underline hover:underline">
                        {label}<span aria-hidden="true" className="motion-safe:transition-transform group-hover:translate-x-1">→</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </nav>
        <aside className="rounded-[var(--r-m)] bg-[var(--action-tint)] p-6">
          <h2 className="h3">Need help with rent or fuel today?</h2>
          <p className="mt-3 max-w-[70ch] text-[17px] leading-relaxed">
            If you can’t pay for heat, <Link className="underline" href="/crisis-grant-scotland#numbers">find your council’s Crisis Grant team</Link>.
            If your rent is more than your benefit covers, <Link className="underline" href="/blog/discretionary-housing-payment-scotland">check if you could get help with the gap</Link>.
          </p>
        </aside>
        <p className="mt-6 text-[15px] leading-relaxed text-[var(--ink-2)]">
          We use the <a className="underline" href={prices?.source.url}>UK House Price Index</a>, <a className="underline" href={rents?.source.url}>private rent figures from the Office for National Statistics</a> and our <Link className="underline" href="/council-tax-bands-scotland">council tax and water bills for all 32 areas</Link>.
        </p>
      </Page>
    </>
  );
}
