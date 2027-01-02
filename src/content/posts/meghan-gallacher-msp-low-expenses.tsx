import Link from "@/components/IntentLink";
import { Prose, P, Aside, PostCTA } from "@/components/Prose";

/*
 * Written with the graeme-writing skill. Figures: Holyrood's own expense
 * files (allowances_member_transactions, claim months May 2021 to June
 * 2025), compared across the 63 MSPs who sat before 2026 and still sit
 * now (Tim Eagle joined in November 2023). The flat groups come from Annex A of the MSP expenses rules.
 */

import {
  type PartyKey,
  QuickTake,
  Finding,
  Face,
  Party,
  RankList,
  Who,
  Tiles,
  PointList,
  Expand,
} from "@/components/ExpenseKit";

const FINDINGS = 3;
const msp = (path: string) => `/representatives/msps/${path}`;

const GALLACHER = {
  name: "Meghan Gallacher",
  href: msp("regions/central-scotland-and-lothians-west/meghan-gallacher"),
  p: "Conservative" as PartyKey,
};
const SIMPSON = {
  name: "Graham Simpson",
  href: msp("regions/central-scotland-and-lothians-west/graham-simpson"),
  p: "Reform UK" as PartyKey,
};

/** 2024/25 totals for the 63 MSPs who sat before 2026 and still sit. */
const LOWEST: { name: string; href?: string; p: PartyKey; note: string; cost: number; her?: boolean }[] = [
  { name: "Lorna Slater", href: msp("constituencies/edinburgh-central"), p: "Greens", note: "Edinburgh Central", cost: 13611 },
  { name: "Meghan Gallacher", href: GALLACHER.href, p: "Conservative", note: "Central Scotland and Lothians West", cost: 15764, her: true },
  { name: "Ivan McKee", href: msp("constituencies/glasgow-easterhouse-and-springburn"), p: "SNP", note: "Glasgow Easterhouse and Springburn", cost: 16653 },
  { name: "Claire Baker", href: msp("regions/mid-scotland-and-fife/claire-baker"), p: "Labour", note: "Mid Scotland and Fife", cost: 18266 },
];

