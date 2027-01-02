import type { ReactNode } from "react";
import Link from "@/components/IntentLink";
import { Prose, P, Aside, PostCTA } from "@/components/Prose";

/*
 * Written in Graeme's voice (graeme-writing skill). Every expense figure comes
 * directly from IPSA's published individual business costs CSV files for
 * 2022/23 to 2026/27 (checked 22 November 2026 across all 650 UK seats, over
 * 350,000 claim lines). Quoted descriptions are IPSA's exact wording.
 * TV licence ranking: every "TV licence" line for every MP, with lines on the
 * same day added together, counting only full licence payments of £140 or
 * more (monthly instalments left out), then the most bought in any 365 days.
 * "406 MPs" = every MP with at least one IPSA line under the cost type
 * "TV licence", monthly instalments included (rechecked 23 November 2026).
 * "91 repayments out of 20,879 claims" counts every Scottish MP claim line in
 * public/data/scottish-mp-receipts.json with an amount repaid above zero.
 * Gifts: Register of Members' Financial Interests (Mar and Jun 2026 entries).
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

const POYNTON = {
  name: "Gregor Poynton",
  href: mp("livingston"),
  p: "Labour" as PartyKey,
  place: "Livingston",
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

/** Most full TV licences bought in any 12 months, all 650 UK seats, 2022 to 2027. */
const UK_TV: {
  name: string;
  seat: string;
  href?: string;
  p?: PartyKey;
  count: number;
  when: string;
}[] = [
  { name: "Gregor Poynton", seat: "Livingston", href: mp("livingston"), p: "Labour", count: 4, when: "Dec 2024 to Nov 2025" },
  {
    name: "Alistair Carmichael",
    seat: "Orkney and Shetland",
    href: mp("orkney-and-shetland"),
    p: "Lib Dem",
    count: 3,
    when: "June 2024 to June 2025",
  },
  { name: "Sammy Wilson", seat: "East Antrim", count: 3, when: "Nov 2022 to Nov 2023" },
  { name: "Liz Saville-Roberts", seat: "Dwyfor Meirionnydd", count: 3, when: "Mar 2025 to Feb 2026" },
  { name: "Llinos Medi", seat: "Ynys Môn", count: 3, when: "Jan 2025 to Nov 2025" },
];

/* ------------------------------------------------------------------ */
/* The article                                                         */
/* ------------------------------------------------------------------ */

