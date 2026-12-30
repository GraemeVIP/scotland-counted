import Link from "@/components/IntentLink";
import { Page, ContentFrame, PageHeader, HeaderFacts, SectionHead, CTA } from "@/components/Blocks";
import Breadcrumbs from "@/components/Breadcrumbs";
import ModernStudiesTrainerClient from "@/components/ModernStudiesTrainerClient";
import { ExplainText } from "@/components/ExplainServer";
import { meta } from "@/lib/seo";
import { MODERN_STUDIES_EXAMS_2027 } from "@/lib/data/schools";

export const metadata = meta({
  title: "National 5 & Higher Modern Studies Model Answers & Trainer",
  description:
    "Free National 5 and Higher Modern Studies model answers, 10 mark source trainer and 2026/27 assignment evidence with official citations.",
  path: "/modern-studies-practice",
  type: "website",
});

export default function ModernStudiesPracticePage() {
  return (
    <>
      <Breadcrumbs
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Schools", path: "/schools" },
          { name: "Modern Studies", path: "/modern-studies" },
          { name: "Exam practice tool", path: "/modern-studies-practice" },
        ]}
      />
      <Page>
        <PageHeader
          eyebrow="Exam tool"
          title="National 5 and Higher Modern Studies model answers and source trainer"
          lede="Try real source tasks on live Scots data. Check the Qualifications Scotland mark caps. Grab fresh 2026/27 facts for your research sheet."
          panel={
            <HeaderFacts
              items={[
                { value: MODERN_STUDIES_EXAMS_2027.date, label: "date of the 2027 exam." },
                { value: "30 / 80", label: "marks on the Nat 5 paper come from sources." },
                { value: "Free", label: "no logins and no ads on school laptops." },
              ]}
            />
          }
        />

        <ContentFrame>
          <ExplainText>
            <section className="pb-12" aria-labelledby="trainer-heading">
              <SectionHead eyebrow="Try it now" title="Pick a tool to start revising" className="mb-3" />
              <p className="mb-5 max-w-[68ch] text-[16px] text-[var(--ink-2)]">
                Works on phones, tablets and class boards. No sign up needed.
              </p>
              <ModernStudiesTrainerClient />
            </section>

            <section className="pb-12" aria-labelledby="papers-links">
              <SectionHead eyebrow="Past papers" title="Get 2022 to 2026 past papers in one tap" className="mb-3" />
              <p className="mb-5 max-w-[68ch] text-[16px] text-[var(--ink-2)]">
                Every exam PDF and mark guide opens straight on your phone.
              </p>
              <div className="grid gap-4 sm:grid-cols-3">
                <Link href="/nat-5-modern-studies-past-papers" className="tile p-5 no-underline hover:border-[var(--brand)] block">
                  <p className="ui text-[13px] font-[700] uppercase text-[var(--brand)]">National 5</p>
                  <p className="mt-1 text-[18px] font-[680] text-[var(--ink)]">Nat 5 past papers →</p>
                  <p className="mt-1 text-[14.5px] text-[var(--muted)]">2022 to 2026 papers and mark guides.</p>
                </Link>
                <Link href="/higher-modern-studies-past-papers" className="tile p-5 no-underline hover:border-[var(--brand)] block">
                  <p className="ui text-[13px] font-[700] uppercase text-[var(--brand)]">Higher</p>
                  <p className="mt-1 text-[18px] font-[680] text-[var(--ink)]">Higher past papers →</p>
                  <p className="mt-1 text-[14.5px] text-[var(--muted)]">Paper 1 and Paper 2 PDFs for five years.</p>
                </Link>
                <Link href="/advanced-higher-modern-studies" className="tile p-5 no-underline hover:border-[var(--brand)] block">
                  <p className="ui text-[13px] font-[700] uppercase text-[var(--brand)]">Advanced Higher</p>
                  <p className="mt-1 text-[18px] font-[680] text-[var(--ink)]">Advanced Higher papers →</p>
                  <p className="mt-1 text-[14.5px] text-[var(--muted)]">Project rules plus five years of PDFs.</p>
                </Link>
              </div>
            </section>

            <CTA
              title="Free 35 minute Modern Studies lessons"
              body="Print sheets, teacher notes, timers and clear answers built on live Scots data."
              href="/modern-studies-teaching-resources"
              cta="Open teacher pack"
            />
          </ExplainText>
        </ContentFrame>
      </Page>
    </>
  );
}
