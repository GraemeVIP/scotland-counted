import Link from "@/components/IntentLink";
import { postPath } from "@/lib/routeMap";
import { Aside, BigStat, H2, H3, Lead, LI, P, PostCTA, Prose, UL } from "@/components/Prose";
import Figure, { DataTable } from "@/components/charts/Figure";
import LineChart from "@/components/charts/LineChart";
import {
  councilCrimeChanges,
  northAyrshireCrimeTypes,
  northAyrshireGroupChanges,
  northAyrshireOffences,
  northAyrshireTenYear,
  scotlandCrimeTotal,
} from "@/lib/data/northAyrshireCrime";

const fmt = (n: number) => n.toLocaleString("en-GB");
const signed = (n: number, digits = 1) => `${n > 0 ? "+" : n < 0 ? "−" : ""}${Math.abs(n).toFixed(digits)}%`;

const chartHighlights = [
  ...councilCrimeChanges.slice(0, 3),
  scotlandCrimeTotal,
  ...councilCrimeChanges.slice(-5),
];

const peerCouncils = [
  "north-ayrshire",
  "east-ayrshire",
  "north-lanarkshire",
  "glasgow-city",
  "west-dunbartonshire",
  "na-h-eileanan-siar",
  "inverclyde",
  "dundee-city",
]
  .map((slug) => councilCrimeChanges.find((row) => row.slug === slug)!)
  .sort((a, b) => a.changePct - b.changePct);

function SignedBar({
  value,
  minNeg,
  maxPos,
  colorVar,
}: {
  value: number;
  minNeg: number;
  maxPos: number;
  colorVar: string;
}) {
  const span = minNeg + maxPos;
  const zeroPct = (minNeg / span) * 100;
  const widthPct = (Math.min(Math.abs(value), value < 0 ? minNeg : maxPos) / span) * 100;
  const leftPct = value < 0 ? zeroPct - widthPct : zeroPct;
  return (
    <div className="relative h-3.5 overflow-hidden rounded-full bg-[var(--surface-2)]" aria-hidden="true">
      <div className="absolute inset-y-0 w-px bg-[var(--rule-strong)]" style={{ left: `${zeroPct}%` }} />
      <div
        className="absolute inset-y-0 rounded-full"
        style={{
          background: `var(${colorVar})`,
          width: `${Math.max(widthPct, 1.5)}%`,
          left: `${leftPct}%`,
        }}
      />
    </div>
  );
}

function CouncilChangesChart() {
  return (
    <div className="not-prose my-8">
      <Figure
        n={1}
        title="Only three councils cut crime in 2025/26, with North Ayrshire leading Scotland"
        sub="Change in police recorded crime from 2024/25 to 2025/26: the three that fell, Scotland total, and the five biggest rises"
        legend={[
          { name: "Crime fell", colorVar: "--good" },
          { name: "Scotland total", colorVar: "--brand" },
          { name: "Biggest rises", colorVar: "--action" },
        ]}
        caption={
          <>
            Police recorded crime rose in 29 of Scotland&apos;s 32 councils. Source: Scottish Government, 2025/26.{" "}
            <a href="/data/scottish-recorded-crime-by-council-2025-26.csv" download>
              Download all 32 councils (CSV)
            </a>
            .
          </>
        }
        table={
          <DataTable
            head={["Area", "2024/25", "2025/26", "Change", "Rate per 10,000", "Solved"]}
            rows={[scotlandCrimeTotal, ...councilCrimeChanges].map((row) => [
              row.area,
              fmt(row.count2024),
              fmt(row.count2025),
              signed(row.changePct, 1),
              row.rate2025.toFixed(1),
              `${row.clearUp2025.toFixed(1)}%`,
            ])}
          />
        }
      >
        <div
          className="mt-6 space-y-3"
          role="img"
          aria-label="Bar chart showing recorded crime fell in North Ayrshire by 4.1%, East Renfrewshire by 3.0% and Highland by 0.5%, while Scotland rose 5.4% and Dundee City rose 18.3%."
        >
          {chartHighlights.map((row) => {
            const isScotland = row.slug === "scotland";
            const colorVar = row.changePct < 0 ? "--good" : isScotland ? "--brand" : "--action";
            return (
              <div key={row.slug} className="grid grid-cols-[10rem_1fr_4.2rem] sm:grid-cols-[12.5rem_1fr_4.5rem] items-center gap-3">
                <span className={`text-[15px] leading-[1.35] ${row.slug === "north-ayrshire" || isScotland ? "font-[650] text-[var(--ink)]" : "text-[var(--ink-2)]"}`}>
                  {row.area}
                </span>
                <SignedBar value={row.changePct} minNeg={6} maxPos={20} colorVar={colorVar} />
                <span className="tnum text-right text-[15px] font-[620] text-[var(--ink)]">{signed(row.changePct, 1)}</span>
              </div>
            );
          })}
        </div>
      </Figure>
    </div>
  );
}

