import { ExplainText } from "@/components/ExplainServer";
import Link from "@/components/IntentLink";
import { Page, ContentFrame, PageHeader, HeaderFacts, SectionHead } from "@/components/Blocks";
import { meta } from "@/lib/seo";
import { HUBS, hubColor } from "@/lib/data/navigation";
import { posts } from "@/lib/data/posts";
import { postPath } from "@/lib/routeMap";
import { SOCIAL_SECURITY_SCOTLAND as SSS } from "@/lib/data/benefits";
import Breadcrumbs from "@/components/Breadcrumbs";

/**
 * The benefits front door.
 *
 * The Benefits menu section needed somewhere to land. Each guide is shown with
 * its answer, the rate or the date, so a reader can see at a glance which one
 * is theirs before opening it.
 */

export const metadata = meta({
  title: "Benefits in Scotland 2026/27: Rates & How to Claim",
  description:
    "Adult Disability Payment, Carer Support Payment, Scottish Child Payment, Best Start Grant, winter payments and crisis grants, with this year's rates and how to apply.",
  path: "/benefits",
});

const hub = HUBS.find((h) => h.id === "benefits")!;
const byPath = new Map(posts.map((post) => [postPath(post.slug), post]));
const STATIC_GUIDES: Record<string, { value: string; unit: string; standfirst: string }> = {
  "/benefits-calculator": {
    value: "Free",
    unit: "personal check",
    standfirst: "Check pensions, wages and Scottish support for yourself or someone else.",
  },
  "/advice": {
    value: "Free",
    unit: "private reply",
    standfirst: "Tell us what’s happened and we’ll explain what you can claim and who to call.",
  },
  "/home-energy-scotland-grants#check": {
    value: "Home energy",
    unit: "Free funding check",
    standfirst: "See what help you can get for heating, windows and insulation. Find local help too.",
  },
  "/where-to-apply-scotland": {
    value: "24",
    unit: "direct official forms",
    standfirst:
      "Search and jump straight to the real official form for benefits, sight loss, bus passes, grants, and free help.",
  },
  "/benefit-or-crisis-grant-rejected-scotland": {
    value: "36%",
    unit: "of Crisis Grant decisions changed when councils looked again",
    standfirst:
      "Check your deadline, find free help by phone and copy the wording for your review.",
  },
  "/sight-loss-scotland": {
    value: "£3,250",
    unit: "tax allowance",
    standfirst:
      "Sight loss data, large text dark mode, 2026/27 tax savings, bus pass rules and phone numbers.",
  },
  "/disability-support-scotland": {
    value: "67%",
    unit: "of new ADP claims turned down, April to October 2026",
    standfirst:
      "See how many claims get a yes, how long it takes and who can help with the form.",
  },
  "/struggling-right-now-scotland": {
    value: "52% to 89%",
    unit: "Crisis Grant rates",
    standfirst:
      "Pick your council for Crisis Grant odds, cash help you may miss, and free debt advice.",
  },
  "/suicide-scotland-statistics-and-support": {
    value: "703",
    unit: "deaths in 2025",
    standfirst:
      "Free 24/7 Scottish crisis phone lines upfront, plus official Scottish data and local help.",
  },
  "/warm-home-discount-scotland": {
    value: "£150",
    unit: "off power bill",
    standfirst:
      "Check automatic awards and see which suppliers are taking applications.",
  },
};

/**
 * Three weekly rates for the page header, read from the same guide answers
 * the cards below show, so the two can never disagree.
 */
const allItems = hub.groups.flatMap((g) => g.items);
const HEADER_FACTS = ["/adult-disability-payment", "/carer-support-payment", "/scottish-child-payment"].flatMap(
  (href) => {
    const item = allItems.find((i) => i.href === href);
    const answer = byPath.get(href)?.quickAnswer;
    return item && answer?.value
      ? [{ value: answer.value, label: answer.unit ? `${item.label}, ${answer.unit}` : item.label }]
      : [];
  },
);

