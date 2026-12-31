import { schoolRevision } from "@/components/ReviewStamp";
import { notFound } from "next/navigation";
import Link from "@/components/IntentLink";
import { Page, ContentFrame, PageHeader, HeaderFacts, SectionHead, CTA } from "@/components/Blocks";
import Breadcrumbs from "@/components/Breadcrumbs";
import CouncilSchoolsTable from "@/components/CouncilSchoolsTable";
import { ExplainText } from "@/components/ExplainServer";
import { meta } from "@/lib/seo";
import { COUNCIL_SEARCH_NAMES } from "@/lib/routeMap";
import {
  allCouncilSchoolSummaries,
  councilSchoolsPath,
  getCouncilSchoolSummary,
  getSchoolsByCouncil,
} from "@/lib/data/scottishSchools";
import { getCouncilTermDates } from "@/lib/data/schoolTermDates";
import { schoolSupport } from "@/lib/data/schoolHolidayPayments";

export function generateStaticParams() {
  return Object.keys(COUNCIL_SEARCH_NAMES).map((council) => ({ council }));
}

export async function generateMetadata({ params }: { params: Promise<{ council: string }> }) {
  const { council } = await params;
  const summary = getCouncilSchoolSummary(council);
  if (!summary) return meta({ title: "Council schools", description: "Scottish schools by council.", path: `/schools/council/${council}` });
  const title = `Schools in ${summary.name}: All ${summary.total} State Schools (2026)`;
  return meta({
    title: title.length <= 60 ? title : `Schools in ${summary.name}: ${summary.total} State Schools`,
    description: `Compare all ${summary.total} primary and secondary schools in ${summary.name}. Official class sizes, rolls, teacher ratios and 2026/27 term dates.`,
    path: councilSchoolsPath(summary.slug),
    type: "website",
  });
}

export default async function CouncilSchoolsPage({ params }: { params: Promise<{ council: string }> }) {
  const { council } = await params;
  const summary = getCouncilSchoolSummary(council);
  if (!summary) notFound();

  const list = getSchoolsByCouncil(council);
  const termDates = getCouncilTermDates(council);
  const support = schoolSupport[council];

  const rows = list.map((s) => ({
    seed: s.seed,
    slug: s.slug,
    name: s.name,
    sector: s.sector,
    postcode: s.postcode,
    nursery: s.nursery,
    gaelic: s.gaelic,
    roll: s.roll,
    classSize: s.classSize,
    ptr: s.ptr,
    asnPct: s.asnPct,
    fsmPct: s.fsmPct,
  }));

  return (
    <>
      <Breadcrumbs
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Schools", path: "/schools" },
          { name: summary.name, path: councilSchoolsPath(summary.slug) },
        ]}
      />
      <Page>
        <PageHeader
          updated={schoolRevision}
          eyebrow={`${summary.name} schools`}
          title={`Schools in ${summary.name}: all ${summary.total} state schools`}
          lede={`View all ${summary.primary} primary, ${summary.secondary} secondary and ${summary.special} special schools in ${summary.name}. School statistics use the 2025 census. The directory uses the October 2026 school list.`}
          panel={
            <HeaderFacts
              items={[
                { value: summary.totalPupils.toLocaleString("en-GB"), label: "pupils on roll across this area." },
                {
                  value: summary.avgClassSize !== null ? String(summary.avgClassSize) : "n/a",
                  label: "mean primary class size.",
                },
                {
                  value: summary.avgPtr !== null ? String(summary.avgPtr) : "n/a",
                  label: "mean of published school ratios, in pupils per teacher.",
                },
              ]}
            />
          }
        />

        <ContentFrame>
          <ExplainText>
            {termDates && (
              <section className="pb-10" aria-labelledby="council-term-heading">
                <div className="tile p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="ui text-[13px] font-[700] uppercase text-[var(--brand)]">2026/27 school holidays</p>
                      <h2 id="council-term-heading" className="h3 mt-1">
                        {summary.name} key term dates
                      </h2>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Link href="/school-holidays-scotland" className="btn btn-secondary text-[14px]">
                        All 32 councils
                      </Link>
                      {support && (
                        <a href={support.apply} target="_blank" rel="noopener noreferrer" className="btn btn-secondary text-[14px]">
                          Free meals &amp; uniform grants
                        </a>
                      )}
                    </div>
                  </div>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 text-[14.5px]">
                    <div>
                      <span className="ui block text-[12.5px] font-[700] uppercase text-[var(--muted)]">January return</span>
                      <span>{termDates.janReturn}</span>
                    </div>
                    <div>
                      <span className="ui block text-[12.5px] font-[700] uppercase text-[var(--muted)]">February break</span>
                      <span>{termDates.febBreak}</span>
                    </div>
                    <div>
                      <span className="ui block text-[12.5px] font-[700] uppercase text-[var(--muted)]">Easter 2027</span>
                      <span>{termDates.easterBreak}</span>
                    </div>
                    <div>
                      <span className="ui block text-[12.5px] font-[700] uppercase text-[var(--muted)]">Summer starts</span>
                      <span>{termDates.summerStarts}</span>
                    </div>
                  </div>
                </div>
              </section>
            )}

            <section className="pb-12" aria-labelledby="table-heading">
              <SectionHead eyebrow="Full list" title={`Check ${summary.name} schools`} className="mb-3" />
              <p className="mb-5 max-w-[68ch] text-[16px] text-[var(--ink-2)]">
                Tap any school to see its roll, class size, SIMD spread and HMIE report link.
              </p>
              <CouncilSchoolsTable councilName={summary.name} schools={rows} />
            </section>

            <section className="pb-12" aria-labelledby="other-councils-heading">
              <h2 id="other-councils-heading" className="h3">Check another Scottish council</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {allCouncilSchoolSummaries
                  .filter((c) => c.slug !== summary.slug)
                  .map((c) => (
                    <Link
                      key={c.slug}
                      href={councilSchoolsPath(c.slug)}
                      className="rounded-full border border-[var(--rule)] bg-[var(--surface-2)] px-3 py-1 text-[14px] text-[var(--ink-2)] no-underline hover:border-[var(--brand)] hover:text-[var(--ink)]"
                    >
                      {c.name} ({c.total})
                    </Link>
                  ))}
              </div>
            </section>

            <CTA
              title={`See wider facts for ${summary.name}`}
              body={`Check council tax bills, jobs, crime and local cash in ${summary.name}.`}
              href={`/areas/${summary.slug}`}
              cta={`Open ${summary.name} page`}
            />
          </ExplainText>
        </ContentFrame>
      </Page>
    </>
  );
}
