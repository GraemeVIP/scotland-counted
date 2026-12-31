import { schoolRevision } from "@/components/ReviewStamp";
import { notFound } from "next/navigation";
import Link from "@/components/IntentLink";
import { Page, ContentFrame, PageHeader, HeaderFacts, SectionHead, CTA } from "@/components/Blocks";
import Breadcrumbs from "@/components/Breadcrumbs";
import { ExplainText } from "@/components/ExplainServer";
import { JsonLd, meta } from "@/lib/seo";
import { COUNCIL_SEARCH_NAMES } from "@/lib/routeMap";
import {
  SCHOOLS_DATA_META,
  councilSchoolsPath,
  getCouncilSchoolSummary,
  getSchoolBySlug,
  nearbySchoolsInCouncil,
  schoolPath,
  scotlandSchoolTotals,
} from "@/lib/data/scottishSchools";
import { getCouncilTermDates } from "@/lib/data/schoolTermDates";
import { schoolSupport } from "@/lib/data/schoolHolidayPayments";

export const dynamicParams = true;
export const revalidate = 86400;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const school = getSchoolBySlug(slug);
  if (!school) return meta({ title: "School not found", description: "Scottish school profile.", path: `/schools/${slug}` });
  const councilName = COUNCIL_SEARCH_NAMES[school.council] ?? school.council;
  const fullTitle = `${school.name}, ${councilName}: School Stats`;
  const shortTitle = `${school.name}: Scottish School Stats`;
  const title = fullTitle.length <= 58 ? fullTitle : shortTitle.length <= 58 ? shortTitle : school.name.slice(0, 58);
  const rawDesc = `${school.name} in ${councilName}: school census figures where available, contact details, inspection links and 2026/27 term dates.`;
  return meta({
    title,
    description: rawDesc.length <= 155 ? rawDesc : `${school.name} (${councilName}): 2025 school census, inspection links and 2026/27 term dates.`,
    path: schoolPath(school.slug),
    type: "website",
  });
}

