import Image from "next/image";
import { H2, Lead, P, Prose } from "@/components/Prose";
import { Face, Tiles } from "@/components/ExpenseKit";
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
      <Lead>Of the 280 government car trips between private addresses in 2024 and 2025, <strong>four SNP ministers made 244</strong>. They were Kate Forbes, Gillian Martin, Siobhian Brown and Maree Todd.</Lead>
      <P>On <a className="underline" href="https://www.gov.scot/publications/ministerial-engagements-travel-and-gifts-9-to-31-may-2024/">Monday 20 May 2024</a>, a driver took Forbes from a private address in Dingwall to one in Edinburgh. On Thursday it was Edinburgh back to Dingwall. The following Monday it was Dingwall to Edinburgh again.</P>
      <P>We counted <strong>84 trips between Dingwall and Edinburgh</strong> for Forbes alone. Here’s how the four ministers’ journeys break down.</P>
      <Tiles items={[
        { value: "90", label: "Kate Forbes, including 84 between Dingwall and Edinburgh" },
        { value: "69", label: "Gillian Martin, including 63 between Aberdeen and Edinburgh" },
        { value: "56", label: "Siobhian Brown, all between Ayr and Edinburgh" },
        { value: "29", label: "Maree Todd, including 19 between Ullapool and Edinburgh" },
      ]} />

      <H2 id="rules">When taxpayers should pay</H2>
      <P>Winning a seat as an MSP doesn’t come with a chauffeur. If an MSP becomes a minister, their staff can book a car from a fleet shared with other ministers and officials.</P>
      <P>Take a trip from home to Holyrood. If the minister has a government meeting, the public can pay. If the main reason for the trip is a party meeting, the rules say the public shouldn’t pay.</P>
      <P>The <a className="underline" href="https://www.gov.scot/publications/scottish-ministerial-code-2025-edition/pages/12/">Scottish Ministerial Code</a> lets ministers use a car for work. That includes trips from home to the office. It asks them to use public transport when they can.</P>
      <P>The <a className="underline" href="https://www.gov.scot/publications/foi-202400412114/">car service rules</a> say <strong>taxpayers shouldn’t pay for trips made mainly for private or party reasons.</strong> The same goes for trips mainly to help local people as their MSP.</P>

      <H2 id="alternatives">The train alternative</H2>
      <P>Gillian Martin made 63 trips between private addresses in Aberdeen and Edinburgh. Could she have made some of those trips by train, with a car meeting her at the station?</P>
      <P>The government’s own rules suggest just that for longer trips. They name Aberdeen, Edinburgh and Glasgow as places where a car or taxi could meet the train. The logs don’t show whether anyone checked that option for Martin’s trips.</P>
      <P>If the government can’t supply a car and driver, its policy says it will book a private firm. In 2024/25, taxpayers paid <strong>£180,807</strong> to those firms across the whole service.</P>
      <P>How often would it have cost less for a minister to drive, get the bus or take the train? The published figures don’t show which options staff priced up or how the costs compared.</P>

      <H2 id="oversight">The government doesn’t routinely keep requests for ministerial cars</H2>
      <P>Who cleared Neil Gray’s trips to the football? A freedom of information request asked for emails and other records of those checks.</P>
      <P>In its <a className="underline" href="https://www.gov.scot/binaries/content/documents/govscot/publications/foi-eir-release/2025/03-a/foi-202500451287/documents/foi-202500451287---information-released---annex/foi-202500451287---information-released---annex/govscot%3Adocument/FOI%2B202500451287%2B-%2BInformation%2BReleased%2B-%2BAnnex.pdf#page=177">reply on page 177</a>, the Scottish Government said ministers’ offices send requests to the car service but <strong>“these are not routinely kept”</strong>.</P>
      <P>What does that mean for the 280 trips between private addresses? Take Kate Forbes’s trip from Dingwall to Edinburgh on 20 May. We can see where she went. We can’t tell from the log what the trip was for, who checked it or whether she paid anything back.</P>
      <P>Does a minister’s team have to give a reason in writing? Does someone outside the team have to sign off each trip? We found no such rule for these trips in the published code or the car service guidance.</P>
      <P>Ministers must be able to defend their travel in public. What if a trip falls outside a minister’s duties? The rules say the office of Scotland’s top civil servant should approve any special arrangements. If a minister owes money, the car service sends them the bill.</P>

      <H2 id="booking">How Neil Gray’s office booked a week’s trips</H2>
      <P>One <a className="underline" href="https://www.gov.scot/publications/foi-202500451287/">email exchange released by the government</a> shows how a booking worked. <strong>The email doesn’t list any trips between two private addresses.</strong></P>
      <P>For Tuesday, Gray’s office asked for a car from home to Bute House, then on to Parliament and back home. The car service confirmed the week’s booking in 12 minutes. The emails don’t show what checks took place elsewhere.</P>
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
      <P><a className="underline" href="/data/scotland-ministerial-personal-address-journeys.csv" download>Download the dates, places and links to the original logs</a>. The file also includes 47 trips from January to August 2026.</P>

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
      <P>Ministers and other officials share cars and drivers. The service also carries visitors and delivers government papers. The government says it doesn’t record what each trip costs. So we can’t put a price on the 280 journeys.</P>
      <figure className="my-7 rounded-[var(--r-m)] bg-[#04112f] p-5 text-white sm:p-8">
        <figcaption className="text-[17px] font-semibold leading-snug">Scottish Government Car Service · April 2024 to March 2025</figcaption>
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
      <P>Of the 280 trips, 170 fell in the year from April 2024 to March 2025. The bill above covers all the work the service did that year.</P>
      <P>Over the three years to March 2025, taxpayers paid <strong>£4,331,352</strong> to run the service.</P>

      <H2 id="questions">Four questions for the Scottish Government</H2>
      <ol className="list-decimal space-y-4 pl-6 text-[18px] leading-relaxed marker:font-bold">
        <li>Could a minister’s office book a car simply by saying the trip was for work? For each of the 280 trips, what proof did officials ask for, who checked it and who approved it?</li>
        <li>Did any minister pay money back? If so, which trips did that cover and how much did they repay?</li>
        <li>How often did staff check what it would cost to drive, take a bus or get a train and a taxi? How did those costs compare with hiring a driver?</li>
        <li>What did the £180,807 paid to private hire firms in 2024/25 cover? Which journeys between private addresses did those firms make and what did they charge?</li>
      </ol>

      <H2 id="gray">Neil Gray had seven car trips in one day</H2>
      <P>Neil Gray came top with <strong>830 journeys on 297 days</strong>. To see how quickly they mount up, look at Wednesday 15 May 2024.</P>
      <P>His first stop was Pittodrie, home of Aberdeen FC. Next came St Machar Academy and Aberdeen Sports Village. He then went to Robert Gordon University and the Brig O’Don restaurant. From there it was back to Pittodrie for the game against Livingston. The last trip was to a personal address.</P>
      <P>The log counts each stop as the end of one journey. It doesn’t say how many cars or drivers were involved.</P>
      <P>Gray told Parliament he was a guest of Aberdeen Football Community Trust. He was in the city for Mental Health Awareness Week. He apologised for giving the impression he was there more as a fan than a minister. He said he should have gone to a wider range of games.</P>

      <H2 id="ranking">All 31 ministers ranked by number of trips</H2>
      <P>The 31 ministers with trips in these files were all SNP members. The party was in government. Opposition MSPs don’t get a ministerial car to take them to work. Some ministers were in the job for just part of the two years.</P>
      <P>On police advice, the logs leave out the First Minister’s trips. So we can’t rank John Swinney or Humza Yousaf.</P>
      <P>Choose a name to see the figures for each year. You’ll also see how many trips had a personal address at both ends. A trip out and back counts as two.</P>
      <P><strong>The top 13 accounted for 6,905 journeys, 69.3% of the total.</strong></P>
      <JourneyTable />
      <p className="text-[15px] leading-relaxed text-[var(--ink-2)]">
        Portraits © Scottish Parliament, except <a className="underline" href="https://www.flickr.com/photos/scottishgovernment/52781265451/">Christina McKelvie’s portrait</a> by the Scottish Government, resized under <a className="underline" href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>.
      </p>
      <P>Angela Constance came second with 693. Maree Todd came 13th with 348.</P>
      <P>We found <strong>2,445 more trips</strong> from January to August 2026. Of those, 47 ran between private addresses. Constance came top in those files with 199. We’ve kept those months out of the chart so you can compare two full years.</P>

      <H2 id="check">Check the figures</H2>
      <P><a className="underline" href="/data/scotland-ministerial-car-totals.csv" download>Download every minister’s totals</a> or <a className="underline" href="https://www.gov.scot/collections/ministerial-engagements-travel-and-gifts/">open the government’s monthly files</a> and choose the Car Journeys tab.</P>
      <P>We checked 25 Scottish Government files for 2024 and 2025. May 2024 came in two parts. We found 9,968 journeys in the Car Journeys sheets.</P>
      <P>We counted each trip with a date, a start point and an end point. Ten entries repeated a route already listed for the same person that day. We kept them because people can make the same trip twice. Two ministers sharing a car can each have a journey on the books.</P>
      <P>We counted a trip in the 280 only if both places said “personal address”. We combined entries for Natalie Don and Natalie Don-Innes. Both names refer to the same MSP.</P>
      <p className="text-[15px] leading-relaxed text-[var(--ink-2)]">
        <a className="underline" href="https://www.gov.scot/publications/foi-202400435694/">See the government’s fleet list</a>. The <a className="underline" href="https://commons.wikimedia.org/wiki/File:2021_Tesla_Model_3_Long_Range_AWD_1.jpg">Tesla photo by Calreyn88</a> is shown at a smaller size under <a className="underline" href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.
      </p>
    </Prose>
  );
}
