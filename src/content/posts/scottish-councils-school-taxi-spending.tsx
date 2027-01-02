import Link from "@/components/IntentLink";
import { Aside, BigStat, H2, H3, Lead, LI, P, PostCTA, Prose, UL } from "@/components/Prose";
import Figure, { DataTable } from "@/components/charts/Figure";
import SchoolTaxiExplorer from "@/components/SchoolTaxiExplorer";
import { schoolTaxiCouncils, schoolTaxiSummary } from "@/lib/data/schoolTaxis";

const reportingUrl = schoolTaxiSummary.reportingUrl;
const morayFoiUrl =
  "https://www.moray.gov.uk/information-governance-access-to-information-requests/foi-requests-responses/foi-requests-by-month-2025/foi-request-taxi-costs/";
const pupilCensusUrl =
  "https://www.gov.scot/publications/pupil-census-supplementary-statistics/";
const asnFoiUrl = "https://www.gov.scot/publications/foi-202500484033/";
const nacPolicyUrl = "https://www.north-ayrshire.gov.uk/documents/school-transport-policy";
const nacAwardUrl =
  "https://www.publiccontractsscotland.gov.uk/search/show/search_view.aspx?ID=AUG512048";

const fmtM = (n: number) =>
  n >= 1_000_000 ? `£${(n / 1_000_000).toFixed(2)}m` : `£${Math.round(n).toLocaleString("en-GB")}`;

const top10Total = [...schoolTaxiCouncils]
  .filter((c) => c.allTaxiGbp !== null && c.schoolTaxiGbp !== null)
  .sort((a, b) => (b.allTaxiGbp ?? 0) - (a.allTaxiGbp ?? 0))
  .slice(0, 10);

const perPupilHighlights = [
  ...schoolTaxiCouncils
    .filter((c) => c.perPupilGbp !== null)
    .sort((a, b) => (b.perPupilGbp ?? 0) - (a.perPupilGbp ?? 0))
    .slice(0, 7),
  ...["glasgow-city", "aberdeen-city", "orkney-islands", "argyll-and-bute", "dundee-city"].map(
    (slug) => schoolTaxiCouncils.find((c) => c.slug === slug)!
  ),
];

const asnComparisonSlugs = [
  "east-ayrshire",
  "north-lanarkshire",
  "clackmannanshire",
  "west-lothian",
  "aberdeenshire",
  "city-of-edinburgh",
  "glasgow-city",
  "aberdeen-city",
  "dundee-city",
];
const asnComparison = asnComparisonSlugs.map(
  (slug) => schoolTaxiCouncils.find((c) => c.slug === slug)!
);

const topNonSchool = [...schoolTaxiCouncils]
  .filter((c) => (c.nonSchoolGbp ?? 0) > 0)
  .sort((a, b) => (b.nonSchoolGbp ?? 0) - (a.nonSchoolGbp ?? 0))
  .slice(0, 9);

