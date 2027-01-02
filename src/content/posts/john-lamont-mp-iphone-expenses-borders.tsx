import type { ReactNode } from "react";
import Link from "@/components/IntentLink";
import { Prose, P, Aside, PostCTA } from "@/components/Prose";

/*
 * Written in Graeme's voice (graeme-writing skill). Every expense figure comes
 * directly from IPSA's published claim files for 2022/23 to 2026/27 (checked
 * 22 November 2026 across all 650 UK MPs, over 350,000 rows) and IPSA's
 * 2025/26 total spend file. Quoted descriptions are IPSA's exact wording.
 * iPhone counts: every line whose description names an iPhone. Many phone
 * bills only name a shop (APPLE.COM/UK, Currys), so real totals are higher.
 * Receipt Finder total: our search tool's default view (2022/23 to 2026/27,
 * leaving out lumped yearly totals and staff travel).
 * Votes: Commons Divisions 2253 (3 February 2026) and 2265 (23 February 2026).
 * Front bench post: UK Parliament Members API (mpLondonRecord.json).
 */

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
  CaseCard,
  Tiles,
  PointList,
  Expand,
  Spotlight,
} from "@/components/ExpenseKit";

const mp = (slug: string) => `/representatives/mps/${slug}#donations-and-interests`;

const LAMONT = {
  name: "John Lamont",
  href: mp("berwickshire-roxburgh-and-selkirk"),
  p: "Conservative" as PartyKey,
  place: "Berwickshire, Roxburgh and Selkirk",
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

/** Dearest single iPhone bills where IPSA's line names an iPhone (one handset). */
const UK_IPHONES: {
  name: string;
  p: PartyKey;
  seat: string;
  href?: string;
  date: string;
  detail: string;
  value: number;
}[] = [
  {
    name: "Andrew Western",
    p: "Labour",
    seat: "Stretford & Urmston",
    date: "30 Mar 2026",
    detail: "“Iphone 17”",
    value: 2101.95,
  },
  {
    name: "Barry Gardiner",
    p: "Labour",
    seat: "Brent West",
    date: "2 Dec 2025",
    detail: "“New iPhone 17 Pro”",
    value: 1499,
  },
  {
    name: "Marcus Fysh",
    p: "Conservative",
    seat: "Yeovil (until 2024)",
    date: "13 Jan 2024",
    detail: "“Apple iPhone & cable per invoice”",
    value: 1468,
  },
];

/** Most spent on adverts, all MPs, 2022/23 to 2026/27. */
const UK_ADVERTS: {
  name: string;
  p: PartyKey;
  seat: string;
  href?: string;
  value: number;
}[] = [
  {
    name: "John Lamont",
    p: "Conservative",
    seat: "Berwickshire, Roxburgh & Selkirk",
    href: mp("berwickshire-roxburgh-and-selkirk"),
    value: 49567.9,
  },
  { name: "Ellie Chowns", p: "Greens", seat: "North Herefordshire", value: 27532.48 },
  { name: "Alan Mak", p: "Conservative", seat: "Havant", value: 27024.4 },
  { name: "David Pinto-Duschinsky", p: "Labour", seat: "Hendon", value: 24676.24 },
  {
    name: "David Mundell",
    p: "Conservative",
    seat: "Dumfriesshire, Clydesdale & Tweeddale",
    href: mp("dumfriesshire-clydesdale-and-tweeddale"),
    value: 22437.33,
  },
];

/* ------------------------------------------------------------------ */
/* The article                                                         */
/* ------------------------------------------------------------------ */

export default function JohnLamontMpIphoneExpensesBorders() {
  return (
    <Prose>
      <QuickTake
        items={[
          <>
            Borders MP <Link href={LAMONT.href}>John Lamont</Link> claimed{" "}
            <strong>two iPhones</strong> in under three years, costing taxpayers{" "}
            <strong>£1,098</strong> in 2022 and <strong>£1,248</strong> in 2025.
          </>,
          <>
            Eight months after getting that second iPhone, he voted <strong>twice</strong> to keep
            the two child limit on poorer families.
          </>,
          <>
            Over five years he has spent <strong>£49,568 on ads</strong>, putting him top of all
            650 UK MPs and nearly twice as high as second place.
          </>,
          <>
            He also paid a PR firm <strong>£35,792</strong> straight out of his staff budget.
          </>,
        ]}
      />

      <Spotlight
        person={LAMONT}
        kicker="12 June 2025 · His second iPhone on expenses"
        amount="£1,248"
        headline="Two iPhones in under three years, paid by you."
        lines={[
          {
            meta: "9 August 2022 · Office Costs · Mobile phone kit",
            what: "iPhone purchase - John Lamont",
            amount: "£1,098.00",
          },
          {
            meta: "12 June 2025 · Office Costs · Mobile phone kit",
            what: "Iphone and protection case",
            amount: "£1,248.00",
          },
        ]}
      >
        <p>
          That comes to <strong>£2,346</strong> on two handsets while other Scottish MPs bought
          refurbished phones for under £600, with £0 paid back.
        </p>
      </Spotlight>

      <Spotlight
        person={LAMONT}
        kicker="2022/23 to 2026/27 · Adverts and contact cards"
        amount="£49,568"
        headline="The UK's biggest MP ad spender, nearly twice second place."
        lines={[
          { meta: "1 July 2025", what: "Hawick Paper - surgery advert (6 months)", amount: "£1,224.00" },
          { meta: "17 July 2025", what: "Kelso Life - surgery advert (9 months)", amount: "£1,382.40" },
        ]}
      >
        <p>
          That covers 201 separate ad bills in five years, keeping his name in local papers at your
          expense.
        </p>
      </Spotlight>

      {/* ------------------------------------------------------------ 1 */}
      <Finding n={1} id="the-phones">
        Two £1,000+ iPhones, while his peers bought cheaper
      </Finding>
      <P>
        Most people hold onto a phone until the screen smashes or the battery gives up, but Borders
        Conservative MP <Link href={LAMONT.href}>John Lamont</Link> upgraded a bit quicker than
        that.
      </P>
      <P>
        A claim dated 9 August 2022 put £1,098 on expenses for &ldquo;iPhone purchase - John
        Lamont&rdquo;, and less than three years later taxpayers bought him another handset with a
        case for £1,248. Alongside those sat a £39.90 microphone and £17 to £30 a month for his
        office phone plan.
      </P>

      <Tiles
        items={[
          { value: "£1,098", label: "iPhone one, August 2022" },
          { value: "£1,248", label: "iPhone two and case, June 2025" },
          { value: "£2,346", label: "two phones in under three years", hot: true },
        ]}
      />

      <P>
        Plenty of other Scottish MPs managed for far less. His Conservative neighbour{" "}
        <Link href={mp("dumfriesshire-clydesdale-and-tweeddale")}>David Mundell</Link> paid £426
        for a Samsung, while <Link href={mp("na-h-eileanan-an-iar")}>Torcuil Crichton</Link> (£596
        at Back Market) and <Link href={mp("rutherglen")}>Michael Shanks</Link> (£570 at Music
        Magpie) both went for used phones.
      </P>
      <P>
        Across all 57 sitting Scottish MPs, only one other has a claim naming a phone above £1,000,
        and that was <Link href={mp("glasgow-north-east")}>Maureen Burke</Link>, once, at £1,199.
      </P>

      <Expand summary="See the proof: both iPhone lines, word for word">
        <Receipt
          person={LAMONT}
          heading="IPSA records · Office Costs · His iPhone bills"
          lines={[
            {
              meta: "9 August 2022 · 2022/23 · Mobile telephone - equipment purchase · Claim 60141404-1",
              what: "iPhone purchase - John Lamont",
              amount: "£1,098.00",
            },
            {
              meta: "12 June 2025 · 2025/26 · Mobile telephone - equipment purchase · Claim 60308213-2",
              what: "Iphone and protection case",
              amount: "£1,248.00",
            },
            {
              meta: "2 March 2025 · 2024/25 · Equipment - purchase · Claim 60285397-4",
              what: "Mic for iphone recording",
              amount: "£39.90",
            },
          ]}
          total={{ label: "Two iPhones · £0 repaid", amount: "£2,346.00" }}
          footer="Wording as printed by IPSA. The mic line is not counted in the total."
        />
      </Expand>

      {/* ------------------------------------------------------------ 2 */}
      <Finding n={2} id="uk-iphones">
        One of just three MPs in the UK to claim two £1,000+ iPhones
      </Finding>
      <P>
        At least <strong>23 MPs</strong> named an iPhone directly on expenses since 2022, and the
        real number will be higher because plenty of claims only list a shop name like Apple or
        Currys.
      </P>
      <P>
        Even so, only <strong>three MPs out of 650</strong> put through two iPhones costing more
        than £1,000 each: John Lamont, Fabian Hamilton and Ian Liddell-Grainger, with Lamont&apos;s
        £1,248 bill sitting sixth dearest in the UK.
      </P>

      <ChartFrame
        kicker="All 650 UK MPs · 2022/23 to 2026/27"
        title="The three dearest single iPhone bills of any MP"
        caption="Source: Five years of IPSA files for all 650 UK seats. Only lines that name an iPhone and buy one handset. Leaves out bills for several phones at once, or a phone with a laptop."
      >
        <RankList
          max={UK_IPHONES[0].value}
          rows={UK_IPHONES.map((r) => ({
            key: r.name,
            who: <Who face name={r.name} href={r.href} p={r.p} note={r.seat} />,
            side: r.date,
            value: r.value,
            label: gbp(r.value, false),
            colour: PARTY[r.p].colour,
            detail: r.detail,
            highlight: r.name === "John Lamont",
          }))}
        />
      </ChartFrame>

      {/* ------------------------------------------------------------ 3 */}
      <Finding n={3} id="the-rest">
        £49,568 on ads and £35,792 for a PR firm
      </Finding>
      <P>
        In our <Link href="/mp-expenses-scotland/search">Receipt Finder</Link>, his 690 individual
        bills add up to <strong>£165,521</strong>. That puts him top in Scotland, partly because
        IPSA prints his bills line by line rather than bundling them into yearly lumps.
      </P>
      <P>Two things eat up the lion&apos;s share of that money: a PR firm and local paper ads.</P>

      <CaseCard kicker="13 bills, September 2022 to December 2023" figure="£35,792" people={[LAMONT]}>
        <p>
          <strong>Paid to PR firm Peach Partners</strong> for speeches, press notes and social
          media posts, including a single bill of <strong>£9,125</strong> for &ldquo;additional
          hours&rdquo;.
        </p>
        <p>
          Every penny came out of his staff budget, and if you include four unnamed bills at the
          exact same £2,083.33 rate, the total climbs to <strong>£44,125</strong> across 17 bills.
        </p>
      </CaseCard>

      <P>
        Then come the adverts: <strong>£49,568</strong> over five years, mostly local paper
        listings for his surgeries such as £1,224 at a time to the Hawick Paper and £1,382.40 to
        Kelso Life. No other MP in the UK came anywhere near that figure.
      </P>

      <ChartFrame
        kicker="All 650 UK MPs · 2022/23 to 2026/27"
        title="Most spent on adverts and contact cards by any MP"
        caption="Source: Five years of IPSA files for all 650 UK seats ('Advertising and contact cards')."
      >
        <RankList
          max={UK_ADVERTS[0].value}
          rows={UK_ADVERTS.map((r) => ({
            key: r.name,
            who: <Who face name={r.name} href={r.href} p={r.p} note={r.seat} />,
            value: r.value,
            label: gbp(r.value, false),
            colour: PARTY[r.p].colour,
            highlight: r.name === "John Lamont",
          }))}
        />
      </ChartFrame>

      <PointList
        items={[
          {
            key: "newsletter",
            title: "£9,395 for one summer newsletter (2025)",
            children: (
              <>
                Broken down into £3,990 to print a &ldquo;Parliamentary update leaflet&rdquo;,
                £4,348.70 to post it out, and £1,056 for a surgery tour letter.
              </>
            ),
          },
          {
            key: "filming",
            title: "£4,500 for filming (2022)",
            children: <>Two £2,250 bills paid to &ldquo;Westminster Digital filming&rdquo;.</>,
          },
          {
            key: "folder",
            title: "£2,040 for a letter folding machine (February 2025)",
            children: <>Bought for his Hawick office to fold mail and stuff envelopes.</>,
          },
          {
            key: "year",
            title: "£111,342 in 2025/26, not counting staff wages",
            children: (
              <>
                That ranked 13th highest of all 650 UK MPs (£370,136 with staff), and he used
                £34,974 of his £35,930 office pot.
              </>
            ),
          },
        ]}
      />

      <P>
        Credit where it&apos;s due: he shares his London flat with another MP, splitting the rent
        and keeping housing costs down for taxpayers.
      </P>

      <Expand summary="See the Peach Partners bills and the newsletter, word for word">
        <Receipt
          person={LAMONT}
          heading="IPSA records · Staffing · Bought-in services · Peach Partners"
          lines={[
            {
              meta: "10 March 2023 · The biggest",
              what: "Peach Partners - additional hours as set out on the invoice for broadcast, digital preparation, editing, graphic design and policy generation.",
              amount: "£9,125.00",
            },
            {
              meta: "28 February 2023",
              what: "Peach Partners - social media, speech writing and press support (further details on invoice)",
              amount: "£2,916.66",
            },
            {
              meta: "29 June 2023",
              what: "Peach Partners - press release drafting, social media support, creation of digital media drafting, speech preparation, managing press enquiries and column writing for local press",
              amount: "£2,083.33",
            },
          ]}
          total={{ label: "All 13 Peach Partners bills", amount: "£35,792.12" }}
          footer="Wording as printed by IPSA. Three of the 13 lines shown. The other ten run from September 2022 to December 2023 at £2,083.33 to £2,916.66 each."
        />
        <Receipt
          heading="IPSA records · Summer 2025 newsletter"
          lines={[
            {
              meta: "7 July 2025 · Office Costs",
              what: "Overprinting - surgery tour letter (approved)",
              amount: "£1,056.00",
            },
            {
              meta: "31 July 2025 · Office Costs",
              what: "Parliamentry update newsletter - postage",
              amount: "£4,348.70",
            },
            {
              meta: "18 August 2025 · Staffing",
              what: "Parliamentary update leaflet (approved by IPSA) [200012973-1]",
              amount: "£3,990.00",
            },
          ]}
          total={{ label: "Three bills", amount: "£9,394.70" }}
          footer="Wording as printed by IPSA, spelling mistakes included."
        />
      </Expand>

      {/* ------------------------------------------------------------ 4 */}
      <Finding n={4} id="why-ipsa-paid">
        What IPSA rules allow, and four questions we&apos;d like answered
      </Finding>
      <P>
        None of this broke IPSA&apos;s rules, because work phones, outside PR firms and local
        newspaper adverts are all permitted under the scheme.
      </P>
      <P>Even so, the public records still leave four plain questions we&apos;d like answered:</P>

      <PointList
        items={[
          {
            key: "phone",
            title: "Why buy a new iPhone in under three years?",
            children: <>Did the first £1,098 phone actually break, or was it simply upgraded?</>,
          },
          {
            key: "price",
            title: "Why pay £1,248 when other Scots MPs paid £426 to £596?",
            children: <>Other MPs did the exact same job on handsets costing less than half as much.</>,
          },
          {
            key: "pr",
            title: "Why pay a PR firm £35,792 on top of office staff?",
            children: <>That money came straight out of his staff budget.</>,
          },
          {
            key: "ads",
            title: "Why spend twice as much as other MPs on ads?",
            children: <>At £49,568 over five years, he sits top of all 650 seats.</>,
          },
        ]}
      />

      <Aside title="See the rest of Scotland's phone and perk bills">
        <p>
          Phones are only the start. You can also see a{" "}
          <Link href="/blog/worst-scottish-mp-expenses">£24,515 mobile phone tab</Link>,{" "}
          <Link href="/blog/scottish-mps-tv-licence-expenses">29 Scottish MPs claiming TV licences</Link>{" "}
          or compare <Link href="/mp-expenses-scotland">all 57 Scottish MPs</Link>.
        </p>
      </Aside>

      <PostCTA
        title="See every bill John Lamont has claimed"
        body="Open our live Receipt Finder on John Lamont to copy any receipt for TikTok or WhatsApp, or email him direct."
        href="/mp-expenses-scotland/search?mp=berwickshire-roxburgh-and-selkirk"
        cta="See his receipts"
      />
    </Prose>
  );
}
