import { ExplainText } from "@/components/ExplainServer";
import ReviewStamp from "@/components/ReviewStamp";
import CreditTracker from "@/components/winter/CreditTracker";
import WinterDigest from "@/components/winter/WinterDigest";
import Link from "@/components/IntentLink";
import { notFound } from "next/navigation";
import ArticleCard from "@/components/ArticleCard";
import ArticleToc from "@/components/ArticleToc";
import InvestigationHeader from "@/components/grampian/InvestigationHeader";
import { InvestigationContents } from "@/components/grampian/ReadingTools";
import AdvicePromotion from "@/components/AdvicePromotion";
import AuthorBio from "@/components/AuthorBio";
import { Page } from "@/components/Blocks";
import EditorialImage from "@/components/EditorialImage";
import AdvertisePrompt from "@/components/AdvertisePrompt";
import SharePage from "@/components/SharePage";
import { JsonLd, articleJsonLd, faqJsonLd, meta } from "@/lib/seo";
import { getPost, getPostCategory } from "@/lib/data/posts";
import { sourcesById, type Source } from "@/lib/data/sources";
import { postBodies } from "@/content/posts";
import Faq from "@/components/Faq";
import QuickAnswer from "@/components/QuickAnswer";
import { QuickTake } from "@/components/ExpenseKit";
import { COUNCIL_SEARCH_NAMES, councilTaxPath, postPath } from "@/lib/routeMap";
import ComparePromo from "@/components/ComparePromo";
import ElectricityPromo from "@/components/ElectricityPromo";
import CrisisGrantCheck from "@/components/CrisisGrantCheck";
import CrisisGrantNav from "@/components/CrisisGrantNav";
import grantStyles from "@/components/CrisisGrantCheck.module.css";
import Breadcrumbs from "@/components/Breadcrumbs";
import { ExpenseStoryRail } from "@/components/ExpenseStoryRail";
import { EXPENSE_STORY_SLUGS, getExpenseStory } from "@/lib/data/expenseStories";
import { nudgesFor, readNextFor } from "@/lib/data/nudges";
import { KeepReading } from "@/components/KeepReading";

/** Posts about bills and energy end with the electricity cost calculator. */
const ELECTRICITY_POSTS = new Set([
  "energy-price-cap-scotland-2026-explained",
  "100-energy-payment-scotland",
  "winter-fuel-payment-scotland",
  "winter-heating-payment",
  "why-is-the-cost-of-living-so-high",
  "why-food-prices-stay-high-when-inflation-falls",
  "kilmarnock-mp-23437-electricity-bill",
]);

/**
 * Posts that end with a pointer to the compare tool, and the area each one is
 * about (null for national pieces). Every poverty explainer gets one too.
 */
const COMPARE_POSTS: Record<string, string | null> = {
  "crime-rate-glasgow": "glasgow-city",
  "life-expectancy-glasgow": "glasgow-city",
  "unemployment-scotland": null,
  "best-performing-councils-scotland": null,
  "why-is-the-cost-of-living-so-high": null,
  "drug-deaths-scotland-deprivation": null,
  "east-vs-west-dunbartonshire": "west-dunbartonshire",
};

function articleCard(path: string, date: string) {
  const version = path === "/blog/scottish-government-nhs-grampian-redaction-failure" ? "investigation" : "photo";
  return `/og?path=${encodeURIComponent(path)}&v=${version}-${date}`;
}

export function postMetadata(slug: string) {
  const post = getPost(slug);
  if (!post) return {};
  const path = postPath(slug);
  return meta({
    title: post.seoTitle ?? post.title,
    description: post.description,
    path,
    type: "article",
    published: post.date,
    modified: post.updated ?? post.date,
    // Refresh cached cards when the photograph or article changes.
    image: articleCard(path, post.updated ?? post.date),
    imageAlt: post.title,
    imageWidth: 1200,
    imageHeight: 630,
    imageType: "image/png",
  });
}

function fmtDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function PostView({ slug }: { slug: string }) {
  const post = getPost(slug);
  const Body = postBodies[slug];
  if (!post || !Body) notFound();

  const category = getPostCategory(post.category);
  const story = getExpenseStory(post.slug);
  const isExpenseStory = Boolean(story);
  const local = story?.person;
  const council = local?.councilSlug;
  const showCompare = COMPARE_POSTS[post.slug] !== undefined || post.category === "poverty-explained";
  // The compare box already sits below these pages, so their tool is a different one.
  const { tool, bridge } = nudgesFor(post.slug, showCompare ? ["/compare-areas"] : []);
  const readNext = readNextFor(slug, 5);
  // Expenses stories have their own strip, so only the guides get the panel
  // straight after the article. The foot of the page shows the next picks down.
  const keepReading = isExpenseStory ? [] : readNext.slice(0, 3);
  const related = isExpenseStory ? readNext.slice(0, 2) : readNext.slice(3, 5);
  // Nudges only where reading naturally ends: nothing at the top or in the
  // middle of an article pulls a reader off the page before they've read it.
  const cited = post.sourceIds
    .map((id) => sourcesById[id])
    .filter((source): source is Source => Boolean(source));

  const grampian = slug === "scottish-government-nhs-grampian-redaction-failure";
  const energyGuide = slug === "100-energy-payment-scotland";
  const paymentNotes: Record<string, string> = {
    "energy-payment-extension-scotland": "How councils use the tax bill to pay the £100.",
    "lothian-vjb-council-tax": "The values for bands A to H in April 1991.",
    "moray-valuation-bands": "Where to find the band on your bill.",
  };
  const grantGuide = slug === "crisis-grant-scotland-how-to-apply";
  const path = postPath(post.slug);
  const share = (
    <SharePage
      title={post.title}
      text={post.title}
      path={path}
      articleImage={articleCard(path, post.updated ?? post.date)}
    />
  );
  const stamp = <ReviewStamp
    updated={post.updated ?? post.date}
    review={post.checked ? { date: post.checked, subject: post.checkedScope } : undefined}
  />;
  const publication = (
    <div className="flex flex-wrap items-start justify-between gap-4 mt-8 pt-5 border-t border-[var(--rule)]">
      <div className="grid gap-2">
        <p className="text-[15px] text-[var(--muted)]">
          <span className="whitespace-nowrap">Scotland Counted</span>{" "}
          <span className="whitespace-nowrap">· Published <time dateTime={post.date}>{fmtDate(post.date)}</time></span>{" "}
          <span className="whitespace-nowrap">· {post.readingMinutes} min read</span>
        </p>
      </div>
      <div className="w-[334px] max-w-full">{share}</div>
    </div>
  );
  const photo = post.image && (
    <EditorialImage
      src={post.image.src}
      alt={post.image.alt}
      caption={post.image.caption}
      aspect={grantGuide ? "landscape" : post.image.aspect ?? "wide"}
      objectPosition={post.image.objectPosition}
      creditLabel={post.image.creditLabel}
      loading="eager"
      className={grantGuide || energyGuide ? "min-w-0" : "mt-9 sm:mt-11 max-w-[1240px] mx-auto"}
      sizes={energyGuide ? "(min-width: 1024px) 430px, 94vw" : grantGuide ? "(min-width: 1232px) 485px, (min-width: 900px) 42vw, 94vw" : "(min-width: 1536px) 1240px, (min-width: 1024px) calc(100vw - 112px), calc(100vw - 40px)"}
    />
  );

  return (
    <>
      <Breadcrumbs crumbs={[
          { name: "Home", path: "/" },
          { name: "Explainers", path: "/blog" },
          { name: category?.name ?? "Article", path: `/blog/category/${post.category}` },
          { name: post.title, path: postPath(post.slug) },
        ]} />
      <JsonLd
        data={articleJsonLd({
          headline: post.title,
          description: post.description,
          path: postPath(post.slug),
          published: post.date,
          modified: post.updated ?? post.date,
          image: post.image?.src,
          section: category?.name,
          keywords: post.tags,
          schemaType: post.newsArticle ? "NewsArticle" : "BlogPosting",
        })}
      />
      {post.faq.length > 0 && <JsonLd data={faqJsonLd(post.faq)} />}

      <Page>
        <article className={`max-w-[1240px] mx-auto ${grantGuide ? grantStyles.page : ""}`}>
          {grampian ? (
            <InvestigationHeader post={post} date={fmtDate(post.date)} share={share} />
          ) : energyGuide ? (
            <div className="mx-auto max-w-[1120px]">
              <header className="mt-6 sm:mt-9">
                <div className="flex flex-wrap items-center gap-3">
                  <Link href={`/blog/category/${post.category}`} className="chip no-underline">{category?.name}</Link>
                  {stamp}
                </div>
                <h1 className="h1 mt-4 max-w-[30ch] text-[clamp(34px,4.6vw,62px)]">{post.title}</h1>
                <p className="mt-4 max-w-[64ch] text-[clamp(18px,2vw,21px)] leading-[1.5] text-[var(--ink-2)]"><ExplainText>{post.standfirst}</ExplainText></p>
                <nav aria-label="Payment checks" className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-[17px] font-semibold">
                  <a href="#eligibility" className="btn btn-primary">Check if I qualify <span aria-hidden="true">→</span></a>
                  <a href="#council-check" className="py-2 text-[var(--action-text)] underline underline-offset-4">Check my council’s dates</a>
                </nav>
                <div className="mt-5">{share}</div>
              </header>
              <div className="grid items-start gap-x-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(340px,1fr)]">
                <div className="min-w-0">
                  <CreditTracker />
                  <WinterDigest key={post.slug} title={post.title} path={postPath(post.slug)} variant="featured" />
                </div>
                <aside className="grid min-w-0 gap-5 lg:mt-7" aria-label="Quick answer">
                  {photo}
                  {post.quickAnswer && <div className="rounded-[var(--r-m)] border border-[var(--rule)] bg-[var(--surface)] p-5 sm:p-6">
                    <h2 className="text-[22px] font-semibold">£100 per home</h2>
                    <p className="mt-2 text-[17px] leading-relaxed text-[var(--ink-2)]"><ExplainText>{post.quickAnswer.detail}</ExplainText></p>
                    <dl className="my-3 divide-y divide-[var(--rule)]">
                      {post.quickAnswer.rows?.map(({label,value}) => <div key={label} className="py-3 text-base">
                        <dt className="font-semibold">{label}</dt><dd className="mt-1 text-[var(--ink-2)]">{value}</dd>
                      </div>)}
                    </dl>
                    <a className="text-base font-semibold text-[var(--action-text)] underline underline-offset-4" href="#eligibility">Check if you qualify</a>
                  </div>}
                </aside>
              </div>
            </div>
          ) : grantGuide ? (
            <>
              <header className="mt-6 grid items-center gap-6 sm:mt-9 min-[900px]:grid-cols-[1.2fr_1fr] min-[900px]:gap-10">
                <div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px] font-semibold">
                    <Link className="text-[var(--action-text)] underline-offset-4 hover:underline" href={`/blog/category/${post.category}`}>{category?.name}</Link>
                    <span className="text-[var(--ink-2)]">· {post.readingMinutes} min read</span>
                  </div>
                  <h1 className="mt-3 text-[clamp(35px,4.5vw,60px)] font-semibold leading-[1.04] tracking-[-0.045em] text-balance">{post.title}</h1>
                  <p className="mt-4 text-[clamp(18px,1.6vw,21px)] leading-[1.5] text-[var(--ink-2)]"><ExplainText>{post.standfirst}</ExplainText></p>
                  <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px] text-[var(--ink-2)]">
                    <span>By <strong className="text-[var(--ink)]">Scotland Counted</strong></span>
                    {stamp}
                  </div>
                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                    <a className="btn btn-primary justify-center text-center max-sm:w-full" href="#approval-check">
                      Jump to the Crisis Grant calculator
                      <span className="text-xl leading-none" aria-hidden="true">↓</span>
                    </a>
                    <a className="btn btn-ghost justify-center max-sm:w-full" href="#numbers">Council phone numbers <span aria-hidden="true">↓</span></a>
                    <a className="text-base font-semibold text-[var(--action-text)] underline underline-offset-4" href="#what-it-is">Read the guide</a>
                  </div>
                  <div className="mt-5">{share}</div>
                </div>
                {photo}
              </header>
              <div className="mt-7 grid gap-5 border-t border-[var(--rule)] pt-6 sm:mt-9 min-[900px]:grid-cols-[minmax(0,2fr)_minmax(220px,1fr)] min-[900px]:gap-10">
                <p className="text-[19px] leading-relaxed text-[var(--ink)]">
                  The average Crisis Grant in Scotland was <strong>{post.quickAnswer?.value}</strong> in 2025/26.
                  There’s no set amount. What matters is what you need today, how much you can pay yourself
                  and what will happen if you go without.
                </p>
                <nav aria-label="In this article" className="grid content-center gap-2 border-l-[3px] border-[var(--action)] pl-4 text-base font-semibold text-[var(--action-text)] underline-offset-4">
                  <a className="hover:underline" href="#who">Who qualifies?</a>
                  <a className="hover:underline" href="#refused">What if I’ve been refused?</a>
                  <a className="hover:underline" href="#how-much">How much could I get?</a>
                </nav>
              </div>
              <CrisisGrantNav guide={post.toc.filter((item) => item.id !== "approval-check")} />
            </>
          ) : (
            <>
              <div className="pt-2 sm:pt-4" />

              <header className="mt-8 max-w-[1120px] mx-auto">
                <Link href={`/blog/category/${post.category}`} className="chip no-underline">
                  {category?.name}
                </Link>
                {post.exclusiveAnalysis && (
                  <p className="ui mt-5 border-l-4 border-[var(--action-text)] pl-3 text-[16px] font-bold uppercase tracking-wide text-[var(--action-text)]">
                    Scotland Counted exclusive analysis
                  </p>
                )}
                <h1 className="h1 mt-5 max-w-[20ch] text-[clamp(38px,5.4vw,76px)]">
                  {post.title}
                </h1>
                {stamp}
                <p className="lede mt-5 max-w-[62ch]"><ExplainText>{post.standfirst}</ExplainText></p>
                {post.quickTake && (
                  <div className="max-w-[76ch] [&_li>span:first-child]:text-[15px] [&_p]:text-[15px]">
                    <QuickTake
                      items={post.quickTake.map(({ lead, detail, section }) => (
                        <span key={section}>
                          <a href={`#${section}`} className="font-bold underline underline-offset-4">{lead}</a>{" "}{detail}
                        </span>
                      ))}
                    />
                  </div>
                )}

                {publication}
              </header>
            </>
          )}

          {!energyGuide && !grantGuide && post.quickAnswer && (
            <QuickAnswer answer={post.quickAnswer} className="mt-9 sm:mt-11 max-w-[1120px] mx-auto" />
          )}

          {!energyGuide && !grantGuide && !grampian && photo}

          {!energyGuide && !grantGuide && !grampian && (
            <div className="mx-auto mt-6 max-w-[1120px] lg:hidden">
              <WinterDigest
                key={`${post.slug}-top`}
                title={post.title}
                path={path}
                variant="inline"
                compact
                anchorId={false}
                placementOverride="article_top"
              />
            </div>
          )}

          <div className="grid gap-x-12 xl:gap-x-20 gap-y-8 lg:grid-cols-[minmax(0,760px)_minmax(240px,280px)] mt-10 sm:mt-12 max-w-[1120px] mx-auto">
            {grampian ? <InvestigationContents items={post.toc} /> : grantGuide ? (
              <aside className="hidden min-w-0 lg:col-start-2 lg:row-start-1 lg:block">
                <div className="sticky top-[148px]">
                  <div className="hidden rounded-2xl border border-[var(--rule)] bg-[var(--surface)] p-5 lg:block">
                    <h2 className="text-xl font-semibold">Crisis Grant guide</h2>
                    <nav aria-label="Guide contents" className="mt-3 grid gap-2 text-base text-[var(--action-text)]">
                      {post.toc.map((item) => <a className="underline-offset-4 hover:underline" key={item.id} href={`#${item.id}`}>{item.label}</a>)}
                    </nav>
                  </div>
                  <WinterDigest
                    key={`${post.slug}-sidebar`}
                    title={post.title}
                    path={path}
                    variant="sidebar"
                    anchorId={false}
                  />
                </div>
              </aside>
            ) : (
              <ArticleToc
                items={post.toc}
                sidebarExtra={
                  <WinterDigest
                    key={`${post.slug}-sidebar`}
                    title={post.title}
                    path={path}
                    variant="sidebar"
                    anchorId={false}
                  />
                }
              />
            )}
            <div className="min-w-0 lg:col-start-1 lg:row-start-1">
              <Body />
            </div>
          </div>
          {grantGuide && (
            <>
              <div id="approval-check" tabIndex={-1} className="mt-8 scroll-mt-[70px] border-t border-[var(--rule)] pt-5 outline-none">
                <h2 id="grant-check-heading" className="text-[clamp(26px,2.6vw,34px)] font-semibold leading-tight tracking-tight">Crisis Grant calculator</h2>
                <p className="mt-2 text-[17px] leading-relaxed text-[var(--ink-2)]">Find your council, check your chances and write an editable letter as you answer.</p>
              </div>
              <CrisisGrantCheck guide />
            </>
          )}
          <div className="mx-auto max-w-[1120px]">
            {grantGuide || energyGuide ? publication : (
              <div className="no-print mt-8 border-t border-[var(--rule)] pt-5">{share}</div>
            )}
          </div>
          {!energyGuide && (
            <div className="mx-auto max-w-[1120px]">
              <WinterDigest key={post.slug} title={post.title} path={postPath(post.slug)} variant="featured" />
            </div>
          )}
        </article>

        {council && local?.seat && (
          <nav aria-label="Local guides and expenses" className="mx-auto my-8 max-w-[940px] border-y border-[var(--rule)] py-5">
            <h2 className="text-[22px] font-semibold">More about {COUNCIL_SEARCH_NAMES[council]}</h2>
            <div className="mt-2 flex flex-wrap gap-x-6 gap-y-3 text-[16px] font-medium text-[var(--action-text)] underline-offset-4">
              <Link className="underline" href={`/areas/${council}`}>{COUNCIL_SEARCH_NAMES[council]} area guide</Link>
              <Link className="underline" href={councilTaxPath(council)}>{COUNCIL_SEARCH_NAMES[council]} council tax bands</Link>
              <Link className="underline" href={`/mp-expenses-scotland/search?mp=${local.seat}`}>Search expenses for {local.name}</Link>
              {post.slug === "kilmarnock-mp-23437-electricity-bill" && (
                <Link className="underline" href="/electricity-cost-calculator-scotland">Work out your electricity costs</Link>
              )}
            </div>
          </nav>
        )}

        <AdvicePromotion inline />

        {EXPENSE_STORY_SLUGS.has(post.slug) && (
          <div className="pt-12 max-w-[940px] mx-auto">
            <ExpenseStoryRail slug={post.slug} />
          </div>
        )}

        {!isExpenseStory && (
          <div className="pt-12 max-w-[1120px] mx-auto">
            <KeepReading posts={keepReading} tool={tool} bridge={bridge} />
          </div>
        )}

        <AdvertisePrompt placement="article" />

        {ELECTRICITY_POSTS.has(post.slug) && (
          <div className="pt-12 max-w-[1120px] mx-auto">
            <ElectricityPromo />
          </div>
        )}

        {showCompare && (
          <div className="pt-14 max-w-[1120px] mx-auto">
            <ComparePromo slug={COMPARE_POSTS[post.slug] ?? undefined} />
          </div>
        )}

        {post.faq.length > 0 && (
          <section className="pt-14 max-w-[1120px] mx-auto" aria-labelledby="article-questions">
            <Faq items={post.faq} id="article-questions" kicker="Quick answers" />
          </section>
        )}

        {cited.length > 0 && (
          <section className="pt-12 max-w-[940px] mx-auto" aria-labelledby="article-sources">
            <details className="group rounded-[var(--r-m)] border border-[var(--rule)] bg-[var(--surface)] overflow-hidden">
              <summary className="cursor-pointer list-none flex items-center justify-between gap-4 px-5 sm:px-6 py-5 hover:bg-[var(--surface-2)]">
                <span>
                  <span className="label block mb-1">Proof and further detail</span>
                  <span id="article-sources" className="text-[20px] font-[600] text-[var(--ink)]">
                    {cited.length === 1 ? "Open the original source" : `Open the ${cited.length} original sources`}
                  </span>
                </span>
                <span aria-hidden="true" className="text-[24px] text-[var(--brand)] transition-transform group-open:rotate-45">+</span>
              </summary>
              <ol className="border-t border-[var(--rule)] divide-y divide-[var(--rule)]">
                {cited.map((source, index) => (
                  <li key={source.id} className="px-5 sm:px-6 py-4 text-[15.5px] leading-[1.55] text-[var(--ink-2)]">
                    <span className="tnum text-[var(--muted)] mr-2">{String(index + 1).padStart(2, "0")}</span>
                    <a href={source.url} target="_blank" rel="noopener noreferrer" className="font-[580] text-[var(--ink)]">
                      {source.title}
                    </a>, <ExplainText>{source.publisher}. {energyGuide ? paymentNotes[source.id] ?? source.used : source.used}</ExplainText>
                    {source.derivation && (
                      <span className="block mt-1 text-[15px] text-[var(--muted)]">
                        How we used it: <ExplainText>{source.derivation}</ExplainText>
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </details>
          </section>
        )}

        <AuthorBio className="mt-14 max-w-[1040px] mx-auto" paymentGuide={energyGuide} />

        {related.length > 0 && (
          <section className="pt-14 max-w-[1120px] mx-auto" aria-labelledby="read-next-heading">
            <p className="label mb-2">{isExpenseStory ? "Keep going" : "Still curious?"}</p>
            <h2 id="read-next-heading" className="h2 mb-6">{isExpenseStory ? "Read next" : "Two more worth your time"}</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              {related.map((item) => (
                <ArticleCard key={item.slug} post={item} heading="h3" />
              ))}
            </div>
          </section>
        )}
      </Page>
    </>
  );
}
