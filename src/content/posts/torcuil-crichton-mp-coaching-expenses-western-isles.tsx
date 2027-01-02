import type { ReactNode } from "react";
import Link from "@/components/IntentLink";
import { Prose, P, Aside, PostCTA } from "@/components/Prose";

/*
 * Written in Graeme's voice (graeme-writing skill). Every expense figure comes
 * directly from IPSA's published individual business costs CSV files for
 * 2022/23 to 2026/27 (checked 22 November 2026 across all 650 UK seats, over
 * 350,000 claim lines). Quoted descriptions are IPSA's exact wording.
 * The coach's career and prices come only from her own business website
 * (laralloydcoaching.co.uk). Company details: Companies House, Lara Lloyd
 * Coaching Ltd, company number 16329224, incorporated 19 March 2025.
 * Nothing personal about the coach is published here: she is a private person.
 * Gift: Register of Members' Financial Interests (13 May 2026 entry).
 */

import {
  type PartyKey,
  PARTY,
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

const CRICHTON = {
  name: "Torcuil Crichton",
  href: mp("na-h-eileanan-an-iar"),
  p: "Labour" as PartyKey,
  place: "Na h-Eileanan an Iar (Western Isles)",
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

/** All 16 of his bills to the coaching firm, as printed by IPSA. */
const HIS_BILLS: { meta: string; what: string; amount: string }[] = [
  { meta: "21 Oct 2025 · Staffing · Training - staff", what: "LARA LLOYD COACHING", amount: "£125.00" },
  { meta: "21 Oct 2025 · Staffing · Training - staff", what: "LARA LLOYD COACHING", amount: "£125.00" },
  { meta: "21 Oct 2025 · Staffing · Training - staff", what: "LARA LLOYD COACHING", amount: "£125.00" },
  { meta: "21 Oct 2025 · Staffing · Training - staff", what: "LARA LLOYD COACHING", amount: "£125.00" },
  { meta: "21 Oct 2025 · Staffing · Training - staff", what: "LARA LLOYD COACHING", amount: "£125.00" },
  { meta: "21 Oct 2025 · Staffing · Training - staff", what: "LARA LLOYD COACHING", amount: "£125.00" },
  { meta: "28 Oct 2025 · Office Costs · Training - MP", what: "LARA LLOYD COACHING", amount: "£175.00" },
  { meta: "12 Nov 2025 · Office Costs · Training - MP", what: "LARA LLOYD COACHING", amount: "£175.00" },
  { meta: "15 Dec 2025 · Office Costs · Training - MP", what: "LARA LLOYD COACHING", amount: "£175.00" },
  { meta: "5 Jan 2026 · Office Costs · Training - MP", what: "LARA LLOYD COACHING", amount: "£175.00" },
  { meta: "2 Feb 2026 · Staffing · Training - staff", what: "LARA LLOYD COACHING", amount: "£175.00" },
  { meta: "2 Mar 2026 · Staffing · Training - staff", what: "LARA LLOYD COACHING [200013613-3415]", amount: "£150.00" },
  { meta: "13 Mar 2026 · Staffing · Training - staff", what: "LARA LLOYD COACHING [200013613-11998]", amount: "£150.00" },
  { meta: "8 Apr 2026 · Staffing · Training - staff", what: "LARA LLOYD COACHING", amount: "£150.00" },
  { meta: "7 May 2026 · Staffing · Training - staff", what: "LARA LLOYD COACHING", amount: "£150.00" },
  { meta: "16 Jun 2026 · Staffing · Training - MP", what: "Lara Lloyd Coaching", amount: "£175.00" },
];

/** Every MP whose IPSA claims name the coaching firm (Sept 2025 to June 2026). */
const UK_CLIENTS: { name: string; seat: string; href?: string; p?: PartyKey; bills: number; value: number; note?: string }[] = [
  { name: "Andrew Cooper", seat: "Mid Cheshire", bills: 1, value: 3100 },
  { name: "Anneliese Midgley", seat: "Knowsley", bills: 2, value: 2700, note: "Filed as “Professional & consultancy”" },
  {
    name: "Torcuil Crichton",
    seat: "Na h-Eileanan an Iar (Western Isles)",
    href: mp("na-h-eileanan-an-iar"),
    p: "Labour",
    bills: 16,
    value: 2400,
    note: "The only Scottish MP. The most bills of anyone.",
  },
  { name: "Pam Cox", seat: "Colchester", bills: 2, value: 1950 },
  { name: "Luke Evans", seat: "Hinckley and Bosworth", bills: 1, value: 1150 },
  { name: "Diana Johnson", seat: "Kingston upon Hull North and Cottingham", bills: 6, value: 1050, note: "“session 1 of 6” to “session 6 of 6”" },
  { name: "Saqib Bhatti", seat: "Meriden and Solihull East", bills: 1, value: 1050 },
  { name: "Peter Swallow", seat: "Bracknell", bills: 1, value: 950 },
  { name: "Ed Miliband", seat: "Doncaster North", bills: 5, value: 875, note: "Named Edward Miliband in IPSA's files" },
  { name: "Ashley Dalton", seat: "West Lancashire", bills: 4, value: 700 },
  { name: "Paul Foster", seat: "South Ribble", bills: 3, value: 525 },
  { name: "Helen Maguire", seat: "Epsom and Ewell", bills: 2, value: 350 },
];

/* ------------------------------------------------------------------ */
/* The article                                                         */
/* ------------------------------------------------------------------ */

export default function TorcuilCrichtonMpCoachingExpensesWesternIsles() {
  return (
    <Prose>
      <QuickTake
        items={[
          <>
            Western Isles MP <Link href={CRICHTON.href}>Torcuil Crichton</Link> put{" "}
            <strong>16 coaching bills</strong> on expenses, coming to <strong>£2,400</strong> in
            eight months.
          </>,
          <>
            The coach used to work at <strong>IPSA</strong>, the very body that signs off and pays
            MPs&apos; expenses.
          </>,
          <>
            Across the UK, <strong>12 MPs</strong> billed IPSA <strong>£16,800</strong> for her new
            firm, and Crichton is the <strong>only Scottish MP</strong> on the list with more bills
            than anyone else.
          </>,
          <>
            Every penny went straight through, with <strong>£0</strong> refused or paid back.
          </>,
        ]}
      />

      <Spotlight
        person={CRICHTON}
        kicker="21 October 2025 to 16 June 2026 · 16 bills"
        amount="£2,400"
        headline="16 coaching bills in eight months, all paid by you."
        lines={[
          { meta: "21 Oct 2025 · six bills on one day · staff training", what: "LARA LLOYD COACHING", amount: "6 × £125" },
          { meta: "Oct 2025 to June 2026 · training for the MP himself", what: "LARA LLOYD COACHING", amount: "5 × £175" },
          { meta: "Feb to May 2026 · staff training", what: "LARA LLOYD COACHING", amount: "£175 + 4 × £150" },
        ]}
      >
        <p>
          <strong>£875</strong> went on coaching the MP himself and the other{" "}
          <strong>£1,525</strong> was for his staff, with six of those bills going in on the exact
          same Tuesday.
        </p>
      </Spotlight>

      {/* ------------------------------------------------------------ 1 */}
      <Finding n={1} id="the-receipts">
        Six bills in one day, then £175 a session
      </Finding>
      <P>
        Most people in the Western Isles have to pay out of their own pocket for night classes or
        career courses, but Westminster works a bit differently.
      </P>
      <P>
        On <strong>21 October 2025</strong>, Labour MP{" "}
        <Link href={CRICHTON.href}>Torcuil Crichton</Link>&apos;s office put through six separate
        bills to Lara Lloyd Coaching on the same day, each one for £125 and logged under staff
        training.
      </P>
      <P>
        A week later, the personal coaching kicked off. Five bills marked &ldquo;Training - MP&rdquo;
        landed between October 2025 and June 2026, every one of them for £175 on the nose.
      </P>
      <P>
        If you look at the coach&apos;s own website, the maths is obvious right away: she sells{" "}
        <strong>six one hour sessions for £1,050</strong>, mostly online, which splits straight
        down to £175 a session.
      </P>

      <Tiles
        items={[
          { value: "£2,400", label: "to the coaching firm, in 16 bills", hot: true },
          { value: "£875", label: "for coaching the MP himself (Oct 2025 to June 2026)" },
          { value: "£4,200", label: "on all training since he won the seat in July 2024" },
        ]}
      />

      <P>
        That wasn&apos;t even the start of his training spend. Before Lara Lloyd Coaching appeared
        on the books, taxpayers had already covered <strong>£1,500</strong> to HIVE SUPPORT LTD
        across four £375 bills, plus another <strong>£300</strong> to ELECTED TECHNOLOGIES, all
        filed as staff training.
      </P>

      <Expand summary="See the proof: all 16 IPSA lines, word for word">
        <Receipt
          person={CRICHTON}
          heading="IPSA records · 2025/26 and 2026/27 · Coaching firm"
          lines={HIS_BILLS}
          total={{ label: "16 bills · all paid · £0 repaid", amount: "£2,400.00" }}
          footer="Wording as printed by IPSA. The numbers in square brackets are IPSA's own reference codes."
        />
      </Expand>

      {/* ------------------------------------------------------------ 2 */}
      <Finding n={2} id="uk-list">
        12 MPs, £16,800, and he is the only Scot
      </Finding>
      <P>
        We ran the firm&apos;s name through every claim filed by all 650 UK MPs since 2022 to see
        how widely it was being used.
      </P>
      <P>
        It came up <strong>44 times</strong> across <strong>12 MPs</strong> in under ten months,
        adding up to <strong>£16,800</strong>. Crichton was the only Scottish MP on the list, and
        he sent in more than a third of all the bills himself.
      </P>

      <ChartFrame
        kicker="All 650 UK seats · Sept 2025 to June 2026"
        title="Every MP who billed taxpayers for the coaching firm"
        caption="Source: IPSA claim files 2025/26 and 2026/27. Amounts are what IPSA paid. Only Scottish MPs are linked."
      >
        <RankList
          max={UK_CLIENTS[0].value}
          rows={UK_CLIENTS.map((r) => ({
            key: r.name,
            who: r.p ? (
              <Who face name={r.name} href={r.href} p={r.p} note={r.seat} />
            ) : (
              <span className="flex min-w-0 flex-col gap-0.5">
                <span className="font-[620] text-[var(--ink)]">{r.name}</span>
                <span className="ui text-[13.5px] text-[var(--muted)]">{r.seat}</span>
              </span>
            ),
            side: `${r.bills} ${r.bills === 1 ? "bill" : "bills"}`,
            value: r.value,
            label: `£${r.value.toLocaleString("en-GB")}`,
            colour: r.p ? PARTY[r.p].colour : "var(--rule-strong)",
            detail: r.note,
            highlight: Boolean(r.p),
          }))}
        />
      </ChartFrame>

      <P>
        Different MPs put the exact same coach under different labels. One filed it under
        &ldquo;Professional &amp; consultancy&rdquo;, while another logged &ldquo;session 1 of
        6&rdquo; through to &ldquo;session 6 of 6&rdquo; at £175 each, putting the full £1,050
        website package straight onto public money.
      </P>
      <P>
        In Scotland, only two of our 57 MPs claimed &ldquo;Training - MP&rdquo; in 2025/26, and
        Crichton came top with <strong>£700</strong> for four sessions before adding a fifth in
        June 2026.
      </P>

      {/* ------------------------------------------------------------ 3 */}
      <Finding n={3} id="other-claims">
        What else went on his £313,106 tab
      </Finding>
      <P>
        Staff wages made up £209,561 of his <strong>£313,106</strong> total in 2025/26. Look past
        the payroll, and these were the main items that stood out in the rest of his file:
      </P>

      <PointList
        items={[
          {
            key: "flights",
            title: "£23,608 on his own flights (2025/26)",
            children: (
              <>
                Fair enough, you can&apos;t exactly hop on a bus from Stornoway to Westminster,
                though his staff also billed £8,424 for flights and £3,691 for London hotels.
              </>
            ),
          },
          {
            key: "rent",
            title: "£21,600 rent for his London flat (2025/26)",
            children: <>Works out at £1,800 a month, plus £1,089 in council tax.</>,
          },
          {
            key: "adverts",
            title: "£4,813 on adverts in one year (2025/26)",
            children: (
              <>
                16 separate bills, including £250 for an &ldquo;Advertising board in
                constituency&rdquo; and £1,355 across three bills to &ldquo;SQ SPORSNIS&rdquo;.
              </>
            ),
          },
          {
            key: "furniture",
            title: "£4,372 on office furniture",
            children: (
              <>
                £2,689.51 in January 2025, followed by another £1,682.63 to MACKENZIE HOLDINGS LTD
                eight months later.
              </>
            ),
          },
          {
            key: "water",
            title: "Three £270 water tests in four weeks",
            children: (
              <>
                &ldquo;Legionella testing&rdquo; went in on 12 April, 7 May and 8 May 2025, though
                one turned out to be a duplicate and he paid that £270 back.
              </>
            ),
          },
        ]}
      />

      <P>
        To his credit, he did pay back <strong>£1,749.85</strong> across four claims, mostly a
        £1,476 software bill alongside that duplicate water test. Outside expenses, his Register of
        Interests also logs £370 of Paul Simon concert tickets from Diageo in May 2026.
      </P>

      {/* ------------------------------------------------------------ 4 */}
      <Finding n={4} id="why-ipsa-paid">
        From working at IPSA to being paid by IPSA
      </Finding>
      <P>
        Here is what really sticks out about this story. On her own website, the coach says she
        previously worked inside the House of Commons supporting MPs, and then worked at IPSA
        itself as a Stakeholder Engagement Lead.
      </P>
      <P>
        Companies House records show she set up Lara Lloyd Coaching Ltd on{" "}
        <strong>19 March 2025</strong>, and less than six months later, on{" "}
        <strong>16 September 2025</strong>, MPs started billing IPSA to pay her new company.
      </P>
      <P>
        Set up a coaching firm in March 2025, invoice MPs through IPSA by September. Nothing in the
        files suggests any rule was broken, and really that&apos;s the whole problem: IPSA&apos;s
        rules just wave this straight through.
      </P>
      <P>
        Since 2022, Scottish MPs have paid back only 91 out of 20,879 claims, and you can look
        through the standout examples in our{" "}
        <Link href="/blog/worst-scottish-mp-expenses">Scottish MP expenses roundup</Link>.
      </P>

      <P>
        For now, Western Isles voters are left with four straightforward questions:
      </P>

      <PointList
        items={[
          {
            key: "what",
            title: "What was he actually being coached in?",
            children: <>IPSA only prints the firm&apos;s name, with not a word on what was taught.</>,
          },
          {
            key: "six",
            title: "Why did six £125 bills land on the same day?",
            children: <>All six staff coaching bills carry the exact same date: 21 October 2025.</>,
          },
          {
            key: "check",
            title: "Did IPSA flag a former worker's new firm?",
            children: <>12 MPs, 44 bills, £16,800 paid out, and not a single one turned down.</>,
          },
          {
            key: "worth",
            title: "What did people in the islands get for £2,400?",
            children: <>Nothing in the public record requires anyone to show what the coaching delivered.</>,
          },
        ]}
      />

      <Aside title="Not a one off at Westminster">
        <p>
          Across Scotland&apos;s 57 MPs, we also found{" "}
          <Link href="/blog/kilmarnock-mp-23437-electricity-bill">a £23,437 power bill paid in one day</Link>,{" "}
          <Link href="/blog/scottish-mps-tv-licence-expenses">29 MPs claiming TV licences</Link> and{" "}
          <Link href="/blog/angus-macdonald-mp-speech-coach-drains-expenses">£3,000 for speech lessons in the Highlands</Link>.
        </p>
      </Aside>

      <PostCTA
        title="See all 16 coaching bills (or check your own MP)"
        body="Open our live Receipt Finder on Torcuil Crichton's coaching claims to copy any receipt for TikTok or WhatsApp, or email him direct."
        href="/mp-expenses-scotland/search?mp=na-h-eileanan-an-iar&q=Lara%20Lloyd"
        cta="See the coaching receipts"
      />
    </Prose>
  );
}