export default async function SchoolProfilePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const school = getSchoolBySlug(slug);
  if (!school) notFound();

  const councilName = COUNCIL_SEARCH_NAMES[school.council] ?? school.council;
  const councilSummary = getCouncilSchoolSummary(school.council);
  const termDates = getCouncilTermDates(school.council);
  const support = schoolSupport[school.council];
  const nearby = nearbySchoolsInCouncil(school.council, school.postcode, 9)
    .filter((s) => s.slug !== school.slug)
    .slice(0, 6);

  const facts: Array<{ value: string; label: string }> = [];
  if (school.roll !== null) {
    facts.push({ value: school.roll.toLocaleString("en-GB"), label: "pupils on roll in the 2025 census." });
  }
  if (school.classSize !== null) {
    facts.push({
      value: String(school.classSize),
      label: `average class size.${scotlandSchoolTotals.avgPrimaryClassSize === null ? "" : " The mean across listed primary schools is " + scotlandSchoolTotals.avgPrimaryClassSize + "."}`,
    });
  } else if (school.ptr !== null) {
    facts.push({
      value: String(school.ptr),
      label: `pupils per teacher in the 2025 census.`,
    });
  }
  facts.push({
    value: school.seed,
    label: "official Scottish SEED code for inspection lookups.",
  });

  const simdLabels = [
    "Most deprived fifth (Q1)",
    "Second fifth (Q2)",
    "Middle fifth (Q3)",
    "Fourth fifth (Q4)",
    "Least deprived fifth (Q5)",
  ];

  return (
    <>
      <Breadcrumbs
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Schools", path: "/schools" },
          { name: councilName, path: councilSchoolsPath(school.council) },
          { name: school.name, path: schoolPath(school.slug) },
        ]}
      />
      <Page>
        <PageHeader
          updated={schoolRevision}
          eyebrow={`${councilName} · ${school.sector} school`}
          title={school.name}
          lede={`${school.address}${school.postcode ? `, ${school.postcode}` : ""}. ${school.denom}.${school.nursery ? " Has a nursery class." : ""}${school.gaelic ? " Offers Gaelic learning." : ""}${school.specialUnit ? " Has an integrated special unit." : ""}`}
          panel={<HeaderFacts items={facts} />}
        />

        <ContentFrame>
          <ExplainText>
            <section className="pb-10" aria-labelledby="stats-heading">
              <SectionHead eyebrow="2025 school census" title="Key school facts at a glance" className="mb-3" />
              <p className="mb-5 max-w-[68ch] text-[16px] text-[var(--ink-2)]">
                These figures come from the 2025 school census. The Scottish Government publishes individual school figures separately from the national totals.
              </p>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="tile p-4">
                  <p className="ui text-[13px] font-[700] uppercase text-[var(--muted)]">Pupil roll</p>
                  <p className="display-stat mt-1 text-[28px] text-[var(--ink)] tnum">
                    {school.roll !== null ? school.roll.toLocaleString("en-GB") : "Not published"}
                  </p>
                  <p className="mt-1 text-[14px] text-[var(--muted)]">{school.sector} stage</p>
                </div>

                <div className="tile p-4">
                  <p className="ui text-[13px] font-[700] uppercase text-[var(--muted)]">Teachers (full time equiv.)</p>
                  <p className="display-stat mt-1 text-[28px] text-[var(--ink)] tnum">
                    {school.teachers !== null ? school.teachers : "Not published"}
                  </p>
                  <p className="mt-1 text-[14px] text-[var(--muted)]">
                    {school.ptr !== null ? `${school.ptr} pupils per teacher` : "Ratio not published"}
                  </p>
                </div>

                <div className="tile p-4">
                  <p className="ui text-[13px] font-[700] uppercase text-[var(--muted)]">Additional support needs</p>
                  <p className="display-stat mt-1 text-[28px] text-[var(--ink)] tnum">
                    {school.asnPct !== null ? `${school.asnPct}%` : "Withheld"}
                  </p>
                  <p className="mt-1 text-[14px] text-[var(--muted)]">
                    {councilSummary?.avgAsnPct !== null && councilSummary?.avgAsnPct !== undefined
                      ? `${councilName} average: ${councilSummary.avgAsnPct}%`
                      : "Small counts are hidden for privacy"}
                  </p>
                </div>

                <div className="tile p-4">
                  <p className="ui text-[13px] font-[700] uppercase text-[var(--muted)]">Free school meals (P6 to S6)</p>
                  <p className="display-stat mt-1 text-[28px] text-[var(--ink)] tnum">
                    {school.fsmPct !== null ? `${school.fsmPct}%` : "Not published"}
                  </p>
                  <p className="mt-1 text-[14px] text-[var(--muted)]">
                    Benefit based share (P1 to P5 are free for all)
                  </p>
                </div>
              </div>

              {(school.classSize !== null || school.ealPct !== null || school.urban) && (
                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  {school.classSize !== null && (
                    <div className="rounded-[var(--r-s)] border border-[var(--rule)] bg-[var(--surface-2)] p-4">
                      <p className="ui text-[13px] font-[700] uppercase text-[var(--muted)]">Average class size</p>
                      <p className="mt-1 text-[20px] font-[700] text-[var(--ink)] tnum">{school.classSize} pupils</p>
                      {councilSummary?.avgClassSize !== null && councilSummary?.avgClassSize !== undefined && (
                        <p className="text-[14px] text-[var(--muted)]">
                          {councilName} primary average is {councilSummary.avgClassSize}.
                        </p>
                      )}
                    </div>
                  )}
                  {school.ealPct !== null && (
                    <div className="rounded-[var(--r-s)] border border-[var(--rule)] bg-[var(--surface-2)] p-4">
                      <p className="ui text-[13px] font-[700] uppercase text-[var(--muted)]">English as an extra language</p>
                      <p className="mt-1 text-[20px] font-[700] text-[var(--ink)] tnum">{school.ealPct}% of pupils</p>
                      <p className="text-[14px] text-[var(--muted)]">Pupils learning English alongside another language.</p>
                    </div>
                  )}
                  {school.urban && (
                    <div className="rounded-[var(--r-s)] border border-[var(--rule)] bg-[var(--surface-2)] p-4">
                      <p className="ui text-[13px] font-[700] uppercase text-[var(--muted)]">Area type</p>
                      <p className="mt-1 text-[17px] font-[650] text-[var(--ink)]">{school.urban}</p>
                      <p className="text-[14px] text-[var(--muted)]">Scottish Government 6 fold area scale.</p>
                    </div>
                  )}
                </div>
              )}
            </section>

            {school.simd && (
              <section className="pb-10" aria-labelledby="simd-heading">
                <SectionHead eyebrow="Fair local context" title="Where pupils live (SIMD spread)" className="mb-3" />
                <p className="mb-5 max-w-[68ch] text-[16px] text-[var(--ink-2)]">
                  Raw exam tables often just track home wealth. This chart shows which SIMD fifths pupils live in.
                </p>
                <div className="tile p-5 sm:p-6">
                  <div className="grid gap-3">
                    {school.simd.map((pct, idx) => (
                      <div key={simdLabels[idx]} className="grid gap-1.5 sm:grid-cols-[210px_minmax(0,1fr)_52px] sm:items-center">
                        <span className="text-[14.5px] font-[600] text-[var(--ink-2)]">{simdLabels[idx]}</span>
                        <div className="h-3.5 w-full overflow-hidden rounded-full bg-[var(--paper-2)]">
                          <div
                            className="h-full rounded-full bg-[var(--brand)]"
                            style={{ width: `${Math.min(100, Math.max(0, pct))}%` }}
                          />
                        </div>
                        <span className="text-right text-[14.5px] font-[700] text-[var(--ink)] tnum">{pct}%</span>
                      </div>
                    ))}
                  </div>
                  <p className="mt-4 text-[14.5px] text-[var(--muted)]">
                    Check any street on our <Link href="/simd-postcode-checker">SIMD postcode checker</Link>.
                  </p>
                </div>
              </section>
            )}

            <section className="pb-10 grid gap-6 lg:grid-cols-2" aria-label="Inspection reports and contact details">
              <div className="tile p-5 sm:p-6">
                <p className="ui text-[13px] font-[700] uppercase text-[var(--brand)]">Official inspection</p>
                <h2 className="h3 mt-1.5">Read the HMIE inspection report</h2>
                <p className="mt-2 text-[15.5px] leading-relaxed text-[var(--ink-2)]">
                  HMIE checks Scottish schools and posts public reports. Search their site with this school&apos;s SEED code: <strong>{school.seed}</strong>.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href={SCHOOLS_DATA_META.inspectionPortal.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary text-[14.5px]"
                  >
                    Search official inspection reports →
                  </a>
                </div>
              </div>

              <div className="tile p-5 sm:p-6">
                <p className="ui text-[13px] font-[700] uppercase text-[var(--brand)]">Contact and links</p>
                <h2 className="h3 mt-1.5">School contact details</h2>
                <dl className="mt-3 grid gap-2 text-[15.5px] text-[var(--ink-2)]">
                  <div>
                    <dt className="inline font-[650] text-[var(--ink)]">Address: </dt>
                    <dd className="inline">
                      {school.address}, {school.postcode}
                    </dd>
                  </div>
                  {school.phone && (
                    <div>
                      <dt className="inline font-[650] text-[var(--ink)]">Phone: </dt>
                      <dd className="inline">
                        <a href={`tel:${school.phone.replace(/\s+/g, "")}`}>{school.phone}</a>
                      </dd>
                    </div>
                  )}
                  <div>
                    <dt className="inline font-[650] text-[var(--ink)]">Council: </dt>
                    <dd className="inline">
                      <Link href={councilSchoolsPath(school.council)}>{councilName}</Link>
                    </dd>
                  </div>
                  {school.website && (
                    <div>
                      <dt className="inline font-[650] text-[var(--ink)]">Website: </dt>
                      <dd className="inline">
                        <a href={school.website} target="_blank" rel="noopener noreferrer">
                          Visit school website
                        </a>
                      </dd>
                    </div>
                  )}
                </dl>
              </div>
            </section>

            {termDates && (
              <section className="pb-10" aria-labelledby="term-dates-heading">
                <div className="tile p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="ui text-[13px] font-[700] uppercase text-[var(--brand)]">
                        {councilName} 2026/27 calendar
                      </p>
                      <h2 id="term-dates-heading" className="h3 mt-1">
                        School holidays for {school.name}
                      </h2>
                    </div>
                    <Link href="/school-holidays-scotland" className="btn btn-secondary text-[14px]">
                      Compare all 32 councils
                    </Link>
                  </div>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 text-[15px]">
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
                  <p className="mt-4 text-[14px] text-[var(--muted)]">
                    Always check individual in service days on{" "}
                    <a href={termDates.officialUrl} target="_blank" rel="noopener noreferrer">
                      {councilName}&apos;s official term dates page
                    </a>
                    .
                    {support && (
                      <>
                        {" "}
                        Need help with uniforms or lunches?{" "}
                        <a href={support.apply} target="_blank" rel="noopener noreferrer">
                          Apply for {councilName} free school meals and clothing grants
                        </a>
                        .
                      </>
                    )}
                  </p>
                </div>
              </section>
            )}

            {nearby.length > 0 && (
              <section className="pb-12" aria-labelledby="nearby-heading">
                <h2 id="nearby-heading" className="h3">
                  Other schools nearby in {councilName}
                </h2>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {nearby.map((other) => (
                    <li key={other.seed} className="tile p-4">
                      <Link
                        href={schoolPath(other.slug)}
                        className="font-[650] text-[16.5px] text-[var(--ink)] hover:text-[var(--brand)] no-underline block"
                      >
                        {other.name}
                      </Link>
                      <p className="mt-1 text-[14px] text-[var(--muted)] tnum">
                        {other.sector} · {other.postcode}
                        {other.roll !== null ? ` · ${other.roll.toLocaleString("en-GB")} pupils` : ""}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <CTA
              title="Check school grants and free meals"
              body="See what help your child can get this year. Free meals, uniform grants and the £331.95 School Age grant."
              href="/school-costs-and-grants-scotland"
              cta="Check school grants"
            />
          </ExplainText>
        </ContentFrame>
      </Page>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "School",
          name: school.name,
          url: `https://scotlandcounted.org.uk${schoolPath(school.slug)}`,
          telephone: school.phone || undefined,
          address: {
            "@type": "PostalAddress",
            streetAddress: school.address,
            addressLocality: councilName,
            postalCode: school.postcode,
            addressCountry: "GB",
          },
        }}
      />
    </>
  );
}
