import Link from "@/components/IntentLink";
import { H2, Lead, P, Prose } from "@/components/Prose";
import { Tiles, Who } from "@/components/ExpenseKit";

const TODD = "/representatives/msps/regions/highlands-and-islands/maree-todd";

export default function MareeToddMiami() {
  return (
    <Prose>
      <Lead>How much would you expect it to cost to get five people around Miami for a few days? Most of us would assume a fair bit less than it cost to fly them all across the Atlantic in the first place.</Lead>
      <P>As it turned out, the difference between the two bills came to just £27.</P>
      <Tiles items={[
        { value: "£5,485", label: "Flights for all five people" },
        { value: "£5,458", label: "Car hire in Miami", hot: true },
      ]} />
      <H2 id="miami">What did taxpayers get for £5,458?</H2>
      <Who face name="Maree Todd" href={TODD} p="SNP" note="Highlands and Islands" />
      <P>Maree Todd was in Miami from 22 to 25 June 2026. As the Scottish minister with sport in her brief, she had official engagements to attend, including Scotland’s World Cup match against Brazil on 24 June. FIFA invited her and the accompanying officials, so taxpayers paid nothing for the match tickets.</P>
      <P>When we went through the breakdown the Scottish Government published, Todd’s own travel looks fairly standard on the surface. She flew economy for £1,471, her hotel came to £527, and she claimed another £39 in expenses, putting <strong>£2,037</strong> against her name.</P>
      <P>She did not travel alone, though. Her private secretary went along, as did someone from Active Scotland and two staff from the government’s US office. All five flew economy, with the two US based staff costing far less to fly in at £306 and £353.</P>
      <P>Across the whole group, hotel rooms came to £2,810 and other expenses added £550. Put the flights and car hire on top of that and you land at <strong>£14,303 for the whole visit</strong>.</P>
      <P>Here is the bit that is genuinely hard to get your head round. The published file tells you down to the pound what each of the five people spent on a hotel room, yet for the item that cost nearly twice as much as all five hotel bills put together, the public gets a single line: Miami, £5,458.</P>
      <P>There is no detail on how many vehicles were hired, or whether that price covered drivers, security, or hours spent waiting outside venues. We do not know who won the job either, or whether other quotes were gathered.</P>
      <P>To be fair, there may well be a sensible explanation for that figure. The government could clear it up quickly by publishing the invoice and the list of journeys alongside the total, which can easily be done without putting anyone’s home address into the public domain.</P>
      <P>And Miami was not the only big transport bill from the tournament. <a className="underline" href="https://www.gov.scot/publications/ministerial-visit-us-world-cup-2026/">The same page</a> lists £7,878 for car hire in Boston and £2,217 in Kentucky for the First Minister’s visits, and those get a single line each as well.</P>

      <H2 id="cars">What we can see back home</H2>
      <P>Back in Scotland, the published records give you the opposite half of the picture. You can see where the government cars went, but there is no cost printed beside a single journey.</P>
      <P>We counted <strong>348 government car journeys</strong> for Todd across 2024 and 2025, and 29 of those ran between private addresses. <Link href="/blog/snp-ministerial-cars-scotland">See how that compares with every other minister</Link>.</P>
      <P>Take November 2025 as an example. On 17 November a government car took Todd from an address in Ullapool to one in Edinburgh, before making the return run on the 20th. On the 27th there is another trip logged from Edinburgh back to Ullapool, with the record describing both ends as personal addresses.</P>
      <P>Ministers are allowed to use official cars to get to work, although the rules also ask them to take public transport where they can. What we do not know is what long Highland runs like those actually cost the public, including any empty miles the driver had to cover without a passenger.</P>
      <P>For comparison, when Todd went down to London that same month, the log lists £101.30 for the train down and £64.90 on the way back, both in second class. One night in a London hotel cost £264.80, and two taxis came to £39.40.</P>
      <P>Miami was not her first major football tournament either. The <a className="underline" href="https://www.gov.scot/publications/ministerial-engagements-travel-and-gifts-june-2024/">June 2024 file</a> puts her own travel and living costs for the Euros in Germany at £1,568.74, with four officials travelling alongside her. Unlike the Miami summary, that figure leaves out what it cost to take the staff.</P>

      <H2 id="flat">Who picked up the extra council tax?</H2>
      <P>Nobody is going to argue that an MSP living in Ullapool does not need somewhere to stay when Parliament sits in Edinburgh. The part worth questioning is what happened once councils put up council tax on second homes.</P>
      <P>In 2023/24 the council tax on Todd’s rented Edinburgh flat came to £2,308.51, before jumping a year later to <strong>£5,494.23</strong>. In April 2025 there is another bill for <strong>£5,948.63</strong>, bringing the total across the last two sets of claims to £11,442.86.</P>
      <P>Rather than leaving affected MSPs to absorb that rise, Holyrood agreed to increase each member’s spending limit by the extra tax on their rented flat. In practice, when the council tax bill went up, taxpayers picked up the difference.</P>
      <P>In 2024/25 alone, keeping the flat cost £20,572.30, made up of £14,114.66 in rent, £963.41 for gas and electricity, and the council tax on top. Those are parliamentary MSP costs, paid separately from her travel as a minister. <Link href="/blog/msp-edinburgh-flats-commuter-belt">Plenty of other MSPs have you paying for an Edinburgh flat too</Link>.</P>
      <P>If Parliament is willing to cover the extra council tax in full, it should at least show us how that stacks up against putting Todd up in a hotel for the nights she actually needed to be in the capital.</P>
      <H2 id="records">Check the numbers</H2>
      <P>The Miami bill, the November 2025 journeys and the Euros figures all come from the Scottish Government’s own releases, linked in the sources below. You can <a className="underline" href="/data/scotland-ministerial-car-totals.csv" download>download our car journey counts for every minister</a>, bearing in mind that a trip out and back counts as two. The flat figures come from Holyrood’s published claims, which run up to June 2025.</P>
    </Prose>
  );
}
