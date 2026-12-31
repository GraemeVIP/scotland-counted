import Link from "@/components/IntentLink";
import { notFound } from "next/navigation";
import { Page, Col, PageHeader, DirectionChip, CTA, InShort } from "@/components/Blocks";
import Figure, { DataTable } from "@/components/charts/Figure";
import LineChart from "@/components/charts/LineChart";
import MinimumWageReality from "@/components/MinimumWageReality";
import PaySpread from "@/components/PaySpread";
import WorkDoesNotPay from "@/components/WorkDoesNotPay";
import ToolCTA from "@/components/ToolCTA";
import { ExplainText } from "@/components/ExplainServer";
import {
  indicators,
  lifeExpectancy,
  deprivation,
  getIndicator,
  GLASGOW_CHILD_COUNTS,
} from "@/lib/data/indicators";
import { getSources } from "@/lib/data/sources";
import { LIFE_EXPECTANCY } from "@/lib/data/local";
import { JsonLd, articleJsonLd, meta } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";

export function generateStaticParams() {
  return [
    ...indicators.map((i) => ({ slug: i.slug })),
    { slug: lifeExpectancy.slug },
    { slug: deprivation.slug },
  ];
}

type Meta = { title: string; summary: string; sourceIds: string[] };

/** The plain English opening for each measure, short sentences, no jargon. */
const IN_SHORT: Record<string, string[]> = {
  "glasgow-child-poverty": [
    "More than 1 in 3 children in Glasgow are growing up poor. That is 39,319 children.",
    "Ten years ago it was about 1 in 4. Things are getting worse, not better.",
  ],
  "glasgow-employment-rate": [
    "Far more people in Glasgow have a job now than 20 years ago. That part is good news.",
    "But for many families, a job is no longer a way out of poverty.",
  ],
  "glasgow-claimant-count": [
    "Fewer people claim out of work benefits than in 2000.",
    "The number jumped in the pandemic, then came back down.",
  ],
  "glasgow-full-time-pay": [
    "An adult on today's legal minimum gets £12.71 an hour. At 37.5 paid hours every week, that is about £24,785 a year before tax.",
    "The £796.50 figure below is not the average Glasgow wage and it is not what people in poverty earn. It covers a restricted group of full time PAYE employee jobs.",
    "It excludes all part time jobs. For scale, 29% of Glasgow employee jobs were part time in a separate 2024 count.",
  ],
  "glasgow-life-expectancy": [
    "People in Glasgow live shorter lives than anywhere else in Scotland.",
    "Lives were getting longer until about 2012. Then it stopped, and fell back in the pandemic years.",
  ],
  "glasgow-deprivation": [
    "Fewer Glasgow neighbourhoods are among Scotland's poorest than in 2004. That is real progress.",
    "But nearly half the city still lives in Scotland's poorest fifth.",
  ],
};

const eastDunbartonshire = LIFE_EXPECTANCY.councils.find((c) => c.slug === "east-dunbartonshire")!;

/** "2022-24" as "2022 to 2024", for use in a sentence. */
const fullPeriod = (label: string) => `${label.slice(0, 4)} to ${label.slice(0, 2)}${label.slice(5)}`;

/** The single figure each page leads with, pinned beside the headline. */
const HEADER_STAT: Record<
  string,
  { value: string; label: string; tone: "bad" | "good" | "neutral" }
> = {
  "glasgow-child-poverty": {
    value: "36.1%",
    label: "of Glasgow's children in poverty in 2023/24, after housing costs",
    tone: "bad",
  },
  "glasgow-employment-rate": {
    value: "71.2%",
    label: "of working age Glaswegians in work in 2023, up from 62.7% in 2004",
    tone: "good",
  },
  "glasgow-claimant-count": {
    value: "4.5%",
    label: "claiming out of work benefits in January 2026, down from 6.0% in 2000",
    tone: "good",
  },
  "glasgow-full-time-pay": {
    value: "£24,785",
    label: "gross yearly pay at today's legal minimum, if aged 21+ and paid for 37.5 hours every week",
    tone: "bad",
  },
  "glasgow-life-expectancy": {
    value: lifeExpectancy.glaM[lifeExpectancy.glaM.length - 1].toFixed(1),
    label: "years, male life expectancy at birth, the lowest of Scotland's 32 council areas",
    tone: "bad",
  },
  "glasgow-deprivation": {
    value: "29%",
    label: "of Glaswegians in Scotland's worst off tenth of neighbourhoods, down from 46% in 2004",
    tone: "good",
  },
};

