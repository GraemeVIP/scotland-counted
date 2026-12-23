import Link from "@/components/IntentLink";
import { H2, Lead, P, Prose } from "@/components/Prose";
import { Tiles, Who } from "@/components/ExpenseKit";

const TODD = "/representatives/msps/regions/highlands-and-islands/maree-todd";

export default function MareeToddMiami() {
  return (
    <Prose>
      <Lead>How much would you expect it to cost to get five people about Miami for a few days? We’d have thought quite a bit less than it cost to fly them all there.</Lead>
      <P>The difference came to £27.</P>
      <Tiles items={[
        { value: "£5,485", label: "Flights for all five people" },
        { value: "£5,458", label: "Car hire in Miami", hot: true },
      ]} />
      <H2 id="miami">What did taxpayers get for £5,458?</H2>
      <Who face name="Maree Todd" href={TODD} p="SNP" note="Highlands and Islands" />
      <P>Maree Todd was in Miami from 22 to 25 June 2026. She’s the Scottish minister with sport in her brief, so she had official events to attend. One was Scotland’s World Cup game against Brazil on 24 June. FIFA invited her and the officials. Taxpayers paid nothing for the tickets.</P>
      <P>We went through the bill the Scottish Government put out. Todd flew economy. Her flights cost £1,471, her hotel came to £527 and there was another £39 in expenses. That’s <strong>£2,037</strong> against her name.</P>
      <P>Her private secretary went too, along with someone from Active Scotland and two staff from the government’s US office. All five flew economy. The two US staff had much cheaper flights at £306 and £353.</P>
      <P>Between them, the five had hotel bills of £2,810 and other expenses of £550. Add the flights and the car hire and you get <strong>£14,303 for the whole visit</strong>.</P>
      <P>Here’s the bit we can’t get our heads round. We can tell you what each of the five spent on a hotel. But for the part of the bill that cost nearly twice as much as all their rooms put together, we get one line. Miami. £5,458.</P>
      <P>How many cars were hired? Did that price include drivers, security or hours spent waiting outside venues? Who got the job and what were the other quotes?</P>
      <P>There may well be a good reason for the cost. The government could clear that up by putting the invoice and the list of journeys beside the bill. There’s no need to publish anyone’s home address to do that.</P>
      <P>It wasn’t the only big car bill of the tournament. <a className="underline" href="https://www.gov.scot/publications/ministerial-visit-us-world-cup-2026/">The same page</a> lists £7,878 of car hire in Boston and £2,217 in Kentucky for the First Minister’s visits. Those get one line each as well.</P>

      <H2 id="cars">What we can see back home</H2>
      <P>For trips in Scotland we get the other half of the story. We can see where the cars went, but there’s no cost beside each trip.</P>
      <P>We counted <strong>348 government car journeys</strong> for Todd across 2024 and 2025. Of those, 29 ran between private addresses. <Link href="/blog/snp-ministerial-cars-scotland">See how that compares with every other minister</Link>.</P>
      <P>On 17 November 2025 a government car took Todd from an address in Ullapool to one in Edinburgh. On the 20th the trip went the other way. On the 27th there’s another trip from Edinburgh to Ullapool. The log calls both ends personal addresses.</P>
      <P>Ministers can use official cars to get to work. The rules also ask them to use public transport where they can. We’d like to know what those long runs cost, including any miles the driver did with no passenger.</P>
      <P>For comparison, when Todd went to London that month, the government listed £101.30 for the train down and £64.90 back, both in second class. One night in a London hotel cost £264.80. Two taxis came to £39.40.</P>
      <P>It wasn’t her first tournament either. The <a className="underline" href="https://www.gov.scot/publications/ministerial-engagements-travel-and-gifts-june-2024/">June 2024 file</a> puts her own travel and living costs for the Euros in Germany at £1,568.74. Four officials went with her. Unlike the Miami bill, that figure leaves out what it cost to take them.</P>

      <H2 id="flat">Who picked up the extra council tax?</H2>
      <P>We can see why an MSP who lives in Ullapool needs somewhere to stay in Edinburgh. What we’re struggling with is what happened when the council tax went up on second homes.</P>
      <P>In 2023/24 the council tax on Todd’s Edinburgh flat came to £2,308.51. A year later it was <strong>£5,494.23</strong>. In April 2025 there’s a further bill for <strong>£5,948.63</strong>. That’s £11,442.86 across the last two sets of claims.</P>
      <P>Holyrood agreed to raise each affected MSP’s spending limit by the extra tax on their rented flat. So when the bill went up, taxpayers picked up the difference.</P>
      <P>In 2024/25 alone the flat cost £20,572.30. That includes £14,114.66 in rent and £963.41 for gas and electricity. These are MSP costs, paid separately from her travel as a minister. <Link href="/blog/msp-edinburgh-flats-commuter-belt">Plenty of other MSPs have you paying for an Edinburgh flat too</Link>.</P>
      <P>If Parliament is going to cover the extra tax in full, why can’t it show us what it would have cost to put Todd up in a hotel for the nights she needed to be there?</P>
      <H2 id="records">Check the numbers</H2>
      <P>The Miami bill, the November 2025 trips and the Euros costs come from the Scottish Government’s own files, linked in the sources below. You can <a className="underline" href="/data/scotland-ministerial-car-totals.csv" download>download our car journey counts for every minister</a>. A trip out and back counts as two. The flat costs come from Holyrood’s published claims, which run to June 2025.</P>
    </Prose>
  );
}
