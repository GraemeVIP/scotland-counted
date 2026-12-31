import { Page, ContentFrame, Col, PageHeader, CTA } from "@/components/Blocks";
import { JsonLd, meta } from "@/lib/seo";
import { terms } from "@/lib/data/glossary";
import { site } from "@/lib/site";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata = meta({
  title: "Scotland Counted Glossary | Benefits, housing, work and health",
  description:
    "Look up Scottish benefits, housing, health and work terms. Find plain English meanings for ADP, re-determination, a Notice to Leave and more.",
  path: "/glossary",
});

/** DefinedTermSet helps search engines surface individual definitions. */
function glossaryJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    name: "Scotland Counted glossary",
    url: `${site.url}/glossary`,
    hasDefinedTerm: terms.map((t) => ({
      "@type": "DefinedTerm",
      name: t.term,
      description: t.def,
    })),
  };
}

export default function Glossary() {
  return (
    <>
      <Breadcrumbs crumbs={[
          { name: "Home", path: "/" },
          { name: "Glossary", path: "/glossary" },
        ]} />
      <JsonLd data={glossaryJsonLd()} />

      <Page>
        <PageHeader
          updated="2026-12-31"
          eyebrow={`${terms.length} terms`}
          title="Scottish terms in plain English"
          lede="Tap a word with a dotted line to see what it means. You can also use Find on this page to look up a word or its initials."
          stat={{ value: String(terms.length), label: "words and phrases from the site, explained in ordinary language." }}
        />

        <ContentFrame>
          <div className="mt-9 grid gap-5 sm:grid-cols-2">
          {[...terms].sort((a, b) => a.term.localeCompare(b.term, "en-GB")).map((t) => (
            <article
              key={t.id}
              id={t.id}
              className="rounded-[var(--r-s)] bg-[var(--surface)] border border-[var(--rule)] p-5"
            >
              <h2 className="text-[17px] font-[540] tracking-[-0.012em] mb-2">{t.term}</h2>
              <p className="text-[15.5px] leading-[1.55]">{t.def}</p>
              {t.tech && (
                <p className="mt-3 pt-3 border-t border-[var(--rule)] text-[15px] text-[var(--ink-2)] leading-[1.55]">
                  <span className="ui text-[15px] font-[540] text-[var(--muted)] block mb-1">
                    The exact detail
                  </span>
                  {t.tech}
                </p>
              )}
            </article>
          ))}
        </div>

        <Col className="pt-12">
          <h2 className="h2 mb-4">Why the exact words matter</h2>
          <p>
            Counting money before rent and counting it after rent can tell a very different story.
            A list that ranks neighbourhoods is also different from counting every person in need.
          </p>
          <p>
            The ideas are not difficult once the words are explained.
          </p>
        </Col>

        <CTA
          title="Now read the Glasgow record"
          body="Tap the words with a dotted line for help as you read."
          href="/glasgow-poverty-statistics"
          cta="The Glasgow record"
          secondaryHref="/methods"
          secondaryCta="Methods and sources"
        />
        </ContentFrame>
      </Page>
    </>
  );
}