function lookup(slug: string): Meta | null {
  const i = getIndicator(slug);
  if (i) return { title: i.title, summary: i.summary, sourceIds: i.sourceIds };
  if (slug === lifeExpectancy.slug) return lifeExpectancy;
  if (slug === deprivation.slug) return deprivation;
  return null;
}

/**
 * An indicator's title and summary are written to work as the page's headline
 * and opening line. A search result wants different things from the same two
 * fields, a title that survives truncation, and a description of about 150
 * characters that reads as a standalone answer. Where the two genuinely pull
 * apart, the search version lives here and the page keeps its own words.
 */
const SEO_OVERRIDE: Record<string, { title?: string; description?: string }> = {
  "glasgow-full-time-pay": {
    title: "Average Full Time Pay in Glasgow: What £796 Means",
    description:
      "£796.50 a week sounds far too high because it is not what a typical worker earns. It counts full time employees only, and jobs in Glasgow, not Glaswegians.",
  },
  "glasgow-child-poverty": {
    title: "Child Poverty in Glasgow: 36.1% and Rising",
    description:
      "More than one in three Glasgow children live in poverty after housing costs. Ten years ago it was 27.1%; it is now 36.1%, the biggest rise in Scotland.",
  },
  "glasgow-claimant-count": {
    title: "Glasgow Claimant Count: The Long Term Change",
    description:
      "The share of working age Glaswegians on out of work benefits fell from 6.0% in 2000 to 3.2% in 2016, jumped during the pandemic, and is about 4.5% now.",
  },
  "glasgow-deprivation": {
    title: "Glasgow Deprivation: What the SIMD Shows",
    description:
      "Almost half of Glaswegians lived in Scotland's worst off tenth of neighbourhoods in 2004. By 2020 it was under a third, at 29%. Here is what changed.",
  },
  "glasgow-employment-rate": {
    title: "Glasgow Employment Rate: What Changed Since 2004",
    description:
      "In 2004, 62.7% of working age Glaswegians had a job. By 2022 it was 72.1%, much closer to Scotland as a whole. Child poverty rose over the same years.",
  },
  "glasgow-life-expectancy": {
    title: "Glasgow Life Expectancy: Lowest in Scotland",
    description:
      "Male life expectancy in Glasgow is 74.6 years for 2023 to 2025, the lowest of Scotland's 32 council areas. See when progress stopped and the full source data.",
  },
};

export async function generateMetadata(props: PageProps<"/indicators/[slug]">) {
  const { slug } = await props.params;
  const m = lookup(slug);
  if (!m) return {};
  const o = SEO_OVERRIDE[slug];
  return meta({
    title: o?.title ?? m.title,
    description: o?.description ?? m.summary,
    path: `/indicators/${slug}`,
  });
}

