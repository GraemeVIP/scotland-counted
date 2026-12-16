import Link from "@/components/IntentLink";
import { Page, ContentFrame, PageHeader, HeaderFacts, SectionHead, CTA, Callout } from "@/components/Blocks";
import EditorialImage from "@/components/EditorialImage";
import SharePage from "@/components/SharePage";
import QuickAnswer from "@/components/QuickAnswer";
import Faq from "@/components/Faq";
import { GuideTable } from "@/components/GuideTable";
import { JsonLd, articleJsonLd, faqJsonLd, imageJsonLd, meta } from "@/lib/seo";
import { TAX_DATA } from "@/lib/tax/engine";
import Breadcrumbs from "@/components/Breadcrumbs";

const HERO_IMAGE = {
  src: "/images/editorial/scottish-budget-2027-28-holyrood.webp",
  alt: "Briefing folders, fountain pen and calculator on a wooden desk overlooking Edinburgh ahead of the Scottish Budget 2027/28",
  caption:
    "Deputy First Minister and Finance Secretary Jenny Gilruth presents the 2027/28 Scottish Budget to the Scottish Parliament on Thursday 3 December 2026.",
  width: 1200,
  height: 800,
};

const PUBLISHED_ISO = "2026-11-21";
const MODIFIED_ISO = "2026-12-03";

export const metadata = meta({
  title: "Scottish Budget 2027/28: Draft Tax Bands & Benefits",
  description:
    "What the 3 December draft Scottish Budget proposes for income tax, benefits, council funding and property tax.",
  path: "/scottish-budget-2027-28",
  type: "article",
  published: PUBLISHED_ISO,
  modified: MODIFIED_ISO,
});

const CURRENT_TAX_TABLE = [
  ["Personal Allowance", "Up to £12,570", "0%", "Set by Westminster (frozen across the UK)"],
  ["Starter rate", "£12,571 to £16,537", "19%", "Threshold rose 7.4% in April 2026"],
  ["Basic rate", "£16,538 to £29,526", "20%", "Threshold rose 7.4% in April 2026"],
  ["Intermediate rate", "£29,527 to £43,662", "21%", "Threshold frozen at £43,662 top end"],
  ["Higher rate", "£43,663 to £75,000", "42%", "Frozen at £43,663 (vs £50,271 in England)"],
  ["Advanced rate", "£75,001 to £125,140", "45%", "Frozen at £75,001"],
  ["Top rate", "Over £125,140", "48%", "3p higher than England's 45% top rate"],
];

const WATCHLIST_TABLE = [
  [
    "Scottish income tax bands (2027/28)",
    "The 42% rate would still start at £43,663. The starter band would extend to £16,676 and the basic band to £30,117.",
    "Every Scottish PAYE worker and pensioner with a tax code starting with S",
  ],
  [
    "£100 energy payment rollout",
    "Scotland separately announced a one-off £100 council tax credit. Check your council for when it will appear and whether you need to apply.",
    "Bands A to D, and bands E to H if you get Council Tax Reduction",
  ],
  [
    "Council funding & 2027/28 council tax",
    "The local government settlement that drives how much all 32 councils put up Band D council tax in April 2027, plus progress on the new Bands I and J mansion tax bill",
    "Every household paying council tax in Scotland",
  ],
  [
    "Scottish Child Payment & benefits uprating",
    "The draft plans a total £40 weekly Scottish Child Payment for eligible children under one from October 2027.",
    "Low income families, disabled people and unpaid carers",
  ],
  [
    "LBTT (Stamp Duty) thresholds",
    "The draft keeps the £145,000 residential nil-rate threshold, £175,000 with first-time buyer relief, and the 8% Additional Dwelling Supplement.",
    "Homebuyers and landlords across Scotland",
  ],
];

const TIMELINE_TABLE = [
  ["Wednesday 28 October 2026", "UK Budget at Westminster sets Scotland's Barnett formula block grant adjustment and announces the £100 energy payment for bands A to D in England"],
  ["Wednesday 18 November 2026", "Council Tax (High Value Dwellings etc.) (Scotland) Bill unveiled at Holyrood, proposing Band I (£1m to £2m) and Band J (£2m+) from April 2028"],
  ["Wednesday 25 November 2026", "Ofgem confirms the 1 January to 31 March 2027 energy price cap: up 26% to £2,166 a year for a typical Direct Debit home"],
  ["Thursday 3 December 2026", "Finance Secretary Jenny Gilruth presents the 2027/28 Scottish Budget statement to the Scottish Parliament alongside Scottish Fiscal Commission forecasts"],
  ["January to February 2027", "Holyrood committees scrutinise the Budget Bill and the Scottish Government negotiates cross party votes to pass the Bill"],
  ["February to March 2027", "All 32 Scottish councils meet to set their local 2027/28 council tax rises once their grant settlement is confirmed"],
  ["6 April 2027", "Proposed 2027/28 Scottish income tax thresholds would take effect if approved"],
  ["October 2027", "Planned start of the £40 weekly Scottish Child Payment for eligible children under one"],
];

