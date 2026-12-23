import WinterDigest from "@/components/winter/WinterDigest";
import AdvicePromotion from "@/components/AdvicePromotion";
import { FollowPanel } from "@/components/SocialFollow";
import Link from "@/components/IntentLink";
import ElectricityPromo from "@/components/ElectricityPromo";
import styles from "./home.module.css";
import { JsonLd, articleJsonLd, faqJsonLd, meta } from "@/lib/seo";
import BlogCarousel, { type RailTopic } from "@/components/BlogCarousel";
import { groupByTopic, topicColor } from "@/lib/data/topics";
import AdvertisePrompt from "@/components/AdvertisePrompt";
import { POST_COUNT, postsByDate } from "@/lib/data/posts";
import { NATIONAL } from "@/lib/data/councilBudgetMechanics";
import { current as flagship } from "@/lib/data/flagship";
import Hero from "./Hero";
import { buildLocalFacts, responsibilitySplit } from "@/lib/localFacts";
import { site } from "@/lib/site";
import { MINIMUM_WAGE, REAL_LIVING_WAGE, bandDRange, bandFor, pounds } from "@/lib/data/quickAnswers";
import { COUNCIL_SEARCH_NAMES, councilTaxBandPath, councilTaxPath, postPath } from "@/lib/routeMap";
import AreaComparePicker from "@/components/AreaComparePicker";
import { POPULAR_PAIRS, compareHref } from "@/components/ComparePromo";

const quickLinks = [
  ["/homes-and-energy", "Homes & Energy"],
  ["/home-energy-scotland-grants", "Home energy grants"],
  ["/house-purchase-costs-scotland", "House buying costs"],
  ["/simd-postcode-checker", "SIMD postcode checker"],
  ["/check-council-tax-band", "Council tax band check"],
  ["/take-home-pay-calculator-scotland", "Take home pay"],
  ["/social-security-scotland-payment-dates", "Benefit payment dates"],
  ["/100-energy-payment-scotland", "£100 energy payment"],
  ["/winter-fuel-payment-scotland", "Winter Fuel Payment"],
];

const frame = "mx-auto w-full max-w-[1448px] px-4 sm:px-6";
const glasgowD = bandFor("glasgow-city", "D");
const range = bandDRange();

/**
 * The homepage.
 *
 * It used to run eleven sections competing for the first visit: a poverty
 * hero, postcode box, video, article carousel, quiz, share graphic, area
 * directory, national statistics, Glasgow spotlight, political action, tools
 * and FAQs. Each was good. Together they asked a first-time visitor to choose
 * between eleven things before doing anything.
 *
 * Now it does one job: say what the site is, then offer five doors. Everything
 * removed moved somewhere it fits better rather than being deleted, and the
 * mapping is written down in docs/site-repositioning-plan.md so nothing gets
 * quietly lost.
 */

