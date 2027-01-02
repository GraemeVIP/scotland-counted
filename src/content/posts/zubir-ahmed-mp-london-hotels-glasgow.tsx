import type { ReactNode } from "react";
import Link from "@/components/IntentLink";
import { Prose, P, Aside, PostCTA } from "@/components/Prose";

/* IPSA 2024/25 to 2026/27, checked 29 December 2026. For the full year
 * comparison, match 2025/26 annual totals to positive Accommodation / Rent
 * payments by parliamentary ID. Staff Travel is a separate annual category.
 * Claim descriptions omit reference codes. */
import {
  type PartyKey,
  PARTY,
  gbp,
  Who,
  QuickTake,
  Finding as KitFinding,
  ChartFrame,
  RankList,
  Receipt,
  Tiles,
  PointList,
  Expand,
  Spotlight,
} from "@/components/ExpenseKit";

const mp = (slug: string) => `/representatives/mps/${slug}#donations-and-interests`;

const AHMED = {
  name: "Dr Zubir Ahmed",
  href: mp("glasgow-south-west"),
  p: "Labour" as PartyKey,
  place: "Glasgow South West",
};

const FINDINGS = 4;

function Finding({ n, id, children }: { n: number; id: string; children: ReactNode }) {
  return (
    <KitFinding n={n} of={FINDINGS} id={id}>
      {children}
    </KitFinding>
  );
}

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

/** All 25 of Dr Zubir Ahmed's London hotel and flat block booking claims (2024/25 to 2026/27). */
const ALL_STAYS: { date: string; year: string; paid: number; ipsa: string }[] = [
  { date: "7 Jul 2024", year: "2024/25", paid: 2388.0, ipsa: "accommodation hire for parliament" },
  { date: "1 Sep 2024", year: "2024/25", paid: 1353.0, ipsa: "Accommodation hire for parliament" },
  { date: "1 Oct 2024", year: "2024/25", paid: 2823.0, ipsa: "accomodation hire to attend parliament" },
  { date: "7 Nov 2024", year: "2024/25", paid: 2465.0, ipsa: "accommodation hire to attend parliament" },
  { date: "30 Nov 2024", year: "2024/25", paid: 2280.0, ipsa: "accommodation hire to attend parliament" },
  { date: "3 Jan 2025", year: "2024/25", paid: 2415.0, ipsa: "ACCOMMODATION HIRE FOR ATTENDANCE AT PARLIAMENT" },
  { date: "1 Feb 2025", year: "2024/25", paid: 2725.0, ipsa: "accommodation hire for parliament attendance" },
  { date: "1 Mar 2025", year: "2024/25", paid: 2845.7, ipsa: "accommodation hire for parliament" },
  { date: "1 Mar 2025", year: "2025/26", paid: 91.8, ipsa: "accommodation hire for parliament" },
  { date: "27 Mar 2025", year: "2025/26", paid: 3230.0, ipsa: "airbnb block booking for 29 nights" },
  { date: "29 Apr 2025", year: "2025/26", paid: 3490.0, ipsa: "Accommodation london 30 night block booking" },
  { date: "30 Apr 2025", year: "2025/26", paid: 184.8, ipsa: "hotel stay while in parliament 30 April" },
  { date: "27 May 2025", year: "2025/26", paid: 3615.0, ipsa: "Accommodation london 25 night block booking" },
  { date: "21 Jun 2025", year: "2025/26", paid: 4840.0, ipsa: "Accommodation london 28 night block booking" },
  { date: "20 Jul 2025", year: "2025/26", paid: 1113.0, ipsa: "block booked london accommodation" },
  { date: "1 Sep 2025", year: "2025/26", paid: 1124.26, ipsa: "MP Accommodation - Block Booking of flat, charging for 10 nights" },
  { date: "1 Oct 2025", year: "2025/26", paid: 3537.98, ipsa: "MP Accommodation - Block Booking of flat" },
  { date: "1 Nov 2025", year: "2025/26", paid: 2794.56, ipsa: "MP Accommodation - Block Booking of flat" },
  { date: "1 Dec 2025", year: "2025/26", paid: 3315.5, ipsa: "Mp Accommodation - Block Booking of flat" },
  { date: "1 Jan 2026", year: "2025/26", paid: 3270.06, ipsa: "MP Accommodation - Block Booking of flat" },
  { date: "1 Feb 2026", year: "2025/26", paid: 3323.61, ipsa: "MP Accommodation - Block Booking of flat" },
  { date: "1 Mar 2026", year: "2025/26", paid: 3428.01, ipsa: "MP Accommodation - Block Booking of flat" },
  { date: "2 Apr 2026", year: "2026/27", paid: 3462.0, ipsa: "block accommodation for westminster" },
  { date: "15 Apr 2026", year: "2026/27", paid: 3774.93, ipsa: "Block Flat booking" },
  { date: "15 Apr 2026", year: "2026/27", paid: 3628.61, ipsa: "june block booking flat" },
];

