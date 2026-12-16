import Link from "@/components/IntentLink";
import { Prose, Lead, P, H2, Aside } from "@/components/Prose";
import { RentChart, RentGap } from "@/components/trackers/RentGap";

export default function RentInvestigation() {
  return <Prose>
    <Lead>Say you need a two bedroom home in Fife. You find one at £650 a month. That puts you a quarter of the way up the local rent list. Even if you get the full two bedroom rate on Universal Credit, you still have to find £60 a month.</Lead>
    <P>That’s £720 a year. And that’s for a home at the cheaper end of the market.</P>
    <H2 id="cheaper">What happens if you look for a cheaper home?</H2>
    <P>We took the Scottish Government’s rent figures and lined them up with the rent limits used for Universal Credit. We checked all 18 rental areas, from a room in a shared home up to a house with four bedrooms.</P>
    <P>That gave us 90 comparisons. In every one, the average rent was higher than the limit. But a few dear homes can pull up an average. So we asked a second question.</P>
    <P>What if you lined up the rents from lowest to highest and stopped a quarter of the way along? That point is called the lower quartile. Even there, the rent was higher than the limit in <strong>75 of the 90 comparisons</strong>.</P>
    <P>For two bedrooms, only three areas came in at or below the limit. In Forth Valley the two figures matched at £650. In Perth and Kinross the rent was £10 below the limit. In Argyll and Bute it was about £4 below.</P>
    <H2 id="all-areas">Compare your area and home size</H2>
    <RentChart />
    <H2 id="fife">Fife’s two bedroom rent rose by £131 a month</H2>
    <P>In the year to September 2025, the average two bedroom rent in Fife was £754.16. A year later it was £885.65. The monthly limit stayed at £590. That left a gap of £295.65 at the new average rent.</P>
    <P>In Lothian, which includes Edinburgh, the average fell by about £19 a month. It still left the biggest two bedroom gap in Scotland. The rent was £1,337.76 and the limit was £970. At the cheaper end, £1,150 still left £180 to find.</P>
    <P>In Greater Glasgow the average two bedroom gap was £268.77. Go up to three bedrooms and it was £512 a month to the nearest pound.</P>
    <Aside title="Why the figures need care"><p>The Scottish Government changed how it gathered rents this year. Around 65% of the 2026 records came from actual lettings. In past years it was about 15% to 25%. A change in the mix of homes can move the average even if the rent on your own home stays the same.</p></Aside>
    <H2 id="your-rent">Check the gap on your own rent</H2>
    <P>The limit depends on where you live and the bedroom rate you qualify for. Two neighbours paying the same rent can get different amounts. <Link href="/blog/local-housing-allowance-rent-shortfall-scotland#bedrooms">Check who can count a bedroom</Link>.</P>
    <RentGap />
    <H2 id="method">How we checked the figures</H2>
    <P>We used the mean and lower quartile from the <a href="https://www.gov.scot/publications/private-sector-rent-statistics-scotland-2010-to-2026/documents/">Scottish Government’s open rent data</a> for the year to September 2026. We matched each area and size to the <a href="https://www.gov.uk/csv-preview/697a205fc23c8fa26650dec1/scotland-rates-2026-to-2027.csv">monthly Universal Credit rate</a> for April 2026 to March 2027. We took the rate away from the rent before rounding.</P>
    <P>The rates still use rent levels set in January 2024. The lower quartile is our way of testing cheaper rents. It is different from the point 30% up the market that was used to set the rates.</P>
    <P>We counted each area and home size once. This tells us where the gaps are. It cannot tell us how many families face one, or how many homes are available today. The chart flags samples below 40 records.</P>
    <P><a href="/data/scotland-rent-gaps-2026.csv" download>Download our calculations</a> or <Link href="/where-can-i-afford-to-live-in-scotland">compare what you’d have left across 32 councils</Link>.</P>
  </Prose>;
}