// One tab per topic, the topic with the newest article first. Every article is
// included, so each one keeps a direct link from the homepage.
const homeTopics: RailTopic[] = groupByTopic(postsByDate())
  .sort((a, b) => b.items[0].date.localeCompare(a.items[0].date))
  .map(({ topic, items }) => ({
    id: topic.id,
    name: topic.name,
    color: topicColor(topic),
    total: items.length,
    cards: items.map((post) => ({
      href: postPath(post.slug),
      title: post.title,
      standfirst: post.standfirst,
      meta: `${new Date(`${post.date}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })} · ${post.readingMinutes} min read`,
      image: post.image && {
        src: post.image.cardSrc ?? post.image.src,
        alt: post.image.alt,
        objectPosition: post.image.objectPosition,
      },
    })),
  }));

export const metadata = meta({
  title: "Scotland Counted | Independent Public Data for Scotland",
  description:
    "Scottish public data made clear: local facts, council spending and performance, take home pay, council tax and who makes the decisions.",
  path: "/",
  type: "website",
});

const ICONS = {
  pin: <><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  wallet: <><rect x="3" y="6" width="18" height="13" rx="3" /><path d="M3 10h18M16 15h2" /></>,
  home: <><path d="M4 11l8-6 8 6v8a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z" /><path d="M10 20v-5h4v5" /></>,
  chart: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></>,
  people: <><circle cx="9" cy="8" r="3.2" /><path d="M3.5 19a5.5 5.5 0 0 1 11 0" /><circle cx="17" cy="9" r="2.4" /><path d="M15.5 14.2A4.5 4.5 0 0 1 21 18.5" /></>,
  book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" /><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5" /></>,
};

/** Six doors. Each says what you get, not what the section is called. */
const DOORS: Array<{ href: string; title: string; body: string; icon: keyof typeof ICONS }> = [
  { href: "/areas", title: "Your area", body: "Child poverty, benefits and pay for all 32 councils", icon: "pin" },
  { href: "/money", title: "Money", body: "Wages, tax, bills and what help exists", icon: "wallet" },
  { href: "/council-tax-bands-scotland", title: "Council tax", body: "Every band for every council, water included", icon: "home" },
  { href: "/councils", title: "Councils", body: "Budgets, results, audits and promises", icon: "chart" },
  { href: "/who-decides", title: "Who decides", body: "Westminster, Holyrood or your council", icon: "people" },
  { href: "/blog", title: "Explainers", body: "The longer pieces, with the working shown", icon: "book" },
];


const EVIDENCE = [
  { href: "/methods", label: "Methods and sources", body: "Exactly how every figure was counted" },
  { href: "/data", label: "Download the data", body: "Source files, and the rules for reusing them" },
  { href: "/corrections", label: "Corrections", body: "Errors, dated, and what was done about them" },
  { href: "/press", label: "Press and reuse", body: "Free to quote and republish with credit" },
];

const FAQ = [
  {
    q: "What is Scotland Counted?",
    a: "It puts Scottish data in plain words. We cover pay, poverty, council tax, council spend and who decides what. Every figure links to its source.",
  },
  {
    q: "How does Scotland Counted stay free?",
    a: "We run Scotland Counted entirely on a non profit basis for the people of Scotland. Advertising and sponsorship help pay for the site and keep it free to use. We decide what we investigate and publish.",
  },
  {
    q: "What happens to the postcode I enter?",
    a: "We use it only to find your area, MP and MSPs. We never save it or put it in links. Sums stay in your browser.",
  },
  {
    q: "Who has the power to change any of this?",
    a: "The UK Government, Holyrood and your council each run different things. Our who decides page lists fifteen issues and names who runs each one.",
  },
  {
    q: "What do I do if a figure is wrong?",
    a: "Tell us. We fix real errors and log every fix with the date on our corrections page.",
  },
];

export default function Home() {
  return (
    <>
      <JsonLd
        data={articleJsonLd({
          headline: "Independent public data for Scotland",
          description: metadata.description as string,
          path: "/",
        })}
      />
      <JsonLd data={faqJsonLd(FAQ)} />

      <Hero facts={buildLocalFacts()} split={responsibilitySplit()} />

      <div className={styles.home}>
        <div className={frame}>
          <nav aria-label="Popular tools and guides" className="ui grid grid-cols-2 gap-x-4 gap-y-1 border-b border-[var(--rule)] py-3 text-[15px] font-semibold sm:flex sm:flex-wrap sm:justify-between lg:gap-x-5">
            {quickLinks.map(([href, label]) => (
              <Link key={href} href={href} className="inline-flex min-h-11 items-center leading-snug text-[var(--action-text)] underline underline-offset-4">
                {label}
              </Link>
            ))}
          </nav>
          <WinterDigest title="" path="/" />
          <div className="grid gap-5 pt-6 sm:pt-10 xl:grid-cols-[minmax(0,2.25fr)_minmax(0,1fr)]">
            <AdvicePromotion inline />
            {/* ---------- Public education & good causes ---------- */}
            <section className={styles.resources}>
              <div className="grid h-full divide-y divide-[var(--rule)] md:grid-cols-3 md:divide-x md:divide-y-0 xl:grid-cols-1 xl:divide-x-0 xl:divide-y">
                <Link href="/modern-studies-teaching-resources" className="group relative flex flex-col justify-start xl:justify-center px-6 py-5 no-underline transition-colors hover:bg-[var(--action-tint)]">
                  <span className="ui text-[15px] font-semibold text-[var(--action-text)]">For schools</span>
                  <strong className="mt-1 block text-[21px] font-[620] text-[var(--ink)]">Modern Studies guides</strong>
                  <span className="mt-1 block text-[16px] leading-[1.55] text-[var(--ink-2)]">
                    Course notes and past paper help for National 5, Higher and Advanced Higher.
                  </span>
                  <span aria-hidden="true" className="absolute right-5 top-4 text-[22px] text-[var(--action-text)] transition-transform group-hover:translate-x-1">↗</span>
                </Link>
                <Link href="/for-organisations" className="group relative flex flex-col justify-start xl:justify-center px-6 py-5 no-underline transition-colors hover:bg-[var(--action-tint)]">
                  <span className="ui text-[15px] font-semibold text-[var(--action-text)]">For good causes</span>
                  <strong className="mt-1 block text-[21px] font-[620] text-[var(--ink)]">Free charity data help</strong>
                  <span className="mt-1 block text-[16px] leading-[1.55] text-[var(--ink-2)]">
                    Local charts and council numbers for charities, schools and local groups.
                  </span>
                  <span aria-hidden="true" className="absolute right-5 top-4 text-[22px] text-[var(--action-text)] transition-transform group-hover:translate-x-1">↗</span>
                </Link>
                <Link href="/benefits" className="group relative flex flex-col justify-start xl:justify-center px-6 py-5 no-underline transition-colors hover:bg-[var(--action-tint)]">
                  <span className="ui text-[15px] font-semibold text-[var(--action-text)]">Help with bills</span>
                  <strong className="mt-1 block text-[21px] font-[620] text-[var(--ink)]">Benefits and grants</strong>
                  <span className="mt-1 block text-[16px] leading-[1.55] text-[var(--ink-2)]">
                    Plain guides to Scottish payments, energy help and council tax cuts.
                  </span>
                  <span aria-hidden="true" className="absolute right-5 top-4 text-[22px] text-[var(--action-text)] transition-transform group-hover:translate-x-1">↗</span>
                </Link>
              </div>
            </section>
          </div>

          {/* ---------- The answers people look for most ---------- */}
          <section className="pt-12 sm:pt-16" aria-labelledby="answers">
            <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
              <div>
                <p className="eyebrow">Most searched</p>
                <h2 id="answers" className="h2 mt-4 text-[clamp(32px,4.2vw,54px)]">
                  The answers people <span className="serif-accent text-[var(--action-text)]">look for most</span>
                </h2>
              </div>
              <Link href="/money" className="btn btn-ghost">
                Everything about your money <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <Link href="/minimum-wage-scotland" className={styles.wage}>
                <span className="tile-key">Minimum wage Scotland</span>
                <span className="display-stat text-[clamp(62px,6vw,88px)]">{pounds(MINIMUM_WAGE.current.over21, true)}</span>
                <span className="text-[15px] text-white/90">an hour for anyone 21 and over, until 31 March 2027</span>
                <span className="max-w-[44ch] text-[15.5px] leading-[1.55] text-white/90">
                  On 1 April 2027 it goes up 50p to {pounds(MINIMUM_WAGE.next.over21, true)}. Scotland doesn&rsquo;t set its own rate; Westminster does.
                </span>
                <span className="mt-auto grid h-[160px] grid-cols-4 items-end gap-2.5 pt-4" aria-hidden="true">
                  {MINIMUM_WAGE.history.map((step, index) => {
                    const last = index === MINIMUM_WAGE.history.length - 1;
                    return (
                      <span key={step.year} className="flex h-full flex-col justify-end gap-1.5">
                        <span className="tile-key text-center">{step.year}</span>
                        <span
                          className={`flex items-end justify-center rounded-t-[12px] rounded-b-[5px] pb-2.5 text-[15px] font-[580] tnum ${
                            last ? "bg-[#ffda80] text-[#082459]" : "bg-white/15 text-white"
                          }`}
                          style={{ height: `${Math.round((step.rate / MINIMUM_WAGE.history[MINIMUM_WAGE.history.length - 1].rate) * 86)}%` }}
                        >
                          {pounds(step.rate, true)}
                        </span>
                      </span>
                    );
                  })}
                </span>
                <span className="flex flex-wrap justify-between gap-2 border-t border-white/25 pt-4 text-[15px] text-white/90">
                  <span>Source <b className="font-[560] text-white">{MINIMUM_WAGE.source.publisher}</b></span>
                  <span>National Living Wage</span>
                </span>
              </Link>

              <Link href={councilTaxPath("glasgow-city")} className="tile flex flex-col gap-3 p-5 no-underline xl:p-7">
                <span className="tile-key">Glasgow council tax</span>
                <span className="display-stat text-[clamp(38px,3.6vw,54px)]">{pounds(glasgowD.councilTax)}</span>
                <span className="text-[15px] text-[var(--muted)]">Band D, a year, before water</span>
                <span className="mt-auto flex flex-wrap justify-between gap-2 border-t border-[var(--rule)] pt-3 text-[15px] text-[var(--muted)]">
                  <span>Up <b className="font-[560] text-[var(--ink)]">{glasgowD.change.percent.toFixed(1)}%</b> on last year</span>
                  <span>2026/27</span>
                </span>
              </Link>

              <Link href="/real-living-wage-scotland" className="tile flex flex-col gap-3 p-5 no-underline xl:p-7">
                <span className="tile-key">Real Living Wage</span>
                <span className="display-stat text-[clamp(38px,3.6vw,54px)]">{pounds(REAL_LIVING_WAGE.uk, true)}</span>
                <span className="text-[15px] text-[var(--muted)]">an hour outside London</span>
                <span className="mt-auto flex flex-wrap justify-between gap-2 border-t border-[var(--rule)] pt-3 text-[15px] text-[var(--muted)]">
                  <span>Source <b className="font-[560] text-[var(--ink)]">{REAL_LIVING_WAGE.source.publisher}</b></span>
                </span>
              </Link>

              <Link href={councilTaxBandPath("d")} className="tile flex flex-col gap-3 p-5 no-underline xl:p-7">
                <span className="tile-key">Council tax Band D</span>
                <span className="display-stat text-[clamp(38px,3.6vw,54px)]">{pounds(range.lowest.total)}</span>
                <span className="text-[15px] text-[var(--muted)]">
                  to {pounds(range.highest.total)} a year across all {range.count} councils, water included
                </span>
                <span className="mt-auto flex flex-wrap justify-between gap-2 border-t border-[var(--rule)] pt-3 text-[15px] text-[var(--muted)]">
                  <span>Lowest <b className="font-[560] text-[var(--ink)]">{range.lowest.name}</b></span>
                  <span>2026/27</span>
                </span>
              </Link>

              <Link href="/representatives" className="tile flex flex-col justify-between gap-4 p-5 no-underline xl:p-7">
                <span>
                  <span className="tile-key">Who is my MSP?</span>
                  <span className="mt-3 block text-[15.5px] leading-[1.55] text-[var(--ink-2)]">
                    Your MP and all eight MSPs, with a ready written email to each.
                  </span>
                </span>
                <span className="btn btn-primary self-start !min-h-10 !px-4 !py-2 !text-[15px]">
                  Find yours <span aria-hidden="true">→</span>
                </span>
              </Link>
            </div>
          </section>

          <ElectricityPromo variant="feature" />
        </div>

        <div className="my-12 border-y border-[var(--rule)] bg-[var(--surface)] py-12 sm:my-16 sm:py-16">
          <div className={frame}>
            {/* ---------- Compare two areas ----------
                The tool people come back to and share, so it sits high on the
                page with the picker itself rather than a link to it. */}
            <section className={styles.compare} aria-labelledby="compare">
              <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center">
                <div>
                  <p className="eyebrow">New · Compare areas</p>
                  <h2 id="compare" className="h2 mt-4 max-w-[21ch] text-[clamp(32px,4.2vw,54px)]">
                    How does your area <span className="serif-accent text-[var(--action-text)]">compare?</span>
                  </h2>
                  <p className="mt-5 max-w-[52ch] text-[17px] leading-[1.6] text-[var(--ink-2)]">
                    Put any two councils side by side, or type two postcodes. See pay, rent, house
                    prices, crime, poverty, health and schools with source links. Handy if you plan to
                    move.
                  </p>
                  <ul className="mt-6 flex flex-wrap gap-2.5">
                    {POPULAR_PAIRS.slice(0, 4).map(([x, y]) => (
                      <li key={`${x}-${y}`}>
                        <Link
                          href={compareHref(x, y)}
                          className="ui inline-flex items-center gap-2 rounded-full border border-[var(--rule-strong)] bg-[var(--surface)] px-3.5 py-2 text-[15px] font-[600] text-[var(--ink)] no-underline hover:border-[var(--brand)]"
                        >
                          {COUNCIL_SEARCH_NAMES[x]} <span className="font-[500] text-[var(--muted)]">vs</span> {COUNCIL_SEARCH_NAMES[y]}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <p className="ui mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[15.5px]">
                    <Link href="/best-place-to-live-in-scotland" className="font-[600]">Best places to live →</Link>
                    <Link href="/cheapest-place-to-live-in-scotland" className="font-[600]">Cheapest →</Link>
                    <Link href="/safest-place-to-live-in-scotland" className="font-[600]">Safest →</Link>
                  </p>
                </div>
                <AreaComparePicker a="glasgow-city" b="city-of-edinburgh" />
              </div>
            </section>

            {/* ---------- One current finding ---------- */}
            <section className="mt-10 border-t border-[var(--rule-strong)] pt-8" aria-labelledby="flagship">
              <Link
                href={flagship.href}
                className={styles.finding}
              >
                <span className="flex flex-wrap items-center gap-5 sm:gap-7">
                  <span className="display-stat text-[clamp(54px,6vw,94px)] text-[var(--action-text)]">
                    {flagship.value.replace(" of ", "/")}
                  </span>
                  <span className="grid grid-cols-8 gap-1.5" aria-hidden="true">
                    {Array.from({ length: NATIONAL.councilsTotal }, (_, index) => (
                      <span key={index} className={`size-3 rounded-full sm:size-4 ${index < NATIONAL.councilsWithGap ? "bg-[var(--action-text)]" : "border border-[var(--ink-3)]"}`} />
                    ))}
                  </span>
                </span>
                <span className="grid gap-2">
                  <span className="tile-key">{flagship.kicker}</span>
                  <span id="flagship" className="text-[clamp(22px,2.2vw,30px)] font-[600] leading-[1.15] tracking-[-0.03em]">
                    {flagship.unit}.
                  </span>
                  <span className="max-w-[78ch] text-[15.5px] leading-[1.6] text-[var(--ink-2)]">{flagship.context}</span>
                  <span className="mt-1 text-[15px] text-[var(--ink-2)]">
                    Source <b className="font-[560] text-[var(--action-text)]">{flagship.source.publisher}</b> · {flagship.hrefLabel} <span aria-hidden="true">→</span>
                  </span>
                </span>
              </Link>
            </section>
          </div>
        </div>
        <BlogCarousel topics={homeTopics} articleCount={POST_COUNT} />
        <div className={frame}>
          {/* ---------- Parliamentary expenses records ---------- */}
          <section aria-label="MP expenses" className="pt-10 sm:pt-14">
            <div className="tile tile-night flex flex-col gap-4 p-6 lg:flex-row lg:items-center lg:justify-between sm:p-9">
              <div>
                <span className="tile-key">MP bills · 57 Scottish MPs</span>
                <p className="mt-2 max-w-[70ch] text-[17px] leading-[1.5] text-white">
                  Check IPSA expense claims and declared gifts across Scotland. Search 20,879 real
                  receipts next to council and local data.
                </p>
                <p className="ui mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[15px]">
                  <Link href="/mp-expenses-scotland" className="font-[600] text-white">All 57 MPs compared →</Link>
                  <Link href="/blog/scottish-mp-msp-expenses-what-it-could-buy" className="font-[600] text-white">Putting costs in context →</Link>
                  <Link href="/blog/scottish-mps-london-homes-152-sitting-days" className="font-[600] text-white">London travel & accommodation →</Link>
                </p>
              </div>
              <Link href="/mp-expenses-scotland/search" className="btn bg-white text-[#00336f] shrink-0 self-start lg:self-center">
                Search all 20,879 receipts <span aria-hidden="true">→</span>
              </Link>
            </div>
          </section>
          {/* ---------- Six doors ---------- */}
          <section className="py-12 sm:py-16" aria-labelledby="doors">
            <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
              <div>
                <p className="eyebrow">Start here</p>
                <h2 id="doors" className="h2 mt-4 text-[clamp(32px,4.2vw,54px)]">
                  What do you <span className="serif-accent text-[var(--action-text)]">want to know?</span>
                </h2>
              </div>
              <p className="max-w-[44ch] text-[16px] leading-[1.6] text-[var(--ink-2)]">
                Six ways into the same evidence. Pick the one that matches your question.
              </p>
            </div>
            <div className="mt-7 grid gap-x-9 sm:grid-cols-2 lg:grid-cols-3">
              {DOORS.map((door) => (
                <Link key={door.href} href={door.href} className="group flex items-center gap-4 border-t border-[var(--rule-strong)] py-6 no-underline">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[14px] bg-[var(--action-tint)] text-[var(--action-text)]">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      {ICONS[door.icon]}
                    </svg>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[20px] font-[600] group-hover:text-[var(--action-text)] tracking-[-0.02em]">{door.title}</span>
                    <span className="block text-[15px] leading-[1.45] text-[var(--muted)]">{door.body}</span>
                  </span>
                  <span aria-hidden="true" className="text-[var(--muted)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--action-text)]">→</span>
                </Link>
              ))}
            </div>
          </section>

          <div className={styles.connect}>
            <AdvertisePrompt placement="home" />
            <div id="updates">
              <FollowPanel placement="home">
                Find out when benefit payments change, what your council plans to spend and
                what your MP or MSP has claimed in expenses.
              </FollowPanel>
            </div>
          </div>
          <p className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[15px] text-[var(--action-text)] underline-offset-4 [&_a]:underline">
            <Link href="/updates">Update log and RSS feed</Link>
            <Link href="/about">Our mission and standards</Link>
            <Link href="/contact">Get in touch</Link>
          </p>

          {/* ---------- Trust ---------- */}
          <section className="mt-12 border-t border-[var(--rule-strong)] pt-12 sm:mt-16 sm:pt-16" aria-labelledby="trust">
            <div className="grid gap-x-14 gap-y-8 lg:grid-cols-[minmax(280px,0.8fr)_minmax(0,1.2fr)]">
              <div>
                <p className="eyebrow">Check the work</p>
                <h2 id="trust" className="h2 mt-4 max-w-[16ch] text-[clamp(32px,4vw,50px)]">
                  Nothing here asks you to <span className="serif-accent text-[var(--action-text)]">take our word</span>
                </h2>
                <p className="mt-4 max-w-[36ch] text-[17px] leading-[1.55] text-[var(--ink-2)]">
                  Every figure links to the official document it came from. When something is
                  wrong it gets fixed and the fix is published.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {EVIDENCE.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="tile p-6 no-underline hover:text-[var(--action-text)]"
                  >
                    <strong className="block text-[17px] leading-[1.3]">{item.label}</strong>
                    <span className="mt-1.5 block text-[15px] leading-[1.5] text-[var(--ink-2)]">
                      {item.body}
                    </span>
                  </Link>
                ))}
                <p className="ui mt-2 border-t border-[var(--rule)] pt-4 text-[15px] leading-[1.55] text-[var(--ink-2)] sm:col-span-2">
                  Latest finding from {flagship.source.publisher}. Published by {site.author.name}.
                  Independent and free for everyone to use.
                </p>
              </div>
            </div>
          </section>

          {/* ---------- Questions ---------- */}
          <section className="pt-12 sm:pt-16" aria-labelledby="questions">
            <div className="grid gap-x-14 gap-y-8 lg:grid-cols-[minmax(280px,0.8fr)_minmax(0,1.2fr)]">
              <div>
                <p className="eyebrow">Straight answers</p>
                <h2 id="questions" className="h2 mt-4 text-[clamp(32px,4vw,50px)]">
                  What people <span className="serif-accent text-[var(--action-text)]">ask first</span>
                </h2>
              </div>
              <div>
                <div className="divide-y divide-[var(--rule-strong)] border-y border-[var(--rule-strong)]">
                  {FAQ.map((item) => (
                    <details
                      key={item.q}
                      className="group py-5"
                    >
                      <summary className="ui flex cursor-pointer list-none items-start justify-between gap-4 text-[17px] font-[600] leading-[1.35]">
                        {item.q}
                        <span
                          aria-hidden="true"
                          className="text-[22px] leading-none text-[var(--action-text)] transition-transform group-open:rotate-45"
                        >
                          +
                        </span>
                      </summary>
                      <p className="mt-3 max-w-[70ch] text-[17px] leading-[1.6] text-[var(--ink-2)]">
                        {item.a}
                      </p>
                    </details>
                  ))}
                </div>
                <Link href="/faq" className="btn btn-ghost mt-6">
                  Search all questions <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