function SourceList({ ids }: { ids: string[] }) {
  const list = getSources(ids);
  if (!list.length) return null;
  return (
    <section className="mt-12 pt-6 border-t border-[var(--rule)]">
      <p className="label mb-4">Where this comes from</p>
      <ul className="space-y-4 max-w-[74ch]">
        {list.map((s) => (
          <li key={s.id} className="text-[15px] text-[var(--ink-2)] leading-[1.55]">
            <a
              href={s.url}
              className="text-[var(--ink)] underline decoration-[var(--baseline)] underline-offset-2 hover:decoration-current"
            >
              {s.title}
            </a>
            <span className="text-[var(--muted)]">, {s.publisher}</span>
            <br />
                <ExplainText>{s.used}</ExplainText>
            {s.derivation && (
              <>
                {" "}
                <span className="text-[var(--muted)]">{s.derivation}</span>
              </>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

const indicatorLinks = [
  { slug: "glasgow-child-poverty", label: "Child poverty in Glasgow" },
  { slug: "glasgow-employment-rate", label: "Glasgow employment rate" },
  { slug: "glasgow-claimant-count", label: "Glasgow claimant count" },
  { slug: "glasgow-full-time-pay", label: "Full time pay in Glasgow" },
  { slug: "glasgow-life-expectancy", label: "Glasgow life expectancy" },
  { slug: "glasgow-deprivation", label: "Glasgow deprivation" },
] as const;

function OtherMeasures({ current }: { current: string }) {
  return (
    <nav className="mt-12 pt-7 border-t border-[var(--rule)]" aria-label="Other Glasgow measures">
      <h2 className="h3 mb-4">See the other Glasgow figures</h2>
      <div className="flex flex-wrap gap-2">
        {indicatorLinks
          .filter((item) => item.slug !== current)
          .map((item) => (
            <Link
              key={item.slug}
              href={`/indicators/${item.slug}`}
              className="ui text-[15px] px-3 py-2 border border-[var(--rule)] bg-[var(--surface)] hover:border-[var(--brand)] transition-colors"
            >
              {item.label}
            </Link>
          ))}
      </div>
    </nav>
  );
}

export default async function IndicatorPage(props: PageProps<"/indicators/[slug]">) {
  const { slug } = await props.params;
  const m = lookup(slug);
  if (!m) notFound();

  const crumbs = (
    <Breadcrumbs crumbs={[
        { name: "Home", path: "/" },
        { name: "The Glasgow record", path: "/glasgow-poverty-statistics" },
        { name: m.title, path: `/indicators/${slug}` },
      ]} />
  );
  const article = (
    <JsonLd
      data={articleJsonLd({
        headline: m.title,
        description: m.summary,
        path: `/indicators/${slug}`,
      })}
    />
  );

  /* ---------- Life expectancy: two panels ---------- */
  if (slug === lifeExpectancy.slug) {
    const le = lifeExpectancy;
    const n = le.x.length - 1;
    return (
      <>
        {crumbs}
        {article}
        <Page>
          <PageHeader review={{ date: "2026-12-31", subject: "National Records of Scotland life tables" }} eyebrow="Life expectancy" title={le.title} lede={le.summary} stat={HEADER_STAT[slug]}>
            <div className="mt-5">
              <DirectionChip direction={le.direction} />
            </div>
          </PageHeader>

          <InShort>
            {IN_SHORT[slug].map((t) => (
              <p key={t}>{t}</p>
            ))}
          </InShort>

          <Col className="pt-9">
            <p>
              Between 2001 and 2012, Glasgow men gained more than four years of life. Then it
              stopped. From 2012 the line was flat for men and slowly falling for women, the
              same stall seen across Scotland, arriving alongside a decade of cuts to working age
              benefits. It fell again through the pandemic years and has only recovered since
              2020 to 2022.
            </p>
            <p>
              A boy born in Glasgow in {fullPeriod(le.x[n])} could expect {le.glaM[n].toFixed(1)}{" "}
              years. That is the lowest of Scotland&apos;s 32 council areas:{" "}
              {(le.scoM[n] - le.glaM[n]).toFixed(1)} years below the Scottish average, and{" "}
              {(eastDunbartonshire.men - le.glaM[n]).toFixed(1)} years behind East Dunbartonshire,
              ten miles up the road. The full council by council picture, and the gap inside
              Glasgow itself, is on the{" "}
              <Link href="/life-expectancy-glasgow">life expectancy Glasgow</Link> page.
            </p>
          </Col>

          <div className="grid gap-4 lg:grid-cols-2 mt-7">
            {[
              { title: "Men", gla: le.glaM, sco: le.scoM },
              { title: "Women", gla: le.glaF, sco: le.scoF },
            ].map((p) => (
              <Figure
                key={p.title}
                n={p.title === "Men" ? 1 : 2}
                title={`${p.title}, life expectancy at birth`}
                sub={`Years · ${le.x[0]} to ${le.x[n]} · National Records of Scotland`}
                legend={[
                  { name: "Glasgow", colorVar: "--glasgow" },
                  { name: "Scotland", colorVar: "--scotland" },
                ]}
                caption={`Glasgow is ${(p.sco[n] - p.gla[n]).toFixed(1)} years behind the Scottish average at the end of the series. Both panels use the same scale so the two gaps can be compared directly.`}
              >
                <LineChart
                  x={le.x}
                  series={[
                    { name: "Glasgow", colorVar: "--glasgow", data: p.gla },
                    { name: "Scotland", colorVar: "--scotland", data: p.sco },
                  ]}
                  yMin={68}
                  yMax={82}
                  yTicks={[68, 70, 72, 74, 76, 78, 80, 82]}
                  unit=""
                  decimals={1}
                  ariaLabel={`${p.title}: life expectancy at birth in Glasgow compared with Scotland, ${le.x[0]} to ${le.x[n]}.`}
                />
              </Figure>
            ))}
          </div>

          <Figure
            className="mt-4"
            n={3}
            title="All four series"
            sub="Life expectancy at birth, years"
            table={
              <DataTable
                head={["Period", "Glasgow men", "Scotland men", "Glasgow women", "Scotland women"]}
                rows={le.x.map((y, i) => [
                  y,
                  le.glaM[i].toFixed(1),
                  le.scoM[i].toFixed(1),
                  le.glaF[i].toFixed(1),
                  le.scoF[i].toFixed(1),
                ])}
              />
            }
            technical={[
              "This is life expectancy at birth, averaged over three years at a time to smooth out random variation. It is not a prediction about any individual. It describes death rates in the population over those years, applied to a hypothetical newborn.",
              "Every figure comes from one National Records of Scotland release, so the whole series uses the same population estimates. Glasgow is compared with Scotland's figure from the same abridged life tables.",
            ]}
          >
            <p className="text-[15px] text-[var(--ink-2)] py-2">
              Open the data table for every figure in both panels.
            </p>
          </Figure>

          <SourceList ids={le.sourceIds} />
          <OtherMeasures current={slug} />
          <CTA
            title="This is what poverty costs, measured in years"
            body="Life expectancy is the slowest indicator to move and the hardest to argue with. It is also the one that shows the 2012 stall most clearly."
            href="/solutions-to-poverty-in-scotland"
            cta="What would change it"
            secondaryHref="/glasgow-poverty-statistics"
            secondaryCta="All six measures"
          />
        </Page>
      </>
    );
  }

  /* ---------- Neighbourhood deprivation: then and now ---------- */
  if (slug === deprivation.slug) {
    const d = deprivation;
    return (
      <>
        {crumbs}
        {article}
        <Page>
          <PageHeader eyebrow="Neighbourhoods" title={d.title} lede={d.summary} stat={HEADER_STAT[slug]}>
            <div className="mt-5">
              <DirectionChip direction={d.direction} />
            </div>
          </PageHeader>

          <InShort>
            {IN_SHORT[slug].map((t) => (
              <p key={t}>{t}</p>
            ))}
          </InShort>

          <Col className="pt-9">
            <p>
              Scotland ranks every small neighbourhood in the country from worst off to best off.
              In 2004, 46% of Glaswegians lived in the worst off tenth. By 2020 that was down to
              29%, about 185,000 people. That is a genuine improvement, and a big one.
            </p>
            <p>
              But read it carefully. This is a <em>league table</em>, not a headcount. Glasgow can
              move up it because Glasgow got better, or because other places got worse, or both.
              And even after the improvement, {d.stillIn20pct.pct}% of the city,{" "}
              {d.stillIn20pct.people.toLocaleString("en-GB")} people, still live in
              Scotland&apos;s worst off fifth.
            </p>
          </Col>

          <Figure
            className="mt-7"
            n={1}
            title="Share of Glaswegians in Scotland's worst off 10% of neighbourhoods"
            sub="2004 compared with 2020 · Scottish Government"
            technical={[
              "The ranking was also published in 2006, 2009, 2012 and 2016. Those years are omitted because neighbourhood boundaries were redrawn between the 2001 and 2011 censuses, so the middle points cannot be compared like for like with either end.",
              "The ranking cannot tell you whether anyone got richer or poorer in cash terms. Large scale demolition and rehousing moved people between neighbourhoods during this period, which shifts the figures without necessarily changing anyone's income.",
            ]}
          >
            <div className="grid gap-5 py-3">
              {d.rows.map((r) => (
                <div key={r.year} className="grid grid-cols-[84px_1fr] gap-x-4 gap-y-2 items-center">
                  <span className="ui text-[15px] font-[600] text-[var(--ink-2)]">
                    {r.year}
                  </span>
                  <div className="bg-[var(--surface-2)] h-[42px] relative">
                    <div
                      className="h-full bg-[var(--glasgow)] flex items-center justify-end pr-3 text-white text-[16px] font-[540] tnum"
                      style={{ width: `${(r.pct / 50) * 100}%` }}
                    >
                      {r.pct}%
                    </div>
                  </div>
                  <span className="col-start-2 ui text-[15px] text-[var(--muted)] -mt-0.5">
                    {r.note}
                  </span>
                </div>
              ))}
            </div>
            <p className="ui text-[15px] text-[var(--muted)]">Bars drawn to a 50% scale.</p>
          </Figure>

          <SourceList ids={d.sourceIds} />
          <OtherMeasures current={slug} />
          <CTA
            title="Fewer bad neighbourhoods, more poor children"
            body="Glasgow's neighbourhoods improved on the national ranking at the same time as its child poverty rate rose faster than anywhere in Scotland. Both are true, and the reason matters."
            href="/why-poverty-is-worse-in-glasgow"
            cta="Why that happened"
            secondaryHref="/glasgow-poverty-statistics"
            secondaryCta="All six measures"
          />
        </Page>
      </>
    );
  }

  /* ---------- Standard line-chart indicator ---------- */
  const ind = getIndicator(slug)!;
  const isChildPoverty = slug === "glasgow-child-poverty";
  const isPay = slug === "glasgow-full-time-pay";

  return (
    <>
      {crumbs}
      {article}
      <Page>
        <PageHeader review={isPay ? { date: "2026-12-31", subject: "Minimum wage, rent and benefit allowances" } : undefined} eyebrow={ind.label} title={ind.title} lede={ind.summary} stat={HEADER_STAT[slug]}>
          {!isPay && (
            <div className="mt-5">
              <DirectionChip direction={ind.direction} />
            </div>
          )}
        </PageHeader>

        <InShort>
          {IN_SHORT[slug].map((t) => (
            <p key={t}>{t}</p>
          ))}
        </InShort>

        {isPay && <MinimumWageReality className="mt-8" headingLevel="h2" />}

        {/* Offered right after the minimum wage figures raise the question. */}
        {isPay && <ToolCTA tool="take-home" className="mt-8" />}

        <div className="pt-9">
          {slug === "glasgow-full-time-pay" && <WorkDoesNotPay className="pb-16" />}

          {slug === "glasgow-full-time-pay" && <PaySpread className="pb-14" />}

          <Figure
            n={1}
            embedSlug={ind.slug}
            title={ind.chartTitle}
            sub={ind.chartSub}
            legend={ind.series.map((s) => ({ name: s.name, colorVar: s.colorVar }))}
            caption={ind.caption}
            technical={ind.technical}
            table={
              <DataTable
                head={[ind.xLabel, ...ind.series.map((s) => s.name)]}
                rows={ind.x.map((y, i) => [
                  y,
                  ...ind.series.map((s) =>
                    ind.unit === "£"
                      ? `£${s.data[i].toFixed(ind.decimals)}`
                      : `${s.data[i].toFixed(ind.decimals)}${ind.unit === "%" ? "%" : ""}`
                  ),
                ])}
              />
            }
          >
            <LineChart
              x={ind.x}
              series={ind.series}
              yMin={ind.yMin}
              yMax={ind.yMax}
              yTicks={ind.yTicks}
              unit={ind.unit === "years" ? "" : ind.unit}
              decimals={ind.decimals}
              gapBand={ind.series.length === 2}
              provisionalFrom={ind.provisionalFrom}
              provisionalLabel={ind.provisionalLabel}
              extra={
                isChildPoverty
                  ? {
                      label: "Glasgow children",
                      values: GLASGOW_CHILD_COUNTS.map((v) => v.toLocaleString("en-GB")),
                    }
                  : undefined
              }
              ariaLabel={ind.summary}
            />
          </Figure>
        </div>

        {isChildPoverty && (
          <Col className="pt-10">
            <h2 className="h2 mb-4">Where Glasgow sits</h2>
            <p>
              Glasgow&apos;s 9.0 percentage point rise is the largest of Scotland&apos;s 32 council
              areas, more than double the next steepest. It also has the highest rate.{" "}
              <Link href="/areas">See every council area ranked</Link>.
            </p>
          </Col>
        )}

        {isPay && (
          <Col className="pt-10">
            <h2 className="h2 mb-4">What this chart can, and cannot, tell us</h2>
            <p>
              It compares ONS pay estimates for selected full time employee jobs by workplace and
              by where the job holder lives. It cannot tell us what the average Glasgow worker
              earns, what people in poverty earn, or that the £51 difference is money leaving the
              city. The direct poverty figures prove the scale of poverty; the minimum wage figures
              above show why having a job does not always provide enough to live on.{" "}
              <Link href="/why-poverty-is-worse-in-glasgow">See Glasgow&apos;s wider evidence</Link>.
            </p>
          </Col>
        )}

        <SourceList ids={ind.sourceIds} />
        <OtherMeasures current={slug} />

        <CTA
          title="Every number here is checkable"
          body="Open the data table above, or download the whole dataset. If you find an error, we will correct it and say so publicly."
          href="/data"
          cta="Download the data"
          secondaryHref="/corrections"
          secondaryCta="Report an error"
        />
      </Page>
    </>
  );
}