const FAQ = [
  {
    q: "When is the Scottish Budget for 2027/28?",
    a: "The 2027/28 Scottish Budget was presented to the Scottish Parliament on Thursday 3 December 2026 by Deputy First Minister and Finance Secretary Jenny Gilruth. The Scottish Fiscal Commission published its independent forecasts on the same day.",
  },
  {
    q: "Will Scottish income tax rates or bands change in the 3 December 2026 Budget?",
    a: "The draft keeps the current rates on wages. The starter band would extend to £16,676 and the basic band to £30,117. The 42% higher rate would still start at £43,663. MSPs vote on Scottish income tax in a separate resolution.",
  },
  {
    q: "When will Scotland apply the £100 energy credit?",
    a: "Scotland has announced a £100 credit to eligible households' council tax accounts. It covers bands A to D and bands E to H if you get Council Tax Reduction, and North Ayrshire aims to add it in December 2026. Check your council for its timetable.",
  },
  {
    q: "Does the Scottish Budget set my council tax bill for 2027/28?",
    a: "No. The draft Budget proposes funding for Scotland's 32 councils. Each council decides its own 2027/28 council tax charges.",
  },
  {
    q: "When do changes announced in the Scottish Budget take effect?",
    a: "The draft Scottish income tax bands are proposed from 6 April 2027 if approved. The higher Scottish Child Payment for eligible children under one is planned for October 2027.",
  },
];

