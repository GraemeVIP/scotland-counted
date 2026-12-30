import Link from "@/components/IntentLink";
import { Page, ContentFrame, PageHeader, HeaderFacts, SectionHead, CTA } from "@/components/Blocks";
import Breadcrumbs from "@/components/Breadcrumbs";
import Faq from "@/components/Faq";
import SchoolCostsCheckerClient from "@/components/SchoolCostsCheckerClient";
import { ExplainText } from "@/components/ExplainServer";
import { JsonLd, faqJsonLd, meta } from "@/lib/seo";
import { BEST_START } from "@/lib/data/benefits";
import { schoolSupport } from "@/lib/data/schoolHolidayPayments";
import { COUNCIL_SEARCH_NAMES } from "@/lib/routeMap";

export const metadata = meta({
  title: "School Clothing Grant & Free School Meals Checker Scotland",
  description:
    "Check Scottish school grants by postcode: Free School Meals, Clothing Grants (£120 to £150+), £331.95 School Age Payment and £30/week EMA.",
  path: "/school-costs-and-grants-scotland",
  type: "website",
});

const FAQ = [
  {
    q: "Who gets free school meals in Scotland?",
    a: "Every child in P1 to P5 gets free school lunches. From P6 up, free meals depend on your pay or benefits. Still fill in your council form if you get benefits, so you get break cash too.",
  },
  {
    q: "How much is the School Clothing Grant?",
    a: "Every council must pay at least £120 a year for a primary child and £150 for a secondary child. Some councils pay more.",
  },
  {
    q: "When can I claim the School Age Payment?",
    a: "It is a £331.95 one off grant from Social Security Scotland. You can apply from 1 June to the end of February in the year your child can start P1.",
  },
  {
    q: "Does Scotland still pay EMA?",
    a: "Yes. Teenagers aged 16 to 19 in lower pay homes get £30 a week in term time paid straight to their bank.",
  },
];

export default function SchoolCostsAndGrantsPage() {
  const councilList = Object.entries(COUNCIL_SEARCH_NAMES)
    .map(([slug, name]) => ({
      slug,
      name,
      apply: schoolSupport[slug]?.apply ?? "https://www.mygov.scot/school-meals",
      note: schoolSupport[slug]?.note ?? "Apply through your local council's school grants page.",
    }))
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <>
      <Breadcrumbs
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Schools", path: "/schools" },
          { name: "School costs and grants", path: "/school-costs-and-grants-scotland" },
        ]}
      />
      <Page>
        <PageHeader
          eyebrow="Family school support"
          title="Scottish school clothing grant and free school meals checker"
          lede="Free lunches, uniform cash, break vouchers, £331.95 School Age cash and £30 a week EMA come from different places. Check them all in one go."
          panel={
            <HeaderFacts
              items={[
                { value: "£120 to £150+", label: "yearly uniform grant from your council." },
                { value: `£${BEST_START.schoolAge.toFixed(2)}`, label: "School Age cash in 2026/27." },
                { value: "£30 a week", label: "EMA for teens aged 16 to 19." },
              ]}
            />
          }
        />

        <ContentFrame>
          <ExplainText>
            <section className="pb-12" aria-labelledby="checker-title">
              <SectionHead eyebrow="Quick check" title="See what help applies to your child" className="mb-3" />
              <p className="mb-5 max-w-[68ch] text-[16px] text-[var(--ink-2)]">
                Pick your council and school stage. Nothing you type is saved.
              </p>
              <SchoolCostsCheckerClient councils={councilList} schoolAgeAmount={BEST_START.schoolAge} />
            </section>

            <section className="pb-12" aria-labelledby="details-title">
              <SectionHead eyebrow="Watch out for this" title="Do not miss break food cash" className="mb-3" />
              <p className="mb-5 max-w-[68ch] text-[16px] text-[var(--ink-2)]">
                This trap catches out many P1 to P5 parents each year.
              </p>
              <div className="max-w-[70ch] grid gap-3 text-[16.5px] leading-relaxed text-[var(--ink-2)]">
                <p>
                  All P1 to P5 pupils get free lunches at school. So many parents on Universal Credit never fill in the council form.
                </p>
                <p>
                  Without that form, your council may not send break food cash or pay your uniform grant. Check our{" "}
                  <Link href="/blog/free-school-meals-clothing-grant-scotland">
                    free school meals tracker
                  </Link>{" "}
                  for exact dates.
                </p>
              </div>
            </section>

            <section className="pb-12" aria-labelledby="faq-title">
              <SectionHead eyebrow="Common questions" title="How Scottish school grants work" />
              <Faq items={FAQ} />
            </section>

            <CTA
              title="Check all Scottish and UK benefits"
              body="Try our free benefits tool. Check Universal Credit, Council Tax cuts and Scottish Child Payment."
              href="/benefits-calculator"
              cta="Open the benefits tool"
            />
          </ExplainText>
        </ContentFrame>
      </Page>
      <JsonLd data={faqJsonLd(FAQ)} />
    </>
  );
}
