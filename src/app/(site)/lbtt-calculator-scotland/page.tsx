import { G } from "@/components/Glossary";
import PropertyLinks from "@/components/property/PropertyLinks";
import { guides } from "@/lib/lbtt/guides";
import Link from "@/components/IntentLink";
import { Page, ContentFrame, PageHeader, HeaderFacts, SectionHead, CTA } from "@/components/Blocks";
import EditorialImage from "@/components/EditorialImage";
import SharePage from "@/components/SharePage";
import QuickAnswer from "@/components/QuickAnswer";
import Faq from "@/components/Faq";
import { GuideTable } from "@/components/GuideTable";
import { JsonLd, faqJsonLd, imageJsonLd, meta } from "@/lib/seo";
import { calculateLbtt, LBTT_DATA } from "@/lib/lbtt/engine";
import LbttCalculator from "./LbttCalculator";
import Breadcrumbs from "@/components/Breadcrumbs";
import NextStepStrip from "@/components/NextStepStrip";

const HERO_IMAGE = {
  src: "/images/editorial/lbtt-calculator-scotland-stamp-duty.webp",
  alt: "House keys and envelope on a Scottish stone cottage windowsill for LBTT guide",
  caption:
    "Buyers in Scotland pay Land and Buildings Transaction Tax (LBTT) to Revenue Scotland instead of Stamp Duty.",
  width: 1200,
  height: 800,
};

export const metadata = meta({
  title: "LBTT calculator Scotland | Stamp Duty and ADS",
  description: "Calculate LBTT in Scotland for 2026/27. See standard bands from £145,000, first time buyer relief to £175,000, and the extra 8% second home charge.",
  path: "/lbtt-calculator-scotland",
  type: "website",
});

const money = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
  maximumFractionDigits: 0,
});

const WORKED_PRICES = [145_000, 175_000, 200_000, 250_000, 300_000, 350_000, 450_000, 600_000];
/** One of the worked prices above, shown in the page header. */
const HEADER_PRICE = 250_000;

const FAQ = [
  {
    q: "Is there Stamp Duty in Scotland?",
    a: "In Scotland the tax is called LBTT. That stands for Land and Buildings Transaction Tax. You pay it to Revenue Scotland.",
  },
  {
    q: "How much is LBTT for first-time buyers in Scotland?",
    a: "If you qualify, you pay no tax on the first £175,000. The usual limit is £145,000. At £175,000 or more you save £600.",
  },
  {
    q: "What is the Additional Dwelling Supplement (ADS) rate in Scotland?",
    a: "For a new purchase the rate is 8%. A contract agreed before 5 December 2024 may use the old rate. It usually applies from £40,000 if you still own another home at the end of the day you buy. Check the rules if you’re replacing your main home.",
  },
  {
    q: "Can I reclaim ADS if I sell my old home later?",
    a: "For purchases from 1 April 2024, you usually have 36 months to sell your old home. The old home must have been your main home at some point in the 36 months before you bought. You must live in the new one as your main home too. Joint buyers have extra rules.",
  },
  {
    q: "When do you have to pay LBTT?",
    a: "Your solicitor usually deals with this when you get the keys. Count 30 days from the day after the deal takes effect. That’s the usual deadline to file. Pay when you file. Filing late does not give you more time to pay.",
  },
];