export default function BenefitsPage() {
  const color = hubColor(hub.id);
  return (
    <>
      <Breadcrumbs crumbs={[
          { name: "Home", path: "/" },
          { name: "Benefits", path: "/benefits" },
        ]} />
      <Page>
        <PageHeader
          review={{ date: "2026-12-31", subject: "Scottish benefit rates" }}
          eyebrow="Benefits in Scotland"
          title="Benefits in Scotland"
          lede="See what you can claim, what it pays, and when it lands. Each guide gives the plain fact first, then how to claim."
          panel={
            HEADER_FACTS.length > 0 ? (
              <HeaderFacts label="This year's rates" items={HEADER_FACTS} />
            ) : undefined
          }
        />
        <ContentFrame>
          <p className="mb-7 max-w-[68ch] text-[17px] leading-relaxed">
            Short of food or heating today?{" "}
            <Link className="font-semibold underline underline-offset-4" href="/crisis-grant-scotland">
              Check who can get a Crisis Grant and how to apply.
            </Link>
          </p>
          <section className="mb-8 grid items-center gap-5 rounded-2xl bg-[var(--advice-navy)] p-6 text-white sm:p-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-10" aria-labelledby="benefits-check">
            <div>
              <h2 id="benefits-check" className="text-[26px] font-semibold leading-tight sm:text-[30px]">Find out what you could get</h2>
              <p className="mt-2 max-w-[60ch] text-[17px] leading-relaxed text-[#dbe7ff]">
                <ExplainText>Answer a few questions about your home, pay and health. We’ll estimate Universal Credit or Pension Credit and list other help to claim. You don’t need an account.</ExplainText>
              </p>
            </div>
            <Link href="/benefits-calculator" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[var(--advice-gold)] px-6 py-3 text-[18px] font-bold text-[#092650] no-underline hover:bg-white">
              Check my benefits <span aria-hidden="true">→</span>
            </Link>
          </section>
          <p className="mb-7 max-w-[68ch] text-[17px] leading-relaxed">
            Need a warmer home? <Link className="font-semibold underline underline-offset-4" href="/home-energy-scotland-grants#check">Check home energy grants</Link> or <Link className="font-semibold underline underline-offset-4" href="/homes-and-energy">see all Homes &amp; Energy guides</Link>.
          </p>
          <p className="mb-7 max-w-[68ch] text-[17px] leading-relaxed">
            Unsure what you can claim? <Link href="/advice" className="font-semibold underline underline-offset-4">Ask us for free benefits advice</Link> about your circumstances.
          </p>
          <section className="pb-10" aria-labelledby="support-by-need">
            <h2 id="support-by-need" className="text-2xl font-bold">Check what you could get</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {[
                ["Pension Credit", "Top up a low income at State Pension age", "The basic weekly income level is £238 for a single person or £363.25 for a couple. Income, savings, care and disability can change the amount.", "/benefits-calculator", "Estimate Pension Credit"],
                ["Council Tax Reduction", "Help with up to 100% of your council tax", "If your income is low, you can apply whether you rent or own your home. Water charges are separate.", "/council-tax-reduction-scotland", "Check the rules and find your council"],
                ["Child Disability Payment", "Help with care or getting around", "For a child under 16 who needs extra support. The care part pays £30.30, £76.70 or £114.60 a week. Mobility is assessed separately.", "https://www.mygov.scot/child-disability-payment/how-to-apply", "How to claim on mygov.scot"],
                ["Pension Age Disability Payment", "£76.70 or £114.60 a week", "For people at State Pension age who need help with personal care or staying safe. Income and savings don’t affect the rate.", "https://www.mygov.scot/pension-age-disability-payment/how-to-apply", "How to claim on mygov.scot"],
              ].map(([name, amount, detail, href, action]) => (
                <details key={name} className="rounded-2xl border border-[var(--rule)] bg-[var(--surface)] p-5">
                  <summary className="cursor-pointer text-[18px] font-semibold">
                    {name}<span className="mt-2 block text-base text-[var(--action-text)]">{amount}</span>
                  </summary>
                  <p className="my-3 text-base leading-relaxed"><ExplainText>{detail}</ExplainText></p>
                  <Link href={href} className="text-base font-semibold underline underline-offset-4">{action}</Link>
                </details>
              ))}
            </div>
          </section>
          {hub.groups.map((group) => (
            <section key={group.heading} className="pb-12">
              <SectionHead eyebrow={hub.label} title={group.heading} />
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 mt-5">
                {group.items.map((item) => {
                  const post = byPath.get(item.href);
                  const staticGuide = STATIC_GUIDES[item.href];
                  const answer = post?.quickAnswer ?? staticGuide;
                  const summary = post?.standfirst ?? staticGuide?.standfirst;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="tile group flex flex-col gap-2 p-5 no-underline"
                    >
                      <span className="ui text-[18px] font-[600] leading-[1.3] text-[var(--ink)] group-hover:text-[var(--action-text)] transition-colors">
                        {item.label}
                      </span>
                      {answer?.value && (
                        <span className="ui text-[15.5px] text-[var(--ink-2)]">
                          <span className="font-[640] tnum" style={{ color }}>
                            {answer.value}
                          </span>
                          {answer.unit ? ` ${answer.unit}` : ""}
                        </span>
                      )}
                      {summary && <span className="text-[15px] leading-[1.5] text-[var(--ink-2)]">{summary}</span>}
                    </Link>
                  );
                })}
              </div>
              {group.heading === "Families and winter" && (
                <p className="mt-4 text-[16.5px]">
                  <Link href="/100-energy-payment-scotland#heating-oil-and-lpg">
                    £300 heating oil and LPG help
                  </Link>
                </p>
              )}
            </section>
          ))}

          <section className="pb-6">
            <div className="tile p-6 sm:p-7 max-w-[760px]">
              <p className="ui text-[19px] font-[600]">Not sure what you can get?</p>
              <p className="mt-2 text-[16.5px] leading-[1.6] text-[var(--ink-2)]">
                Call free on <a href={SSS.phoneHref}>{SSS.phone}</a> ({SSS.hours}). Staff can talk
                you through Scottish claims. For UK wide claims like Universal Credit or State
                Pension, a local advice office can check your full list for free.
              </p>
              <p className="mt-3 text-[16.5px]">
                <Link href="/social-security-scotland-payment-dates">Payment dates</Link>
                {" · "}
                <Link href="/crisis-grant-scotland#numbers">Council Crisis Grant numbers</Link>
              </p>
            </div>
          </section>
        </ContentFrame>
      </Page>
    </>
  );
}