export default function ScottishBudgetPage() {
  return (
    <>
      <Breadcrumbs crumbs={[
          { name: "Home", path: "/" },
          { name: "Your money", path: "/money" },
          { name: "Scottish Budget 2027/28", path: "/scottish-budget-2027-28" },
        ]} />
      <JsonLd data={faqJsonLd(FAQ)} />
      <JsonLd
        data={imageJsonLd({
          src: HERO_IMAGE.src,
          alt: HERO_IMAGE.alt,
          title: "Scottish Budget 2027/28: 3 December 2026 date, tax bands and benefits",
          width: HERO_IMAGE.width,
          height: HERO_IMAGE.height,
        })}
      />
      <JsonLd
        data={articleJsonLd({
          headline: "Scottish Budget 2027/28: 3 December 2026 Date, Income Tax, Council Tax & Benefits",
          description:
            "What the 3 December draft Scottish Budget proposes for income tax, benefits, council funding and property tax.",
          path: "/scottish-budget-2027-28",
          published: PUBLISHED_ISO,
          modified: MODIFIED_ISO,
          image: HERO_IMAGE.src,
          section: "Your money",
          keywords: [
            "scottish budget 2027 28",
            "scottish budget",
            "budget scotland",
            "when is the scottish budget",
            "scottish income tax bands 2027 28",
          ],
          schemaType: "Article",
        })}
      />

      <Page>
        <PageHeader
          eyebrow="Holyrood · Published 21 November 2026 · Last updated 3 December 2026"
          title="Scottish Budget 2027/28: what the draft means for your money"
          lede="The Scottish Government published its draft Budget on 3 December 2026. The 42% income tax threshold would stay put, while the starter and basic bands would widen. Here is what the proposals mean for wages, benefits and bills."
          panel={
            <HeaderFacts
              label="What the draft means for households"
              items={[
                { value: "£43,663", label: "where Scotland’s 42% higher rate would still start in 2027/28" },
                { value: "£50,271", label: "where England's 40% rate starts, for comparison" },
                { value: "1.9 million+", label: "Scottish households in line for the separately announced £100 council tax credit" },
              ]}
            />
          }
        >
          <SharePage
            title="Scottish Budget 2027/28: draft income tax and benefits"
            text="What the 3 December 2026 Scottish Budget means for your take home pay, council tax, the £100 energy payment and Scottish benefits."
            path="/scottish-budget-2027-28"
            label="Share Scottish Budget guide"
            className="mt-4"
          />
        </PageHeader>

        <ContentFrame>
          <QuickAnswer
            answer={{
              label: "Scottish Budget 2027/28",
              value: "3 Dec 2026",
              unit: "presented at the Scottish Parliament",
              detail:
                "The draft keeps all six income tax rates on earnings unchanged and widens the starter and basic bands from April 2027, subject to parliamentary approval.",
              rows: [
                { label: "Budget date", value: "Thursday 3 December 2026" },
                { label: "Delivered by", value: "Jenny Gilruth (Finance Secretary)" },
                { label: "Tax changes start", value: "6 April 2027 (2027/28 tax year)" },
                { label: "Draft higher rate (42%)", value: "Still starts at £43,663" },
              ],
              asOf: "Checked 3 December 2026 · Scottish Government & Scottish Parliament",
              source: {
                publisher: "Scottish Government Budget hub",
                url: "https://www.gov.scot/budget/",
              },
              nextStep: {
                label: "Compare your pay with the draft April bands",
                href: "/take-home-pay-calculator-scotland#compare-pay",
              },
            }}
          />
          <EditorialImage
            src={HERO_IMAGE.src}
            alt={HERO_IMAGE.alt}
            caption={HERO_IMAGE.caption}
            aspect="wide"
            loading="eager"
            className="mt-10"
          />
        </ContentFrame>

        <ContentFrame as="section" className="pt-14">
          <SectionHead
            eyebrow="Five things that hit your pocket"
            title="What the draft Budget says"
          />
          <p className="mt-4 max-w-[66ch] text-[17.5px] leading-[1.6] text-[var(--ink-2)]">
            A Westminster Budget and a Holyrood Budget pull completely different levers. Westminster
            controls the £12,570 Personal Allowance, National Insurance, the State Pension and
            Universal Credit. Holyrood controls Scottish income tax bands on earnings, council
            funding, Land and Buildings Transaction Tax (LBTT) and devolved benefits paid by Social
            Security Scotland.
          </p>
          <div className="mt-6">
            <GuideTable
              kicker="Scottish Budget · 3 December 2026"
              title="The five household money decisions in the 2027/28 Scottish Budget"
              columns={["Decision area", "What was announced", "Who it affects"]}
              align={["left", "left", "left"]}
              rows={WATCHLIST_TABLE}
              caption="The Budget is still a draft. The £100 council tax credit was announced separately on 30 November."
            />
          </div>
        </ContentFrame>

        <ContentFrame as="section" className="pt-16">
          <SectionHead
            eyebrow="1. Scottish income tax bands"
            title="The 42% higher rate would still start at £43,663"
          />
          <div className="mt-5 max-w-[66ch] space-y-4 text-[17.5px] leading-[1.6] text-[var(--ink-2)]">
            <p>
              The <a href="https://www.gov.scot/publications/scottish-income-tax-rates-and-bands/pages/2027-to-2028/">draft tax bands</a>{" "}
              would extend the starter band from £16,537 to £16,676 and the basic band from
              £29,526 to £30,117. The rates on wages would not change. Separate proposed rates
              on property income are six percentage points higher in each band.
            </p>
            <p>
              At an unchanged £35,000 salary with the full £12,570 Personal Allowance, annual
              Scottish income tax would go from £4,501.07 to £4,493.77, a saving of £7.30.
              That is income tax only, excluding National Insurance, pensions and student loans.
            </p>
          </div>
          <div className="mt-6">
            <GuideTable
              kicker="Baseline before the 3 December Budget"
              title="Current 2026/27 Scottish income tax bands"
              columns={["Band", "2026/27 taxable pay", "Rate", "Current position"]}
              align={["left", "left", "right", "left"]}
              rows={CURRENT_TAX_TABLE}
              caption="Full England comparison and salary tables are on our Scottish income tax bands page."
            />
          </div>
          <p className="mt-5 max-w-[66ch] text-[17px] leading-[1.6] text-[var(--ink-2)]">
            You can check what you currently pay on any wage from £15,000 to £150,000 using our{" "}
            <Link href="/take-home-pay-calculator-scotland">Scottish take home pay calculator</Link>{" "}
            and <Link href="/tax-bands-scotland">Scottish tax bands guide</Link>. The calculator still uses {TAX_DATA.taxYear} rates.
          </p>
        </ContentFrame>

        <ContentFrame as="section" className="pt-16">
          <SectionHead
            eyebrow="2. Energy bills & the £100 payment"
            title="How the Budget lands eight days after Ofgem's January price cap shock"
          />
          <div className="mt-5 max-w-[66ch] space-y-4 text-[17.5px] leading-[1.6] text-[var(--ink-2)]">
            <p>
              Timing is everything for this Budget. On Wednesday 25 November 2026, eight days before
              Jenny Gilruth stands up at Holyrood, Ofgem confirmed the{" "}
              <Link href="/energy-price-cap-scotland">January to March 2027 energy price cap</Link>.
              Typical Direct Debit bills jump 26% (+£443 a year) from £1,723 to{" "}
              <strong>£2,166</strong>.
            </p>
            <p>
              On 30 November the <a href="https://www.gov.scot/news/support-with-energy-costs-2/">Scottish Government</a>{" "}
              announced a <Link href="/100-energy-payment-scotland">one-off £100 council tax credit</Link>{" "}
              for all households in bands A to D and households in bands E to H that get Council Tax
              Reduction. The <a href="https://www.gov.scot/publications/scottish-budget-2027-2028-distributional-analysis/pages/4/">Budget analysis</a>{" "}
              gave January 2027 as the start, but{" "}
              <a href="https://www.north-ayrshire.gov.uk/news/100-payment-to-help-with-energy-costs">North Ayrshire Council</a>{" "}
              aims to add the credit in December 2026 without an application. Check your council for its timetable.
            </p>
            <p>
              If you are on a low income today, you can still claim existing help:
              check whether you need to apply directly to your electricity supplier for the{" "}
              <Link href="/warm-home-discount-scotland">£150 Warm Home Discount in Scotland</Link>,
              and check your entitlement to{" "}
              <Link href="/winter-heating-payment">Winter Heating Payment</Link> (£62) and{" "}
              <Link href="/winter-fuel-payment-scotland">Pension Age Winter Heating Payment</Link>.
            </p>
          </div>
        </ContentFrame>

        <ContentFrame as="section" className="pt-16">
          <SectionHead
            eyebrow="3. Council tax & the mansion tax bill"
            title="What the Budget means for your 2027/28 council tax bill"
          />
          <div className="mt-5 max-w-[66ch] space-y-4 text-[17.5px] leading-[1.6] text-[var(--ink-2)]">
            <p>
              In 2026/27, every single one of Scotland&apos;s 32 councils put up council tax, with{" "}
              <Link href="/council-tax-increase-scotland">Band D rises</Link> stretching across the
              country after the previous freeze ended.
            </p>
            <p>
              The 3 December Scottish Budget sets the local government revenue settlement for
              2027/28. When councils receive a tight grant settlement from Holyrood and no funded
              freeze, they make up the gap by raising local{" "}
              <Link href="/council-tax-bands-scotland">council tax bands</Link> in February and
              March.
            </p>
            <p>
              Alongside next year&apos;s funding settlement, Holyrood has just begun debating the{" "}
              <Link href="/mansion-tax-scotland">
                Council Tax (High Value Dwellings etc.) (Scotland) Bill
              </Link>
              , which introduces new <strong>Band I (£1m to £2m)</strong> and{" "}
              <strong>Band J (over £2m)</strong> charges from April 2028, as well as backdated
              council tax exemptions for people diagnosed with dementia.
            </p>
          </div>
        </ContentFrame>

        <ContentFrame as="section" className="pt-16">
          <SectionHead
            eyebrow="4. Social Security Scotland benefits"
            title="Scottish Child Payment, disability benefits and April 2027 uprating"
          />
          <div className="mt-5 max-w-[66ch] space-y-4 text-[17.5px] leading-[1.6] text-[var(--ink-2)]">
            <p>
              The <a href="https://www.gov.scot/news/scottish-budget-2027-28/">draft Budget announcement</a>{" "}
              gives October 2027 as the start for a total of £40 a week in Scottish Child Payment
              for each eligible child under one. This is not an extra £40 on top of the usual payment.
              These guides explain the current payments and who can claim:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <Link href="/scottish-child-payment">Scottish Child Payment</Link> (current rate and how to claim)
              </li>
              <li>
                <Link href="/adult-disability-payment">Adult Disability Payment</Link> (Scotland&apos;s
                replacement for PIP)
              </li>
              <li>
                <Link href="/carer-support-payment">Carer Support Payment</Link> and the annual{" "}
                <Link href="/young-carers-allowance-scotland">Young Carer Grant</Link>
              </li>
              <li>
                <Link href="/best-start-grant">Best Start Grant and Best Start Foods</Link>
              </li>
            </ul>
            <p>
              For this winter&apos;s early holiday payment dates around Christmas and New Year, see{" "}
              <Link href="/social-security-scotland-payment-dates">
                Social Security Scotland payment dates
              </Link>{" "}
              and <Link href="/scotland-bank-holidays">Scotland bank holidays</Link>.
            </p>
          </div>
          <Callout>
            <p className="font-[600] text-[var(--ink)] mb-1">
              Why the SNP needs opposition votes to pass the Budget
            </p>
            <p className="text-[16.5px] leading-[1.55] text-[var(--ink-2)]">
              Because the Scottish Government operates as a minority administration at Holyrood,
              publishing the Budget on 3 December is only step one. To pass the Budget (Scotland)
              Bill in early 2027, Jenny Gilruth must secure abstentions or votes from at least one
              other party in the chamber. That gives opposition MSPs leverage to demand extra cash
              for councils, housing, or tax threshold adjustments between December and February.
            </p>
          </Callout>
        </ContentFrame>

        <ContentFrame as="section" className="pt-14">
          <SectionHead
            eyebrow="Key dates"
            title="The winter 2026/27 Scottish tax and bills calendar"
          />
          <div className="mt-6">
            <GuideTable
              kicker="Autumn 2026 to autumn 2027"
              title="Key dates from the UK Budget through October 2027"
              columns={["Date", "What happens"]}
              align={["left", "left"]}
              rows={TIMELINE_TABLE}
              caption="Tax proposals are subject to approval. Check the Scottish Parliament programme for confirmed vote dates."
            />
          </div>
        </ContentFrame>

        <ContentFrame as="section" className="pt-16">
          <Faq
            items={FAQ}
            kicker="Questions"
            title="Common questions about the 2027/28 Scottish Budget"
          />
        </ContentFrame>

        <ContentFrame as="section" className="mt-16 pt-8 border-t-2 border-[var(--ink)]">
          <p className="label mb-4">Official sources and how each figure is used</p>
          <ul className="space-y-3.5 text-[15.5px] leading-[1.55] text-[var(--ink-2)]">
            <li>
              <a
                href="https://www.gov.scot/budget/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-[580] text-[var(--ink)]"
              >
                Scottish Budget hub
              </a>
              , Scottish Government (gov.scot): official Thursday 3 December 2026 publication date
              for the 2027/28 Scottish Budget delivered by Deputy First Minister and Finance
              Secretary Jenny Gilruth.
            </li>
            <li>
              <a
                href="https://www.gov.scot/publications/scottish-income-tax-rates-and-bands/pages/2026-to-2027/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-[580] text-[var(--ink)]"
              >
                Scottish Income Tax rates and bands 2026 to 2027
              </a>
              , Scottish Government (gov.scot): the six 2026/27 Scottish income tax bands (19% to
              48%), the 7.4% Starter and Basic threshold uplift, and the £43,663 Higher rate (42%)
              threshold compared against England&apos;s £50,271 40% threshold.
            </li>
            <li>
              <a
                href="https://www.fiscalcommission.scot/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-[580] text-[var(--ink)]"
              >
                Economic and Fiscal Forecasts
              </a>
              , Scottish Fiscal Commission: independent official forecasts of Scottish income tax
              revenues, fiscal drag across thresholds, and devolved social security spending.
            </li>
            <li>
              <a
                href="https://www.parliament.scot/bills-and-laws/bills/s7/council-tax-high-value-dwellings-etc-scotland-bill"
                target="_blank"
                rel="noopener noreferrer"
                className="font-[580] text-[var(--ink)]"
              >
                Council Tax (High Value Dwellings etc.) (Scotland) Bill
              </a>
              , Scottish Parliament: Band I (£1m to £2m) and Band J (over £2m) council tax reform
              introduced on 18 to 19 November 2026.
            </li>
            <li>
              <a
                href="https://www.ofgem.gov.uk/press-release/energy-price-cap-rise-26-january-2027"
                target="_blank"
                rel="noopener noreferrer"
                className="font-[580] text-[var(--ink)]"
              >
                Energy price cap to rise by 26% from January 2027
              </a>
              , Ofgem (25 November 2026): a 26% (+£443) rise in the energy price cap to £2,166 a
              year for a typical Direct Debit home from 1 January 2027.
            </li>
            <li>
              <a
                href="https://revenue.scot/taxes/land-buildings-transaction-tax/residential-property"
                target="_blank"
                rel="noopener noreferrer"
                className="font-[580] text-[var(--ink)]"
              >
                Land and Buildings Transaction Tax (LBTT) residential rates
              </a>
              , Revenue Scotland: £145,000 residential nil rate threshold, £175,000 first time
              buyer threshold, and 8% Additional Dwelling Supplement (ADS).
            </li>
          </ul>
        </ContentFrame>
      </Page>

      <CTA
        title="See what you keep on current Scottish tax rates"
        body="Enter your annual salary or hourly wage to see your exact Scottish income tax, National Insurance and take home pay, and compare Scotland with England."
        href="/take-home-pay-calculator-scotland"
        cta="Open take home pay calculator"
        secondaryHref="/tax-bands-scotland"
        secondaryCta="See all 6 Scottish tax bands"
      />
    </>
  );
}