export default function LbttCalculatorPage() {
  const workedRows = WORKED_PRICES.map((price) => [
    money.format(price),
    money.format(calculateLbtt(price, "standard").totalTax),
    money.format(calculateLbtt(price, "first-time").totalTax),
    money.format(calculateLbtt(price, "additional").totalTax),
  ]);

  return (
    <>
      <Breadcrumbs crumbs={[
          { name: "Home", path: "/" },
          { name: "Homes & Energy", path: "/homes-and-energy" },
          { name: "LBTT calculator Scotland", path: "/lbtt-calculator-scotland" },
        ]} />
      <JsonLd data={faqJsonLd(FAQ)} />
      <JsonLd
        data={imageJsonLd({
          src: HERO_IMAGE.src,
          alt: HERO_IMAGE.alt,
          title: "LBTT calculator Scotland 2026/27",
          width: HERO_IMAGE.width,
          height: HERO_IMAGE.height,
        })}
      />

      <Page>
        <PageHeader
          eyebrow={`Scotland · ${LBTT_DATA.taxYear} residential rates`}
          title="LBTT calculator Scotland"
          lede="Enter your offer to see the tax on your new home. Compare the bill for a first home, a move or an extra property."
          panel={
            <HeaderFacts
              label={`LBTT on a ${money.format(HEADER_PRICE)} home`}
              items={[
                { value: money.format(calculateLbtt(HEADER_PRICE, "standard").totalTax), label: "if you are moving home" },
                { value: money.format(calculateLbtt(HEADER_PRICE, "first-time").totalTax), label: "if you are a first time buyer" },
                { value: money.format(calculateLbtt(HEADER_PRICE, "additional").totalTax), label: "for a second home, with the 8% ADS" },
              ]}
            />
          }
        >
          <SharePage
            title="LBTT calculator Scotland 2026/27"
            text="Free Scottish LBTT (Stamp Duty) calculator for 2026/27, including first-time buyer relief and the 8% second home ADS rate."
            path="/lbtt-calculator-scotland"
            label="Share LBTT calculator"
            className="mt-4"
          />
        </PageHeader>

        <ContentFrame>
          <nav
            aria-label="Buying a home guides"
            className="mb-8 flex flex-wrap gap-2 border-y border-[var(--rule)] py-3.5"
          >
            {Object.entries(guides).map(([key, item]) => {
              const active = key === "lbtt";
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
          <LbttCalculator />
          <PropertyLinks current="lbtt" />
        </ContentFrame>
        <ContentFrame className="pt-10">
          <QuickAnswer
            answer={{
              label: "LBTT (Stamp Duty) thresholds in Scotland",
              value: "£145,000",
              unit: "standard 0% band",
              detail:
                "You pay no tax on the first £145,000 at the usual rates. This rises to £175,000 if you qualify as a first time buyer. A second home can cost an extra 8% of the full price.",
              rows: [
                { label: "Standard 0% threshold", value: "Up to £145,000" },
                { label: "First-time buyer 0%", value: "Up to £175,000 (saves up to £600)" },
                { label: "Additional property (ADS)", value: "8% on full price (£40,000+)" },
                { label: "Collected by", value: "Revenue Scotland" },
              ],
              asOf: `Current Revenue Scotland rates (${LBTT_DATA.taxYear})`,
              source: {
                publisher: "Revenue Scotland",
                url: "https://revenue.scot/taxes/land-buildings-transaction-tax/residential-property",
              },
              nextStep: {
                label: "Check council tax bands in your area",
                href: "/council-tax-bands-scotland",
              },
            }}
          />
        </ContentFrame>

        <ContentFrame className="pt-10">
          {/* Straight after the tax figure: the bills that come next with a
              new home, and a check on the street before buying. */}
          <NextStepStrip
            heading="Buying? Check these next"
            className="mt-6"
            items={[
              {
                href: "/council-tax-bands-scotland",
                label: "Council tax on the new home",
                blurb: "You pay LBTT once. Council tax comes every year. See the bill, water included.",
              },
              {
                href: "/simd-postcode-checker",
                label: "Check the street first",
                blurb: "See how the postcode ranks on Scotland's official poverty map.",
              },
              {
                href: "/mansion-tax-scotland",
                label: "Over £1 million?",
                blurb: "Check the plans for higher council tax bands and which homes they could affect.",
              },
            ]}
          />
          <EditorialImage
            src={HERO_IMAGE.src}
            alt={HERO_IMAGE.alt}
            caption={HERO_IMAGE.caption}
            aspect="wide"
            className="mt-12"
          />
        </ContentFrame>

        <ContentFrame as="section" className="pt-16">
          <SectionHead
            eyebrow="Official rates"
            title="Residential LBTT bands in Scotland"
          />
          <p className="mt-4 max-w-[66ch] text-[17.5px] leading-[1.6] text-[var(--ink-2)]">
            You pay <G t="lbtt">LBTT</G> in bands. Each rate applies only to the part of the price in that band. If the <Link href="/second-home-stamp-duty-scotland">Additional Dwelling Supplement</Link> applies, you pay an extra 8% on the full price from £40,000.
          </p>
          <p className="mt-4 max-w-[66ch] text-[17px] leading-relaxed">
            This estimate is for one home bought on its own. If you buy several homes together or a shop with a flat, ask your solicitor to check the rules.
            See <a className="underline" href="https://revenue.scot/taxes/land-buildings-transaction-tax/how-submit-amend-or-pay-lbtt/how-pay-lbtt">when to pay Revenue Scotland</a>.
          </p>
          <div className="mt-6">
            <GuideTable
              kicker="Revenue Scotland"
              title="LBTT bands and percentages"
              columns={["Purchase price slice", "Standard rate", "First-time buyer rate"]}
              align={["left", "right", "right"]}
              rows={[
                ["Up to £145,000", "0%", "0%"],
                ["£145,001 to £175,000", "2%", "0%"],
                ["£175,001 to £250,000", "2%", "2%"],
                ["£250,001 to £325,000", "5%", "5%"],
                ["£325,001 to £750,000", "10%", "10%"],
                ["Over £750,000", "12%", "12%"],
              ]}
              caption="First-time buyer relief cannot be claimed on transactions where the 8% Additional Dwelling Supplement applies."
            />
          </div>
        </ContentFrame>

        <ContentFrame as="section" className="pt-16">
          <SectionHead
            eyebrow="Quick reference"
            title="LBTT examples at common Scottish house prices"
          />
          <div className="mt-6">
            <GuideTable
              kicker="Worked examples"
              title="LBTT by property price"
              columns={["Property price", "Moving home", "First-time buyer", "Additional home (+8% ADS)"]}
              align={["left", "right", "right", "right"]}
              rows={workedRows}
              caption="Worked using official Revenue Scotland residential LBTT bands and the 8% ADS rate."
            />
          </div>
          <p className="mt-5 max-w-[66ch] text-[16.5px] leading-[1.6] text-[var(--ink-2)]">
            Say you buy a flat in Dundee for £200,000 at the usual rates. The first £145,000 is free of tax. You pay 2% on the other £55,000. That comes to £1,100.
          </p>
          <p className="mt-4 max-w-[66ch] text-[17px] leading-relaxed">
            Comparing places to buy? Check{" "}
            <Link href="/cheapest-place-to-live-in-scotland">cheapest places in Scotland</Link>,{" "}
            <Link href="/safest-place-to-live-in-scotland">safest places in Scotland</Link> and{" "}
            <Link href="/council-tax-bands-scotland">council tax bands for all 32 councils</Link>. Homes worth over £1 million can also check{" "}
            <Link href="/mansion-tax-scotland">
              Council Tax Bands I and J
            </Link>.
          </p>
        </ContentFrame>

        <ContentFrame as="section" className="pt-16">
          <Faq items={FAQ} kicker="Questions" title="Common questions about LBTT and Stamp Duty in Scotland" />
        </ContentFrame>

        <ContentFrame as="section" className="mt-16 pt-8 border-t-2 border-[var(--ink)]">
          <p className="label mb-4">Official sources</p>
          <ul className="space-y-2.5 text-[15.5px] text-[var(--ink-2)]">
            <li>
              <a
                href="https://revenue.scot/taxes/land-buildings-transaction-tax/residential-property"
                target="_blank"
                rel="noopener noreferrer"
                className="font-[580] text-[var(--ink)]"
              >
                LBTT for residential property transactions
              </a>
              , Revenue Scotland
            </li>
            <li>
              <a
                href="https://revenue.scot/taxes/land-buildings-transaction-tax/additional-dwelling-supplement-ads"
                target="_blank"
                rel="noopener noreferrer"
                className="font-[580] text-[var(--ink)]"
              >
                Additional Dwelling Supplement (ADS) rates and rules
              </a>
              , Revenue Scotland
            </li>
          </ul>
        </ContentFrame>
      </Page>

      <CTA
        title="Compare Scottish council areas before you move"
        body="See house prices, rent, council tax, crime, schools and local pay side by side for any two council areas in Scotland."
        href="/compare-areas"
        cta="Compare two areas"
        secondaryHref="/best-place-to-live-in-scotland"
        secondaryCta="Best places to live"
      />
    </>
  );
}