function TopTenStackedChart() {
  const maxVal = 12_500_000;
  return (
    <div className="not-prose my-8">
      <Figure
        n={1}
        title="North Lanarkshire spends more on taxis than Glasgow or Edinburgh"
        sub="Top 10 Scottish councils by total taxi spend in 2024/25, split by school runs and other journeys"
        legend={[
          { name: "School runs", colorVar: "--brand" },
          { name: "Other taxis", colorVar: "--action" },
        ]}
        caption={
          <>
            Figures from 2024/25 council FOI returns reported by the Sunday Mail. Some councils rounded their totals.{" "}
            <a href={schoolTaxiSummary.csvUrl} download>
              Download all 32 councils (CSV)
            </a>
            .
          </>
        }
        table={
          <DataTable
            head={["Council", "Total taxis", "School runs", "Other taxis", "Band D homes"]}
            rows={top10Total.map((row) => [
              row.council,
              fmtM(row.allTaxiGbp!),
              fmtM(row.schoolTaxiGbp!),
              fmtM(row.nonSchoolGbp!),
              row.bandDHomesAll!.toLocaleString("en-GB"),
            ])}
          />
        }
      >
        <div
          className="mt-6 space-y-3.5"
          role="img"
          aria-label="Horizontal stacked bar chart showing North Lanarkshire leading Scotland at £12.25 million, ahead of Edinburgh at £10.60 million, Aberdeenshire at £9.34 million and Glasgow at £9.23 million."
        >
          {top10Total.map((row) => {
            const schoolW = ((row.schoolTaxiGbp ?? 0) / maxVal) * 100;
            const nonW = ((row.nonSchoolGbp ?? 0) / maxVal) * 100;
            return (
              <div
                key={row.slug}
                className="grid grid-cols-[9.5rem_1fr_4.5rem] sm:grid-cols-[12rem_1fr_5rem] items-center gap-3"
              >
                <Link
                  href={`/councils/${row.slug}`}
                  className="text-[14.5px] font-[580] leading-[1.3] text-[var(--ink)] hover:underline"
                >
                  {row.council}
                </Link>
                <div className="flex h-4 overflow-hidden rounded-full bg-[var(--surface-2)]" aria-hidden="true">
                  <div
                    className="h-full"
                    style={{ width: `${schoolW}%`, background: "var(--brand)" }}
                  />
                  {nonW > 0 && (
                    <div
                      className="h-full"
                      style={{ width: `${Math.max(nonW, 1.2)}%`, background: "var(--action)" }}
                    />
                  )}
                </div>
                <span className="tnum text-right text-[14.5px] font-[640] text-[var(--ink)]">
                  {fmtM(row.allTaxiGbp!)}
                </span>
              </div>
            );
          })}
        </div>
      </Figure>
    </div>
  );
}

function PerPupilChart() {
  const maxVal = 265;
  return (
    <div className="not-prose my-8">
      <Figure
        n={2}
        title="The £223 gap: same job, wildly different bills"
        sub="School taxi spend per pupil on the school roll in 2024/25 · top seven councils vs five low spend cities and rural areas"
        legend={[
          { name: "Over £150 a pupil", colorVar: "--action" },
          { name: "Under £150 a pupil", colorVar: "--brand" },
        ]}
        caption={
          <>
            Divides each council&apos;s school taxi bill by all pupils on its September 2024 school roll. Midlothian (£0.42) and South Ayrshire (£0.93) are excluded here because their tiny reported school splits likely reflect different coding.
          </>
        }
        table={
          <DataTable
            head={["Council", "Per pupil", "School taxi bill", "Pupils on roll"]}
            rows={perPupilHighlights.map((row) => [
              row.council,
              `£${Math.round(row.perPupilGbp!)}`,
              fmtM(row.schoolTaxiGbp!),
              row.pupils.toLocaleString("en-GB"),
            ])}
          />
        }
      >
        <div
          className="mt-6 space-y-3"
          role="img"
          aria-label="Bar chart showing East Ayrshire at £256 per pupil and North Lanarkshire at £253 per pupil, compared to £49 in Aberdeen, £39 in Argyll and Bute, and £33 in Dundee."
        >
          {perPupilHighlights.map((row) => {
            const val = row.perPupilGbp ?? 0;
            const high = val >= 150;
            return (
              <div
                key={row.slug}
                className="grid grid-cols-[9.5rem_1fr_4rem] sm:grid-cols-[12rem_1fr_4.5rem] items-center gap-3"
              >
                <span className="text-[14.5px] font-[560] leading-[1.3] text-[var(--ink)]">
                  {row.council}
                </span>
                <div className="h-3.5 overflow-hidden rounded-full bg-[var(--surface-2)]" aria-hidden="true">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.max((val / maxVal) * 100, 2)}%`,
                      background: high ? "var(--action)" : "var(--brand)",
                    }}
                  />
                </div>
                <span className="tnum text-right text-[14.5px] font-[640] text-[var(--ink)]">
                  £{Math.round(val)}
                </span>
              </div>
            );
          })}
        </div>
      </Figure>
    </div>
  );
}

function AsnMythChart() {
  const maxPerAsn = 860;
  return (
    <div className="not-prose my-8">
      <Figure
        n={3}
        title="More ASN pupils does not mean a bigger taxi bill"
        sub="School taxi spend per ASN pupil vs share of pupils with ASN (September 2024 census)"
        legend={[
          { name: "Spend per ASN pupil", colorVar: "--action" },
        ]}
        caption={
          <>
            Glasgow has Scotland&apos;s highest ASN share (51.7%) yet spends £210 per ASN pupil. East Ayrshire has one of the lowest ASN shares (30.9%) yet spends £827 per ASN pupil.
          </>
        }
        table={
          <DataTable
            head={["Council", "Spend per ASN pupil", "ASN share of roll", "ASN pupils"]}
            rows={asnComparison.map((row) => [
              row.council,
              `£${row.perAsnPupilGbp!.toLocaleString("en-GB")}`,
              `${row.asnSharePct.toFixed(1)}%`,
              row.asnPupils.toLocaleString("en-GB"),
            ])}
          />
        }
      >
        <div
          className="mt-6 space-y-3.5"
          role="img"
          aria-label="Bar chart showing East Ayrshire spends £827 per ASN pupil despite a 30.9% ASN rate, while Glasgow has a 51.7% ASN rate and spends £210 per ASN pupil."
        >
          {asnComparison.map((row) => {
            const perAsn = row.perAsnPupilGbp ?? 0;
            return (
              <div
                key={row.slug}
                className="grid grid-cols-[9.5rem_1fr_7.5rem] sm:grid-cols-[12rem_1fr_9rem] items-center gap-3"
              >
                <span className="text-[14.5px] font-[560] leading-[1.3] text-[var(--ink)]">
                  {row.council}
                </span>
                <div className="h-3.5 overflow-hidden rounded-full bg-[var(--surface-2)]" aria-hidden="true">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.max((perAsn / maxPerAsn) * 100, 3)}%`,
                      background: perAsn >= 450 ? "var(--action)" : "var(--brand)",
                    }}
                  />
                </div>
                <span className="tnum text-right text-[14px] text-[var(--ink-2)]">
                  <strong className="font-[640] text-[var(--ink)]">£{perAsn}</strong>{" "}
                  <span>({row.asnSharePct.toFixed(0)}% ASN)</span>
                </span>
              </div>
            );
          })}
        </div>
      </Figure>
    </div>
  );
}

