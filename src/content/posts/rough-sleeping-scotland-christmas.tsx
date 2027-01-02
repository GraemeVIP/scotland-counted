import Image from "next/image";
import Link from "@/components/IntentLink";
import { BigStat, H2, Lead, P, PostCTA, Prose } from "@/components/Prose";
import RoughSleepingCouncils from "@/components/RoughSleepingCouncils";
import NewScotsCalculation from "@/components/NewScotsCalculation";
import { sourcesById } from "@/lib/data/sources";

// T3b: previous night, two years. T7 and RT4: households assessed in 2025/26.
const councils: [string, number, number, number, number | "<4"][] = [
  ["Aberdeen City", 110, 190, 20, 560],
  ["Aberdeenshire", 60, 60, 15, 30],
  ["Angus", 20, 15, 10, 15],
  ["Argyll & Bute", 20, 25, 10, 0],
  ["Clackmannanshire", 20, 20, 15, 10],
  ["Dumfries & Galloway", 55, 75, 40, 20],
  ["Dundee City", 85, 60, 20, 130],
  ["East Ayrshire", 30, 40, 25, 15],
  ["East Dunbartonshire", 20, 20, 5, 10],
  ["East Lothian", 35, 20, 10, 5],
  ["East Renfrewshire", 35, 30, 0, 35],
  ["Edinburgh", 205, 365, 50, 1560],
  ["Eilean Siar", 0, 10, 5, "<4"],
  ["Falkirk", 30, 20, 10, 40],
  ["Fife", 175, 155, 90, 35],
  ["Glasgow City", 1050, 1260, 45, 3340],
  ["Highland", 90, 105, 35, 40],
  ["Inverclyde", 20, 20, 5, 15],
  ["Midlothian", 30, 35, 25, 20],
  ["Moray", 55, 25, 20, 15],
  ["North Ayrshire", 20, 20, 30, 5],
  ["North Lanarkshire", 5, 0, 30, 55],
  ["Orkney", 5, 10, 5, "<4"],
  ["Perth & Kinross", 45, 45, 20, 60],
  ["Renfrewshire", 20, 45, 10, 110],
  ["Scottish Borders", 15, 20, 30, 10],
  ["Shetland", 5, 5, 5, "<4"],
  ["South Ayrshire", 40, 55, 20, 15],
  ["South Lanarkshire", 25, 25, 50, 200],
  ["Stirling", 50, 40, 10, 30],
  ["West Dunbartonshire", 30, 40, 30, 45],
  ["West Lothian", 60, 95, 25, 75],
];

const count = (n: number) => n.toLocaleString("en-GB");
const link = "font-semibold text-[var(--action-text)] underline underline-offset-4";
const panel = "rounded-xl border border-[var(--rule)] bg-[var(--surface)] p-4 sm:p-6 text-base";

const profiles = {
  "Malcolm Offord": "/representatives/msps/regions/west-scotland/malcolm-offord",
  "John Swinney": "/representatives/msps/constituencies/perthshire-north",
  "Thomas Kerr": "/representatives/msps/regions/glasgow/thomas-kerr",
  "Senga Beresford": "/representatives/msps/regions/south-scotland/senga-beresford",
  "Shirley-Anne Somerville": "/representatives/msps/constituencies/dunfermline",
};

function Msp({ name }: { name: keyof typeof profiles }) {
  return <Link className={link} href={profiles[name]}>{name}</Link>;
}

function RecordLink({ id, children }: { id: string; children: string }) {
  return <a className={link} href={sourcesById[`rough-${id}`].url}>{children}</a>;
}

