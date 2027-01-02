import Link from "@/components/IntentLink";
import Breadcrumbs from "@/components/Breadcrumbs";
import Faq from "@/components/Faq";
import { Page } from "@/components/Blocks";
import WinterDigest from "@/components/winter/WinterDigest";
import { JsonLd, faqJsonLd, meta } from "@/lib/seo";

export const metadata = meta({
  title: "The Count: Free Weekly Scottish Email",
  description:
    "One short free email a week on pay, bills, grants, council tax and MP spending in Scotland. Plain words, with every figure linked to its source.",
  path: "/the-count",
  type: "website",
});

const WHAT_YOU_GET = [
  {
    tag: "Money and bills",
    title: "Key dates before you miss them",
    body: "When bill help opens. When benefit pay dates move for bank holidays. What tax changes mean for your pay.",
  },
  {
    tag: "Your council",
    title: "Local spend and council tax",
    body: "What councils plan to cut, keep or raise next year. One click takes you to your own area.",
  },
  {
    tag: "Public spend",
    title: "What MPs and MSPs claim",
    body: "New claims and gifts set out in plain words. Each claim links back to the real public file.",
  },
];

const SAMPLE_ITEMS = [
  {
    label: "Bills",
    text: "Which councils have paid the £100 energy payment, and what to do if yours has not turned up.",
    href: "/100-energy-payment-scotland",
    linkText: "Check your council",
  },
  {
    label: "Pay dates",
    text: "Early Social Security pay dates for bank holidays, set out one by one.",
    href: "/social-security-scotland-payment-dates",
    linkText: "See the dates",
  },
  {
    label: "Public spend",
    text: "New MP claims in our search tool, plus how all 32 councils rank on core work.",
    href: "/mp-expenses-scotland",
    linkText: "Search the files",
  },
];

const PROMISES = [
  { title: "Once a week", body: "Short enough to read in two minutes with a cup of tea." },
  { title: "Free, no ads", body: "No paywalls, no paid slots and no sales emails." },
  { title: "All facts checked", body: "Each fact links back to the real public file." },
  { title: "Stop any time", body: "Opt out in one click, or ask us to wipe your email." },
];

const FAQ = [
  {
    q: "How often does The Count land?",
    a: "Once a week. We keep it short. You only get the facts that matter to homes across Scotland.",
  },
  {
    q: "Is The Count free?",
    a: "Yes. Scotland Counted is run on a non profit basis with no ads or paywalls. The Count is free for all.",
  },
  {
    q: "What do you do with my email?",
    a: "We use it only to send The Count. We will not sell it or pass it on. You can opt out at any time.",
  },
];

export default function TheCountPage() {
  return (
    <>
      <Breadcrumbs
        crumbs={[
          { name: "Home", path: "/" },
          { name: "The Count", path: "/the-count" },
        ]}
      />
      <JsonLd data={faqJsonLd(FAQ)} />

      <Page>
        <div className="mx-auto max-w-[1040px] pt-6 sm:pt-10">
          <header className="max-w-[68ch]">
            <p className="eyebrow">Free weekly email</p>
            <h1 className="h1 mt-4 text-[clamp(36px,5vw,64px)]">
              The Count: key changes in Scotland, in one short email
            </h1>
            <p className="lede mt-4">
              Bills, pay dates, council tax and public spend in plain words.
              Two minutes a week, free for all. Each fact links to its source.
            </p>
          </header>

          <div className="mt-6">
            <WinterDigest
              title=""
              path="/the-count"
              variant="featured"
              placementOverride="dedicated"
              heading="Join The Count free"
            />
          </div>

          <section className="pt-10 sm:pt-14" aria-labelledby="what-you-get">
            <p className="eyebrow">In each email</p>
            <h2 id="what-you-get" className="h2 mt-3 text-[clamp(26px,3.2vw,40px)]">
              What you get each week
            </h2>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {WHAT_YOU_GET.map((item) => (
                <div key={item.title} className="tile p-6">
                  <p className="ui text-[13px] font-bold uppercase tracking-[0.08em] text-[var(--action-text)]">
                    {item.tag}
                  </p>
                  <h3 className="mt-2 text-[20px] font-[620] leading-[1.25] text-[var(--ink)]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[16px] leading-[1.55] text-[var(--ink-2)]">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="pt-12 sm:pt-16" aria-labelledby="sample-issue">
            <div className="rounded-[var(--r-m)] border border-[var(--rule-strong)] bg-[var(--surface)] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--rule)] pb-4">
                <div>
                  <p className="ui text-[12.5px] font-bold uppercase tracking-[0.1em] text-[var(--brand)]">
                    Sample email
                  </p>
                  <h2 id="sample-issue" className="mt-1 text-[22px] font-[650] text-[var(--ink)]">
                    What a two minute email looks like
                  </h2>
                </div>
                <span className="ui rounded-full bg-[var(--action-tint)] px-3 py-1 text-[13.5px] font-semibold text-[var(--action-text)]">
                  Plain words, quick to read
                </span>
              </div>
              <ul className="mt-5 grid gap-4">
                {SAMPLE_ITEMS.map((item) => (
                  <li
                    key={item.label}
                    className="rounded-[var(--r-s)] border border-[var(--rule)] bg-[var(--paper)] p-4 sm:p-5"
                  >
                    <p className="ui text-[13px] font-bold uppercase tracking-[0.08em] text-[var(--action-text)]">
                      {item.label}
                    </p>
                    <p className="mt-1.5 text-[16.5px] leading-[1.55] text-[var(--ink)]">
                      {item.text}{" "}
                      <Link href={item.href} className="font-semibold text-[var(--action-text)] underline underline-offset-4">
                        {item.linkText} →
                      </Link>
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="pt-12 sm:pt-14" aria-labelledby="our-promises">
            <h2 id="our-promises" className="h2 text-[clamp(24px,2.8vw,34px)]">
              Four plain rules
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PROMISES.map((item) => (
                <div key={item.title} className="rounded-[var(--r-s)] border border-[var(--rule)] bg-[var(--surface-2)] p-5">
                  <p className="ui text-[16px] font-[650] text-[var(--ink)]">{item.title}</p>
                  <p className="mt-1.5 text-[15px] leading-[1.5] text-[var(--ink-2)]">{item.body}</p>
                </div>
              ))}
            </div>
          </section>

          <Faq items={FAQ} title="Common questions" className="pt-12 sm:pt-14" />
        </div>
      </Page>
    </>
  );
}