export default function GregorPoyntonMpFourTvLicencesLivingston() {
  return (
    <Prose>
      <QuickTake
        items={[
          <>
            A TV licence covers a full year, yet Livingston MP{" "}
            <Link href={POYNTON.href}>Gregor Poynton</Link> claimed{" "}
            <strong>four in 11 months</strong>, totalling <strong>£688</strong>.
          </>,
          <>
            <strong>No other MP out of all 650 in the UK</strong> has claimed four full TV licences
            within a single year since 2022.
          </>,
          <>
            Taxpayers also picked up the bill for his <strong>office TV</strong> (£228.97), the
            aerial (£30) and a stand (£40.79).
          </>,
          <>
            On top of that, his <strong>£5,059 taxi bill</strong> in 2025/26 was the biggest of any
            Scottish MP.
          </>,
        ]}
      />

      <Spotlight
        person={POYNTON}
        kicker="18 December 2024 to 26 November 2025"
        amount="£688"
        headline="Four TV licences in 11 months, all paid by you."
        lines={[
          { meta: "18 Dec 2024 · Office Costs · TV licence", what: "TVLICENSING.CO.UK", amount: "£169.50" },
          { meta: "14 Feb 2025 · Office Costs · TV licence", what: "TVLICENSING.CO.UK", amount: "£169.50" },
          { meta: "4 Nov 2025 · paid in two parts", what: "TVLICENSING.CO.UK", amount: "£174.50" },
          { meta: "26 Nov 2025 · paid in two parts", what: "TVLICENSING.CO.UK", amount: "£174.50" },
        ]}
      >
        <p>
          The second licence landed just <strong>eight weeks</strong> after the first, and licences
          three and four went through <strong>22 days</strong> apart in the exact same month.
        </p>
      </Spotlight>

      {/* ------------------------------------------------------------ 1 */}
      <Finding n={1} id="four-licences">
        Four licences in 11 months
      </Finding>
      <P>
        One TV licence covers a single address for a full 12 months, and IPSA only allows an MP to
        claim one for their local office rather than their London flat or their own home.
      </P>
      <P>
        Labour&apos;s <Link href={POYNTON.href}>Gregor Poynton</Link> runs his Livingston office out
        of the Craigsfarm Community Hub in Craigshill, and his expense records show one office TV,
        one aerial and one stand.
      </P>
      <P>
        Even so, between December 2024 and November 2025, taxpayers ended up paying for four
        separate licences, with not a single note in IPSA&apos;s file explaining which addresses
        they covered or why four were bought.
      </P>

      <Tiles
        items={[
          { value: "4", label: "TV licences in 11 months", hot: true },
          { value: "£688", label: "for the four licences alone" },
          { value: "£988", label: "total TV bill, with the set, aerial and stand" },
        ]}
      />

      <Expand summary="See the proof: every TV line, word for word">
        <Receipt
          person={POYNTON}
          heading="IPSA records · TV licences · 2024/25 to 2026/27"
          lines={[
            { meta: "18 Dec 2024 · 2024/25", what: "TVLICENSING.CO.UK", amount: "£169.50" },
            { meta: "14 Feb 2025 · 2024/25", what: "TVLICENSING.CO.UK", amount: "£169.50" },
            { meta: "4 Nov 2025 · part 1", what: "TVLICENSING.CO.UK [200013634-164]", amount: "£54.98" },
            { meta: "4 Nov 2025 · part 2", what: "TVLICENSING.CO.UK [200013609-437]", amount: "£119.52" },
            { meta: "26 Nov 2025 · part 1", what: "TVLICENSING.CO.UK [200013634-163]", amount: "£72.67" },
            { meta: "26 Nov 2025 · part 2", what: "TVLICENSING.CO.UK [200013609-436]", amount: "£101.83" },
          ]}
          total={{ label: "Four licences · all paid · £0 repaid", amount: "£688.00" }}
          footer="Wording as printed by IPSA. IPSA split each November licence into two parts across its budget years, and added together each one is a full £174.50 licence."
        />
        <Receipt
          heading="IPSA records · The TV itself · 2024/25"
          lines={[
            { meta: "31 Oct 2024 · Equipment · Television", what: "TV Aerial Euipment", amount: "£30.00" },
            { meta: "4 Nov 2024 · Equipment · Television", what: "Office TV", amount: "£228.97" },
            { meta: "14 Feb 2025 · Stationery & printing", what: "TV Stand Purchase - Equipment", amount: "£40.79" },
          ]}
          total={{ label: "TV, aerial and stand", amount: "£299.76" }}
          footer="Wording and spelling as printed by IPSA. The TV stand was filed under stationery on the exact same day as the second licence."
        />
      </Expand>

      {/* ------------------------------------------------------------ 2 */}
      <Finding n={2} id="uk-number-one">
        Top of all 650 MPs in the UK
      </Finding>
      <P>
        Looking across five years of claims for all 650 MPs, <strong>406 MPs</strong> have put at
        least one TV licence on expenses.
      </P>
      <P>
        Only 12 other MPs ever reached three full licences inside a 12 month spell, and{" "}
        <strong>nobody else hit four</strong>.
      </P>

      <ChartFrame
        kicker="All 650 UK seats · 2022/23 to 2026/27"
        title="Most TV licences billed in any 12 months"
        caption="Source: IPSA claim files, all MPs. Five shown. Only Scottish MPs are linked."
      >
        <RankList
          max={4}
          rows={UK_TV.map((r) => ({
            key: r.name,
            who: r.p ? (
              <Who face name={r.name} href={r.href} p={r.p} note={r.seat} />
            ) : (
              <span className="flex min-w-0 flex-col gap-0.5">
                <span className="font-[620] text-[var(--ink)]">{r.name}</span>
                <span className="ui text-[13.5px] text-[var(--muted)]">{r.seat}</span>
              </span>
            ),
            side: r.when,
            value: r.count,
            label: `${r.count} licences`,
            colour: r.p ? PARTY[r.p].colour : "var(--rule-strong)",
            highlight: r.count === 4,
          }))}
        />
      </ChartFrame>

      <P>
        In Scotland alone, 29 MPs have billed taxpayers £10,754 for TV licences, and you can{" "}
        <Link href="/blog/scottish-mps-tv-licence-expenses">see the full Scottish list here</Link>.
      </P>

      {/* ------------------------------------------------------------ 3 */}
      <Finding n={3} id="other-claims">
        Scotland&apos;s biggest taxi bill, plus family flights and Pickfords
      </Finding>
      <P>
        In 2025/26, Poynton&apos;s overall bill reached <strong>£372,851</strong>, making him the
        seventh most expensive MP in Scotland. Next to the rest of his file, the TV licences are
        small change.
      </P>

      <Spotlight
        person={POYNTON}
        kicker="2025/26 · MP travel · Taxi"
        amount="£5,059"
        headline="Nearly £100 a week on taxis. Top in Scotland."
      >
        <p>
          Only one MP out of all 650 in the UK spent more on taxis that year, with almost the
          entire sum (£4,939) going on journeys between London and Livingston.
        </p>
      </Spotlight>

      <PointList
        items={[
          {
            key: "family",
            title: "£6,232 on family flights (2025/26)",
            children: (
              <>
                Fourth highest among the 44 MPs who claimed family flights that year, up from
                £2,325 the year before.
              </>
            ),
          },
          {
            key: "council",
            title: "£3,630 council tax on his IPSA funded home (2025/26)",
            children: (
              <>
                Paid to West Lothian Council on top of £20,800 in rent, with only one Scottish MP
                claiming more in council tax.
              </>
            ),
          },
          {
            key: "pickfords",
            title: "£4,223 to Pickfords, the removal firm",
            children: (
              <>
                Dated 24 January 2025, making it the biggest removals bill of any sitting Scottish
                MP since 2022.
              </>
            ),
          },
          {
            key: "pr",
            title: "£9,600 for a PR firm",
            children: (
              <>
                Paid to &ldquo;BB Partners Advisory Ltd - Comms and Media Support&rdquo; out of his
                staff pot in March 2025, on top of his own office team.
              </>
            ),
          },
          {
            key: "flights",
            title: "£24,291 on his own flights (2025/26)",
            children: (
              <>
                That sits alongside £1,525 on parking and £1,999 on hire cars, while next door in
                Edinburgh both <Link href={mp("edinburgh-south-west")}>Scott Arthur</Link> and{" "}
                <Link href={mp("edinburgh-north-and-leith")}>Tracy Gilbert</Link> spent under £700
                on flights and took the train instead.
              </>
            ),
          },
          {
            key: "promo",
            title: "£1,990 for Royal Mail door drops",
            children: (
              <>
                Plus £1,716 to BIG LIME SIGNS AND GRA and £1,084 on a video app called KAPWING PRO
                PLAN.
              </>
            ),
          },
        ]}
      />

      <P>
        Outside expenses, he also declared £1,110 worth of free sport tickets on his Register of
        Interests: £750 at Lord&apos;s cricket from a PR firm in June 2026, and £360 for four
        Carabao Cup final tickets from the FA in March 2026.
      </P>

      {/* ------------------------------------------------------------ 4 */}
      <Finding n={4} id="why-ipsa-paid">
        How did four licences slip past IPSA?
      </Finding>
      <P>
        If you look at any single £169.50 or £174.50 receipt in isolation, it looks completely
        routine because MPs are allowed a TV licence for their office.
      </P>
      <P>
        Put all four dates next to each other, though, and the pattern jumps straight out. Every
        claim was paid and not a single penny shows as repaid, which matches the wider picture
        across Scotland where MPs have paid back just 91 of 20,879 claims since 2022.
      </P>
      <P>
        That leaves three straightforward questions for{" "}
        <Link href={POYNTON.href}>Gregor Poynton</Link>:
      </P>

      <PointList
        items={[
          {
            key: "where",
            title: "Which buildings did four licences cover?",
            children: <>His records show one TV bought, with no address listed for any of the licences.</>,
          },
          {
            key: "refund",
            title: "Did TV Licensing refund any of them?",
            children: <>If any money was refunded, it never showed up back in IPSA&apos;s public log.</>,
          },
          {
            key: "taxis",
            title: "Why £5,059 on taxis in one year?",
            children: <>That is more than every other Scottish MP, and 648 of the 650 MPs in the UK.</>,
          },
        ]}
      />

      <Aside title="See the rest of Scotland's claims">
        <p>
          Four TV licences is only one slice of the file. You can also see{" "}
          <Link href="/blog/scottish-mps-tv-licence-expenses">all 29 MPs claiming TV licences</Link>,{" "}
          <Link href="/blog/worst-scottish-mp-expenses">standout Scottish MP expense claims</Link> or{" "}
          <Link href="/mp-expenses-scotland">every Scottish MP ranked</Link>.
        </p>
      </Aside>

      <PostCTA
        title="See all his TV claims (or check your own MP)"
        body="Open our live Receipt Finder on Gregor Poynton's TV claims to copy any receipt for TikTok or WhatsApp, or email him direct."
        href="/mp-expenses-scotland/search?mp=livingston&q=TV"
        cta="See the TV receipts"
      />
    </Prose>
  );
}
