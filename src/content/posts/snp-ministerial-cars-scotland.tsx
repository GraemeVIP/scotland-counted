import Image from "next/image";
import { H2, Lead, P, Prose } from "@/components/Prose";
import { Face } from "@/components/ExpenseKit";
import SharePage from "@/components/SharePage";

// Calendar years 2024 and 2025. The last column is a subset of the two years.
const ministers: [string, number, number, number][] = [
  ["Neil Gray", 420, 410, 0],
  ["Angela Constance", 362, 331, 1],
  ["Tom Arthur", 311, 295, 0],
  ["Kate Forbes", 235, 328, 90],
  ["Shirley-Anne Somerville", 274, 279, 0],
  ["Fiona Hyslop", 261, 282, 0],
  ["Natalie Don-Innes", 280, 260, 0],
  ["Jenny Gilruth", 241, 250, 0],
  ["Shona Robison", 263, 224, 0],
  ["Paul McLennan", 332, 135, 0],
  ["Jim Fairlie", 224, 195, 4],
  ["Gillian Martin", 188, 177, 69],
  ["Maree Todd", 176, 172, 29],
  ["Richard Lochhead", 102, 224, 10],
  ["Jenni Minto", 187, 137, 2],
  ["Jamie Hepburn", 174, 133, 0],
  ["Mairi McAllan", 140, 164, 2],
  ["Mairi Gougeon", 148, 152, 14],
  ["Kaukab Stewart", 118, 162, 1],
  ["Siobhian Brown", 137, 126, 56],
  ["Angus Robertson", 140, 91, 0],
  ["Graeme Dey", 86, 74, 0],
  ["Alasdair Allan", 75, 73, 1],
  ["Christina McKelvie", 137, 0, 0],
  ["Ivan McKee", 44, 62, 0],
  ["Joe Fitzpatrick", 67, 0, 0],
  ["Michael Matheson", 42, 0, 0],
  ["Ben Macpherson", 0, 24, 0],
  ["Emma Roddick", 23, 0, 0],
  ["George Adam", 13, 0, 0],
  ["Elena Whitham", 8, 0, 1],
];

const routes = [
  { name: "Kate Forbes", trips: 90, route: "84 between Dingwall and Edinburgh" },
  { name: "Gillian Martin", trips: 69, route: "63 between Aberdeen and Edinburgh" },
  { name: "Siobhian Brown", trips: 56, route: "All 56 between Ayr and Edinburgh" },
  { name: "Maree Todd", trips: 29, route: "19 between Ullapool and Edinburgh" },
];

function MinisterPortrait({ name }: { name: string }) {
  return (
    <div className="relative aspect-[3/2] w-full overflow-hidden bg-[var(--surface-2)]">
      <Image
        src={`/images/representatives/msps/${name.toLowerCase().replaceAll(" ", "-")}.jpg`}
        alt={name}
        fill
        sizes="(max-width: 540px) 90vw, 330px"
        className="object-cover object-top"
      />
    </div>
  );
}

function MostTrips({ name, period, total, detail }: {
  name: string;
  period: string;
  total: number;
  detail: string;
}) {
  return (
    <figure className="grid items-center overflow-hidden rounded-[var(--r-m)] bg-[#04112f] text-white sm:grid-cols-2">
      <MinisterPortrait name={name} />
      <figcaption className="px-5 py-5 sm:py-3">
        <p className="text-[16px] font-semibold text-[#ffcf58]">{period}</p>
        <p className="mt-1 text-[24px] font-bold leading-tight">{name}</p>
        <p className="my-2 flex items-baseline gap-2 text-[20px] font-semibold">
          <strong className="text-[60px] leading-none tracking-tight text-[#ffcf58]">{total}</strong> trips
        </p>
        <p className="text-[16px] leading-snug">{detail}</p>
      </figcaption>
    </figure>
  );
}

