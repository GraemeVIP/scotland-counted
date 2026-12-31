import Link from "@/components/IntentLink";
import { Page, ContentFrame, PageHeader, HeaderFacts, SectionHead, CTA } from "@/components/Blocks";
import Breadcrumbs from "@/components/Breadcrumbs";
import Faq from "@/components/Faq";
import SchoolHolidaysClient from "@/components/SchoolHolidaysClient";
import { ExplainText } from "@/components/ExplainServer";
import { JsonLd, faqJsonLd, meta } from "@/lib/seo";
import { MYGOV_TERM_DATES_URL, TERM_DATES_CHECKED, councilTermDates } from "@/lib/data/schoolTermDates";

export const metadata = meta({
  title: "Scotland School Holidays 2026/27: All 32 Council Dates",
  description:
    "Check Scotland school holidays 2026/27 by postcode. January return, February break, Easter 2027 and summer dates for all 32 Scottish councils.",
  path: "/school-holidays-scotland",
  type: "website",
});

const FAQ = [
  {
    q: "Do all Scottish schools have the same break dates?",
    a: "No. Scotland has no one set of school dates. Each of the 32 councils picks its own term breaks and in service days.",
  },
  {
    q: "When do schools go back in January 2027?",
    a: "Most pupils go back on 5 or 6 January 2027. Five councils go back on Thursday 7 January 2027.",
  },
  {
    q: "When is the 2027 Easter break in Scotland?",
    a: "Many councils break from 26 March to 9 April 2027. Glasgow and nearby councils take Easter weekend, then break from 5 to 16 April 2027.",
  },
  {
    q: "When do summer breaks start in 2027?",
    a: "Most Scottish schools close between 25 June and 2 July 2027. That is three weeks before England.",
  },
  {
    q: "Can I get free meal cash in the school breaks?",
    a: "Yes, if you get free school meals on a low income. Councils pay cash or food vouchers in each main break.",
  },
];

export default function SchoolHolidaysPage() {
  return (
    <>
      <Breadcrumbs
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Schools", path: "/schools" },
          { name: "School holidays 2026/27", path: "/school-holidays-scotland" },
        ]}
      />
      <Page>
        <PageHeader
          updated="2026-12-30"
          eyebrow="2026/27 term dates"
          title="Scotland school holidays 2026/27 and term dates"
          lede="Each of Scotland's 32 councils sets its own school dates. Put in your postcode to check January return, Easter 2027, summer breaks and each in service day."
          panel={
            <HeaderFacts
              items={[
                { value: "32", label: "council calendars in one list." },
                { value: "5 to 7 Jan", label: "when pupils return after Christmas." },
                { value: "25 Jun to 2 Jul", label: "when summer breaks start." },
              ]}
            />
          }
        />

        <ContentFrame>
          <ExplainText>
            <section className="pb-12" aria-labelledby="checker-heading">
              <SectionHead eyebrow="Quick check" title="Check your council's 2026/27 dates" className="mb-3" />
              <p className="mb-5 max-w-[68ch] text-[16px] text-[var(--ink-2)]">
                Each council link goes straight to its own page so you can check each in service day too.
              </p>
              <SchoolHolidaysClient councils={councilTermDates} />
            </section>

            <section className="pb-12" aria-labelledby="all-councils-heading">
              <SectionHead eyebrow="Full comparison" title="All 32 Scottish councils at a glance (2026/27)" className="mb-3" />
              <p className="mb-5 max-w-[68ch] text-[16px] text-[var(--ink-2)]">
                Checked {TERM_DATES_CHECKED}. Click any council to view its schools or check its official page.
              </p>
              <div className="overflow-x-auto rounded-[var(--r-m)] border border-[var(--rule)] bg-[var(--surface)]">
                <table className="w-full border-collapse text-left text-[14.5px]">
                  <thead>
                    <tr className="border-b border-[var(--rule)] bg-[var(--surface-2)] text-[12.5px] uppercase tracking-[0.03em] text-[var(--muted)]">
                      <th className="px-4 py-3 font-[700]">Council</th>
                      <th className="px-3 py-3 font-[700]">Jan return</th>
                      <th className="px-3 py-3 font-[700]">Feb break</th>
                      <th className="px-3 py-3 font-[700]">Easter 2027</th>
                      <th className="px-3 py-3 font-[700]">Summer starts</th>
                      <th className="px-4 py-3 font-[700]">Official link</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--rule)]">
                    {councilTermDates.map((c) => (
                      <tr key={c.slug} className="hover:bg-[var(--surface-2)]">
                        <td className="px-4 py-3 font-[650] text-[var(--ink)]">
                          <Link href={`/schools/council/${c.slug}`} className="no-underline hover:text-[var(--brand)]">
                            {c.name}
                          </Link>
                        </td>
                        <td className="px-3 py-3 text-[var(--ink-2)]">{c.janReturn}</td>
                        <td className="px-3 py-3 text-[var(--ink-2)]">{c.febBreak}</td>
                        <td className="px-3 py-3 text-[var(--ink-2)]">{c.easterBreak}</td>
                        <td className="px-3 py-3 text-[var(--ink-2)]">{c.summerStarts}</td>
                        <td className="px-4 py-3">
                          <a href={c.officialUrl} target="_blank" rel="noopener noreferrer">
                            Council dates
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-[14.5px] text-[var(--muted)]">
                You can also look up your council through{" "}
                <a href={MYGOV_TERM_DATES_URL} target="_blank" rel="noopener noreferrer">
                  mygov.scot school term dates
                </a>
                . Planning time off work? Check{" "}
                <Link href="/scotland-bank-holidays">Scotland bank holidays 2026, 2027 and 2028</Link>.
              </p>
            </section>

            <section className="pb-12" aria-labelledby="faq-heading">
              <SectionHead eyebrow="Common questions" title="School holiday rules in Scotland" />
              <Faq items={FAQ} />
            </section>

            <CTA
              title="Check school grants and food vouchers"
              body="See if your home can get free school meals, break vouchers, uniform cash and the £331.95 School Age grant."
              href="/school-costs-and-grants-scotland"
              cta="Check school grants"
            />
          </ExplainText>
        </ContentFrame>
      </Page>
      <JsonLd data={faqJsonLd(FAQ)} />
    </>
  );
}
