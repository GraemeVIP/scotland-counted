import { schoolRevision } from "@/components/ReviewStamp";
import Link from "@/components/IntentLink";
import { Page, ContentFrame, PageHeader, HeaderFacts, SectionHead, CTA } from "@/components/Blocks";
import Breadcrumbs from "@/components/Breadcrumbs";
import SchoolFinderClient from "@/components/SchoolFinderClient";
import { ExplainText } from "@/components/ExplainServer";
import { JsonLd, meta } from "@/lib/seo";
import {
  SCHOOLS_DATA_META,
  allCouncilSchoolSummaries,
  councilSchoolsPath,
  scotlandSchoolTotals,
} from "@/lib/data/scottishSchools";
import { classroomLessons } from "@/lib/data/classroom";

export const metadata = meta({
  title: "Schools in Scotland 2026: Finder, Term Dates & Grants",
  description:
    "Search all 2,419 state schools in Scotland by postcode. Compare class sizes, pupil rolls, SIMD context, 2026/27 school holidays and school grants.",
  path: "/schools",
  type: "website",
});

export default function SchoolsHubPage() {
  const councilOptions = allCouncilSchoolSummaries.map((c) => ({ slug: c.slug, name: c.name }));

  return (
    <>
      <Breadcrumbs
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Schools in Scotland", path: "/schools" },
        ]}
      />
      <Page>
        <PageHeader
          updated={schoolRevision}
          eyebrow="Schools in Scotland"
          title="Schools in Scotland: finder, term dates and grants"
          lede="Look up all 2,419 state schools in Scotland. Check 2026/27 term dates. See which grants you can claim. Revise for Modern Studies with free tools."
          panel={
            <HeaderFacts
              items={[
                {
                  value: scotlandSchoolTotals.totalSchools.toLocaleString("en-GB"),
                  label: "open state schools in Scotland.",
                },
                {
                  value: "32",
                  label: "council school term calendars for 2026/27.",
                },
                {
                  value: "Free",
                  label: "no paywalls and no ads for families or staff.",
                },
              ]}
            />
          }
        />

        <ContentFrame>
          <ExplainText>
            <section id="school-finder" className="pb-12 scroll-mt-24" aria-labelledby="finder-heading">
              <SectionHead eyebrow="Scottish School Finder" title="Find a school by postcode, name or council" className="mb-3" />
              <p className="mb-5 max-w-[68ch] text-[16px] text-[var(--ink-2)]">
                Find schools on the October 2026 list. Individual school figures come from the 2025 census.
              </p>
              <SchoolFinderClient councils={councilOptions} />
            </section>

            <section className="pb-12" aria-labelledby="tracks-heading">
              <h2 id="tracks-heading" className="sr-only">
                School tools for parents, pupils and teachers
              </h2>
              <div className="grid gap-6 lg:grid-cols-2">
                <div className="tile p-6 sm:p-7 flex flex-col">
                  <p className="ui text-[13px] font-[700] uppercase tracking-[0.05em] text-[var(--brand)]">
                    For parents and families
                  </p>
                  <h2 className="h2 mt-2">Check schools, holidays and grants</h2>
                  <p className="mt-2.5 text-[16.5px] leading-relaxed text-[var(--ink-2)]">
                    Clear facts for Scots families. No paywalls. No English school rules mixed in.
                  </p>
                  <ul className="mt-5 grid gap-3 text-[16px]">
                    <li>
                      <Link href="#councils" className="font-[650] text-[var(--ink)] hover:text-[var(--brand)]">
                        Browse schools by council →
                      </Link>
                      <span className="block text-[14.5px] text-[var(--muted)]">
                        Check class size, roll and staff across all 32 councils.
                      </span>
                    </li>
                    <li>
                      <Link href="/school-holidays-scotland" className="font-[650] text-[var(--ink)] hover:text-[var(--brand)]">
                        Scotland school holidays 2026/27 →
                      </Link>
                      <span className="block text-[14.5px] text-[var(--muted)]">
                        Check term breaks and in service days by postcode.
                      </span>
                    </li>
                    <li>
                      <Link href="/school-costs-and-grants-scotland" className="font-[650] text-[var(--ink)] hover:text-[var(--brand)]">
                        School costs and grants tool →
                      </Link>
                      <span className="block text-[14.5px] text-[var(--muted)]">
                        Free meals, uniform grants, School Age cash and EMA.
                      </span>
                    </li>
                    <li>
                      <Link href="/blog/free-school-meals-clothing-grant-scotland" className="font-[650] text-[var(--ink)] hover:text-[var(--brand)]">
                        Free school meals and vouchers →
                      </Link>
                      <span className="block text-[14.5px] text-[var(--muted)]">
                        See what your council pays in each school break.
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="tile p-6 sm:p-7 flex flex-col">
                  <p className="ui text-[13px] font-[700] uppercase tracking-[0.05em] text-[var(--brand)]">
                    For pupils and teachers
                  </p>
                  <h2 className="h2 mt-2">Modern Studies exams and lessons</h2>
                  <p className="mt-2.5 text-[16.5px] leading-relaxed text-[var(--ink-2)]">
                    Free tools for the May 2027 exams. All built on live Scots data.
                  </p>
                  <ul className="mt-5 grid gap-3 text-[16px]">
                    <li>
                      <Link href="/modern-studies-practice" className="font-[650] text-[var(--ink)] hover:text-[var(--brand)]">
                        Source trainer and exam sheet tool →
                      </Link>
                      <span className="block text-[14.5px] text-[var(--muted)]">
                        Try 10 mark source tasks and grab fresh 2026/27 facts.
                      </span>
                    </li>
                    <li>
                      <Link href="/nat-5-modern-studies-past-papers" className="font-[650] text-[var(--ink)] hover:text-[var(--brand)]">
                        National 5 past papers (2022 to 2026) →
                      </Link>
                      <span className="block text-[14.5px] text-[var(--muted)]">
                        One tap exam PDFs and mark guides on your phone.
                      </span>
                    </li>
                    <li>
                      <Link href="/higher-modern-studies-past-papers" className="font-[650] text-[var(--ink)] hover:text-[var(--brand)]">
                        Higher and Advanced Higher papers →
                      </Link>
                      <span className="block text-[14.5px] text-[var(--muted)]">
                        Paper 1, Paper 2 and mark guides in one place.
                      </span>
                    </li>
                    <li>
                      <Link href="/modern-studies-teaching-resources" className="font-[650] text-[var(--ink)] hover:text-[var(--brand)]">
                        {classroomLessons.length} free class lessons for teachers →
                      </Link>
                      <span className="block text-[14.5px] text-[var(--muted)]">
                        Print sheets, model answers and no ads.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            <section id="councils" className="pb-12 scroll-mt-24" aria-labelledby="councils-heading">
              <SectionHead eyebrow="All 32 councils" title="Browse Scottish schools by council" className="mb-3" />
              <p className="mb-5 max-w-[68ch] text-[16px] text-[var(--ink-2)]">
                Pick a council to view every school in that area side by side.
              </p>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {allCouncilSchoolSummaries.map((c) => (
                  <Link
                    key={c.slug}
                    href={councilSchoolsPath(c.slug)}
                    className="tile p-4 no-underline transition-colors hover:border-[var(--brand)] block"
                  >
                    <p className="text-[17px] font-[650] text-[var(--ink)]">{c.name}</p>
                    <p className="mt-1 text-[14px] text-[var(--muted)] tnum">
                      {c.total} schools · {c.totalPupils.toLocaleString("en-GB")} pupils
                    </p>
                    <p className="mt-1 text-[13.5px] text-[var(--ink-2)] tnum">
                      {c.primary} primary · {c.secondary} secondary
                      {c.avgClassSize !== null ? ` · avg class ${c.avgClassSize}` : ""}
                    </p>
                  </Link>
                ))}
              </div>
            </section>

            <section className="pb-12" aria-labelledby="sources-heading">
              <h2 id="sources-heading" className="h3">Where these school facts come from</h2>
              <p className="mt-2 max-w-[70ch] text-[16px] leading-relaxed text-[var(--ink-2)]">
                Names and postcodes come from the{" "}
                <a href={SCHOOLS_DATA_META.contactsSource.url}>Scottish Government school list</a>{" "}
                ({SCHOOLS_DATA_META.contactsDate}). Pupil rolls, class sizes, free meals and SIMD shares come from the{" "}
                <a href={SCHOOLS_DATA_META.statsSource.url}>2025 school stats</a>.
              </p>
            </section>

            <CTA
              title="Check what school grants you can claim"
              body="Answer three quick questions. See if you can get free meals, uniform cash, a School Age grant or EMA."
              href="/school-costs-and-grants-scotland"
              cta="Open the school grants tool"
            />
          </ExplainText>
        </ContentFrame>
      </Page>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Schools in Scotland: Finder, Term Dates, Grants & Modern Studies",
          url: "https://scotlandcounted.org.uk/schools",
          description:
            "Search all 2,419 state schools in Scotland, check 2026/27 council term dates, check school grants, and access free Modern Studies revision tools.",
        }}
      />
    </>
  );
}
