import Link from "@/components/IntentLink";
import { Prose, P, Aside, PostCTA } from "@/components/Prose";

/*
 * Written with the graeme-writing skill. Figures: Holyrood's own expense
 * files (allowances_member_transactions, 2024/25 claim months, Edinburgh
 * Accommodation Provision), the Members' Expenses Scheme Annex A groups,
 * SPCB Paper 60 (10 September 2026), the Allowances Office review of the
 * scheme (September 2025, paragraphs 59 and 67), Holyrood vote records
 * for 2024/25, and the Official Report of 11 November 2026.
 * Distances are straight lines from each seat's main town to Holyrood,
 * except where an MSP has said publicly where they live. 2025/26 council
 * tax paid early in March 2025 (Dey, Gougeon, Nicoll, Simpson) sits in the
 * 2024/25 files; the commuter belt list shows each flat's own year.
 * 300% premium: City of Edinburgh Council second home council tax page,
 * and Holyrood magazine, 27 August 2026.
 */

import {
  type PartyKey,
  QuickTake,
  Finding,
  Spotlight,
  CaseCard,
  RankList,
  Who,
  Tiles,
  PointList,
  Expand,
} from "@/components/ExpenseKit";

const FINDINGS = 5;
const msp = (path: string) => `/representatives/msps/${path}`;

const SIMPSON = {
  name: "Graham Simpson",
  href: msp("regions/central-scotland-and-lothians-west/graham-simpson"),
  p: "Reform UK" as PartyKey,
  place: "Regional MSP, lives in East Kilbride",
};
const STEVENSON = {
  name: "Collette Stevenson",
  href: msp("constituencies/east-kilbride"),
  p: "SNP" as PartyKey,
  place: "East Kilbride",
};
const GIBSON = {
  name: "Kenneth Gibson",
  href: msp("constituencies/cunninghame-north"),
  p: "SNP" as PartyKey,
  place: "Cunninghame North, lives in Kilbirnie",
};

/**
 * Commuter belt renters, 2024/25. Flat costs = rent, council tax, bills,
 * phone, insurance. Council tax for 2025/26 paid early is left out and noted.
 * Former MSPs have no profile page here, so they are not linked.
 */
const NEAR: { name: string; href?: string; p: PartyKey; seat: string; miles: number; cost: number; note?: string }[] = [
  { name: "Màiri McAllan", href: msp("constituencies/clydesdale"), p: "SNP", seat: "Clydesdale (Lanark)", miles: 30, cost: 2505, note: "Her flat claims stopped in July 2024." },
  { name: "Rachael Hamilton", href: msp("constituencies/ettrick-roxburgh-and-berwickshire"), p: "Conservative", seat: "Ettrick, Roxburgh and Berwickshire (Hawick)", miles: 40, cost: 19640 },
  { name: "Collette Stevenson", href: msp("constituencies/east-kilbride"), p: "SNP", seat: "East Kilbride", miles: 41, cost: 16588 },
  { name: "Jackson Carlaw", p: "Conservative", seat: "Eastwood (Newton Mearns)", miles: 47, cost: 13343 },
  { name: "Graeme Dey", p: "SNP", seat: "Angus South (Arbroath)", miles: 48, cost: 18800, note: "Plus £1,923 of next year's council tax, paid early in March 2025." },
  { name: "Elena Whitham", p: "SNP", seat: "Carrick, Cumnock and Doon Valley (Cumnock)", miles: 55, cost: 15742 },
  { name: "Willie Coffey", p: "SNP", seat: "Kilmarnock and Irvine Valley", miles: 56, cost: 18852 },
  { name: "Mairi Gougeon", p: "SNP", seat: "Angus North and Mearns (Montrose)", miles: 59, cost: 17074, note: "Plus £5,949 of next year's council tax, paid early in March 2025." },
  { name: "Kenneth Gibson", href: msp("constituencies/cunninghame-north"), p: "SNP", seat: "Cunninghame North (Kilbirnie)", miles: 60, cost: 23053 },
  { name: "Stuart McMillan", href: msp("constituencies/inverclyde"), p: "SNP", seat: "Greenock and Inverclyde", miles: 61, cost: 18815 },
  { name: "Ruth Maguire", p: "SNP", seat: "Cunninghame South (Irvine)", miles: 63, cost: 13545 },
  { name: "Siobhian Brown", href: msp("constituencies/ayr"), p: "SNP", seat: "Ayr", miles: 66, cost: 17587 },
];