/** Every Scottish MP on the same £46,380 London accommodation budget in 2025/26 (IPSA). */
const SCOTLAND_SAME_BUDGET: {
  name: string;
  seat: string;
  href: string;
  p: PartyKey;
  side: string;
  value: number;
  note?: string;
}[] = [
  {
    name: "John Grady",
    seat: "Glasgow East",
    href: mp("glasgow-east"),
    p: "Labour",
    side: "Rented flat",
    value: 45573.34,
  },
  {
    name: "Graeme Downie",
    seat: "Dunfermline and Dollar",
    href: mp("dunfermline-and-dollar"),
    p: "Labour",
    side: "Rented flat",
    value: 43804.53,
  },
  {
    name: "Kirsty Blackman",
    seat: "Aberdeen North",
    href: mp("aberdeen-north"),
    p: "SNP",
    side: "Rented flat",
    value: 41834.77,
  },
  {
    name: "Kirsty McNeill",
    seat: "Midlothian",
    href: mp("midlothian"),
    p: "Labour",
    side: "Rented flat",
    value: 41677.87,
  },
  {
    name: "Dr Zubir Ahmed",
    seat: "Glasgow South West",
    href: mp("glasgow-south-west"),
    p: "Labour",
    side: "Monthly blocks",
    value: 37358.58,
    note: "Right in the middle: four spent more and four spent less.",
  },
  {
    name: "Stephen Gethins",
    seat: "Arbroath and Broughty Ferry",
    href: mp("arbroath-and-broughty-ferry"),
    p: "SNP",
    side: "Rented flat",
    value: 36642.6,
  },
  {
    name: "Chris Kane",
    seat: "Stirling and Strathallan",
    href: mp("stirling-and-strathallan"),
    p: "Labour",
    side: "Rented flat",
    value: 34493.26,
  },
  {
    name: "Stephen Flynn",
    seat: "Aberdeen South",
    href: mp("aberdeen-south"),
    p: "SNP",
    side: "Rented flat",
    value: 33867.58,
  },
  {
    name: "Blair McDougall",
    seat: "East Renfrewshire",
    href: mp("east-renfrewshire"),
    p: "Labour",
    side: "Rented flat",
    value: 30800.84,
  },
];

/** Staff travel totals across Glasgow's six MPs in 2025/26 (IPSA). */
const GLASGOW_STAFF_TRAVEL: {
  name: string;
  seat: string;
  href: string;
  p: PartyKey;
  nights: number;
  value: number;
  note?: string;
}[] = [
  {
    name: "Dr Zubir Ahmed",
    seat: "Glasgow South West",
    href: mp("glasgow-south-west"),
    p: "Labour",
    nights: 69,
    value: 25897.36,
    note: "Second highest in the UK. Almost three times the average for the other five Glasgow MPs.",
  },
  {
    name: "Martin Rhodes",
    seat: "Glasgow North",
    href: mp("glasgow-north"),
    p: "Labour",
    nights: 48,
    value: 17233.27,
  },
  {
    name: "Gordon McKee",
    seat: "Glasgow South",
    href: mp("glasgow-south"),
    p: "Labour",
    nights: 23,
    value: 15069.0,
  },
  {
    name: "Patricia Ferguson",
    seat: "Glasgow West",
    href: mp("glasgow-west"),
    p: "Labour",
    nights: 8,
    value: 5728.45,
  },
  {
    name: "Maureen Burke",
    seat: "Glasgow North East",
    href: mp("glasgow-north-east"),
    p: "Labour",
    nights: 23,
    value: 5692.11,
  },
  {
    name: "John Grady",
    seat: "Glasgow East",
    href: mp("glasgow-east"),
    p: "Labour",
    nights: 0,
    value: 2295.85,
  },
];

