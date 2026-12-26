import GuideAdvice from "@/components/GuideAdvice";
import Link from "@/components/IntentLink";
import { Page, ContentFrame, PageHeader, SectionHead, CTA } from "@/components/Blocks";
import EditorialImage from "@/components/EditorialImage";
import SharePage from "@/components/SharePage";
import NextStepStrip from "@/components/NextStepStrip";
import { mps } from "@/lib/data/mps";
import QuickAnswer from "@/components/QuickAnswer";
import Faq from "@/components/Faq";
import { GuideTable } from "@/components/GuideTable";
import { JsonLd, faqJsonLd, imageJsonLd, meta } from "@/lib/seo";
import { rankAreas } from "@/lib/data/compareAreas";
import { councils } from "@/lib/data/councils";
import { SIMD_TOTAL_DATA_ZONES } from "@/lib/simd";
import { councilTaxPath } from "@/lib/routeMap";
import SimdLookup, { SimdProvider } from "./SimdLookup";
import SimdResult from "./SimdResult";
import SimdList from "./SimdList";
import Breadcrumbs from "@/components/Breadcrumbs";

const HERO_IMAGE = {
  src: "/images/editorial/simd-postcode-checker-scotland.webp",
  alt: "Sandstone tenements on a Scottish street representing SIMD postcode data zones",
  caption:
    "SIMD splits Scotland into 6,976 small neighbourhood data zones, each ranked from 1 (most deprived) to 6,976.",
  width: 1200,
  height: 800,
};

export const metadata = meta({
  title: "SIMD Postcode Checker Scotland: Check Your SIMD Decile",
  description:
    "Free SIMD postcode checker for Scotland. Get the official decile, quintile and rank, a street map and all seven scores. Check a whole list too. New SIMD due 28 January 2027.",
  path: "/simd-postcode-checker",
  type: "website",
});

const FAQ = [
  {
    q: "What is SIMD in Scotland?",
    a: "SIMD stands for the Scottish Index of Multiple Deprivation. It is the Scottish Government's official tool for identifying areas with concentrations of deprivation across 6,976 small neighbourhoods called data zones, scored across income, employment, education, health, access to services, crime and housing.",
  },
  {
    q: "What does SIMD Decile 1 or SIMD20 mean?",
    a: "Decile 1 is the most deprived 10% of neighbourhoods in Scotland (ranks 1 to 697). SIMD20 means the most deprived 20% (Deciles 1 and 2, or Quintile 1, covering ranks 1 to 1,395). Decile 10 is the least deprived 10%.",
  },
  {
    q: "Why do Scottish universities ask for my SIMD postcode?",
    a: "Most Scottish universities use SIMD20 (Quintile 1, Deciles 1 and 2) and sometimes SIMD40 (Deciles 1 to 4) for widening access contextual offers, guaranteed interviews, or adjusted entry requirements.",
  },
  {
    q: "Does living in a Decile 1 or Decile 10 postcode mean everyone there is poor or wealthy?",
    a: "No. SIMD measures areas, not individuals. Two in three people living in income deprivation in Scotland actually live outside the most deprived 20% of data zones, and prosperous households can live inside a Decile 1 area.",
  },
  {
    q: "Is SIMD 2020 still the latest version?",
    a: "Yes, until 28 January 2027. That is the date the Scottish Government has given for the next SIMD. SIMD 2020v2 is the current one until then.",
  },
  {
    q: "Can I check a list of postcodes at once?",
    a: "Yes. Paste in up to 20,000 postcodes or open a CSV file. You get the decile, quintile, rank and all seven scores for each one, ready to open in Excel. Your list stays on your own device.",
  },
  {
    q: "Why does another SIMD checker give me a different answer?",
    a: "Some checkers match postcodes using a general UK postcode directory. We use the Scottish Government's own SIMD postcode list first. The two mostly agree, but a small number of postcodes near a boundary come out in different areas. When that happens we show you both.",
  },
];

/** Just what the checker needs to name the MP for a postcode. */
const mpsLite = mps.map((m) => ({ name: m.name, constituency: m.constituency, slug: m.constituencySlug }));
const councilsLite = councils.map((c) => ({ code: c.code, name: c.name, slug: c.slug, tax: councilTaxPath(c.slug) }));
const councilNames = Object.fromEntries(councils.map((c) => [c.code, c.name]));