export default function MspEdinburghFlatsCommuterBelt() {
  return (
    <Prose>
      <QuickTake
        items={[
          <>
            In 2024/25, taxpayers covered rented Edinburgh flats for <strong>36 MSPs</strong>, with
            rent, council tax and utility bills adding up to <strong>£623,696</strong>.
          </>,
          <>
            Holyrood only sits <strong>Tuesday to Thursday</strong> for around 36 weeks of the year,
            yet taxpayers cover those leases all year round.
          </>,
          <>
            Under the rules, if your home area is classed as <strong>more than 90 minutes</strong>{" "}
            from Holyrood you qualify for a flat, while anyone under 90 minutes gets hotel nights only.
          </>,
          <>
            <strong>East Kilbride</strong> is 50 miles away by Parliament&apos;s own measurement and
            sits on the flat list, while Glasgow city right next door doesn&apos;t.
          </>,
          <>
            <Link href={GIBSON.href}>Kenneth Gibson</Link>&apos;s flat claims landed on the annual
            limit <strong>to the exact penny</strong> two years running, with double council tax
            added on top.
          </>,
          <>
            Holyrood&apos;s own expenses office calculated that two hotel nights a week would come
            out <strong>£4,798 cheaper</strong> than the average rented flat.
          </>,
        ]}
      />

      <Spotlight
        person={SIMPSON}
        kicker="Edinburgh flat, 2024/25 · Conservative MSP at the time"
        amount="£22,244"
        headline="A flat in Edinburgh, for an MSP who lives in East Kilbride."
        lines={[
          { meta: "Rent", what: "Rental Expenditure", amount: "£13,500.00" },
          { meta: "Including £4,842 paid early for 2025/26", what: "Council Tax", amount: "£8,321.97" },
          { meta: "Bills", what: "Utilities and Telephone Costs", amount: "£421.74" },
        ]}
      >
        <p>
          On 11 November 2026 he told Parliament about &ldquo;the situation where I live, in East
          Kilbride&rdquo;, adding in the same speech: &ldquo;People like me are forced to use cars&rdquo;.
        </p>
        <p>
          He also claimed £4,085 for Edinburgh hotel stays that year, all of them between April and
          June 2024 while he was moving into the flat.
        </p>
      </Spotlight>

      {/* ------------------------------------------------------------ 1 */}
      <Finding n={1} of={FINDINGS} id="the-rule">
        The 90 minute rule that hands out the flats
      </Finding>
      <P>
        Every MSP&apos;s home postcode falls into one of three groups, and that group decides what
        they can bill for staying in Edinburgh. Crucially, it is based on where the MSP lives rather
        than the constituency they represent.
      </P>

      <Tiles
        items={[
          { value: "Group 1", label: "Edinburgh, West Lothian, Falkirk East and Linlithgow, and part of Midlothian. Nothing at all." },
          { value: "Group 2", label: "Under 90 minutes away: Glasgow city, Fife, Dundee, Stirling. Hotel nights only." },
          { value: "Group 3", label: "Over 90 minutes away. A whole flat, up to £22,400 a year in 2026/27.", hot: true },
        ]}
      />

      <P>
        That 90 minute cut off is measured from the centre of a seat or its nearest big station,
        not from an MSP&apos;s actual front door. That&apos;s where the whole thing falls apart.
      </P>
      <P>
        Glasgow&apos;s suburbs sit in <strong>Group 3</strong>, bringing in places like East
        Kilbride, Newton Mearns, Clydebank and Dumbarton, while Glasgow city right next door sits
        in Group 2. So an MSP in Newton Mearns can rent a flat on expenses, while a colleague a few
        miles away in Glasgow Southside gets hotel nights only.
      </P>

      {/* ------------------------------------------------------------ 2 */}
      <Finding n={2} of={FINDINGS} id="east-kilbride">
        East Kilbride: 50 miles, two MSPs, two flats
      </Finding>
      <P>
        Holyrood&apos;s expense rules are drawn up by the small group of MSPs who run Parliament,
        and the full chamber votes them through. In September 2026, their own staff handed them{" "}
        <a href="https://www.parliament.scot/-/media/files/spcb/spcb-papers/spcb-papers-2026/10-september/spcb-2026-paper-60.pdf">a report on the flat rules</a>{" "}
        that laid out the problem in black and white. It listed <strong>East Kilbride at 50 miles</strong>{" "}
        from Holyrood and Scone at 47 miles, yet both are on the flat list.
      </P>
      <P>
        In 2024/25, two MSPs living in East Kilbride had taxpayers rent them Edinburgh flats:{" "}
        <Link href={SIMPSON.href}>Graham Simpson</Link> above, and East Kilbride MSP{" "}
        <Link href={STEVENSON.href}>Collette Stevenson</Link>. Between them, those two flats cost{" "}
        <strong>£38,832</strong>.
      </P>

      <CaseCard kicker="Edinburgh flat, 2024/25" figure="£16,588" people={[STEVENSON]}>
        <p>
          Collette Stevenson represents East Kilbride and lives there too, with Holyrood magazine
          noting in October 2026 that she has lived in the town her whole life.
        </p>
        <p>
          Even so, taxpayers covered her Edinburgh flat to the tune of £11,837 in rent, £3,442 in
          council tax and £1,310 in utility bills.
        </p>
      </CaseCard>

      <P>
        Thousands of commuters travel between Lanarkshire and Edinburgh for work every week and pay
        every penny themselves, without anyone putting them up in a rented flat.
      </P>
      <P>
        So what did Holyrood&apos;s staff suggest? Not taking a single flat off the list. Their
        report looked at Green MSP <Link href={msp("regions/mid-scotland-and-fife/mark-ruskell")}>Mark Ruskell</Link>,
        who lives in the north of the Stirling seat, around two hours from Holyrood. Because his
        area only gets hotel nights, staff suggested moving it up into the flat group.
      </P>
      <P>
        So the fix for a rule handing out too many commuter belt flats was to hand out one more. If
        an MSP has a late evening vote, a hotel room is already there. On any other night they can
        drive home like everyone else.
      </P>

      {/* ------------------------------------------------------------ 3 */}
      <Finding n={3} of={FINDINGS} id="commuter-belt">
        The commuter belt flats
      </Finding>
      <P>
        Every MSP below had an Edinburgh flat paid for on expenses in 2024/25 while representing a
        seat within roughly 66 miles of Holyrood. The distances are straight line figures from each
        constituency&apos;s main town, so road journeys are longer (Holyrood&apos;s own paper puts
        East Kilbride at 50 miles).
      </P>

      <RankList
        rows={NEAR.map((r) => ({
          key: r.name,
          who: <Who face name={r.name} href={r.href} p={r.p} note={r.seat} />,
          side: `${r.miles} miles`,
          value: r.cost,
          label: `£${r.cost.toLocaleString("en-GB")}`,
          detail: r.note,
        }))}
      />

      <P>
        The islands are obviously a different matter altogether. Nobody sensible begrudges an MSP
        from Shetland, 300 miles away, having a base in Edinburgh, which is precisely why flats in
        the central commuter belt stand out so sharply.
      </P>

      {/* ------------------------------------------------------------ 4 */}
      <Finding n={4} of={FINDINGS} id="the-limit">
        The limit that isn&apos;t a limit
      </Finding>
      <P>
        Every MSP&apos;s Edinburgh flat is supposed to sit under a strict annual cap, which was{" "}
        <strong>£20,700</strong> in 2024/25. The catch is a loophole MSPs built into their own
        rules.
      </P>
      <P>
        When Holyrood let councils double council tax on second homes in 2024, Edinburgh took them
        up on it and the tax on MSPs&apos; flats doubled too. Under Holyrood&apos;s rules, though,
        that extra levy doesn&apos;t count towards the cap, so taxpayers just pay it on top.
      </P>
      <P>
        As we&apos;ve already reported,{" "}
        <Link href="/blog/msp-expenses-scotland-investigation#double-council-tax">
          the council tax billed by MSPs jumped from £72,822 to £161,374
        </Link>{" "}
        in a single year. Even once you strip out £16,442 of next year&apos;s tax paid early in
        March, the bill still nearly doubled.
      </P>
      <P>
        And it&apos;s about to jump again. From 1 January 2027,{" "}
        <a href="https://www.edinburgh.gov.uk/council-tax/second-home-council-tax">
          City of Edinburgh Council
        </a>{" "}
        lifts its second home premium from 100% to <strong>300%</strong>, or four times the normal
        rate. The MSPs who run Parliament asked the council to let MSPs off, and in August 2026{" "}
        <a href="https://www.holyrood.com/news/view,edinburgh-councillors-reject-msps-calls-for-exemption-from-council-tax-premium">
          councillors said no
        </a>
        . Because the rules keep that extra levy outside the cap, taxpayers will pick up the higher
        bill too.
      </P>

      <CaseCard kicker="Kilbirnie to Holyrood, 2024/25" figure="£23,053" people={[GIBSON]}>
        <p>
          His own website says he lives in Kilbirnie in Ayrshire, while the rent on his Edinburgh
          flat is £1,550 a month.
        </p>
        <p>
          In 2023/24 his flat claims came to <strong>£19,700.00</strong>, hitting the cap to the
          exact penny. Then in 2024/25 his rent claims stopped in February at an odd{" "}
          <strong>£508.27</strong>. Add his £3,141.73 of council tax and the total landed on{" "}
          <strong>£20,700.00</strong>, the cap to the penny once again, with the extra £2,352.50 of
          council tax billed on top.
        </p>
        <p>
          <strong>Two years running, his claims stopped on the exact penny of the annual limit.</strong>
        </p>
        <p>
          He sat as an SNP MSP then, and since May 2026 he has been Presiding Officer, chairing
          debates at Holyrood.
        </p>
      </CaseCard>

      {/* ------------------------------------------------------------ 5 */}
      <Finding n={5} of={FINDINGS} id="hotels-vs-flats">
        Parliament&apos;s own sums say hotels can be cheaper
      </Finding>
      <P>
        In September 2025, Holyrood&apos;s own expenses office compared hotels against rented
        flats. An average hotel stay, including dinner, bed and breakfast, cost £165 a night in
        2024/25.
      </P>

      <Tiles
        items={[
          { value: "£16,678", label: "Average yearly cost of an MSP's Edinburgh flat, 2024/25", hot: true },
          { value: "£11,880", label: "Two hotel nights a week, 36 weeks. £4,798 cheaper." },
          { value: "£17,820", label: "Three hotel nights a week. £1,142 dearer." },
        ]}
      />

      <P>
        So whether a flat actually saves money comes down to one simple figure: how many nights an
        MSP sleeps in it. Conveniently, that is the one figure nobody publishes.
      </P>
      <P>
        In 2024/25 the chamber held votes on <strong>83 days</strong>, every single one of them on a
        Tuesday, Wednesday or Thursday, with Mondays and Fridays kept free for constituency work.
      </P>
      <P>
        When Holyrood&apos;s staff checked in September 2025, <strong>37</strong> of the 62 MSPs
        allowed a flat had one (the 2024/25 files show 36 claiming rent). Even so, staff backed
        keeping the flats, pointing to rising hotel costs and MSPs saying a flat is handier.
      </P>

      <PointList
        items={[
          {
            key: "nights",
            title: "How many nights did each MSP use the flat?",
            children: <>Nobody publishes occupancy figures, so there is no way for the public to check whether a flat was actually cheaper than hotels.</>,
          },
          {
            key: "suburbs",
            title: "Why are Glasgow's suburbs in the flat group, but not Glasgow?",
            children: <>Because the 90 minute rule measures from the centre of a constituency rather than from where an MSP actually lives.</>,
          },
          {
            key: "check",
            title: "Does anyone compare the flat with hotels, MSP by MSP?",
            children: <>No. Entitlement is handed out automatically by postcode group, with no individual value for money test.</>,
          },
        ]}
      />

      <Expand summary="How we worked this out">
        <div className="space-y-3 text-[16px] leading-[1.6] text-[var(--ink-2)]">
          <p>
            Flat costs come from Holyrood&apos;s 2024/25 expense files, adding up rent, council
            tax, bills, phone, insurance, factoring and removal costs (with no deposits that year).
            Across the 36 MSPs claiming rent, flats came to £623,696, including £454,525 in rent.
            Hotels and meals are left out.
          </p>
          <p>
            Four MSPs paid some 2025/26 council tax early in March 2025. Those lines sit inside the
            2024/25 files, so they are in the £623,696 and £161,374 totals, though we strip them
            out and note them separately in the commuter belt list.
          </p>
          <p>
            The groups come from the MSP expenses rules, and the East Kilbride and Scone miles come
            from Paper 60 (10 September 2026), written by staff for the MSPs who run Parliament.
            The hotel and flat sums come from Holyrood&apos;s September 2025 review, and the 83
            voting days come from chamber vote records.
          </p>
          <p>
            Yearly flat limits come from Holyrood&apos;s archived rates pages:{" "}
            <a href="https://web.archive.org/web/20231203133949/https://www.parliament.scot/msps/members-expenses/allowances-rates">
              £19,700 in 2023/24
            </a>{" "}
            and{" "}
            <a href="https://web.archive.org/web/20240613224955/https://www.parliament.scot/msps/members-expenses/allowances-rates">
              £20,700 in 2024/25
            </a>
            . Paragraph 2.1.5 of the expenses rules puts double council tax outside the cap. Those
            rules are drafted by the MSPs who run Parliament and agreed by the full chamber (Paper
            60, paragraph 11). The 300% premium comes from the council&apos;s site and Holyrood
            magazine (27 August 2026).
          </p>
          <p>
            Graham Simpson&apos;s quotes come from Holyrood&apos;s Official Report of 11 November
            2026. Collette Stevenson&apos;s home town is from Holyrood magazine and Kenneth
            Gibson&apos;s is from his own website. Because home addresses are private, other miles
            run from each seat&apos;s main town.
          </p>
        </div>
      </Expand>

      <Aside title="More on MSP expenses">
        <p>
          See the full{" "}
          <Link href="/blog/msp-expenses-scotland-investigation">MSP expenses investigation</Link>,
          or how{" "}
          <Link href="/blog/scottish-mps-london-homes-152-sitting-days">
            Scottish MPs billed for London homes for 152 sitting days
          </Link>
          .
        </p>
      </Aside>

      <PostCTA
        title="Search every MSP receipt"
        body="Look up any MSP's Edinburgh flat, hotels and bills, line by line."
        href="/mp-expenses-scotland/search?who=msp"
        cta="Search MSP receipts"
      />
    </Prose>
  );
}