function CrimeGroupsChart() {
  return (
    <div className="not-prose my-8">
      <Figure
        n={2}
        title="Four out of five crime groups fell in North Ayrshire"
        sub="Change in recorded crime from 2024/25 to 2025/26: North Ayrshire against Scotland"
        legend={[
          { name: "North Ayrshire", colorVar: "--good" },
          { name: "Scotland", colorVar: "--brand" },
        ]}
        caption="Violent crime, damage, crimes against society and dishonesty all dropped in North Ayrshire, leaving sexual crimes as the only group to rise."
        table={
          <DataTable
            head={["Crime group", "North Ayrshire 2024/25", "North Ayrshire 2025/26", "North Ayrshire %", "Scotland %", "North Ayrshire solved"]}
            rows={northAyrshireGroupChanges.map((g) => [
              g.label,
              fmt(g.na2024),
              fmt(g.na2025),
              signed(g.naPct, 1),
              signed(g.scPct, 1),
              `${g.naClearUp2025.toFixed(1)}%`,
            ])}
          />
        }
      >
        <div
          className="mt-6 space-y-4"
          role="img"
          aria-label="North Ayrshire crime dropped 7.2% in violence, 5.3% in damage, 4.7% in crimes against society and 2.9% in dishonesty, while sexual crimes rose 10.4%."
        >
          {northAyrshireGroupChanges.map((g) => (
            <div key={g.label}>
              <p className="ui text-[15px] font-[580] text-[var(--ink)]">{g.label}</p>
              <div className="mt-1.5 grid grid-cols-[1fr_4.5rem] items-center gap-x-3 gap-y-1.5">
                <SignedBar value={g.naPct} minNeg={8} maxPos={12} colorVar="--good" />
                <span className="tnum text-right text-[15px] font-[620] text-[var(--ink)]">{signed(g.naPct, 1)}</span>
                <SignedBar value={g.scPct} minNeg={8} maxPos={12} colorVar="--brand" />
                <span className="tnum text-right text-[15px] text-[var(--ink-2)]">{signed(g.scPct, 1)}</span>
              </div>
            </div>
          ))}
        </div>
      </Figure>
    </div>
  );
}

function TenYearChart() {
  return (
    <div className="not-prose my-8">
      <Figure
        n={3}
        title="Ten years of crime in North Ayrshire"
        sub="Recorded crimes by group in North Ayrshire, 2016/17 to 2025/26"
        legend={[
          { name: "Dishonesty", colorVar: "--brand" },
          { name: "Violence", colorVar: "--action" },
          { name: "Crimes against society", colorVar: "--good" },
          { name: "Damage and vandalism", colorVar: "--warn" },
        ]}
        caption="Housebreaking fell 63% over ten years in North Ayrshire and vandalism dropped 42%. Violent crime rose in 2023/24 before falling back."
        table={
          <DataTable
            head={["Year", "Total crimes", "Dishonesty", "Violence", "Society", "Damage", "Sexual"]}
            rows={northAyrshireTenYear.years.map((year, i) => [
              year,
              fmt(northAyrshireTenYear.totalCrimes[i]),
              fmt(northAyrshireTenYear.dishonesty[i]),
              fmt(northAyrshireTenYear.violence[i]),
              fmt(northAyrshireTenYear.society[i]),
              fmt(northAyrshireTenYear.damage[i]),
              fmt(northAyrshireTenYear.sexual[i]),
            ])}
          />
        }
      >
        <LineChart
          x={[...northAyrshireTenYear.years]}
          series={[
            { name: "Dishonesty", colorVar: "--brand", data: [...northAyrshireTenYear.dishonesty] },
            { name: "Violence", colorVar: "--action", data: [...northAyrshireTenYear.violence] },
            { name: "Crimes against society", colorVar: "--good", data: [...northAyrshireTenYear.society] },
            { name: "Damage and vandalism", colorVar: "--warn", data: [...northAyrshireTenYear.damage] },
          ]}
          yMin={800}
          yMax={3000}
          yTicks={[1000, 1500, 2000, 2500, 3000]}
          decimals={0}
          ariaLabel="Ten year trend of recorded crime groups in North Ayrshire from 2016/17 to 2025/26."
        />
      </Figure>
    </div>
  );
}