export default function SimdPostcodeCheckerPage() {
  const ranked = rankAreas("simd_most_deprived", "desc");
  const councilBySlug = new Map(councils.map((c) => [c.slug, c]));

  return (
    <>
      <Breadcrumbs crumbs={[
          { name: "Home", path: "/" },
          { name: "Your area", path: "/areas" },
          { name: "SIMD postcode checker", path: "/simd-postcode-checker" },
        ]} />
      <JsonLd data={faqJsonLd(FAQ)} />
      <JsonLd
        data={imageJsonLd({
          src: HERO_IMAGE.src,
          alt: HERO_IMAGE.alt,
          title: "SIMD postcode checker Scotland",
          width: HERO_IMAGE.width,
          height: HERO_IMAGE.height,
        })}
      />

      <Page>
        <SimdProvider>
        <PageHeader
          eyebrow={`SIMD 2020v2 · ${SIMD_TOTAL_DATA_ZONES.toLocaleString("en-GB")} data zones`}
          title="SIMD postcode checker: check your SIMD decile in Scotland"
          lede="Get the official SIMD decile, quintile and rank for any postcode in Scotland, with a street map and all seven scores behind it."
          panel={<SimdLookup />}
        />
        <SimdResult mps={mpsLite} councils={councilsLite} />
        </SimdProvider>

        <ContentFrame>
          <QuickAnswer
            answer={{
              label: "How SIMD Scotland scoring works",
              value: "1 to 10",
              unit: "SIMD deciles",
              detail:
                "Scotland is split into 6,976 data zones. Rank 1 (Decile 1) is the most deprived 10% of areas and Rank 6,976 (Decile 10) is the least deprived 10%. SIMD20 means Deciles 1 and 2.",
              rows: [
                { label: "SIMD10 (Decile 1)", value: "Ranks 1 to 697 (most deprived 10%)" },
                { label: "SIMD20 (Quintile 1)", value: "Ranks 1 to 1,395 (Deciles 1 and 2)" },
                { label: "SIMD40 (Quintiles 1 and 2)", value: "Ranks 1 to 2,790 (Deciles 1 to 4)" },
                { label: "Official edition", value: "SIMD 2020v2 (Scottish Government)" },
              ],
              asOf: "SIMD 2020v2 official data zones",
              source: {
                publisher: "Scottish Government SIMD",
                url: "https://www.gov.scot/collections/scottish-index-of-multiple-deprivation-2020/",
              },
              nextStep: {
                label: "What does my postcode mean for university?",
                href: "/blog/simd-university-entry-scotland",
              },
            }}
          />

          <GuideAdvice question="Looking for support where you live?">
            Tell us your council area and what you need. We’ll help you find local services or grants.
          </GuideAdvice>
        </ContentFrame>

        <ContentFrame as="section" className="pt-16">
          <div id="list" className="scroll-mt-[calc(var(--header-h)+24px)]">
            <SectionHead eyebrow="For schools, charities and researchers" title="Check a whole list of postcodes" />
          </div>
          <p className="mb-6 mt-4 max-w-[66ch] text-[17.5px] leading-[1.6] text-[var(--ink-2)]">
            Paste in up to 20,000 postcodes and see how many are in SIMD20. Then download the lot
            as a spreadsheet, with the rank, decile, quintile and all seven scores for each one.
          </p>
          <SimdList councils={councilNames} />
        </ContentFrame>

        <ContentFrame as="section" className="pt-16">
          <div id="new-simd" className="scroll-mt-[calc(var(--header-h)+24px)]">
            <SectionHead eyebrow="What happens next" title="The new SIMD comes out on 28 January 2027" />
          </div>
          <div className="mt-4 max-w-[66ch] space-y-4 text-[17.5px] leading-[1.6] text-[var(--ink-2)]">
            <p>
              The current SIMD came out in January 2020 and was corrected that April. The next one
              was meant to be out by the end of 2026. In November the Scottish Government{" "}
              <a href="https://blogs.gov.scot/statistics/2026/11/26/update-on-the-scottish-index-of-multiple-deprivation/" target="_blank" rel="noopener noreferrer">
                moved it to 28 January 2027 ↗
              </a>{" "}
              because some of the figures reached it late.
            </p>
            <p>
              The areas themselves are being redrawn to match the 2022 census, so your decile can
              change even if nothing on your street has. We will add the new scores here once they are out.
            </p>
            <p>
              Applying to university or for funding? Ask which SIMD they will use. Some may stay
              with the 2020 one for a while.
            </p>
          </div>
        </ContentFrame>

        <ContentFrame className="pt-16">
          <SharePage
            title="SIMD postcode checker Scotland"
            text="Check any Scottish postcode's official SIMD decile, quintile and rank, with a map and all seven scores."
            path="/simd-postcode-checker"
            label="Share SIMD checker"
            className="mb-10"
          />
          <NextStepStrip
            items={[
              {
                href: "/council-tax-bands-scotland",
                label: "Council tax bands Scotland",
                blurb: "Check full yearly and monthly bills for all 32 councils.",
              },
              {
                href: "/safest-place-to-live-in-scotland",
                label: "Safest places in Scotland",
                blurb: "See how every Scottish council ranks on local crime.",
              },
              {
                href: "/who-is-my-msp",
                label: "Who is my MSP?",
                blurb: "Put in your postcode to find your MSPs, MP and emails.",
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
            eyebrow="What SIMD measures"
            title="The seven domains behind every SIMD score"
          />
          <p className="mt-4 max-w-[66ch] text-[17.5px] leading-[1.6] text-[var(--ink-2)]">
            SIMD combines 30 indicators across seven domains into one combined rank. Income and
            employment carry the heaviest weight, while access to services reflects rural travel
            times to schools, GPs, shops and broadband.
          </p>
          <div className="mt-6">
            <GuideTable
              kicker="Methodology"
              title="SIMD 2020 domain weights"
              columns={["Domain", "Weight", "What it tracks"]}
              align={["left", "right", "left"]}
              rows={[
                ["Income", "28%", "People receiving income-related benefits and tax credits"],
                ["Employment", "28%", "Working-age people claiming unemployment or incapacity benefits"],
                ["Health", "14%", "Hospital stays, mortality, prescriptions and emergency admissions"],
                ["Education", "14%", "School attendance, attainment, university entry and qualifications"],
                ["Access to services", "9%", "Drive and public transport times to GP, school, shops and broadband"],
                ["Crime", "5%", "Recorded crimes of violence, drugs, housebreaking and vandalism"],
                ["Housing", "2%", "Overcrowded homes and homes without central heating"],
              ]}
              caption="Official domain weights published by the Scottish Government for SIMD 2020v2."
            />
          </div>
        </ContentFrame>

        <ContentFrame as="section" className="pt-16">
          <SectionHead
            eyebrow="All 32 councils"
            title="Most deprived areas in Scotland by council (SIMD20 share)"
          />
          <p className="mt-4 max-w-[66ch] text-[17.5px] leading-[1.6] text-[var(--ink-2)]">
            The table below shows the share of each council&apos;s data zones sitting inside
            Scotland&apos;s most deprived 20% (SIMD20). Click any council for full local pay, poverty
            and housing figures, or open the{" "}
            <a href="https://simd.scot/" target="_blank" rel="noopener noreferrer">
              official Scottish Government SIMD map ↗
            </a>{" "}
            to zoom down to street level.
          </p>

          <div className="tile mt-6 overflow-x-auto">
            <table className="w-full min-w-[460px] text-[15.5px]">
              <thead>
                <tr className="text-left">
                  {["Rank", "Council area", "Share in most deprived 20% (SIMD20)"].map((head) => (
                    <th key={head} className="kicker px-5 py-4 font-[500] text-[var(--muted)]">
                      {head}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ranked.map((row) => {
                  const council = councilBySlug.get(row.slug);
                  return (
                    <tr key={row.slug} className="border-t border-[var(--rule)]">
                      <td className="px-5 py-3 tnum text-[var(--muted)]">{row.rank}</td>
                      <td className="px-5 py-3 font-[580]">
                        <Link href={`/areas/${row.slug}`} className="text-[var(--action-text)]">
                          {council?.name ?? row.slug}
                        </Link>
                      </td>
                      <td className="px-5 py-3 tnum font-[600]">{row.value.toFixed(1)}%</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-[15px] text-[var(--ink-2)]">
            Comparing places to live? Check{" "}
            <Link href="/council-tax-bands-scotland">council tax across all 32 councils</Link> or see how areas compare for{" "}
            <Link href="/cheapest-place-to-live-in-scotland">living costs</Link> and{" "}
            <Link href="/safest-place-to-live-in-scotland">recorded crime</Link>.{" "}
            <Link href="/house-purchase-costs-scotland">Check the cost of buying a home</Link>.
          </p>
          <p className="mt-3 text-[15px] text-[var(--ink-2)]">
            Studying this for Modern Studies? See{" "}
            <Link href="/poverty-in-scotland">poverty in Scotland</Link>,{" "}
            <Link href="/indicators/glasgow-deprivation">Glasgow deprivation figures</Link>, or{" "}
            <Link href="/modern-studies-teaching-resources">free Modern Studies teaching resources</Link>.
          </p>
        </ContentFrame>

        <ContentFrame as="section" className="pt-16">
          <Faq items={FAQ} kicker="Questions" title="Common questions about SIMD in Scotland" />
        </ContentFrame>

        <ContentFrame as="section" className="mt-16 pt-8 border-t-2 border-[var(--ink)]">
          <p className="label mb-4">Official sources</p>
          <ul className="space-y-2.5 text-[15.5px] text-[var(--ink-2)]">
            <li>
              <a
                href="https://www.gov.scot/collections/scottish-index-of-multiple-deprivation-2020/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-[580] text-[var(--ink)]"
              >
                Scottish Index of Multiple Deprivation 2020v2
              </a>
              , Scottish Government
            </li>
            <li>
              <a
                href="https://simd.scot/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-[580] text-[var(--ink)]"
              >
                Official interactive SIMD map
              </a>
              , Scottish Government
            </li>
            <li>
              Postcode matches, ranks and area figures come from the Scottish Government&apos;s SIMD
              2020v2 lookup and indicator files, last updated in 2025. Boundaries are the 2011 data
              zones, simplified a little so the map loads quickly. Used under the{" "}
              <a href="https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/" target="_blank" rel="noopener noreferrer">
                Open Government Licence
              </a>
              . Contains OS data © Crown copyright and database right 2026.
            </li>
          </ul>
        </ContentFrame>
      </Page>

      <CTA
        title="See how your council compares across Scotland"
        body="Put any two Scottish council areas side by side on pay, house prices, crime, schools, health and SIMD deprivation."
        href="/compare-areas"
        cta="Compare two areas"
        secondaryHref="/best-place-to-live-in-scotland"
        secondaryCta="Best places to live"
      />
    </>
  );
}
