import type { ReactNode } from "react";
import Link from "@/components/IntentLink";
import { GuideTable } from "@/components/GuideTable";
import { Prose, P, H3, Aside, PostCTA } from "@/components/Prose";
import { ExplainText } from "@/components/ExplainServer";

/*
 * Written in Graeme's voice (graeme-writing skill). Every expense figure comes
 * directly from IPSA's published individualBusinessCosts and annual totalSpend
 * CSV files for 2022/23 to 2026/27 (checked 20 December 2026 across 354,520
 * claim rows for every UK MP since April 2022). Quoted descriptions are IPSA's
 * exact wording. Voting record: House of Commons Divisions 14 and 15,
 * 10 September 2024.
 */

import {
  type PartyKey,
  PARTY,
  gbp,
  Who,
  QuickTake,
  Finding as KitFinding,
  ChartFrame,
  Bar,
  RankList,
  Receipt,
  CaseCard,
  Face,
  Party,
  Tiles,
  PointList,
  Expand,
  Spotlight,
} from "@/components/ExpenseKit";

const mp = (slug: string) => `/representatives/mps/${slug}#donations-and-interests`;

const JONES = {
  name: "Lillian Jones",
  href: mp("kilmarnock-and-loudoun"),
  p: "Labour" as PartyKey,
  place: "Kilmarnock and Loudoun",
};

const MURRAY = {
  name: "Chris Murray",
  href: mp("edinburgh-east-and-musselburgh"),
  p: "Labour" as PartyKey,
  place: "Edinburgh East and Musselburgh",
};

const FINDINGS = 5;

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

/** One day's payout against her own normal bills and rent, on one scale. */
const SCALE: { what: string; value: number; label: string; hot?: boolean }[] = [
  { what: "Her London flat power bill (single entries)", value: 85, label: "£21 to £85" },
  {
    what: "Labour MP Chris Murray's office bill from the same firm, Yu Energy (June 2026)",
    value: 178.79,
    label: "£179",
  },
  {
    what: "Her Kilmarnock office power for 5 winter months (Nov 2024 to Mar 2025)",
    value: 1074.15,
    label: "£1,074",
  },
  {
    what: "A full year's rent for her whole Kilmarnock office (2025/26)",
    value: 16850.04,
    label: "£16,850",
  },
  {
    what: "Two Yu Energy claims, both dated 19 May 2026",
    value: 23436.95,
    label: "£23,437",
    hot: true,
  },
];

/** Each MP's biggest single gas or electricity claim, top eight, 2022/23 to 2026/27. */
const UK_TOP_ELECTRICITY: {
  name: string;
  p: PartyKey;
  partyLabel?: string;
  colour?: string;
  seat: string;
  href?: string;
  date: string;
  detail: ReactNode;
  value: number;
}[] = [
  {
    name: "Lillian Jones",
    p: "Labour",
    seat: "Kilmarnock & Loudoun",
    href: mp("kilmarnock-and-loudoun"),
    date: "19 May 2026",
    detail: "Plus £3,052 to the same firm on the same date",
    value: 20384.74,
  },
  {
    name: "Bim Afolami",
    p: "Conservative",
    seat: "Hitchin and Harpenden",
    date: "4 Sep 2024",
    detail: "Accommodation (Gas & Electricity for London residence)",
    value: 6483.31,
  },
  {
    name: "Nick Thomas-Symonds",
    p: "Labour",
    seat: "Torfaen",
    date: "29 May 2024",
    detail: "Office Costs (SSE Utility bill)",
    value: 5632.57,
  },
  {
    name: "Valerie Vaz",
    p: "Labour",
    seat: "Walsall South",
    date: "20 Jul 2022",
    detail: "Office Costs (advance invoice)",
    value: 5124.01,
  },
  {
    name: "Sara Britcliffe",
    p: "Conservative",
    seat: "Hyndburn",
    date: "19 Jul 2024",
    detail: "Office Costs (SSE Energy Solutions)",
    value: 5081.02,
  },
  {
    name: "Liz Saville-Roberts",
    p: "Independent",
    partyLabel: "Plaid Cymru",
    colour: "#3f8428",
    seat: "Dwyfor Meirionnydd",
    date: "29 Jul 2022",
    detail: "Office Costs (Gas charges for constituency office)",
    value: 4663.87,
  },
  {
    name: "Janet Daby",
    p: "Labour",
    seat: "Lewisham East",
    date: "30 Mar 2026",
    detail: "Office Costs (SmartestEnergy Business)",
    value: 4543.85,
  },
  {
    name: "Kirsty Blackman",
    p: "SNP",
    seat: "Aberdeen North",
    href: mp("aberdeen-north"),
    date: "31 May 2024",
    detail: "Office Costs (Office Electricity 2022/23, EON)",
    value: 4506.93,
  },
];