export default function Post() {
  return (
    <Prose>
      <Lead>
        Police recorded crime went up in 29 of Scotland&apos;s 32 councils last year, falling in just three. North Ayrshire posted the sharpest drop in the country.
      </Lead>
      <P>
        Across Scotland as a whole, recorded crime rose by 5.4% in 2025/26, adding another 16,246 offences to the books. North Ayrshire went the other way, dropping 4.1% from 7,598 crimes down to 7,284, which means 314 fewer victims.
      </P>
      <P>
        Only East Renfrewshire (down 3.0%) and Highland (down 0.5%) joined it in the green, while every other council in Scotland saw crime climb. You can check how every local authority compares on our{" "}
        <Link href="/safest-place-to-live-in-scotland">safest places to live in Scotland</Link> page.
      </P>

      <BigStat
        value="-4.1%"
        label="Crime drop in North Ayrshire in 2025/26, the sharpest fall in Scotland"
        exact="7,598 crimes in 2024/25 down to 7,284 in 2025/26 (314 fewer), while Scotland rose +5.4%."
      />

      <H2 id="three-councils">Only three councils fell</H2>
      <P>
        For most of Scotland, the latest police figures make grim reading. Dundee City jumped by 18.3%, East Lothian rose by 16.8%, East Dunbartonshire climbed 16.4%, and Inverclyde was up 16.3%.
      </P>
      <P>
        Even next door in the rest of Ayrshire, crime still crept upwards, with East Ayrshire up 1.6% and South Ayrshire edging up 0.3%. Only North Ayrshire, East Renfrewshire and Highland moved in the right direction.
      </P>
      <CouncilChangesChart />

      <H2 id="what-dropped">What dropped in North Ayrshire</H2>
      <P>
        This was not a fluke driven by one odd category either. Four of the five main crime groups fell across North Ayrshire in the same year.
      </P>
      <CrimeGroupsChart />
      <UL>
        <LI>
          <strong>Violent crime fell by 7.2%,</strong> dropping from 1,895 crimes to 1,758 at the same time violent crime across Scotland rose by 6.2%. Common assault dropped by 118 cases, and serious assault fell by 16.2% from 74 to 62.
        </LI>
        <LI>
          <strong>Damage fell by 5.3%,</strong> down from 1,003 crimes to 950. Vandalism dropped from 907 cases to 848, meaning it is now down 42% over the last ten years.
        </LI>
        <LI>
          <strong>Crimes against society fell by 4.7%,</strong> moving from 1,898 to 1,808. Drug supply dropped by 14.5% (from 110 cases to 94) while Scotland rose 5.0%, and bail and court offences fell by 6.0%.
        </LI>
        <LI>
          <strong>Dishonesty fell by 2.9%,</strong> edging down from 2,455 crimes to 2,385. Housebreaking fell by 10.6% from 142 to 127, fraud dropped by 14.4%, and other theft fell by 7.1%.
        </LI>
      </UL>
      <P>
        Two areas did move the other way. Shoplifting in North Ayrshire rose by 7.3%, from 1,054 cases to 1,131, although that is still well under half the pace of Scotland&apos;s 19.3% surge. Local officers also solved 70.5% of shop thefts, compared with 50.6% nationwide.
      </P>
      <P>
        Sex crimes were the only full category to increase in North Ayrshire, rising 10.4% from 347 to 383, which tracks almost identically with Scotland&apos;s 10.3% rise. The share of those cases solved locally did climb from 57.3% to 61.9%.
      </P>

      <Aside title="Inside the North Ayrshire numbers">
        <p>
          Domestic abuse crimes fell 6.9% in North Ayrshire, from 58 to 54, while Scotland recorded a 23.2% rise, and local police solved 94.4% of those cases. On the flip side, crimes where a weapon was used climbed from 111 to 126, so knives and weapons remain a real problem.
        </p>
      </Aside>

      <TenYearChart />

      <H2 id="peer-councils">How it beat similar councils</H2>
      <P>
        East Renfrewshire is one of the wealthiest parts of Scotland, so low crime there hardly surprises anyone. North Ayrshire is a very different story, sitting in the group of Scotland&apos;s eight most deprived council areas.
      </P>
      <P>
        Every single one of the other seven councils in that group saw crime climb last year. Dundee jumped 18.3%, Inverclyde rose 16.3%, West Dunbartonshire was up 6.2%, Glasgow rose 5.3%, and North Lanarkshire went up 4.6%.
      </P>
      <P>
        North Ayrshire is also solving more of what gets reported, clearing 64.5% of all crimes, which puts it seventh best out of all 32 councils against a Scottish average of 56.7%. On violent crime specifically, its clear up rate climbed from 71.8% to 74.5%.
      </P>

      <div className="not-prose my-6">
        <DataTable
          head={["Peer council", "2024/25", "2025/26", "Change", "Solved"]}
          rows={peerCouncils.map((row) => [
            row.area,
            fmt(row.count2024),
            fmt(row.count2025),
            signed(row.changePct, 1),
            `${row.clearUp2025.toFixed(1)}%`,
          ])}
        />
      </div>

      <H2 id="reasons">What seems to be behind it</H2>
      <P>
        There isn&apos;t a single official study that proves why North Ayrshire bucked the Scottish trend. Put the public records together, though, and four practical factors stand out working alongside each other.
      </P>
      <H3>1. Active police checks on the roads</H3>
      <P>
        Outside the main crime totals, police also log less serious offences. In North Ayrshire, road traffic offences jumped by {northAyrshireOffences.roadTrafficPct.toFixed(0)}% last year, climbing from {fmt(northAyrshireOffences.roadTraffic2024)} to {fmt(northAyrshireOffences.roadTraffic2025)}.
      </P>
      <P>
        Across Scotland as a whole, road offences rose by {northAyrshireOffences.scotlandRoadTrafficPct.toFixed(1)}%. Speeding tickets, drink checks and vehicle stops don&apos;t report themselves; they only appear in the figures when officers are actively out on the streets stopping cars, and local police commanders told councillors those numbers came from proactive patrols.
      </P>

      <H3>2. 167 council cameras linked to shops</H3>
      <P>
        North Ayrshire Council runs 167 street CCTV cameras across nine towns: Ardrossan, Beith, Dalry, Irvine, Kilbirnie, Kilwinning, Largs, Saltcoats and Stevenston. Staff at Marress House in Irvine monitor the feeds day and night.
      </P>
      <P>
        In 2024/25, that camera room helped police make 495 arrests, handed over 279 court video discs, and checked 4,447 police radio calls. They also responded to 137 shop radio alerts, which goes a long way to explaining that 70.5% shoplifting clear up rate.{" "}
        <a href="https://www.north-ayrshire.gov.uk/news/councils-cctv-is-helping-to-keep-residents-safe">
          North Ayrshire Council CCTV figures
        </a>
        .
      </P>

      <H3>3. One local team sharing work</H3>
      <P>
        The Safer North Ayrshire Partnership puts council street, housing and noise teams in the same room as police, fire, NHS staff, drugs workers and Women&apos;s Aid. They walk local areas together to sort out dark paths and trouble spots, while using early support to steer young people away from court.{" "}
        <a href="https://northayrshire.community/about-us/safer-north-ayrshire-partnership/">
          Safer North Ayrshire Partnership
        </a>
        .
      </P>

      <H3>4. Tighter management and lower child poverty</H3>
      <P>
        In our <Link href={postPath("best-performing-councils-scotland")}>2026 Scottish council ranking</Link>, North Ayrshire placed first out of 32 councils for overall performance and first as a council landlord. In the latest year, child poverty after housing costs also dropped from 29.2% to 24.3%.
      </P>
      <P>
        That doesn&apos;t prove household income on its own drove crime down, of course. What it does show is that day to day life in the area wasn&apos;t sliding backwards while offending fell.
      </P>

      <H2 id="learn">What other councils can learn</H2>
      <P>
        When one deprived council cuts violence, vandalism, break ins and drug supply in a year where 29 others went backwards, the rest of Scotland should be paying attention. The headline statistics on their own can&apos;t tell us which factor carried the most weight.
      </P>
      <P>
        If other councils and police divisions want to copy what worked here, they need straight answers on four points:
      </P>
      <UL>
        <LI>
          <strong>Patrol numbers:</strong> Did North Ayrshire keep more local beat officers out on the street, or put extra shifts into hotspots like Irvine and the Three Towns?
        </LI>
        <LI>
          <strong>Cameras and shop radio:</strong> How much of that 70.5% shoplifting clear up rate came directly from the Marress House camera room and direct shop links?
        </LI>
        <LI>
          <strong>Early youth help:</strong> How many young people got early intervention instead of formal charges, and did repeat offending actually fall afterwards?
        </LI>
        <LI>
          <strong>Weapon risk:</strong> Crimes involving a weapon still climbed from 111 to 126, so what is the plan to stop that trend?
        </LI>
      </UL>
      <P>
        You can also look at our{" "}
        <Link href="/councils/north-ayrshire">North Ayrshire profile</Link> or read our{" "}
        <Link href={postPath("shoplifting-scotland-record-high")}>Scottish shoplifting report</Link>.
      </P>

      <PostCTA
        title="Compare North Ayrshire with any council"
        body="Put North Ayrshire side by side with your own council on crime, housebreaking, pay and rent."
        href="/compare-areas?a=north-ayrshire"
        cta="Compare two areas"
      />
    </Prose>
  );
}