function JourneyTable() {
  return (
    <div className="my-7 divide-y divide-[var(--rule)] rounded-[var(--r-m)] border border-[var(--rule)] bg-[var(--surface)] px-4">
      {ministers.map(([name, first, second, personal], i) => (
        <details key={name} className="group">
          <summary className="cursor-pointer list-none py-3 text-[17px] font-semibold">
            <span className="flex items-center gap-2 sm:gap-3">
              <span className="w-6 shrink-0 text-[15px] text-[var(--ink-2)]">{i + 1}</span>
              <Face name={name} href="/representatives/msps/" size={52} />
              <span className="min-w-0 grow wrap-anywhere">{name}</span>
              <span className="tabular-nums">{first + second}</span>
              <span aria-hidden="true" className="text-[var(--action-text)] group-open:rotate-45">+</span>
            </span>
            <span className="mt-2 block h-2 rounded-full bg-[var(--surface-2)]">
              <span className="block h-full rounded-full bg-[var(--action-text)]" style={{ width: `${(first + second) / 830 * 100}%` }} />
            </span>
          </summary>
          <p className="pb-4 text-[16px] leading-relaxed">
            {first} in 2024 and {second} in 2025. {personal === 0 ? "None" : personal} of the {first + second} entries had a personal address at both ends.
          </p>
        </details>
      ))}
    </div>
  );
}