/* ------------------------------------------------------------------ */
/* The article                                                         */
/* ------------------------------------------------------------------ */

export default function KilmarnockMp23437ElectricityBill() {
  const scaleMax = Math.max(...SCALE.map((s) => s.value));

  return (
    <Prose>
      <QuickTake
        items={[
          <>
            <strong>Update (21 December 2026):</strong> Kilmarnock MP{" "}
            <Link href={JONES.href}>Lillian Jones</Link> has replied on Facebook.{" "}
            <a href="#lillian-jones-reply">
              <strong>Read her full statement word for word below.</strong>
            </a>{" "}
            We are checking her explanation against the records and will publish our full findings shortly.
          </>,
          <>
            Taxpayers paid <strong>£23,437</strong> to Yu Energy for Lillian Jones across two claims
            dated the exact same day, with the larger line standing as the{" "}
            <strong>biggest single electricity or gas claim by any UK MP</strong> since April 2022.
          </>,
          <>
            At her office&apos;s previous rate of £215 a month, £23,437 covers{" "}
            <strong>more than nine years of power</strong>, and comes to <strong>£6,587 more</strong>{" "}
            than a full year&apos;s rent on the office itself.
          </>,
          <>
            Her standard office budget only had <strong>£4,260</strong> remaining, so IPSA paid
            £20,385 out of its uncapped other costs pot instead, where that single payout accounted
            for{" "}
            <a href="#how-ipsa-paid-it">
              <strong>84p of every £1 spent by all 57 Scottish MPs</strong>
            </a>
            .
          </>,
          <>
            The bill equals <strong>156 Warm Home Discounts</strong> after she voted to restrict the
            Winter Fuel Payment, and IPSA records show <strong>£0</strong> repaid. On 20 December
            2026, Scotland Counted sent IPSA an FOI requesting the full invoices, meter readings and
            sign off emails.
          </>,
        ]}
      />

      <CaseCard kicker="Two claims, one date" figure="£23,437" people={[JONES]}>
        <p>
          Her earlier office electricity bills averaged <strong>£215 a month</strong>, which means
          £23,437 buys <strong>more than nine years of power</strong> at that rate.
        </p>
        <p>
          Both Yu Energy payments share the exact same date of <strong>19 May 2026</strong>, split
          between <strong>£20,385</strong> booked to 2025/26 and <strong>£3,052</strong> booked to
          2026/27.
        </p>
      </CaseCard>

      <section
        id="lillian-jones-reply"
        aria-label="Lillian Jones MP response"
        className="not-prose my-10 overflow-hidden rounded-[var(--r-m)] border border-[var(--rule)] border-l-[6px] border-l-[var(--action-text)] bg-[var(--surface)] text-[var(--ink)] shadow-[0_14px_34px_-26px_rgba(10,16,34,0.35)]"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--rule)] bg-[var(--surface-2)] px-6 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <Face name={JONES.name} href={JONES.href} size={42} />
            <div>
              <p className="ui text-[12.5px] font-[700] uppercase tracking-[0.07em] text-[var(--action-text)]">
                21 December 2026 · MP Response
              </p>
              <p className="ui text-[16px] font-[680] leading-[1.3] text-[var(--ink)]">
                Lillian Jones MP replied on Facebook
              </p>
            </div>
          </div>
        </div>
        <div className="px-6 py-6 sm:px-8 sm:py-7">
          <p className="mb-4 text-[16px] leading-[1.55] text-[var(--ink-2)]">
            After this piece was shared in Kilmarnock, Lillian Jones posted a reply on Facebook.
            Here are her exact words, in full:
          </p>
          <blockquote className="space-y-3 border-l-[3px] border-[var(--rule-strong)] pl-5 text-[16.5px] leading-[1.65] text-[var(--ink)]">
            <p>
              &ldquo;I&apos;ve seen the latest article about the electricity costs for my
              constituency office, and I want to make something absolutely clear.
            </p>
            <p>
              This was not a case of excessive electricity consumption. It was the result of a
              serious dispute with Yu Energy over extraordinarily high standing charges.
            </p>
            <p>
              When our previous supplier withdrew from the market, our electricity supply was
              transferred to Yu Energy without consultation. Due to errors in how our meter had
              previously been classified, the company treated our office as a very high energy user,
              resulting in completely disproportionate charges.
            </p>
            <p>
              I challenged these charges repeatedly, including taking the matter to the Energy
              Ombudsman. Despite those efforts, the charges were not overturned.
            </p>
            <p>
              Throughout this process, I worked closely and transparently with the Independent
              Parliamentary Standards Authority (IPSA). We eventually managed to change suppliers,
              but the outstanding bill still had to be paid.
            </p>
            <p>
              I find it deeply concerning that an energy company can impose such extraordinary
              charges, leaving customers with so little effective recourse.
            </p>
            <p>
              These were costs associated with running my constituency office, where my team and I
              support residents across Kilmarnock and Loudoun, not my personal household.
            </p>
            <p>
              I continue to raise this issue with Energy Ministers and am seeking an opportunity to
              debate the matter in the House of Commons.
            </p>
            <p>
              If this can happen to a constituency office, it can happen to small businesses,
              charities and community organisations across the country. That&apos;s why I&apos;m
              determined to keep challenging it.&rdquo;
            </p>
          </blockquote>
          <div className="mt-6 rounded-[var(--r-s)] border border-[var(--rule)] bg-[color-mix(in_srgb,var(--action-text)_6%,var(--surface))] px-5 py-4 text-[16px] leading-[1.6] text-[var(--ink-2)]">
            <p className="font-[680] text-[var(--ink)]">
              We are checking her claims now
            </p>
            <p className="mt-1.5">
              <ExplainText>
                Scotland Counted is now checking each part of her reply against public files. We
                have also asked her for proof, such as the Energy Ombudsman letter. We will update
                this page as soon as our checks end.
              </ExplainText>
            </p>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ 1 */}
      <Finding n={1} id="the-receipts">
        Nine years of power on one date
      </Finding>
      <P>
        <Link href={JONES.href}>Lillian Jones</Link> won Kilmarnock and Loudoun for Labour in July
        2024 and runs her constituency office from 19 Portland Street in Kilmarnock.
      </P>
      <P>
        Nothing about her early office power bills stood out. Clear Business charged £1,074 across
        five winter months from November 2024 to March 2025, averaging £215 a month. Her London
        flat bills were smaller still at £21 to £85 each, and across all of 2025/26 her normal
        office pot shows just <strong>£36.44</strong> for power.
      </P>
      <P>
        Then came <strong>19 May 2026</strong>, when IPSA logged two huge payouts to Yu Energy on
        the exact same day and account: <strong>£20,384.74</strong> for 2025/26 and{" "}
        <strong>£3,052.21</strong> for 2026/27. Put together, that comes to{" "}
        <strong>£23,436.95</strong>. At £215 a month, that buys over nine years of power, and it
        tops her £16,850 yearly office rent by £6,587.
      </P>

      <ChartFrame
        kicker="Putting £23,437 in perspective"
        title="How the two claims compare with her earlier bills and rent"
        caption="Source: IPSA files (2024/25 to 2026/27) for Lillian Jones MP."
      >
        <div className="space-y-4">
          {SCALE.map((s) => (
            <div key={s.label}>
              <p
                className={`ui mb-1 text-[14.5px] leading-[1.45] ${s.hot ? "font-[680] text-[var(--ink)]" : "text-[var(--ink-2)]"}`}
              >
                {s.what}
              </p>
              <Bar
                value={s.value}
                max={scaleMax}
                colour={s.hot ? "var(--bad)" : "var(--rule-strong)"}
                label={s.label}
              />
            </div>
          ))}
        </div>
      </ChartFrame>

      <Expand summary="See the proof: the two IPSA lines, word for word">
        <Receipt
          person={JONES}
          heading="IPSA records · 19 May 2026 · Two claims to Yu Energy"
          lines={[
            {
              meta: "2025/26 budget year · Miscellaneous",
              what: "Lillian Jones - Yu Energy Utilities - 2000294348",
              amount: "£20,384.74",
            },
            {
              meta: "2026/27 budget year · Other Costs",
              what: "Lillian Jones - Yu Energy Utilities - 2000294348",
              amount: "£3,052.21",
            },
          ]}
          total={{ label: "Both dated 19 May 2026 · £0 repaid", amount: "£23,436.95" }}
          footer="Wording as printed by IPSA. 2000294348 is the Yu Energy account. IPSA claim codes: 200013554-0-C (2025/26) and 200013554-0 (2026/27)."
        />
        <p className="text-[15.5px] leading-[1.6] text-[var(--ink-2)]">
          Her earlier office power bill came from Clear Business (£1,074.15 for Nov 2024 to Mar
          2025). Her London flat power bills ran from £21.57 to £85.01. Her office rent for 2025/26
          was £16,850.04.
        </p>
      </Expand>

      <CaseCard kicker="Same energy firm, another Labour MP" figure="£178.79" people={[MURRAY]}>
        <p>
          Chris Murray&apos;s Edinburgh office uses <strong>Yu Energy</strong> as well, and his
          published IPSA entries show <strong>£75.84</strong> for March 2026 and{" "}
          <strong>£178.79</strong> for June 2026, making <strong>£254.63</strong> in total.
        </p>
        <p>
          Lillian Jones&apos;s two payouts to the same supplier came to <strong>£23,437</strong>,
          roughly <strong>131 times</strong> his June bill. While his entries clearly cover single
          months, IPSA doesn&apos;t publish what time period hers covered.
        </p>
      </CaseCard>

      <Expand summary="See Chris Murray's two Yu Energy lines, word for word">
        <Receipt
          person={MURRAY}
          heading="IPSA records · 2026/27 · Office Costs · Utilities"
          lines={[
            { meta: "Claim dated 15 April 2026", what: "YU Energy Expense - March", amount: "£75.84" },
            { meta: "Claim dated 6 July 2026", what: "YuEnergy Bill for June 2026", amount: "£178.79" },
          ]}
          total={{ label: "Both bills", amount: "£254.63" }}
          footer="Wording as printed by IPSA. These are the only Yu Energy lines for any Scottish MP apart from Lillian Jones's two."
        />
      </Expand>

      {/* ------------------------------------------------------------ 2 */}
      <Finding n={2} id="how-ipsa-paid-it">
        How one £20,385 payment took 84% of Scotland&apos;s MP other costs
      </Finding>
      <P>
        The £23,437 bill was unusual enough on its own, but once we looked at how IPSA actually
        funded it, the story got considerably bigger.
      </P>
      <P>
        Every MP works within separate capped annual budgets: one for staff, one for a London
        second home, and one for running their local office. In 2025/26, most Scottish MPs had an
        office cap of £35,930, while Lillian Jones had a higher cap of{" "}
        <strong>£40,209.63</strong>.
      </P>
      <P>
        She spent £35,949.28 of that allowance, a figure beaten by only two other Scottish MPs,
        leaving just <strong>£4,260.35</strong> available in her office budget.
      </P>

      <GuideTable
        kicker="Lillian Jones · Kilmarnock and Loudoun"
        title="What happened to her 2025/26 office pot"
        columns={["Office pot", "Amount"]}
        align={["left", "right"]}
        rows={[
          ["Office cap", "£40,209.63"],
          ["Office spend", "£35,949.28"],
          ["Cash left in pot", <strong key="left">£4,260.35</strong>],
          ["Bigger Yu Energy bill", "£20,384.74"],
          ["Over her cap if booked to office", <strong key="over">£16,124.39</strong>],
        ]}
        caption="The last line shows what would have happened if IPSA had booked the £20,385 bill to her office pot. On paper, her office spend stayed within her cap."
      />

      <P>
        Booking a £20,385 power bill to her office pot would have burst her cap by{" "}
        <strong>£16,124.39</strong>. Instead, IPSA put it through a separate side pot called{" "}
        <strong>&ldquo;Other costs (uncapped)&rdquo;</strong>. On paper, her office cap stayed
        intact and her office power spend sat at £36.44.
      </P>

      <H3>One MP took 84p of every £1 across Scotland</H3>
      <P>
        We pulled that exact same uncapped column across all 57 Scottish MPs for 2025/26. Forty
        nine of them spent <strong>£0.00</strong>, while seven others billed £3,922.95 combined on
        removals, rent and boiler repairs. Lillian Jones alone accounted for{" "}
        <strong>£20,384.74</strong>, every penny of it paid to Yu Energy.
      </P>

      <GuideTable
        kicker="IPSA · 2025/26"
        title="Other costs (uncapped) for all 57 Scottish MPs"
        columns={["MP", "Other costs"]}
        align={["left", "right"]}
        rows={[
          [<strong key="jones">Lillian Jones</strong>, <strong key="yu">£20,384.74</strong>],
          ["Alison Taylor", "£1,465.99"],
          ["Alan Gemmell", "£780.00"],
          ["Scott Arthur", "£744.82"],
          ["Tracy Gilbert", "£442.20"],
          ["John Cooper", "£278.10"],
          ["Elaine Stewart", "£173.10"],
          ["Blair McDougall", "£38.74"],
          ["Remaining 49 Scottish MPs", "£0.00"],
          [<strong key="total">Total across all 57 MPs</strong>, <strong key="sum">£24,307.69</strong>],
        ]}
        caption="Matched across all 57 Scottish seats using IPSA's 2025/26 annual accounts."
      />

      <P>
        <strong>£20,384.74 ÷ £24,307.69 = 83.86%.</strong> One electricity bill made up{" "}
        <strong>84p of every £1</strong> paid through that uncapped side pot across all 57 Scottish
        MPs, and that isn&apos;t even counting the extra £3,052.21 booked into the same pot for the
        following financial year.
      </P>

      <ChartFrame
        kicker="IPSA · 2025/26 · Other costs (uncapped)"
        title="One power bill was over five times the other 56 Scottish MPs combined"
        caption="The other 56 MPs' £3,922.95 covered removals, rent and boiler repairs. The 84% is her share of this uncapped pot, not of all MP expenses."
      >
        <div className="space-y-5 text-[16px]">
          {[
            { label: "Lillian Jones (83.9%)", amount: 20384.74, colour: "var(--bad)" },
            { label: "The other 56 Scottish MPs combined (16.1%)", amount: 3922.95, colour: "var(--ink-2)" },
          ].map((row) => (
            <div key={row.label}>
              <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-3">
                <span>{row.label}</span>
                <strong className="tnum">{gbp(row.amount, true)}</strong>
              </div>
              <div aria-hidden="true" className="h-4 overflow-hidden rounded-full bg-[var(--surface-2)]">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${(100 * row.amount) / 20384.74}%`, background: row.colour }}
                />
              </div>
            </div>
          ))}
        </div>
      </ChartFrame>

      <H3>What IPSA&apos;s own rules say</H3>
      <P>
        <a href="https://www.ipsaonline.org.uk/guidance/exceptional-funding">IPSA&apos;s guidance</a>{" "}
        does allow extra funding for genuinely unexpected costs, but the rules are clear: MPs
        can&apos;t use it simply to top up an overspent budget without evidence, and it isn&apos;t
        meant for predictable bills.
      </P>
      <P>
        That&apos;s why the missing paper trail matters. The public files don&apos;t say whether
        Jones asked for extra cash, who signed off skipping her office cap, or why, and they
        don&apos;t show that she broke any rule. Both Yu Energy lines even share claim code
        200013554 (with a &ldquo;C&rdquo; on the first), so nobody can tell from the public file
        how many bills Yu Energy sent.
      </P>
      <P>
        <a href="/data/scottish-mps-ipsa-2025-26.csv" download>
          Download the 2025/26 figures for all 57 Scottish MPs (CSV)
        </a>
      </P>

      <Aside title="20 December 2026 · We sent IPSA an FOI for the bills">
        <p>
          Scotland Counted submitted a formal Freedom of Information request to IPSA asking for the
          full Yu Energy invoices, meter readings and billing dates, along with any emails or notes
          showing who approved paying it outside her office cap and why.
        </p>
        <p>We will update this article as soon as IPSA responds.</p>
      </Aside>

      {/* ------------------------------------------------------------ 3 */}
      <Finding n={3} id="uk-number-one">
        Number one of every UK MP since 2022
      </Finding>
      <P>
        To see where this sits across the UK, we scanned all 354,520 claim lines from every UK MP
        since April 2022 and pulled out every gas and power claim. Nothing else comes close. Her
        larger claim alone is over <strong>three times</strong> the next biggest single energy claim
        by any UK MP, which was £6,483 for Conservative Bim Afolami&apos;s London home in 2024.
      </P>

      <ChartFrame
        kicker="Every UK MP · 2022/23 to 2026/27"
        title="Biggest single gas and power claims by any UK MP"
        caption="Source: Five years of IPSA files (2022/23 to 2026/27) for every MP who claimed. Each MP's biggest single claim is shown once."
      >
        <RankList
          max={UK_TOP_ELECTRICITY[0].value}
          rows={UK_TOP_ELECTRICITY.map((r, i) => ({
            key: r.name,
            who: r.partyLabel ? (
              <span className="flex min-w-0 items-center gap-2.5">
                <Face name={r.name} href={r.href} size={40} />
                <span className="flex min-w-0 flex-col gap-0.5">
                  <span className="font-[620] text-[var(--ink)]">{r.name}</span>
                  <Party p={r.p} label={r.partyLabel} note={r.seat} />
                </span>
              </span>
            ) : (
              <Who face name={r.name} href={r.href} p={r.p} note={r.seat} />
            ),
            side: r.date,
            value: r.value,
            label: gbp(r.value, false),
            colour: r.colour ?? PARTY[r.p].colour,
            detail: r.detail,
            highlight: i === 0,
          }))}
        />
      </ChartFrame>

      {/* ------------------------------------------------------------ 4 */}
      <Finding n={4} id="warm-home-contrast">
        Equal to 156 Warm Home Discounts
      </Finding>
      <P>
        Across East Ayrshire and the rest of Scotland, low income households have to rely on the{" "}
        <Link href="/warm-home-discount-scotland">£150 Warm Home Discount</Link> to help keep the
        heating on over winter. At £150 per household, £23,437 works out at{" "}
        <strong>156 Warm Home Discounts</strong>.
      </P>

      <Tiles
        items={[
          { value: "£150", label: "one Warm Home Discount for one home" },
          { value: "156", label: "Warm Home Discounts the two claims equal", hot: true },
        ]}
      />

      {/* ------------------------------------------------------------ 5 */}
      <Finding n={5} id="office-costs">
        What filled up her office pot
      </Finding>
      <P>
        To see why a £40,210 office budget only had £4,260 left, we went through all{" "}
        <strong>233 IPSA entries</strong> logged under her name since July 2024. Six initial office
        setup bills alone totalled <strong>£16,886.14</strong>, £36 more than a full year&apos;s
        rent on the property.
      </P>

      <ChartFrame
        kicker="Kilmarnock and Loudoun · November 2024 to April 2025"
        title="Six office setup bills came to more than a year's rent"
        caption="These six lines span two budget years. They are one off costs for setting up a new office, not yearly bills."
      >
        <dl className="divide-y divide-[var(--rule)]">
          {[
            ["Survey of the new office", "12 Nov 2024 · 60266464-1", "£1,500.00"],
            ["Layout changes and partitions", "12 Jan 2025 · 60276287-1", "£8,481.65"],
            ["Owen Kerr Signs", "12 Mar 2025 · 60294615-13", "£1,410.00"],
            ["Office furniture", "31 Mar 2025 · 60297682-1", "£3,202.42"],
            ["Office furniture", "31 Mar 2025 · 60297682-2", "£882.07"],
            ["Balance for office signs", "29 Apr 2025 · 60300265-1", "£1,410.00"],
            ["Total", "Six entries", "£16,886.14"],
          ].map(([item, detail, amount]) => (
            <div key={detail} className="flex items-baseline justify-between gap-3 py-3 text-[17px] last:font-bold">
              <dt>
                {item}
                <span className="mt-1 block text-[15px] font-normal text-[var(--ink-2)]">{detail}</span>
              </dt>
              <dd className="tnum shrink-0 font-semibold">{amount}</dd>
            </div>
          ))}
        </dl>
      </ChartFrame>

      <P>
        The two furniture claims total £4,084.49, though IPSA doesn&apos;t publish any itemised
        breakdown showing what was bought or how many desks it covered. Her files also list £828 for
        electrical safety checks, £269 for extra sockets and £131 to service air conditioning units,
        none of which explains a £23,437 electricity bill. Alongside those sit her local promotional
        and office costs:
      </P>

      <Spotlight
        person={JONES}
        kicker="7 November 2024 · Kilmarnock FC"
        amount="£1,020"
        headline="A Kilmarnock FC advertising board with her name on it."
        lines={[
          {
            meta: "Office Costs · Advertising and contact cards",
            what: "Advertising Board for Kilmarnock FC for Lillian Jones MP",
            amount: "£1,020.00",
          },
        ]}
      >
        <p>Taxpayers picked up £1,020 to put her name on an advertising board at Rugby Park.</p>
      </Spotlight>

      <P>
        She also billed £840 marked only &ldquo;EAST AYRSHIRE&rdquo;, £295 for a front cover ad,
        £174.50 for an office TV licence and £90 for a printed giant cheque. In her staff files we
        also found <strong>£3,756</strong> for outside digital, comms and press help: £1,500 to
        Warriers Studio in 2025/26, plus £1,500 for comms help and £756 to the Press Association in
        2026/27. Nothing in the file says what work came back for either £1,500 bill.
      </P>

      <Aside title="IPSA did claw back a £84 duplicate banner">
        <p>
          Two £84 claims for a pop up banner carry the same date of 14 August 2024, and IPSA
          spotted the duplicate and recovered £168 across two refunds. That proves IPSA can catch
          and claw back mistaken claims when it wants to, yet nothing has been refunded on the power
          bill.
        </p>
      </Aside>

      <P>
        Across 2025/26, her total IPSA spend reached <strong>£341,200</strong> before you count her
        MP salary. Strip out her staffing spend (£232,765) and her remaining costs came to{" "}
        <strong>£108,435</strong>, placing her 15th out of Scotland&apos;s 57 MPs overall and 3rd
        for office expenditure.
      </P>

      <Expand summary="Check and download all 233 entries since July 2024">
        <p>
          <a href="/data/lillian-jones-ipsa-claims.csv" download>
            Download all 233 entries for Lillian Jones (CSV)
          </a>
          . Some lines group a full year of travel or pay, and we left credits and refunds in the
          file so nothing is hidden.
        </p>
        <p>
          Annual totals come from{" "}
          <a href="https://www.theipsa.org.uk/mp-staffing-business-costs/annual-publications">
            IPSA&apos;s annual accounts
          </a>
          : £167,330.85 in her first part year (2024/25) and £341,200.31 in 2025/26, including
          £29,774.66 for her London flat and £22,326.18 for travel. The 27 entries published so far
          for 2026/27 total £9,948.80 covering claims up to July.{" "}
          <a href="https://www.theipsa.org.uk/mp-staffing-business-costs/your-mp/lillian-jones/5043">
            See Jones&apos;s IPSA page
          </a>
          .
        </p>
      </Expand>

      <P>
        Until IPSA responds to our FOI, voters in Kilmarnock are still waiting on clear answers to
        four straightforward questions:
      </P>

      <PointList
        items={[
          {
            key: "building",
            title: "Which building and which dates did £23,437 cover?",
            children: <>IPSA only prints one Yu Energy account number.</>,
          },
          {
            key: "how",
            title: "How did a £215 a month office rack up nine years of power bills?",
            children: (
              <>Was it out of deal rates, a meter error, or an old debt from before she moved in?</>
            ),
          },
          {
            key: "challenge",
            title: "Who let £20,385 skip her office cap, and what checks did IPSA run?",
            children: (
              <>
                Did anyone fight the bill with Yu Energy or the landlord before taxpayers paid it?
              </>
            ),
          },
          {
            key: "repaid",
            title: "Will a penny of the £23,437 ever come back?",
            children: <>In the latest public files, £0 has been paid back.</>,
          },
        ]}
      />

      <Aside title="Not just Kilmarnock">
        <p>
          Across Scotland&apos;s 57 MPs, we also found{" "}
          <Link href="/blog/scottish-mps-tv-licence-expenses">
            29 MPs claiming £10,754 for TV licences
          </Link>
          ,{" "}
          <Link href="/blog/chris-law-mp-3090-broadband-expenses-dundee">
            £3,090 to set up 5G broadband
          </Link>
          , <strong>£24,515 on one MP&apos;s mobile bills</strong> and{" "}
          <strong>£37,359 on London hotels for</strong>{" "}
          <Link href="/representatives/mps/glasgow-south-west#donations-and-interests">
            Dr Zubir Ahmed
          </Link>{" "}
          in one year. See{" "}
          <Link href="/blog/worst-scottish-mp-expenses">standout MP expense claims</Link> or compare{" "}
          <Link href="/mp-expenses-scotland">all 57 Scottish MPs</Link>.
        </p>
      </Aside>

      <PostCTA
        title="See both Yu Energy claims (or check your own MP)"
        body="Open our live Receipt Finder on Yu Energy. Copy any claim for TikTok or WhatsApp, or email Lillian Jones direct."
        href="/mp-expenses-scotland/search?q=Yu%20Energy"
        cta="See the Yu Energy receipts"
      />
    </Prose>
  );
}