function Sums({ title, rows }: { title: string; rows: [string, string][] }) {
  return (
    <div className="rounded-lg border border-[var(--rule)] bg-[var(--surface-2)] p-4 text-base">
      <p className="mb-2 font-bold">{title}</p>
      <dl className="divide-y divide-[var(--rule)]">
        {rows.map(([label, amount]) => (
          <div key={label} className="flex flex-wrap justify-between gap-x-4 gap-y-1 py-1.5 last:font-bold">
            <dt className="min-w-[50%] flex-1">{label}</dt>
            <dd className="ml-auto tabular-nums">{amount}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Speeches() {
  const records = [
    ["Thomas Kerr", "22 September", "kerr", "Puts £6.7m next to £4.6m for Swinney. Calls one group “illegal migrants”."],
    ["Senga Beresford", "7 October", "beresford", "Asks about asylum, then uses the same two sums and says “migrants”."],
    ["Malcolm Offord", "17 December", "fmqs", "Asks about Christmas rough sleeping, then repeats the same two sums."],
  ] as const;
  return (
    <ol className={`${panel} divide-y divide-[var(--rule)]`}>
      {records.map(([name, date, id, detail]) => (
        <li key={id} className="flex items-start gap-4 py-4 first:pt-0 last:pb-0">
          <Image src={`/images/representatives/msps/${name.toLowerCase().replace(" ", "-")}.jpg`} alt="" width={60} height={60} className="size-12 shrink-0 rounded-full object-cover sm:size-14" />
          <div>
            <p className="flex flex-wrap items-baseline gap-x-3"><strong className="text-lg"><Msp name={name} /></strong><RecordLink id={id}>{date}</RecordLink></p>
            <p className="mt-1">{detail}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function Costs() {
  return (
    <figure className="rounded-xl bg-[#071b3b] p-5 text-base text-white sm:p-7">
      <figcaption className="text-xl font-bold">What we could trace in 2025/26</figcaption>
      <p className="mt-2 text-[#d5e1f7]">Key Scottish Government bills for one year. Both totals leave out some NHS and council costs.</p>
      {[
        { name: "Refugee work and bus trial", total: 6101418.12, colour: "#78bcff", items: "£5,059,132.59 for refugee help, plus £1,042,285.53 for the bus trial." },
        { name: "Veterans fund and Combat Stress", total: 1795000, colour: "#72e4c2", items: "£1,150,000 veterans pot, plus £645,000 paid to Combat Stress." },
      ].map(({ name, total, colour, items }) => (
        <div className="mt-6" key={name}>
          <p className="font-semibold">{name}</p>
          <strong className="mt-1 block text-[28px] leading-tight tabular-nums" style={{ color: colour }}>£{count(total)}</strong>
          <div aria-hidden="true" className="my-3 h-4 overflow-hidden rounded-sm bg-[#243b60]">
            <div className="h-full" style={{ backgroundColor: colour, width: `${100 * total / 6101418.12}%` }} />
          </div>
          <p className="text-[#d5e1f7]">{items}</p>
        </div>
      ))}
    </figure>
  );
}

// Scottish Government refugee and leave to remain workbook, RT2, B7:F9.
// Row 9 stores decimal shares. Keep the underlying precision when rounding for display.
const refugeeRates = [
  ["2021/22", 1880, 55, 0.10858715402003646],
  ["2022/23", 2500, 75, 0.18460195267096507],
  ["2023/24", 4320, 340, 0.2634706509373964],
  ["2024/25", 5010, 705, 0.2993549296596245],
  ["2025/26", 6995, 1100, 0.29254358603933417],
] as const;

function RateCheck() {
  return (
    <figure className="rounded-xl bg-[#071b3b] p-5 text-base text-white sm:p-7">
      <figcaption className="text-xl font-bold sm:text-2xl">The percentages don’t match in any of the five years</figcaption>
      <p className="mt-2 text-[#d5e1f7]">Refugee and leave to remain applications where someone slept rough the night before.</p>
      <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 font-semibold">
        <span className="flex items-center gap-2"><span aria-hidden="true" className="size-3 rounded-sm bg-[#ffca74]" />Government figure</span>
        <span className="flex items-center gap-2"><span aria-hidden="true" className="size-3 rounded-sm bg-[#72e4c2]" />From the counts</span>
      </div>
      <ol className="mt-3 divide-y divide-white/20 tabular-nums">
        {refugeeRates.map(([year, total, reports, published]) => (
          <li key={year} className="grid items-center gap-2 py-3 sm:grid-cols-[9rem_1fr]">
            <div className="flex flex-wrap justify-between gap-x-2 sm:block">
              <strong className="sm:block">{year}</strong>
              <span className="text-[15px] text-[#d5e1f7]">{count(reports)} of {count(total)}</span>
            </div>
            <div className="space-y-1">
              {([["Government figure", published, "#ffca74"], ["From the counts", reports / total, "#72e4c2"]] as const).map(([label, share, colour]) => (
                <div key={label} className="flex items-center gap-2">
                  <div aria-hidden="true" className="h-3 flex-1 rounded-sm bg-white/10">
                    <div className="h-full rounded-sm" style={{ width: `${100 * share / 0.3}%`, backgroundColor: colour }} />
                  </div>
                  <strong className="w-[6ch] text-right" style={{ color: colour }}><span className="sr-only">{label} </span>{(share * 100).toFixed(1)}%</strong>
                </div>
              ))}
            </div>
          </li>
        ))}
      </ol>
      <p className="border-t border-white/20 pt-4 text-[15px] text-[#d5e1f7]">Both bars run from 0% to 30%. We divided the reports in row 8 by the applications in row 7 and compared the result with row 9 of table RT2. Counts round to five. We show both rates to one decimal place.</p>
    </figure>
  );
}

function CouncilTables() {
  return (
    <>
      <RoughSleepingCouncils councils={councils} />
      <details className={panel}>
        <summary className="cursor-pointer font-semibold">Households by group, all 32 councils</summary>
        <p className="my-4">Households assessed as homeless or at risk in 2025/26. One group includes a veteran. The other covers refugees and people with leave to remain. The groups can overlap.</p>
        <table className="w-full table-fixed text-right tabular-nums">
          <caption className="sr-only">Households assessed as homeless or at risk in 2025/26</caption>
          <thead><tr><th className="w-[40%] text-left">Council</th><th className="w-[28%] [overflow-wrap:anywhere]">Veteran group</th><th>Refugee group</th></tr></thead>
          <tbody>{councils.map(([name, , , veterans, refugees]) => (
            <tr key={name} className="border-t border-[var(--rule)]">
              <th scope="row" className="py-2 pr-1 text-left font-normal [overflow-wrap:anywhere]">{name}</th>
              <td>{veterans}</td><td>{refugees === "<4" ? "1 to 3" : count(refugees)}</td>
            </tr>
          ))}</tbody>
        </table>
        <p className="mt-4">Counts round to five. The refugee list shows one to three on its own. A zero in the veteran list can still mean one or two households.</p>
      </details>
    </>
  );
}

export default function RoughSleepingChristmas() {
  return (
    <Prose>
      <nav aria-label="Series navigation" className="rounded-xl border border-[var(--rule)] bg-[var(--action-tint)] p-4 text-base">
        <p className="text-[15px] font-bold uppercase tracking-wide text-[var(--action-text)]">Part 1 of 2: Scotland’s homelessness crisis</p>
        <p className="mt-1">Rough sleeping claims, the Christmas question and Reform’s figures. <Link className={link} href="/blog/how-to-cut-homelessness-in-scotland">Read Part 2: how to cut homelessness</Link>.</p>
      </nav>

      <Lead>Just before Christmas, <Msp name="Malcolm Offord" /> asked <Msp name="John Swinney" /> how many Scots would end up sleeping rough over the holidays, and Swinney gave no number.</Lead>
      <P>That exchange quickly turned into a row over public money. Offord placed £4.6 million for veterans alongside £6.7 million for migrants, and hours later <Msp name="Thomas Kerr" /> wrote that the SNP had spent more on “illegal foreigners” than on former service personnel.</P>
      <P>So we went into the underlying spreadsheets to see what actually stacks up. Rough sleeping claims have more than doubled in four years, and inside one Scottish Government table we uncovered <strong>five straight years where the published percentages do not match the government’s own counts</strong>. We also went through the budget papers to see how Reform arrived at its two totals.</P>

      <BigStat
        value="2,949"
        label="applications in 2025/26 where someone slept rough the night before"
        exact="Up 485 in one year, and more than double the 1,307 logged four years earlier."
      />

      <H2 id="briefing">The Christmas count ministers didn’t give</H2>
      <P>Ministers were asked twice in December how many people in Scotland were facing Christmas sleeping outside, and neither time did they put a figure on it.</P>
      <P>On <RecordLink id="question">9 December</RecordLink>, <Msp name="Shirley-Anne Somerville" /> told Kerr the number shifts every night and pointed instead to £218,000 for a Glasgow hub. Eight days later, Swinney answered Offord by talking about Housing First, still without giving a headcount.</P>
      <P>Yet a briefing in <RecordLink id="winter">papers released in December 2025</RecordLink> describes regular monthly contact with street outreach teams. The document is undated, but it puts the estimates at <strong>60 to 85 people a night in Edinburgh</strong> and <strong>25 to 35 in Glasgow</strong>.</P>
      <P>In October, <RecordLink id="glasgow">a night team in Glasgow</RecordLink> counted 33 people sleeping out between 1am and 4am, and anyone tucked away out of sight would not even appear in that tally. The obvious question is when ministers last asked street teams for a fresh number, and what they were told.</P>

      <H2 id="councils">Where rough sleeping claims rose most</H2>
      <P>Across Scotland, applications involving someone sleeping rough the previous night climbed by 485 in a single year to hit 2,949. Glasgow rose by about 210 and Edinburgh by 160, meaning two cities drove three quarters of the national increase.</P>
      <figure className={panel}>
        <figcaption className="mb-4 text-lg font-bold">Claims where someone slept rough the night before</figcaption>
        {[1307, 1495, 1924, 2464, 2949].map((value, i) => (
          <div key={value} className="mt-3 flex items-center gap-3 tabular-nums">
            <span>202{1 + i}/{22 + i}</span>
            <div className="flex-1"><div className="h-5 rounded-r bg-[var(--action-text)]" style={{ width: `${100 * value / 3000}%` }} /></div>
            <strong>{count(value)}</strong>
          </div>
        ))}
      </figure>
      <P>Keep in mind that these totals count applications rather than individual nights outside. If someone sleeps rough for two weeks and goes to the council on Monday, they show up once; if they never apply, they do not show up at all.</P>
      <P>Look at the split by group and the map shifts too. Fife recorded about 90 households with a veteran assessed as homeless or at risk, which is double Glasgow’s 45, even though Glasgow had the highest number of rough sleeping reports overall.</P>
      <CouncilTables />
      <P>In Part 2, we go through all 19 reasons people gave when applying for help and look at <Link className={link} href="/blog/how-to-cut-homelessness-in-scotland">who could have stepped in before that first night outside</Link>.</P>

      <H2 id="veterans">The table that says 29%</H2>
      <P>Open the Scottish Government’s <RecordLink id="tables">refugee housing file</RecordLink> and something jumps straight off the page. In 2025/26, roughly 1,100 of 6,995 applications reported someone sleeping rough the night before, yet the very next row lists the share as <strong>29%</strong>.</P>
      <P>Run the division yourself (1,100 divided by 6,995) and you get <strong>15.7%</strong>. Rounding the counts to the nearest five cannot possibly account for a gap that size, so we checked the four previous years in the same sheet.</P>
      <RateCheck />
      <P>Every single year was out, and we have asked the Scottish Government’s housing statistics team to explain where the mismatch comes from.</P>
      <P>Using the actual counts instead, here is how that rate compares with households that include a veteran and with all homelessness applicants across Scotland.</P>
      <figure className={panel}>
        <figcaption className="mb-5 text-lg font-bold">How often the answer was yes in 2025/26</figcaption>
        {[
          ["Refugee and leave to remain group", "About 1,100 of 6,995", 15.7],
          ["Households with a veteran", "About 80 of 840", 9.5],
          ["All claims in Scotland", "2,949 of 41,443", 7.1],
        ].map(([name, detail, rate]) => (
          <div className="mt-4" key={name}>
            <p className="flex items-end justify-between gap-2"><strong>{name}</strong><strong className="text-xl tabular-nums">{rate}%</strong></p>
            <div aria-hidden="true" className="my-2 h-3 rounded-sm bg-[var(--surface-2)]">
              <div className="h-full rounded-sm bg-[var(--action-text)]" style={{ width: `${Number(rate) * 5}%` }} />
            </div>
            <p>{detail} claims</p>
          </div>
        ))}
        <p className="mt-5 border-t border-[var(--rule)] pt-3">Scale runs from 0% to 20%. The groups can overlap. These rates cover people who applied for help. They don’t tell us the risk for all veterans or all refugees.</p>
      </figure>
      <P>Across Scotland, councils assessed 716 households with a veteran as homeless or at risk, down from 777 the year before, including 157 cases where someone had left the armed forces within the previous five years.</P>
      <P>Among the 595 <RecordLink id="vh">closed veteran cases</RecordLink> where councils stayed in touch, roughly four in five moved into a settled home, split across 295 council lets, 160 housing association flats and 25 private rentals.</P>
      <P>On 16 December, <RecordLink id="vquestion">Kerr asked ministers what help veterans receive</RecordLink> with household bills once they move in, with that answer due on 14 January.</P>

      <H2 id="claim">Can we trace Reform’s £6.7m and £4.6m?</H2>
      <P>Over three months at Holyrood, three different Reform MSPs quoted the exact same pair of numbers, even while the label attached to the £6.7 million kept changing.</P>
      <Speeches />
      <P>None of those speeches set out a line by line breakdown, and nothing in the official files we inspected shows how much, if anything, went to people in the country illegally.</P>
      <P>To test the claims fairly, we looked at 2025/26, the year the free bus trial actually ran, because we cannot tell from the speeches which financial year Reform used. Our totals draw on Scottish Government spending lines and payment records, leaving out UK wide budgets, councils, GPs and schools.</P>
      <Costs />
      <P><strong>On the bills we could directly trace, refugee schemes did cost more,</strong> coming to £6.1 million on the refugee side against £1.8 million on veterans. Neither figure is the full picture, though, because both leave out substantial public spending elsewhere.</P>
      <P>Veterans funding in particular is easy to miss if you only skim the spreadsheets. Alongside the £1.15 million <RecordLink id="revision">main veterans pot</RecordLink>, we tracked down three <RecordLink id="payments">Combat Stress payments</RecordLink> of £215,000 each (£645,000 in total) that sit under mental health and do not show up at all if you search the file for the word “veteran”.</P>
      <P>Five NHS health boards also ran <RecordLink id="nhs">Veterans First Point services</RecordLink>, and NHS Lothian had £176,325 earmarked on top, both of which we excluded because we could not verify the final spend. We also left out £324,500 paid to Age Scotland because <RecordLink id="unit">the main veterans pot already accounts for it</RecordLink>.</P>
      <P>On the refugee side, we took the <RecordLink id="policy">main refugee work total</RecordLink> and added the bus trial bill, leaving out Ukraine resettlement (£8.83m) and the refugee doctors programme (£125,888) since Kerr named neither scheme.</P>
      <a href="/data/scotland-veterans-refugee-spending.csv" download className={`block ${link} text-lg`}>Download the figures, dates and sources (CSV)</a>

      <H2 id="sums">Three checks on the figures</H2>
      <P><strong>1. What did the bus trial actually cost?</strong> Kerr named the pilot without saying what figure he plugged into his total, so we checked the original <RecordLink id="budget">£2 million budget</RecordLink>. On <RecordLink id="evaluation">30 October</RecordLink>, however, Transport Scotland published the <RecordLink id="fares">final bill of £1.04 million</RecordLink>, nearly £1 million under budget.</P>
      <P>On <RecordLink id="party">Reform’s own website</RecordLink>, Kerr talks about who gets “paid more”. In reality, bus operators received £997,232.63 for 342,316 journeys (£2.91 a ride), meaning passengers got a seat on a bus while the transport companies got the cash.</P>
      <P>It is also worth noting that riders had to show <RecordLink id="pilot">proof of ID and asylum status</RecordLink> to use the scheme, while the New Scots strategy supports people who already have the legal right to live here.</P>
      <P><strong>2. Were the grants claimed in full?</strong> Six weeks after quoting £6.7 million, Kerr asked how much the Scottish Refugee Council had actually drawn down. The <RecordLink id="kerr-answer">16 November reply</RecordLink> showed two grants finished £49,095 under budget, with £377,905 claimed out of £427,000.</P>
      <P>Ministers muddied the waters here as well, skipping over the first six months’ £1.6 million and pointing Kerr towards contract records even though a <RecordLink id="grants">February answer</RecordLink> had described those six months as a grant.</P>
      <NewScotsCalculation />
      <P><strong>3. How could anyone land on £4.6 million for veterans?</strong> We found two routes that get you right into that ballpark, though we cannot say whether Reform used either one. In the <RecordLink id="lines">2026/27 budget</RecordLink>, the £3.955 million block sitting next to veterans includes £2.74 million for Safe and Secure Scotland, which funds counter terror and organised crime work rather than veterans.</P>
      <P>Add last year’s <RecordLink id="health">£645,000 for Combat Stress</RecordLink> to that block and you hit £4.6 million on the nose. Add the <RecordLink id="fund">£600,000 Scottish Veterans Fund</RecordLink> instead and you reach £4.56 million, except that fund is already baked into the £901,000 veterans line, which means counting the same money twice.</P>

      <details className={panel}>
        <summary className="cursor-pointer font-semibold">See the full budget breakdown behind both sums</summary>
        <div className="mt-4 space-y-4">
          <Sums title="What you could add up in September (refugee side)" rows={[
            ["Three Scottish Refugee Council grants", "£2,027,000"],
            ["Nine grants to other groups", "£406,058"],
            ["Six New Scots projects", "£1,035,745"],
            ["Six months of the new £8m deal (five bills = £1,601,946)", "£1,600,000"],
            ["Full budget set for the bus trial", "£2,000,000"],
            ["Total if every penny was spent", "£7,068,803"],
          ]} />
          <p>Leave out one £400,000 grant and the total drops to £6,668,803; keep every grant and swap in the final bus bill instead and you land on £6,111,088.53. A separate 2026/27 budget line sits at £6,726,000, though it also covers hate crime, equality and faith group work.</p>
          <Sums title="Inside the £3,955,000 block in the 2026/27 budget" rows={[
            ["Safe and Secure Scotland (terror and crime gangs)", "£2,743,000"],
            ["Veterans (includes the £600k Scottish Veterans Fund)", "£901,000"],
            ["Scottish Veterans Commissioner’s office", "£311,000"],
            ["Total for all three lines", "£3,955,000"],
          ]} />
          <p>In the <RecordLink id="revision">December budget file for 2026/27</RecordLink>, Veterans and the Commissioner stayed at £1,212,000, while Refugees and Resettlement (which covers families fleeing war) moved from £16,162,000 to £14,290,000.</p>
        </div>
      </details>

      <P>Both sides owe the public straight numbers here. Ministers should publish their latest street team counts before Christmas, and Reform should set out the financial year, the exact invoices and who got paid behind £6.7 million and £4.6 million.</P>

      <PostCTA
        title="Part 2: who could have helped sooner?"
        body="Scotland’s bill for hostels and B&Bs reached £100.4 million. We look at six points where help can fall through and how to test a better way in three cities."
        href="/blog/how-to-cut-homelessness-in-scotland"
        cta="Read Part 2"
      />
    </Prose>
  );
}
