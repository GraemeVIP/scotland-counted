import Link from "@/components/IntentLink";
import { Prose, P, Aside, PostCTA } from "@/components/Prose";

/*
 * Written with the graeme-writing skill. Figures: IPSA's published claims
 * for 2024/25 and 2025/26, category "MP Travel" (the MP's own trips) and
 * "Staff Travel", journey type "London-constituency MP & Staff". IPSA
 * publishes one yearly total per type of ticket, not single trips.
 */

import {
  type PartyKey,
  QuickTake,
  Finding,
  Spotlight,
  RankList,
  Who,
  Tiles,
  PointList,
  Expand,
} from "@/components/ExpenseKit";

const FINDINGS = 5;
const mp = (slug: string) => `/representatives/mps/${slug}`;

const SHANKS = {
  name: "Michael Shanks",
  href: mp("rutherglen"),
  p: "Labour" as PartyKey,
  place: "Rutherglen · UK Energy Minister",
};
const SULLIVAN = {
  name: "Kirsteen Sullivan",
  href: mp("bathgate-and-linlithgow"),
  p: "Labour" as PartyKey,
  place: "Bathgate and Linlithgow",
};

/** Share of each MP's own London plane and train money that went on planes, 2025/26. */
const SHARE: { name: string; slug: string; seat: string; air: number; rail: number }[] = [
  { name: "Kirsteen Sullivan", slug: "bathgate-and-linlithgow", seat: "Bathgate and Linlithgow", air: 18342, rail: 0 },
  { name: "Michael Shanks", slug: "rutherglen", seat: "Rutherglen", air: 11753, rail: 955 },
  { name: "Martin Rhodes", slug: "glasgow-north", seat: "Glasgow North", air: 6276, rail: 6977 },
  { name: "Chris Murray", slug: "edinburgh-east-and-musselburgh", seat: "Edinburgh East and Musselburgh", air: 5376, rail: 6339 },
  { name: "John Grady", slug: "glasgow-east", seat: "Glasgow East", air: 2782, rail: 9270 },
  { name: "Euan Stainbank", slug: "falkirk", seat: "Falkirk", air: 1070, rail: 6695 },
  { name: "Tracy Gilbert", slug: "edinburgh-north-and-leith", seat: "Edinburgh North and Leith", air: 529, rail: 10481 },
];
const pct = (a: number, r: number) => Math.round((a / (a + r)) * 100);