export default function MinisterialCars() {
  return (
    <Prose>
      <H2 id="addresses">The four ministers behind 244 trips</H2>
      <Lead>Out of 280 government car trips between private addresses in 2024 and 2025, <strong>four SNP ministers made 244</strong>. They were Kate Forbes, Gillian Martin, Siobhian Brown and Maree Todd.</Lead>
      <P>Look at <a className="underline" href="https://www.gov.scot/publications/ministerial-engagements-travel-and-gifts-9-to-31-may-2024/">Monday 20 May 2024</a>. A government driver picked Kate Forbes up from a private address in Dingwall and took her to one in Edinburgh. On Thursday it was Edinburgh back to Dingwall, and on the following Monday it was Dingwall to Edinburgh again.</P>
      <P>Across those two years, we counted <strong>84 trips between Dingwall and Edinburgh</strong> for Forbes alone. Here is how all four ministers’ private address runs stack up.</P>
      <div className="grid gap-4 min-[540px]:grid-cols-2">
        {routes.map(({ name, trips, route }) => (
          <figure key={name} className="overflow-hidden rounded-[var(--r-m)] border border-[var(--rule)] bg-[var(--surface)]">
            <MinisterPortrait name={name} />
            <figcaption className="p-4">
              <p className="text-[22px] font-bold leading-tight">{name}</p>
              <p className="my-2 text-[18px] font-semibold text-[var(--action-text)]">
                <strong className="text-[38px] leading-none">{trips}</strong> trips
              </p>
              <p className="text-[17px] leading-snug text-[var(--ink-2)]">{route}</p>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="text-[15px] text-[var(--ink-2)]">Trips between private addresses in 2024 and 2025. Photos © Scottish Parliament.</p>

      <H2 id="constance">Angela Constance tops the 2026 car logs with 199 trips in eight months</H2>
      <MostTrips
        name="Angela Constance"
        period="January to August 2026"
        total={199}
        detail="First for all car trips in the published logs"
      />
      <Lead>That works out at nearly 25 trips a month for Constance. Tom Arthur came second with 187, and Jenny Gilruth was third with 178.</Lead>
      <P>In total, we counted <strong>2,445 ministerial car trips</strong> over those eight months, with 47 between private addresses. To be clear, <strong>none of Constance’s 199 trips had a private address at both ends.</strong></P>
      <P>Constance had already finished second over the two years before that. She logged <strong>693 trips</strong> in all (362 in 2024 and 331 in 2025), and just one of those ran between two private addresses.</P>
      <P>Only Neil Gray logged more trips in those two full years, while Maree Todd came 13th with 348. <a className="underline" href="#ranking">See all 31 ministers ranked below</a>.</P>
      <P>Keep in mind how the logs work. A trip out and back counts as two, the First Minister’s travel is left out on police advice, and the sheets never print what each run cost.</P>

      <H2 id="rules">When taxpayers should pay</H2>
      <P>Winning a seat as an MSP does not come with a chauffeur. Once an MSP becomes a minister, though, their office can book a car and driver from a fleet shared across ministers and officials.</P>
      <P>Whether the public should pay comes down to the main purpose of the trip. Travelling from home to Holyrood for a government meeting is covered, whereas the rules say taxpayers should not pay if the main reason is a party event.</P>
      <P>The <a className="underline" href="https://www.gov.scot/publications/scottish-ministerial-code-2025-edition/pages/12/">Scottish Ministerial Code</a> allows ministers to use official cars for government work, including home to office trips. It also asks them to use public transport where they can.</P>
      <P>The <a className="underline" href="https://www.gov.scot/publications/foi-202400412114/">car service rules</a> draw a firm line too: <strong>taxpayers should not pay for trips made mainly for private or party reasons.</strong> The same rule applies to journeys mainly for local constituency work as an MSP.</P>

      <H2 id="alternatives">The train alternative</H2>
      <P>Gillian Martin logged 63 car trips between private addresses in Aberdeen and Edinburgh. That raises an obvious question: how many of those runs could have been done by train with a car waiting at the station?</P>
      <P>The government’s own rules suggest exactly that for longer trips, naming Aberdeen, Edinburgh and Glasgow as places where a car or taxi can meet the train. Nothing in the logs tells us whether anyone checked that option for Martin’s journeys.</P>
      <P>When the in house fleet cannot supply a car and driver, the policy is to book a private firm instead. In 2024/25 alone, taxpayers paid <strong>£180,807</strong> to private hire firms across the service.</P>
      <P>We still cannot tell how often driving themselves, taking a bus, or getting the train would have come in cheaper. The published files never show what alternatives staff priced up.</P>

      <H2 id="oversight">The government doesn’t routinely keep requests for ministerial cars</H2>
      <P>Who cleared Neil Gray’s car trips to football matches? A freedom of information request asked for the emails and records behind those checks, and the reply exposed a wider gap.</P>
      <P>In its <a className="underline" href="https://www.gov.scot/binaries/content/documents/govscot/publications/foi-eir-release/2025/03-a/foi-202500451287/documents/foi-202500451287---information-released---annex/foi-202500451287---information-released---annex/govscot%3Adocument/FOI%2B202500451287%2B-%2BInformation%2BReleased%2B-%2BAnnex.pdf#page=177">reply on page 177</a>, the Scottish Government said ministers’ offices send requests to the car service, yet <strong>“these are not routinely kept”</strong>.</P>
      <P>Think about what that means for the 280 private address journeys. On Kate Forbes’s run from Dingwall to Edinburgh on 20 May, the log shows where she went, not what the trip was for, who checked it, or whether she repaid anything.</P>
      <P>We could find no rule in the published code or car guidance saying a minister’s team must log a written reason or get outside sign off for trips like these.</P>
      <P>Ministers have to be able to defend their travel in public. For anything outside normal duties, Scotland’s top civil servant’s office should approve special terms, and the car service bills the minister if money is owed.</P>

      <H2 id="booking">How Neil Gray’s office booked a week’s trips</H2>
      <P>One <a className="underline" href="https://www.gov.scot/publications/foi-202500451287/">email thread released by the government</a> shows how bookings work in practice. <strong>To be fair, that email does not list any trips between two private addresses.</strong></P>
      <P>For the Tuesday, Gray’s office asked for a car from home to Bute House, then on to Parliament and back home. The car service confirmed the week’s bookings within 12 minutes, though the emails do not show if checks happened elsewhere.</P>
      <figure id="booking-email" className="overflow-hidden rounded-[var(--r-m)] border border-[var(--rule)]">
        <div className="bg-[#04112f] p-5 text-white">
          <p className="text-[16px] font-semibold">Friday 24 January 2025</p>
          <p className="mt-1 text-[clamp(24px,5vw,36px)] font-bold leading-tight text-[#ffcf58]">Booked in 12 minutes</p>
          <dl className="mt-4 space-y-3 text-[17px] leading-snug">
            <div className="flex gap-3"><dt className="shrink-0 font-bold">10.29am</dt><dd>Neil Gray’s office asks for cars for the week ahead.</dd></div>
            <div className="flex gap-3"><dt className="shrink-0 font-bold">10.41am</dt><dd>The car service replies, “All booked in for next week.”</dd></div>
          </dl>
        </div>
        <a href="/images/editorial/neil-gray-car-booking-24-january-2025.png" className="block bg-white">
          <Image
            src="/images/editorial/neil-gray-car-booking-24-january-2025.png"
            width={1370}
            height={2055}
            unoptimized
            className="block h-auto w-full"
            alt="Open the full size email exchange. The Government Car Service reply at 10.41am appears above the request sent at 10.29am on behalf of the Health Secretary."
          />
        </a>
        <figcaption className="border-t border-[var(--rule)] p-4 text-[15px] leading-relaxed">
          Select the image to enlarge it. The reply appears first. The Scottish Government removed names and some travel times before release. © Crown copyright, <a className="underline" href="https://www.gov.scot/binaries/content/documents/govscot/publications/foi-eir-release/2025/03-a/foi-202500451287/documents/foi-202500451287---information-released---annex/foi-202500451287---information-released---annex/govscot%3Adocument/FOI%2B202500451287%2B-%2BInformation%2BReleased%2B-%2BAnnex.pdf#page=110">Document 16, page 110</a>.
        </figcaption>
      </figure>
      <P><a className="underline" href="/data/scotland-ministerial-personal-address-journeys.csv" download>Download the dates, places and links to the original logs</a>. The file also covers the 47 trips logged from January to August 2026.</P>

      <SharePage
        title="280 government car trips between private addresses"
        text="Scotland Counted exclusive analysis. Four SNP ministers made 244 of the 280 government car journeys between private addresses in 2024 and 2025."
        label="Share the findings"
        className="[&>span]:text-[15px] [&>a]:text-[15px] [&>button]:text-[15px]"
      />

      <a
        className="inline-block text-[16px] font-semibold underline underline-offset-4"
        href="/og?path=%2Fblog%2Fsnp-ministerial-cars-scotland"
        download="scotland-counted-280-car-trips.png"
      >
        Download the graphic showing the 280 trips
      </a>

      <H2 id="bill">The cost of the whole service</H2>
      <P>Ministers and officials share the same pool of cars and drivers, and the fleet also carries guests and delivers papers. Because the government does not track what each run costs, we cannot put a firm price on the 280 journeys.</P>
      <figure className="my-7 rounded-[var(--r-m)] bg-[#04112f] p-5 text-white sm:p-8">
        <figcaption className="text-[17px] font-semibold leading-snug">Scottish Government Car Service: April 2024 to March 2025</figcaption>
        <div className="my-3 text-[clamp(2rem,9vw,5.25rem)] font-extrabold leading-tight tracking-tight text-[#ffcf58]">£1,447,243</div>
        <p className="mb-5 text-[19px]">That works out at <strong>£3,965 a day</strong> for the whole service.</p>
        <dl className="divide-y divide-white/25 border-y border-white/25 text-[16px]">
          {[
            ["Staff", "£1,108,811"],
            ["Private hire firms", "£180,807"],
            ["Servicing and repairs", "£90,758"],
            ["Fuel", "£59,512"],
            ["Travel and living expenses", "£7,355"],
          ].map(([label, amount]) => (
            <div key={label} className="flex justify-between gap-3 py-3">
              <dt>{label}</dt>
              <dd className="font-semibold tabular-nums">{amount}</dd>
            </div>
          ))}
        </dl>
        <a className="mt-5 inline-block text-[15px] text-white underline underline-offset-4" href="https://www.gov.scot/publications/foi-202500483301/">Read the Scottish Government’s figures</a>
      </figure>
      <P>Of the 280 private address trips, 170 fell in that April 2024 to March 2025 year. The £1.45 million bill above covers everything the fleet did across those twelve months.</P>
      <P>Add up the three years to March 2025 and taxpayers paid <strong>£4,331,352</strong> to run the service.</P>

      <H2 id="questions">Four questions for the Scottish Government</H2>
      <ol className="list-decimal space-y-4 pl-6 text-[18px] leading-relaxed marker:font-bold">
        <li>Can a minister’s office book a car simply by saying the trip is for work? For each of the 280 trips, what proof did officials ask for, who checked it, and who signed it off?</li>
        <li>Did any minister pay money back? If so, which trips did that cover and how much did they repay?</li>
        <li>How often did staff check what it would cost to drive, take a bus, or take a train and taxi? How did those costs compare with booking a driver?</li>
        <li>What did the £180,807 paid to private hire firms in 2024/25 cover? Which private address runs did they make, and what did they charge?</li>
      </ol>

      <H2 id="gray">Neil Gray led the list in 2024 and 2025</H2>
      <MostTrips
        name="Neil Gray"
        period="January 2024 to December 2025"
        total={830}
        detail="First for all car trips across the two full years"
      />
      <P>Gray’s 830 trips took place across 297 days. On <strong>15 May 2024</strong> alone, the car log lists <strong>seven separate trips</strong>.</P>
      <P>His first stop was Pittodrie, home of Aberdeen FC, followed by St Machar Academy, Aberdeen Sports Village, Robert Gordon University and the Brig O’Don restaurant. From there it was back to Pittodrie for the game against Livingston, with the last trip going to a personal address.</P>
      <P>Because the log counts each stop as the end of a journey, it does not tell us how many cars or drivers were used that day.</P>
      <P>Gray told Parliament he went as a guest of Aberdeen Football Community Trust while in the city for Mental Health Awareness Week. He apologised for giving the impression he was there more as a fan than a minister, and said he should have gone to a wider range of games.</P>

      <H2 id="ranking">All 31 ministers ranked by trips in 2024 and 2025</H2>
      <P>Every one of the 31 ministers in these files was an SNP member simply because it was the party in government. Opposition MSPs do not get ministerial cars, and some ministers held office for only part of those two years.</P>
      <P>Because the First Minister’s travel is left out on police advice, neither John Swinney nor Humza Yousaf appears here.</P>
      <P>Tap any name below to see the split by year and how many trips had a personal address at both ends. A trip out and back counts as two.</P>
      <P><strong>The top 13 ministers alone accounted for 6,905 journeys, or 69.3% of the total.</strong></P>
      <JourneyTable />
      <p className="text-[15px] leading-relaxed text-[var(--ink-2)]">
        Portraits © Scottish Parliament, except <a className="underline" href="https://www.flickr.com/photos/scottishgovernment/52781265451/">Christina McKelvie’s portrait</a> by the Scottish Government, resized under <a className="underline" href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>.
      </p>

      <H2 id="check">Check the figures</H2>
      <P><a className="underline" href="/data/scotland-ministerial-car-totals.csv" download>Download every minister’s totals</a>, or <a className="underline" href="https://www.gov.scot/collections/ministerial-engagements-travel-and-gifts/">open the government’s monthly files</a> and check the Car Journeys tab.</P>
      <P>We worked through 25 Scottish Government releases for 2024 and 2025, with May 2024 published in two parts. Across the Car Journeys sheets, we counted 9,968 logged trips.</P>
      <P>We counted every entry with a date, a start point and an end point. Ten rows repeated a route already logged for the same person that day, and we kept them in because people can make the same trip twice and two ministers sharing a car can each appear on the books.</P>
      <P>A trip only went into the 280 total if both ends read “personal address”. We also merged entries for Natalie Don and Natalie Don-Innes, as both names refer to the same MSP.</P>
      <p className="text-[15px] leading-relaxed text-[var(--ink-2)]">
        <a className="underline" href="https://www.gov.scot/publications/foi-202400435694/">See the government’s fleet list</a>. The <a className="underline" href="https://commons.wikimedia.org/wiki/File:2021_Tesla_Model_3_Long_Range_AWD_1.jpg">Tesla photo by Calreyn88</a> is shown at a smaller size under <a className="underline" href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.
      </p>
    </Prose>
  );
}