function NonSchoolChart() {
  const maxVal = 2_400_000;
  return (
    <div className="not-prose my-8">
      <Figure
        n={4}
        title="The £10.2 million taxi bill that has nothing to do with school runs"
        sub="Reported non school taxi spend in 2024/25 across the nine biggest spenders"
        legend={[{ name: "Non school taxi spend", colorVar: "--action" }]}
        caption={
          <>
            Worked out by taking reported school run taxi spend away from total reported taxi spend. Six councils reported £0 outside school runs, which may mean other council departments weren&apos;t counted.
          </>
        }
        table={
          <DataTable
            head={["Council", "Non school taxis", "Share of total bill", "Total taxi bill"]}
            rows={topNonSchool.map((row) => [
              row.council,
              fmtM(row.nonSchoolGbp!),
              `${(100 - (row.schoolSharePct ?? 0)).toFixed(1)}%`,
              fmtM(row.allTaxiGbp!),
            ])}
          />
        }
      >
        <div
          className="mt-6 space-y-3"
          role="img"
          aria-label="Bar chart showing Edinburgh spent £2.28 million on non school taxis, Fife £1.69 million, Glasgow £1.41 million, Aberdeenshire £910,000 and Midlothian £800,000."
        >
          {topNonSchool.map((row) => {
            const val = row.nonSchoolGbp ?? 0;
            return (
              <div
                key={row.slug}
                className="grid grid-cols-[9.5rem_1fr_4.8rem] sm:grid-cols-[12rem_1fr_5.5rem] items-center gap-3"
              >
                <span className="text-[14.5px] font-[560] leading-[1.3] text-[var(--ink)]">
                  {row.council}
                </span>
                <div className="h-3.5 overflow-hidden rounded-full bg-[var(--surface-2)]" aria-hidden="true">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.max((val / maxVal) * 100, 3)}%`,
                      background: "var(--action)",
                    }}
                  />
                </div>
                <span className="tnum text-right text-[14.5px] font-[640] text-[var(--ink)]">
                  {fmtM(val)}
                </span>
              </div>
            );
          })}
        </div>
      </Figure>
    </div>
  );
}

export default function Post() {
  return (
    <Prose>
      <Lead>
        Scottish councils spent at least £94.2 million on taxis in a single year, which works out
        at £258,200 every day. Five councils didn&apos;t even provide a figure, so the real bill
        across Scotland is almost certainly past £100 million.{" "}
        <a href={reportingUrl}>Sunday Mail FOI data, December 2025</a>.
      </Lead>

      <P>
        Ten years ago, councils were spending about £30 million a year on taxis. That bill has now
        more than tripled, all while local authorities have been pushing up council tax and cutting
        everyday services.
      </P>

      <P>
        To put £94.2 million into perspective, set it against your own household bill. It swallows
        the entire Band D council tax of 56,707 homes, meaning every single penny those families
        pay goes straight to taxi firms.
      </P>

      <BigStat
        value="£94.2m"
        label="Spent on taxis by just 27 Scottish councils in 2024/25"
        exact="£81.30m went on school runs across 25 councils (£427,903 every school day), with £10.22m on other taxis. Five councils gave no figure."
      />

      <P>
        Most of that money goes on school runs, and plenty of children with additional support
        needs rely on safe transport just to get into the classroom. Nobody is going to argue
        against supporting a child who genuinely needs that help.
      </P>

      <Aside title="Who pays the £94.2 million bill?">
        Taxpayers pick up virtually all of it. Parents pay nothing for statutory school taxis, so
        the money comes straight out of each council&apos;s main budget, funded by Scottish
        Government tax grants (around 75% to 80%) and local council tax (around 15% to 20%). There
        isn&apos;t some magic separate pot sitting to the side. Every extra million spent on cabs
        comes out of the same public budget that pays for teachers, roads, bins and libraries.
      </Aside>

      <P>
        So the real question isn&apos;t whether councils should help kids get to school. It&apos;s
        why bills vary so wildly from one council border to the next, what £10.2 million outside
        the school gates is actually paying for, and why taxpayers still can&apos;t see what any
        individual route costs.
      </P>

      <H2 id="north-lanarkshire-shocker">
        North Lanarkshire spends more than Glasgow or Edinburgh
      </H2>

      <P>
        You&apos;d naturally expect Scotland&apos;s two biggest cities to sit at the top of the
        taxi spending table, but they don&apos;t.
      </P>

      <P>
        <Link href="/councils/north-lanarkshire">North Lanarkshire</Link> spent £12.25 million on
        taxis in 2024/25, the highest bill anywhere in Scotland. On its own, that eats up the full
        Band D council tax of 7,880 local homes.
      </P>

      <P>
        Now put that beside <Link href="/councils/glasgow-city">Glasgow</Link>. Glasgow has 71,957
        pupils on its school roll, compared to 48,345 in North Lanarkshire, yet North Lanarkshire
        spent £4.43 million more on school taxis than Glasgow did.
      </P>

      <P>
        It also came in ahead of <Link href="/councils/city-of-edinburgh">Edinburgh</Link>, which
        has 5,718 more pupils and spent £8.32 million on school runs (£10.60 million overall).
        Even rural <Link href="/councils/aberdeenshire">Aberdeenshire</Link> spent £9.34 million
        in total, nearly £3 million less than North Lanarkshire.
      </P>

      <TopTenStackedChart />

      <P>
        Just six councils account for over half of all known taxi spending across the country.
        North Lanarkshire, Edinburgh, Aberdeenshire, Glasgow,{" "}
        <Link href="/councils/fife">Fife</Link> and{" "}
        <Link href="/councils/south-lanarkshire">South Lanarkshire</Link> ran up £56.86 million
        between them.
      </P>

      <H2 id="check-your-council">Check your own council</H2>

      <P>
        We pulled every council&apos;s FOI reply into one place and matched it against the{" "}
        <a href={pupilCensusUrl}>September 2024 pupil census</a> and{" "}
        <a href={asnFoiUrl}>ASN counts</a>. Pick your council below to see what your area is
        spending.
      </P>

      <SchoolTaxiExplorer />

      <H2 id="postcode-lottery">The postcode lottery across council borders</H2>

      <P>
        Bigger councils obviously have more children to look after, so raw totals only tell you
        half the story. Once you divide each school taxi bill by the full school roll, the table
        turns completely upside down.
      </P>

      <P>
        Across the 25 councils that gave a school figure, the average sits at £136 per pupil. Look
        at what happens the moment you cross a single council boundary:
      </P>

      <UL>
        <LI>
          <strong>The Lanarkshire split:</strong> North Lanarkshire spent £253 per pupil
          (£12.25m). Right next door, South Lanarkshire has almost the exact same school roll
          (45,990 against 48,345) and almost the same ASN rate (34.9% against 35.4%), yet it spent
          £139 per pupil (£6.40m). That&apos;s £5.85 million less for a very similar area.
        </LI>
        <LI>
          <strong>The Ayrshire gap:</strong>{" "}
          <Link href="/councils/east-ayrshire">East Ayrshire</Link> topped the whole country at
          £256 per pupil (£4.10m), while next door{" "}
          <Link href="/councils/north-ayrshire">North Ayrshire</Link> spent £144 (£2.45m). Next
          door again, <Link href="/councils/south-ayrshire">South Ayrshire</Link> gave a school
          taxi total of just £13,000, or 93p a pupil. A gap that extreme points to a different way
          of recording the bill rather than empty taxis.
        </LI>
        <LI>
          <strong>Four cities, four worlds:</strong> Edinburgh spent £154 per pupil and Glasgow
          spent £109, while <Link href="/councils/aberdeen-city">Aberdeen</Link> came in at £49
          and <Link href="/councils/dundee-city">Dundee</Link> at £33. Edinburgh is spending nearly
          five times as much per pupil as Dundee.
        </LI>
      </UL>

      <PerPupilChart />

      <Aside title="Why South Ayrshire (£13,000) and Midlothian (£6,000) look so low">
        South Ayrshire reported £13,000 for school taxis out of £180,600 overall, and Midlothian
        reported £6,000 out of £806,000. That doesn&apos;t mean either council suddenly stopped
        taking kids to school. It shows how patchy council FOI recording is, with some councils
        counting every private hire contract while others lump school rides into bus contracts,
        regional transport bodies or their own minibuses.
      </Aside>

      <H2 id="the-rules">46 year old rules, and where should the line be?</H2>

      <P>
        Scotland&apos;s school travel law is 46 years old, going all the way back to the Education
        (Scotland) Act 1980. Under that law, councils have to fund free travel when a child under
        8 lives more than two miles from their catchment school, and for older pupils the legal
        cut off is three miles.
      </P>

      <P>
        Councils also have to step in whenever a walking route isn&apos;t safe, or when a child
        has medical or additional support needs that mean they can&apos;t walk.
      </P>

      <P>
        Two miles and three miles are only the legal minimum, though. The 1980 Act lets
        councillors be more generous if they want to, and several of the biggest spenders still
        run shorter limits than the law asks for:
      </P>

      <UL>
        <LI>
          <strong>1 mile for primary pupils:</strong> North Lanarkshire (Scotland&apos;s top taxi
          spender), Fife and South Lanarkshire all use a one mile limit for primary schools.
        </LI>
        <LI>
          <strong>1.2 to 1.5 miles for primary pupils:</strong> Glasgow sets its limit at 1.2
          miles, while East Ayrshire (top spender per pupil) and West Lothian use 1.5 miles.
        </LI>
        <LI>
          <strong>No income test:</strong> Free school travel isn&apos;t means tested, so a
          family&apos;s income is never checked. A high earning household gets the exact same free
          transport as a family on a low income.
        </LI>
      </UL>

      <Aside title="1980 rules in a 2026 world">
        Scotland has changed massively since 1980. Far more households own a car, every young
        person aged 5 to 21 now gets free public bus travel, and recorded ASN needs have grown to
        40.5% of the school roll. Yet councils are still running a £94.2 million bill on 1980
        rules, with no income checks and no public breakdown of what each taxi is actually paying
        for.
      </Aside>

      <div className="not-prose my-7 grid gap-4 sm:grid-cols-2">
        <div className="rounded-[var(--r-s)] border border-[var(--rule)] bg-[var(--surface)] p-5">
          <p className="ui text-[14px] font-[640] uppercase tracking-[0.04em] text-[var(--good)]">
            Where most people see a clear need
          </p>
          <ul className="mt-3 space-y-2 text-[15.5px] leading-[1.55] text-[var(--ink-2)]">
            <li>A child who needs a wheelchair accessible vehicle to reach school.</li>
            <li>A pupil with complex medical or sensory needs who cannot safely share a bus.</li>
            <li>A child living miles down a dark rural road with no safe pavement.</li>
          </ul>
        </div>
        <div className="rounded-[var(--r-s)] border border-[var(--rule)] bg-[var(--surface)] p-5">
          <p className="ui text-[14px] font-[640] uppercase tracking-[0.04em] text-[var(--action-text)]">
            Where harder questions start
          </p>
          <ul className="mt-3 space-y-2 text-[15.5px] leading-[1.55] text-[var(--ink-2)]">
            <li>Taxpayer funded taxis for well off families, because income is never checked.</li>
            <li>Councils funding short trips from one mile away, below the two mile legal rule.</li>
            <li>Solo taxis costing thousands a year where a shared ride, free bus pass or fuel grant could work.</li>
          </ul>
        </div>
      </div>

      <P>
        Most people can spot the difference between vital support and avoidable spending straight
        away. The problem is that councils don&apos;t publish how many journeys sit on each side,
        and without that breakdown, taxpayers have no way of judging whether £94.2 million is
        being spent fairly.
      </P>

      <H2 id="excuses-tested">What councils say drives the bill, and what the data shows</H2>

      <P>
        Whenever taxi bills hit the headlines, councils usually give two reasons: rising ASN needs
        and long rural roads. We put both of those claims up against the actual numbers.
      </P>

      <H3>Reason 1: Rising additional support needs</H3>

      <P>
        There&apos;s no doubt more kids have recorded needs. Across Scotland, 284,148 pupils had
        an ASN record in September 2024, which is 40.5% of the entire school roll, and that does
        create genuine demand for safe transport.
      </P>

      <P>
        That being said, ASN rates don&apos;t explain why one council pays £256 a pupil while
        another pays £33. Look across all 25 councils and the link between a council&apos;s ASN
        rate and its taxi spend per pupil is practically zero.
      </P>

      <P>
        Just compare the two ends of the scale. Glasgow has the highest ASN share in Scotland at
        51.7% (37,224 pupils), yet it spends £210 per ASN pupil. East Ayrshire has one of the
        lowest shares at 30.9% (4,957 pupils), yet it spends £827 per ASN pupil, nearly four times
        what Glasgow pays.
      </P>

      <AsnMythChart />

      <P>
        North Lanarkshire tells the same story. Its ASN share (35.4%) sits below the Scottish
        average, yet it spends £715 per ASN pupil. That&apos;s more than triple Glasgow&apos;s
        figure and nine times Dundee&apos;s (£79).
      </P>

      <H3>Reason 2: Long rural roads</H3>

      <P>
        Long rural journeys obviously cost more to run. Aberdeenshire (£233 per pupil) and{" "}
        <Link href="/councils/dumfries-and-galloway">Dumfries and Galloway</Link> (£223) cover
        huge patches of ground with spread out towns and villages.
      </P>

      <P>
        Even so, geography doesn&apos;t explain who sits at the top of the chart.{" "}
        <Link href="/councils/clackmannanshire">Clackmannanshire</Link> is the smallest mainland
        council in Scotland, yet it spent £205 per pupil (£1.33m), the fifth highest rate in the
        country. Urban North Lanarkshire spent £253, and{" "}
        <Link href="/councils/west-lothian">West Lothian</Link> spent £200.
      </P>

      <P>
        Meanwhile, <Link href="/councils/argyll-and-bute">Argyll and Bute</Link> covers remote
        glens and islands and spent just £39 per pupil (£384,000), while{" "}
        <Link href="/councils/orkney-islands">Orkney</Link> spent £43 (£116,500). Rural roads play
        a part, sure, but how councils actually buy and manage their routes counts for far more.
      </P>

      <H2 id="non-school-taxis">
        The £10.2 million taxi bill outside the school gates
      </H2>

      <P>
        Most coverage treats council taxi bills as if they&apos;re purely about the school run.
        Look closer at the 25 councils that split their figures, though, and school runs made up
        88.8% of the total (£81.30m out of £91.52m).
      </P>

      <P>
        That still leaves £10.22 million spent on taxis that had nothing to do with school runs.
      </P>

      <NonSchoolChart />

      <P>
        Edinburgh alone spent £2.28 million on non school taxis, more than a fifth of its £10.60
        million bill. Fife spent £1.69 million (20%), Glasgow spent £1.41 million (15%), and
        Aberdeen City spent £550,000, almost a third of its total taxi spend.
      </P>

      <P>
        Some of that money goes on social work trips, care visits or homeless families placed far
        from home, and some of it goes on staff travel. The problem is the public gets no split
        showing how much helped people in need and how much paid for council staff getting around.
      </P>

      <P>
        Stranger still, six councils, including North Lanarkshire and West Lothian, logged 100% of
        their bill under school runs. It&apos;s hard to believe their staff and social workers
        took zero taxis all year, which raises the question of whether those other bills were
        simply left out.
      </P>

      <H2 id="missing-councils">
        The black hole: five councils that won&apos;t say or don&apos;t know
      </H2>

      <P>
        That £94.2 million total is only a floor. Seven of Scotland&apos;s 32 councils gave no
        school taxi figure at all, and together they educate 101,354 kids, or one in seven pupils
        in the country.
      </P>

      <UL>
        <LI>
          <strong>Three don&apos;t track it separately:</strong>{" "}
          <Link href="/councils/highland">Highland</Link> (29,973 pupils),{" "}
          <Link href="/councils/perth-and-kinross">Perth and Kinross</Link> (17,778 pupils) and{" "}
          <Link href="/councils/shetland-islands">Shetland</Link> (3,196 pupils) all said they
          don&apos;t log taxi spend on its own.
        </LI>
        <LI>
          <strong>Two didn&apos;t reply:</strong> <Link href="/councils/angus">Angus</Link>{" "}
          (14,637 pupils) and{" "}
          <Link href="/councils/na-h-eileanan-siar">Na h-Eileanan Siar</Link> (3,139 pupils) gave
          no answer.
        </LI>
        <LI>
          <strong>Two gave a single lump sum:</strong>{" "}
          <Link href="/councils/east-dunbartonshire">East Dunbartonshire</Link> (£2.42m) and{" "}
          <Link href="/councils/east-lothian">East Lothian</Link> (£303,800) provided an overall
          total with no school breakdown.
        </LI>
      </UL>

      <P>
        If those five missing councils spend anything close to the Scottish average, the true
        national bill is already past £100 million a year. And honestly, how is any council
        supposed to rein in a cost that size if it doesn&apos;t even know what the bill is?
      </P>

      <H2 id="paper-trail">
        Case study: where the paper trail goes dark
      </H2>

      <P>
        Even when a council hands over an annual total, taxpayers hit a brick wall the second they
        try to check whether they got a fair price.
      </P>

      <P>
        Take North Ayrshire, which sits right around the middle of the table at £2.83 million
        (£2.45m for school runs, or £144 per pupil). We dug into its public files to see what that
        money actually bought.
      </P>

      <UL>
        <LI>
          <strong>Zero pound contract lines:</strong> Its{" "}
          <a href="https://maps-north-ayrshire.opendata.arcgis.com/datasets/02d5148515024fb1bf338705de49c831_34/explore">
            contracts list
          </a>{" "}
          has 86 lines under its transport deal (NAC/5051). One shows the multi year estimate
          (£12.58m before VAT), while the other 85 lines simply show £0 with no route names.{" "}
          <a href="https://www.find-tender.service.gov.uk/Notice/002285-2021">Tender notice</a> ·{" "}
          <a href={nacAwardUrl}>Award rules</a>.
        </LI>
        <LI>
          <strong>Blank payment rows:</strong> Its{" "}
          <a href="https://www.north-ayrshire.gov.uk/council-voting-elections/performance-and-spending/payments-to-suppliers">
            payments over £25,000
          </a>{" "}
          list the company, the date and the amount, with no job note, invoice number or route
          code attached.
        </LI>
        <LI>
          <strong>Costs still climbing:</strong> Scottish Government{" "}
          <a href="https://www.gov.scot/publications/local-government-2025-26-provisional-outturn-and-2026-27-budget-estimates/documents/">
            budget files
          </a>{" "}
          show North Ayrshire&apos;s wider school transport line rose from £5.18m in 2024/25 to
          £5.87m in 2025/26, a 13% jump in a single year.
        </LI>
      </UL>

      <P>
        Out of all 32 councils, only <Link href="/councils/moray">Moray</Link> published exact to
        the pound figures on its own <a href={morayFoiUrl}>FOI log</a> (£1,446,047 total,
        £1,284,117 for school runs). Everywhere else, route prices and extra charges stay locked
        away inside council books.
      </P>

      <H2 id="five-questions">Five questions every councillor should answer</H2>

      <P>
        A big headline total doesn&apos;t prove waste on its own. High spending can reflect proper
        care for kids with complex needs, or it can reflect weak buying, empty seats and steep
        price hikes. Every council should be able to answer five straightforward questions:
      </P>

      <H3>1. Was a solo taxi really needed?</H3>
      <P>
        Councils have a duty to get eligible kids to school, but most policies also allow shared
        rides, council minibuses and parent fuel grants. Ask when each route was last reviewed and
        why a solo taxi was chosen over cheaper options.{" "}
        <a href={nacPolicyUrl}>See North Ayrshire&apos;s school travel rules</a>.
      </P>

      <H3>2. Did taxpayers pay for empty seats or missed trips?</H3>
      <P>
        Take a sample of routes and check the agreed daily rate against the actual invoices,
        looking closely for missing credits, waiting fees and cancelled days that were still paid
        in full.
      </P>

      <H3>3. How many firms bid for each route?</H3>
      <P>
        When only one firm puts in a price, costs shoot up fast. Ask how many companies actually
        bid on the priciest routes, and how far behind the second quote came in.
      </P>

      <H3>4. Who got the money?</H3>
      <P>
        Councils can easily publish the total number of kids carried, total journeys run and the
        sums paid to each taxi firm without naming a single child or giving away a home address.
      </P>

      <H3>5. What was cut to pay the taxi bill?</H3>
      <P>
        When a taxi budget runs millions over, that money has to come from somewhere else. Ask
        which budget plugged the gap and which local service took the hit.
      </P>

      <H2 id="how-to-check">How to check your own council</H2>

      <P>
        Anyone in Scotland can ask their council for these figures under FOI law, and councils
        normally have 20 working days to come back to you. Ask for four specific things:
      </P>

      <UL>
        <LI>The exact sum spent on taxis in 2024/25 and 2025/26, split by council team.</LI>
        <LI>The total number of individual children carried by taxi over the year.</LI>
        <LI>The top 10 paid taxi firms and how much each one received.</LI>
        <LI>How much was paid out for missed trips or no shows.</LI>
      </UL>

      <P>
        Not one of those four figures identifies a single child. Every council in Scotland should
        be publishing them as standard without anyone having to chase them for it.
      </P>

      <PostCTA
        title="See how your council spends the rest of your money"
        body="Compare council tax rises, school budgets, crisis grants and service scores across all 32 Scottish councils."
        href="/councils"
        cta="Explore all 32 councils"
      />
    </Prose>
  );
}