export default function ZubirAhmedMpLondonHotelsGlasgow() {
  return (
    <Prose>
      <QuickTake
        title="What we found"
        items={[
          <>
            IPSA logged <strong>£67,519</strong> under London hotels for Glasgow South West MP{" "}
            <Link href={AHMED.href}>Dr Zubir Ahmed</Link> across 25 claims between July 2024 and
            April 2026.
          </>,
          <>
            Dr Ahmed told The Bell that those were flats booked by the month through Airbnb, which
            IPSA files under London hotels rather than rent.
          </>,
          <>
            In 2025/26, his full London bill came to <strong>£37,359</strong>, compared with an
            average of <strong>£36,859</strong> including bills across the 56 UK MPs who rented
            flats on the same budget.
          </>,
          <>
            In a separate IPSA category, his office spent <strong>£25,897</strong> on staff travel
            in 2025/26, which was the second highest bill in the UK.
          </>,
        ]}
      />

      <Finding n={1} id="the-bills">
        What Dr Ahmed told The Bell about the £67,519
      </Finding>
      <P>
        When we first ran this story, we only looked at claims sitting inside IPSA&apos;s London
        hotel figures. That meant leaving out the rent other MPs paid for their flats.
      </P>
      <P>
        Dr Ahmed told{" "}
        <a href="https://www.glasgowbell.co.uk/highest-mp-hotel-expenses-zubir-ahmed-glasgow/">The Bell</a>{" "}
        that he booked flats through Airbnb in monthly blocks. Under IPSA&apos;s rules, short lets
        go under <strong>London hotels</strong>, while a normal lease goes under rent.
      </P>
      <P>
        To make it a fair test, we went back and checked full London housing costs for 2025/26,
        counting rent, council tax and bills together. Across the 56 UK MPs who rented on the same
        £46,380 budget, the average was <strong>£36,859</strong>. Dr Ahmed&apos;s{" "}
        <strong>£37,359</strong> was £499 above that.
      </P>
      <P>
        Among the nine Scottish MPs on that exact same budget, he sits dead in the middle: four
        spent more than he did and four spent less.
      </P>

      <ChartFrame
        kicker="IPSA · 2025/26 · Scottish MPs on the same £46,380 budget"
        title="How his London bill compares with MPs who rented"
        caption="Full 2025/26 London stay costs, including rent, council tax and bills. Excludes staff travel."
      >
        <RankList
          max={SCOTLAND_SAME_BUDGET[0].value}
          rows={SCOTLAND_SAME_BUDGET.map((r) => ({
            key: r.name,
            who: <Who face name={r.name} href={r.href} p={r.p} note={r.seat} />,
            side: r.side,
            value: r.value,
            label: gbp(r.value, false),
            colour: PARTY[r.p].colour,
            detail: r.note,
            highlight: r.name === "Dr Zubir Ahmed",
          }))}
        />
      </ChartFrame>

      <Spotlight
        person={AHMED}
        kicker="July 2024 to April 2026 · 25 claims"
        amount="£67,519"
        headline="25 claims for London flats and hotels"
        lines={[
          { meta: "21 Jun 2025 · 28 nights", what: "Accommodation london 28 night block booking", amount: "£4,840.00" },
          { meta: "30 Apr 2025 · one night", what: "hotel stay while in parliament 30 April", amount: "£184.80" },
          { meta: "27 Mar 2025 · 29 nights", what: "airbnb block booking for 29 nights", amount: "£3,230.00" },
        ]}
      >
        <p>
          His largest single claim worked out at <strong>£172.86 a night</strong> over four weeks.
        </p>
      </Spotlight>

      <Tiles
        items={[
          { value: "£19,295", label: "2024/25 · 8 claims" },
          { value: "£37,359", label: "2025/26 · 14 claims", hot: true },
          { value: "£10,866", label: "2026/27 · 3 claims dated April 2026" },
        ]}
      />

      <Expand summary="Show all 25 London hotel and flat claims">
        <ul className="divide-y divide-[var(--rule)]">
          {ALL_STAYS.map((s, i) => (
            <li key={`${s.date}-${i}`} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 py-3">
              <div className="min-w-0">
                <p className="ui text-[15.5px] font-[660] text-[var(--ink)]">
                  {s.date} · {s.year}
                </p>
                <p className="ui mt-0.5 text-[15px] leading-[1.4] text-[var(--muted)]">&ldquo;{s.ipsa}&rdquo;</p>
              </div>
              <div className="text-right">
                <p className="figure-num tnum text-[19px] leading-none text-[var(--ink)]">{gbp(s.paid)}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="ui mt-3 text-[15px] text-[var(--muted)]">
          Dates are as listed by IPSA. One claim dated 15 April 2026 covers a flat in June.
        </p>
      </Expand>

      <Aside title="What IPSA paid">
        <p>
          IPSA paid all 25 London claims in full, and its records show no repayments on any of
          them. Across 2025/26, Dr Ahmed finished £9,021 under his London budget.
        </p>
      </Aside>

      <Finding n={2} id="sitting-days">
        What the 295 nights actually show
      </Finding>
      <P>
        The 14 claims for 2025/26 covered <strong>295 nights</strong>, while the Commons sat on
        152 days that year. That doesn&apos;t mean he slept in London every night, though. A flat
        booked by the month costs the same whether an MP goes home at the weekend or not, and
        IPSA&apos;s records don&apos;t show how many nights Dr Ahmed was actually there.
      </P>

      <Finding n={3} id="staff-travel">
        £25,897 on staff travel in 2025/26
      </Finding>
      <P>
        We also checked staff travel in{" "}
        <a href="https://www.theipsa.org.uk/mp-staffing-business-costs/annual-publications">IPSA&apos;s 2025/26 files</a>,
        where Dr Ahmed&apos;s office spent <strong>£25,897</strong>. That was the second highest
        total in the UK behind{" "}
        <Link href="/blog/graeme-downie-mp-dinner-expenses-dunfermline">Graeme Downie</Link> at
        £31,098, while Dr Ahmed&apos;s own travel came to £8,770.
      </P>
      <P>
        By comparison, the other five Glasgow MPs averaged <strong>£9,204</strong> on staff travel,
        though again IPSA paid every claim under its rules.
      </P>

      <ChartFrame
        kicker="IPSA · 2025/26 · Glasgow MPs"
        title="Staff travel bills for Glasgow's six MPs"
        caption="IPSA staff travel totals for 2025/26. Excludes each MP's own travel."
      >
        <RankList
          max={GLASGOW_STAFF_TRAVEL[0].value}
          rows={GLASGOW_STAFF_TRAVEL.map((r, i) => ({
            key: r.name,
            who: <Who face name={r.name} href={r.href} p={r.p} note={r.seat} />,
            side: `${r.nights} hotel nights`,
            value: r.value,
            label: gbp(r.value, false),
            colour: PARTY[r.p].colour,
            detail: r.note,
            highlight: i === 0,
          }))}
        />
      </ChartFrame>

      <Receipt
        heading="Dr Ahmed’s staff travel in 2025/26"
        lines={[
          { what: "Flights", amount: "£10,767.74" },
          { what: "London hotels, 28 nights", amount: "£6,116.91" },
          { what: "Hotels elsewhere in the UK, 41 nights", amount: "£4,352.30" },
          { what: "Rail", amount: "£2,485.41" },
          { what: "Taxis", amount: "£857.00" },
          { what: "Food, mileage, parking and other travel", amount: "£1,318.00" },
        ]}
        total={{ label: "Staff travel", amount: "£25,897.36" }}
        footer="IPSA gives yearly totals for the whole team. It does not list each trip or who went."
      />

      <Finding n={4} id="other-claims">
        £34,709 to run his Glasgow office in 2025/26
      </Finding>
      <P>
        Dr Ahmed also had the highest office running costs of Glasgow&apos;s six MPs, largely
        because his office rent came to £18,000 against an average of £11,445 for the other five.
        Take rent out of the picture and his remaining office costs were only{" "}
        <strong>£70 more</strong> than their average.
      </P>

      <Receipt
        heading="Office claims across two years · 2024/25 and 2025/26"
        lines={[
          { meta: "28 Jan 2025 · Office refurb", what: "Office improvement costs", amount: "£8,550.00" },
          { meta: "6 Mar 2025 · Office refurb", what: "Office refurb", amount: "£3,493.00" },
          { meta: "28 Jan 2025 · Furniture", what: "Office desks and chairs", amount: "£2,253.60" },
          { meta: "10 Oct 2025 · Office signage", what: "Window Graphics", amount: "£1,164.00" },
          { meta: "1 Jul 2025 + 31 Mar 2026 · Two in 9 months", what: "Two full TV licences (TVLICENSING.CO.UK + CO-OP)", amount: "£349.00" },
        ]}
        total={{ label: "Total for these items", amount: "£15,809.60" }}
        footer="The two TV licence claims were £174.50 each."
      />

      <P>
        Outside expenses, he also declared a <strong>£30,000</strong> donation from Francesca
        Sainsbury Perrin on the Register of Interests.
      </P>

      <PointList
        items={[
          {
            key: "shuttle",
            title: (
              <Link href="/blog/scottish-mps-london-homes-152-sitting-days">
                £2.91 million to shuttle Scottish MPs to London for 152 sitting days
              </Link>
            ),
            children: <>Shows every Scottish MP&apos;s London bill side by side.</>,
          },
          {
            key: "worst",
            title: (
              <Link href="/blog/worst-scottish-mp-expenses">Standout Scottish MP expense claims</Link>
            ),
            children: <>Puts the biggest and most unusual claims in Scotland on one page.</>,
          },
          {
            key: "kilmarnock",
            title: (
              <Link href="/blog/kilmarnock-mp-23437-electricity-bill">
                £23,437 energy bill in two claims on one day
              </Link>
            ),
            children: <>For Kilmarnock MP Lillian Jones, the biggest of any UK MP since 2022.</>,
          },
        ]}
      />

      <PostCTA
        title="Check every receipt your MP claimed"
        body="Put your Glasgow or Scottish postcode into our free Receipt Finder to look through every IPSA claim since 2022, in plain English."
        href="/mp-expenses-scotland/search"
        cta="Open the Receipt Finder"
      />
    </Prose>
  );
}