export default function EnergyMinisterMichaelShanksFlightsRutherglen() {
  return (
    <Prose>
      <QuickTake
        items={[
          <>
            Michael Shanks is the UK&apos;s <strong>Energy Minister</strong>, yet in 2025/26
            taxpayers paid £11,753 for his London flights compared with just £955 for trains.
          </>,
          <>
            His job is cutting the UK&apos;s carbon, and his own department&apos;s figures say a
            domestic flight puts out more than <strong>six times</strong> the carbon of a train.
          </>,
          <>
            That puts <strong>92%</strong> of his London travel spend on planes, whereas his own
            staff did the complete opposite and spent most of their travel money on trains.
          </>,
          <>
            Bathgate and Linlithgow MP Kirsteen Sullivan put <strong>£18,342 on planes and £0 on trains</strong>,
            meaning every single penny went on flying.
          </>,
          <>
            Fellow Labour MPs travelling from the exact same cities took the train instead, with
            Tracy Gilbert in Leith spending £10,481 on rail and just £529 on flights.
          </>,
        ]}
      />

      <Spotlight
        person={SHANKS}
        kicker="His own London travel, 2025/26 · paid by taxpayers"
        amount="92%"
        headline="The Energy Minister flies. His staff take the train."
        lines={[
          { meta: "The MP's own trips", what: "Air travel", amount: "£11,752.87" },
          { meta: "The MP's own trips", what: "Rail", amount: "£955.04" },
          { meta: "His staff's trips", what: "Rail", amount: "£1,879.05" },
          { meta: "His staff's trips", what: "Air travel", amount: "£665.78" },
        ]}
      >
        <p>
          His brief is steering the UK towards clean power, and Rutherglen sits just a few minutes
          by rail from Glasgow Central, where direct London trains run all day.
        </p>
      </Spotlight>

      {/* ------------------------------------------------------------ 1 */}
      <Finding n={1} of={FINDINGS} id="the-job">
        What the Energy Minister is there to do
      </Finding>
      <P>
        Michael Shanks has been an energy minister since July 2024 in the UK department for Energy
        Security and Net Zero. Net zero is the UK&apos;s legal pledge to stop adding to climate
        change by 2050, and his own brief is clean power: the plan to make all of the UK&apos;s
        electricity clean by 2030.
      </P>
      <P>
        His own department also publishes the official carbon figures UK firms use. Those numbers
        show that a UK flight puts out more than <strong>six times</strong> as much carbon as a
        train per person, mile for mile.
      </P>
      <Tiles
        items={[
          { value: "6.5x", label: "Carbon from a UK flight compared with a train, per person, by his own department's figures", hot: true },
          { value: "2050", label: "The year the UK has promised to reach net zero" },
          { value: "92%", label: "His own London travel money spent on planes, 2025/26", hot: true },
        ]}
      />
      <P>
        So the minister whose job is cutting UK carbon picked the mode of travel his own department
        says is over six times worse. And he put 92% of his London travel spend on it.
      </P>

      {/* ------------------------------------------------------------ 2 */}
      <Finding n={2} of={FINDINGS} id="energy-minister">
        The Energy Minister&apos;s travel bill
      </Finding>
      <P>
        Every Scottish MP can claim for trips between home and Westminster. IPSA (the body that
        pays MPs&apos; expenses) publishes yearly totals showing what each MP spent on planes and
        trains.
      </P>
      <P>
        In 2025/26, Michael Shanks spent <strong>£11,753</strong> of public money on London flights
        and just <strong>£955</strong> on trains. The year before it was £7,138 on planes and £1,039
        on trains.
      </P>
      <P>
        His own staff did the same journey mostly by rail, billing <strong>£1,879 on trains</strong>{" "}
        and £666 on planes. So the people working for him take the train, while the clean power
        minister flies.
      </P>

      {/* ------------------------------------------------------------ 3 */}
      <Finding n={3} of={FINDINGS} id="sullivan">
        Bathgate and Linlithgow&apos;s MP: £0 on trains
      </Finding>
      <Spotlight
        person={SULLIVAN}
        kicker="Her own London travel, 2025/26 · paid by taxpayers"
        amount="100%"
        headline="£18,342 on planes. Not one train ticket."
        lines={[
          { meta: "The MP's own trips", what: "Air travel", amount: "£18,342.27" },
          { meta: "The MP's own trips", what: "Rail", amount: "£0.00" },
          { meta: "Her staff's trips", what: "Rail", amount: "£1,052.50" },
        ]}
      >
        <p>
          Linlithgow is about 20 minutes by train from Edinburgh Waverley. Even the year before,
          she put £15,190 on planes and just £192 on rail.
        </p>
      </Spotlight>
      <P>
        Her staff spent £1,052 on London trains in 2025/26, while she didn&apos;t claim a single
        rail ticket. Back on 8 January 2025, speaking in Parliament, she talked about getting
        people to make the &ldquo;shift from their cars to public transport&rdquo;. Her own London
        travel was 100% by plane.
      </P>

      {/* ------------------------------------------------------------ 4 */}
      <Finding n={4} of={FINDINGS} id="neighbours">
        Their neighbours take the train
      </Finding>
      <P>
        You can&apos;t blame distance here, because Labour MPs from the exact same towns and cities
        make the trip mostly by rail. Here is the share of each MP&apos;s London plane and train
        spend that went on flights in 2025/26.
      </P>

      <RankList
        max={100}
        rows={SHARE.map((r) => ({
          key: r.name,
          who: <Who face name={r.name} href={mp(r.slug)} p="Labour" note={r.seat} />,
          side: `£${r.air.toLocaleString("en-GB")} planes · £${r.rail.toLocaleString("en-GB")} trains`,
          value: pct(r.air, r.rail),
          label: `${pct(r.air, r.rail)}% planes`,
        }))}
      />

      <Tiles
        items={[
          { value: "100%", label: "Kirsteen Sullivan's London plane and train money spent on planes", hot: true },
          { value: "92%", label: "Michael Shanks, the UK Energy Minister", hot: true },
          { value: "5%", label: "Tracy Gilbert, Edinburgh North and Leith" },
        ]}
      />

      <P>
        If Tracy Gilbert can get from Leith to London by train, there&apos;s no real reason an MP 20
        minutes up the line can&apos;t do the same. And if John Grady can take the rail route from
        Glasgow East, so can the UK&apos;s Energy Minister from Rutherglen.
      </P>

      {/* ------------------------------------------------------------ 5 */}
      <Finding n={5} of={FINDINGS} id="why-nobody-saw-it">
        Why nobody spotted this until now
      </Finding>
      <P>
        As far as we can find, nobody has reported this before, not a paper and not a TV channel.
        That isn&apos;t by accident either. IPSA used to publish travel claim by claim, but it
        stopped. Now each MP gets one yearly sum per ticket type, buried inside a{" "}
        <strong>59,503 line</strong> spreadsheet for 2025/26 alone, with no flights versus trains
        table unless you build it yourself.
      </P>
      <P>
        Most newsrooms don&apos;t have the hours to dig that out. We aren&apos;t traditional
        journalists: we just go through the public files line by line for every Scottish MP and put
        the numbers side by side. That&apos;s how this turned up.
      </P>

      <PointList
        items={[
          {
            key: "trips",
            title: "Does this count trips?",
            children: (
              <>No. IPSA only publishes an annual total for each ticket type, so we can compare spending rather than individual journeys.</>
            ),
          },
          {
            key: "minister",
            title: "Is any of this his minister travel?",
            children: (
              <>No. These figures cover trips between home and Westminster claimed through IPSA, whereas ministerial travel is paid separately by his department.</>
            ),
          },
          {
            key: "staff",
            title: "Are staff or family trips included?",
            children: <>No. The main percentages cover only the MP&apos;s own trips, and we show staff travel separately.</>,
          },
        ]}
      />

      <Expand summary="How we worked this out">
        <div className="space-y-3 text-[16px] leading-[1.6] text-[var(--ink-2)]">
          <p>
            Every figure comes straight from IPSA&apos;s published claims for 2024/25 and 2025/26.
            We pulled the MP&apos;s own travel only (IPSA&apos;s &ldquo;MP Travel&rdquo;) for trips
            between London and their constituency, and took staff trips from &ldquo;Staff Travel&rdquo;
            on the exact same route.
          </p>
          <p>
            The flight share is simply plane spend divided by combined plane and train spend, leaving
            taxis, airport parking and car mileage to one side.
          </p>
          <p>
            The carbon comparison uses the UK government&apos;s 2025 conversion factors published by
            his own department. A domestic flight produces 0.229 kg of carbon dioxide equivalent per
            person per kilometre once you include the extra warming effect at altitude, compared with
            0.035 kg for national rail, which works out at roughly 6.5 times higher for flying.
          </p>
        </div>
      </Expand>

      <Aside title="More on MPs' travel">
        <p>
          See{" "}
          <Link href="/blog/scottish-mps-london-homes-152-sitting-days">
            what it cost to house and fly Scottish MPs to London
          </Link>
          , or{" "}
          <Link href="/mp-expenses-scotland">every Scottish MP&apos;s expenses</Link>.
        </p>
      </Aside>

      <PostCTA
        title="Check your own MP"
        body="Search every Scottish MP's claims, including flights and trains."
        href="/mp-expenses-scotland/search"
        cta="Search MP receipts"
      />
    </Prose>
  );
}