export default function MeghanGallacherMspLowExpenses() {
  return (
    <Prose>
      <QuickTake
        items={[
          <>
            In 2024/25, Meghan Gallacher billed taxpayers <strong>£15,764</strong>, less than half
            the £33,693 typical MSP total.
          </>,
          <>
            She hasn&apos;t claimed <strong>a single penny for travel</strong> since 2021, not one
            train ticket and not one mile of driving.
          </>,
          <>
            Across four full years of records, her Edinburgh hotel bills came to just{" "}
            <strong>£2,369</strong> in total.
          </>,
          <>
            <Link href={SIMPSON.href}>Graham Simpson</Link> represents the exact same region, yet in
            2024/25 he billed <strong>£34,416</strong>, more than double her total.
          </>,
        ]}
      />

      <div className="not-prose my-10 overflow-hidden rounded-[var(--r-m)] border border-[var(--rule)] border-l-[6px] border-l-[var(--good)] bg-[color-mix(in_srgb,var(--good)_6%,var(--surface))] px-5 py-6 sm:px-7">
        <div className="flex items-center gap-4">
          <Face name={GALLACHER.name} href={GALLACHER.href} size={72} />
          <div className="min-w-0">
            <p className="ui text-[13px] font-[660] uppercase tracking-[0.06em] text-[var(--muted)]">
              Her bill to taxpayers, 2024/25
            </p>
            <Link href={GALLACHER.href} className="text-[20px] font-[680]">
              Meghan Gallacher MSP
            </Link>
            <div className="mt-1">
              <Party p="Conservative" note="Central Scotland and Lothians West" />
            </div>
          </div>
        </div>
        <p className="figure-num mt-5 text-[44px] leading-none text-[var(--good-text)]">£15,764</p>
        <p className="mt-3 text-[17px] leading-[1.6] text-[var(--ink-2)]">
          Less than half what the typical MSP billed, with £0 claimed on travel and no Edinburgh flat.
        </p>
      </div>

      <P>
        Most of our MSP expenses pieces focus on eye watering bills for flats, hotels, leaflets and
        gadgets. That&apos;s fair enough, of course, but it&apos;s only right to show what it looks
        like when someone keeps costs down.
      </P>
      <P>
        We checked every claim from the 63 MSPs who sat at Holyrood before 2026 and still sit
        today. One name kept landing right near the bottom.
      </P>

      {/* ------------------------------------------------------------ 1 */}
      <Finding n={1} of={FINDINGS} id="lowest">
        Second lowest of 63 MSPs
      </Finding>
      <P>
        Across 2024/25, only one of those 63 MSPs cost less than Meghan Gallacher, and that was{" "}
        <Link href={msp("constituencies/edinburgh-central")}>Lorna Slater</Link>. Edinburgh MSPs
        can&apos;t claim for hotels or a flat at all, so their bills naturally start lower.
      </P>

      <RankList
        rows={LOWEST.map((r) => ({
          key: r.name,
          who: <Who face name={r.name} href={r.href} p={r.p} note={r.note} />,
          value: r.cost,
          label: `£${r.cost.toLocaleString("en-GB")}`,
          colour: r.her ? "var(--good)" : "var(--rule-strong)",
          highlight: r.her,
        }))}
      />

      <P>
        It wasn&apos;t a one off either. In 2023/24 she billed £15,504 while the typical MSP came in
        at £33,107.
      </P>

      {/* ------------------------------------------------------------ 2 */}
      <Finding n={2} of={FINDINGS} id="no-travel">
        Not a penny on travel in four years
      </Finding>
      <P>
        Every MSP can claim for travelling between home and Holyrood by train or car, and most do.
        Among the 63 MSPs we checked, the typical four year travel bill was <strong>£9,517</strong>{" "}
        including staff trips, or £6,710 for the MSP&apos;s own trips alone.
      </P>
      <P>
        Meghan Gallacher has claimed <strong>nothing at all</strong> across four years of published
        files. Only three of the 63 MSPs we checked sit on a travel bill of zero, and she is one of
        them.
      </P>

      <Tiles
        items={[
          { value: "£0", label: "Her travel claims, May 2021 to June 2025" },
          { value: "£2,369", label: "Her Edinburgh hotels across the same four years" },
          { value: "£0", label: "Edinburgh flat. She has never billed for one" },
        ]}
      />

      <P>
        She keeps her local office costs modest too, with rent and service charges in Lanarkshire
        coming to roughly £3,400 a year.
      </P>

      {/* ------------------------------------------------------------ 3 */}
      <Finding n={3} of={FINDINGS} id="same-region">
        Same region, very different bill
      </Finding>
      <P>
        <Link href={SIMPSON.href}>Graham Simpson</Link> covers the exact same region and sat as a
        Conservative alongside her until he switched to Reform UK in August 2025. Because he lives
        in East Kilbride, Holyrood&apos;s postcode rules put him in the group allowed to rent an
        Edinburgh flat, which he does.
      </P>

      <Tiles
        items={[
          { value: "£15,764", label: "Meghan Gallacher, 2024/25" },
          { value: "£34,416", label: "Graham Simpson, 2024/25", hot: true },
          { value: "22,544", label: "Car miles Simpson claimed in four years. Hers: none", hot: true },
        ]}
      />

      <P>
        Same patch of Scotland, same job, yet one MSP cost you less than half what the other did.
        That gap is why we&apos;ve{" "}
        <Link href="/blog/msp-edinburgh-flats-commuter-belt">looked closely at the Edinburgh flat rules</Link>.
        If one MSP can keep costs this low, the rest can clearly do far better.
      </P>

      <PointList
        items={[
          {
            key: "leaflets",
            title: "Where does her money go?",
            children: (
              <>
                Most of it goes on printing and posting her annual report to households across the
                region, which came to £8,750 in March 2025 and is her largest single cost by a wide
                margin.
              </>
            ),
          },
          {
            key: "flat",
            title: "Could she have had a flat?",
            children: (
              <>
                Eligibility depends on where an MSP lives, and we don&apos;t publish home addresses.
                Only homes in Group 3 seats (more than 90 minutes away) qualify for a flat, whereas
                all North Lanarkshire seats sit in Group 2 for hotel nights only, and she has never
                claimed for a flat.
              </>
            ),
          },
          {
            key: "staff",
            title: "What about staff pay?",
            children: (
              <>
                Staff salaries aren&apos;t published in Holyrood&apos;s transaction files, so they
                are left out for every MSP here. Smaller staff costs such as train fares do appear
                in the files, and we included those across the board to keep the comparison fair.
              </>
            ),
          },
        ]}
      />

      <Expand summary="How we worked this out">
        <div className="space-y-3 text-[16px] leading-[1.6] text-[var(--ink-2)]">
          <p>
            Every figure comes from Holyrood&apos;s published expense files, adding up each
            MSP&apos;s claims by year. Staff wages aren&apos;t in those files, though smaller staff
            costs like train fares are, and we counted those for every MSP.
          </p>
          <p>
            We compared the 63 MSPs who sat at Holyrood before 2026 and still sit today. Most served
            from May 2021 (Tim Eagle joined in November 2023), and the files run to June 2025. The
            typical figure is the median across those 63 MSPs so a few very high bills don&apos;t
            skew it.
          </p>
          <p>
            Travel covers every claim for trips and car miles by the MSP and their staff, while the
            £6,710 figure counts the MSP&apos;s own trips only. Simpson&apos;s home town comes from
            what he told Parliament on 11 November 2026.
          </p>
        </div>
      </Expand>

      <Aside title="More on MSP expenses">
        <p>
          See how{" "}
          <Link href="/blog/msp-edinburgh-flats-commuter-belt">
            taxpayers rent Edinburgh flats for MSPs who live 50 miles away
          </Link>
          , or the full{" "}
          <Link href="/blog/msp-expenses-scotland-investigation">MSP expenses investigation</Link>.
        </p>
      </Aside>

      <PostCTA
        title="Check your own MSP"
        body="Look up any MSP's claims, line by line."
        href="/mp-expenses-scotland/search?who=msp"
        cta="Search MSP receipts"
      />
    </Prose>
  );
}
