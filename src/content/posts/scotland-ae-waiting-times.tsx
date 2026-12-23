import { Aside, H2, H3, Lead, LI, P, Prose, UL } from "@/components/Prose";
import EditorialImage from "@/components/EditorialImage";
import { HospitalWaits, WaitScenario } from "@/components/AeWaits";
import hospitals from "@/lib/data/aeDecember2026.json";

const fmt = (n: number) => n.toLocaleString("en-GB");
const file = "/data/scotland-ae-13-weeks-december-2026.csv";

function FiveHospitals() {
  return (
    <figure className="ui my-8 rounded-2xl bg-[#082c3c] p-5 sm:p-8 text-white">
      <figcaption>
        <strong className="block text-[24px] leading-tight">14,439 stays over 12 hours in five A&amp;Es</strong>
        <span className="mt-2 block text-[16px] text-[#d2e6ed]">The same 13 weeks, one year apart</span>
      </figcaption>
      <div className="mt-5 flex gap-6 text-[16px]" aria-hidden="true">
        <span><span className="inline-block h-3 w-3 rounded-sm bg-[#7dcfc8]" /> 2025</span>
        <span><span className="inline-block h-3 w-3 rounded-sm bg-[#ffae67]" /> 2026</span>
      </div>
      {hospitals.slice(0, 5).map((site) => (
        <div key={site.name} className="mt-5">
          <p className="mb-1 text-[17px] leading-snug font-semibold">{site.name}</p>
          {[site.previousLong, site.long].map((value, index) => (
            <div key={index} className="grid grid-cols-[1fr_4rem] items-center gap-2">
              <span className="block h-3 rounded-r-sm" aria-hidden="true"
                style={{ backgroundColor: index ? "#ffae67" : "#7dcfc8", width: `${100 * value / hospitals[0].long}%` }} />
              <span className="text-right text-[16px] tnum"><span className="sr-only">{2025 + index}, </span>{fmt(value)}</span>
            </div>
          ))}
        </div>
      ))}
      <p className="mt-6 border-t border-[#507480] pt-4 text-[15px] leading-relaxed text-[#d2e6ed]">
        Public Health Scotland weekly counts. The five with the most stays over 12 hours in the 13 weeks to 13 December 2026, compared with the 13 weeks to 14 December 2025.
      </p>
    </figure>
  );
}

const boards = [
  { name: "Lanarkshire", days: [5755, 4635], stays: [1949, 2370] },
  { name: "Lothian", days: [6596, 7706], stays: [892, 1271] },
  { name: "Greater Glasgow and Clyde", days: [13385, 13904], stays: [1380, 2019] },
];

function BoardComparison() {
  return (
    <figure className="ui my-8 rounded-2xl bg-[var(--surface-2)] p-5 sm:p-7">
      <figcaption className="text-[22px] font-semibold leading-tight">Two measures, three NHS boards</figcaption>
      <p className="mt-2 text-[16px] text-[var(--ink-2)]">Change from October 2025 to October 2026</p>
      {boards.map(({ name, days, stays }) => (
        <div key={name} className="mt-6">
          <h3 className="text-[19px] font-semibold">{name}</h3>
          {[days, stays].map(([old, current], i) => {
            const change = (current / old - 1) * 100;
            return (
              <div key={i} className="mt-3">
                <div className="flex justify-between gap-2 text-[16px] leading-snug tnum">
                  <span>{i ? "A&E stays over 12 hours" : "Extra days in hospital"} <span className="block sm:inline text-[15px] text-[var(--ink-2)]">{fmt(old)} to {fmt(current)}</span></span>
                  <strong>{change > 0 ? "+" : "−"}{Math.abs(change).toFixed(1)}%</strong>
                </div>
                <div aria-hidden="true" className="relative mt-1.5 h-3 bg-[var(--rule)] rounded-sm">
                  <div className="absolute -inset-y-1 left-1/3 w-px bg-[var(--ink)]" />
                  <div className="absolute h-full" style={{
                    left: `${(25 + Math.min(0, change)) / 75 * 100}%`,
                    width: `${Math.abs(change) / 75 * 100}%`,
                    backgroundColor: i ? "var(--brand)" : "var(--ink-3)",
                  }} />
                </div>
              </div>
            );
          })}
        </div>
      ))}
      <p className="mt-6 text-[15px] leading-relaxed text-[var(--ink-2)]">
        Left of the line means a fall. Right means a rise. Public Health Scotland monthly figures for the boards covering the five hospitals. The first measure covers adults across the board’s hospitals. The second counts visits of all ages to major A&amp;Es.
      </p>
    </figure>
  );
}

// PHS October 2026, When file. Hourly totals start at midnight.
const arrivals = [
  873, 762, 646, 571, 588, 569, 538, 634, 1352, 2198, 2531, 2741,
  2639, 2436, 2424, 2408, 2361, 2400, 2010, 1702, 1646, 1553, 1382, 1157,
];

function ArrivalChart() {
  const peak = Math.max(...arrivals);
  return (
    <figure className="ui my-8 rounded-2xl bg-[#082c3c] p-5 sm:p-8 text-white">
      <figcaption className="text-[23px] font-semibold leading-tight">When did people arrive at the five A&amp;Es?</figcaption>
      <p className="mt-2 text-[16px] text-[#d2e6ed]">38,121 visits in October 2026, grouped by the hour they began</p>
      <p className="mt-6 text-center text-[17px] font-semibold text-[#ffbe82]">11am to noon · 2,741 visits</p>
      <div className="mt-2 grid h-40 grid-cols-[repeat(24,minmax(0,1fr))] items-end gap-0.5 border-b border-[#7dcfc8] sm:gap-1" aria-hidden="true">
        {arrivals.map((count, hour) => (
          <span key={hour} className="rounded-t-sm" style={{ height: `${100 * count / peak}%`, backgroundColor: count === peak ? "#ffae67" : "#7dcfc8" }} />
        ))}
      </div>
      <div className="mt-2 flex justify-between text-[15px] text-[#d2e6ed]" aria-hidden="true">
        <span>12am</span><span>6am</span><span>Noon</span><span>6pm</span><span>12am</span>
      </div>
      <details className="mt-5 border-t border-[#507480] pt-4 text-[16px]">
        <summary className="cursor-pointer font-semibold">See all 24 hourly totals</summary>
        <table className="mt-3 w-full tnum">
          <thead><tr><th className="text-left">Hour starting</th><th className="text-right">Visits</th></tr></thead>
          <tbody>{arrivals.map((count, hour) => (
            <tr key={hour} className="border-t border-[#507480]">
              <th scope="row" className="py-1 text-left font-normal">{hour % 12 || 12}{hour < 12 ? "am" : "pm"}</th>
              <td className="text-right">{fmt(count)}</td>
            </tr>
          ))}</tbody>
        </table>
      </details>
      <p className="mt-4 text-[15px] leading-relaxed text-[#d2e6ed]">Public Health Scotland counts each arrival once. People already in the department won’t show up again in the next hour.</p>
    </figure>
  );
}

export default function ScotlandAeWaitingTimes() {
  return (
    <Prose>
      <Lead>
        If you’d asked us where to start with Scotland’s A&amp;E waits, we’d have said get more help in place for people who are ready to go home. Then we got to the figures for Lanarkshire.
      </Lead>
      <P>
        In October, people there spent <strong>1,120 fewer days</strong> in hospital after they were ready to leave than in the same month last year. And in the board’s three A&amp;Es, <strong>421 more visits</strong> lasted over 12 hours.
      </P>
      <P>
        So if we gave those hospitals money for more home care, how would we know we’d bought the one thing that would have got you out of A&amp;E sooner?
      </P>
      <P>
        We’d give five hospitals and their local care teams a share of £2.5 million to find out. We’d ask each to go back through four weeks of long stays, pick the extra shift that would have helped most and put it on the rota for six months. Then show us what happened on the days those staff were in.
      </P>

      <H2 id="five">Where the long waits are</H2>
      <P>
        In the week to 13 December, Scotland’s 30 major A&amp;Es recorded 27,787 visits. Of those, 16,017 ended within four hours. <strong>2,291 lasted more than 12 hours.</strong> That’s about one in 12.
      </P>
      <P>
        Take someone who arrives at six in the evening. They could see a nurse straight away, have tests, see a doctor and still be in A&amp;E after breakfast the next day. The figures tell us the length of the visit. They can’t tell us which bit took all night.
      </P>
      <P>
        One bad week can give you a skewed view. So we added up 13 weeks for each hospital and went back 52 weeks to do the same sums again.
      </P>
      <FiveHospitals />
      <P>
        Look at the first two. The Royal Infirmary of Edinburgh and Glasgow’s Queen Elizabeth University Hospital had <strong>783 fewer visits between them</strong>, down from 59,344 to 58,561. Yet stays over 12 hours rose from 3,962 to 6,544. That’s an extra 2,582.
      </P>
      <P>
        Across all 30, visits rose by 4.4%. Stays over 12 hours rose by 26.9%, from 23,548 to 29,888. The five in the chart had 29.5% of visits and 48.3% of the long stays. Between them they accounted for 4,506 of the net rise of 6,340.
      </P>
      <P>
        We’d start there because of the number of people who stand to gain. You can’t tell how ill they were, how many staff were off or how many beds were open from a count of visits.
      </P>

      <H2 id="hospital">How did your hospital do?</H2>
      <P>
        Try Ayr and then Edinburgh. Ayr had fewer than half as many long stays. But as a share of all visits, Ayr was worse. The answer depends on which question you ask.
      </P>
      <HospitalWaits />
      <P>
        Children’s hospitals, island hospitals and big city units see different patients. Some can send people straight to a specialist team. We’d compare each place with its own past before drawing conclusions about the staff who work there.
      </P>
      <P>
        <a href={file} download>Download both years for all 30 hospitals (CSV)</a>
      </P>
      <Aside title="What about the four hour target?">
        Scotland aims to admit, transfer or discharge 95% of patients within four hours. The monthly figures include smaller units too. In October, 91,762 of 145,456 visits met it. That’s 63.1%. The weekly figures cover major departments only.
      </Aside>

      <H2 id="beds">Why we’d look twice at Lanarkshire</H2>
      <P>
        Say your mum is well enough to go home on Friday. She needs help to get out of bed and the first visit anyone can offer is on Monday. That’s three more nights in hospital for her. And someone downstairs may be waiting for a bed just like hers.
      </P>
      <P>
        Across Scotland, adults spent 60,789 days in hospital in October after they were ready to leave. That’s the use of about 1,961 beds each day. Some people needed a care home place. Others had more complex needs. You couldn’t empty all those beds by sending round a carer.
      </P>
      <BoardComparison />
      <P>
        In Lothian and Greater Glasgow and Clyde, both figures went up. In Lanarkshire they went in opposite directions. The same thing happened across Scotland as a whole. Days of delay fell from 61,410 to 60,789, while stays over 12 hours at major A&amp;Es rose from 7,463 to 9,274.
      </P>
      <P>
        That doesn’t tell us how long the waits would have been without those gains. It does tell us how little we’d learn by asking a board how many beds it freed without asking <strong>which ward, which day and what time</strong>.
      </P>

      <H2 id="shift">Which extra shift would you buy?</H2>
      <P>
        The Scottish Government already wants more care at home, more people treated the same day and more help at weekends. <a href="https://www.gov.scot/publications/health-care-improving-flow-plan-2026-2031/pages/7/">You can read the plan here.</a> And Audit Scotland has asked how much the work so far has helped with the pressures patients face now.
      </P>
      <P>
        Here’s the bit we’d add. Before a board spends a penny on extra shifts, have the ward nurse, the A&amp;E team and the people who arrange care work through last month’s rotas together. Give them paid time to do it.
      </P>
      <P>
        Take every stay over eight hours, so we catch people close to 12 as well. Mark when the patient arrived, when staff first saw them, when results came back, when the team decided what to do and when the patient actually left. Check gaps against the notes. Leave unknowns blank.
      </P>
      <P>
        Now try putting one more person on the rota. What’s the earliest time that patient could safely have moved, with everything else as it actually was?
      </P>
      <EditorialImage
        src="/images/editorial/scotland-ae-home-visit.webp"
        alt="An older woman with a walking stick opens her tenement flat door to a care worker in a teal tunic."
        caption="A first visit on Friday only helps if everything else the person needs is in place as well."
        sizes="(min-width: 800px) 700px, 92vw"
        aspect="video"
      />
      <H3>Why a Friday visit can be worth three nights or none</H3>
      <P>
        Say the carer can now come at 6pm on Friday. Your mum has her tablets, her lift home and a plan she’s happy with. Someone will be back in the morning. She gets her weekend at home.
      </P>
      <P>
        Change one thing. She needs a hoist and it won’t arrive until Monday. What did that extra Friday shift achieve for her? Absolutely nothing. You could pay for it every week and still have the exact same problem.
      </P>
      <P>
        So price up the Friday delivery as well. Count the hours the two services could save together, once. Check when the bed could be cleaned and staffed, and whether anyone in A&amp;E needed that type of bed then. Keep the time saved for your mum separate from the time saved downstairs.
      </P>
      <P>
        And if three people needed that carer at 6pm miles apart, put the journeys on the rota. You can’t claim all three visits. We’d pay for the safe option that could have cut the most hours of waiting per £1,000 across those four weeks. Then test it on the next four.
      </P>

      <H3>What if the hold up was in A&amp;E?</H3>
      <ArrivalChart />
      <P>
        At the Queen Elizabeth, Wishaw and Hairmyres, the busiest hour for arrivals was 11am to noon. At Monklands it was noon to 1pm. At Edinburgh it was 2pm to 3pm.
      </P>
      <P>
        You might look at that chart and think you could spare a few staff at midnight. But how many of the people who came in at lunchtime are still there? We’d put the number still waiting beside the number coming in, hour by hour, before we moved a single shift.
      </P>
      <UL>
        <LI><strong>Waiting to be seen.</strong> If queues build before the evening shift starts, bring senior staff in earlier with paid cover for the hours they leave behind. Check the time to first assessment for the sickest patients first.</LI>
        <LI><strong>Waiting for a result.</strong> If scans are done by 5pm but nobody can act on the report until morning, buy the evening hours of the person who reads it and the team who can act on it.</LI>
        <LI><strong>Waiting for a bed.</strong> If a ward has empty beds and too few nurses, price a staffed shift. If every suitable bed is full even after safe moves, publish how many extra staffed beds are needed and take that cost to the board.</LI>
      </UL>
      <P>
        For someone who can safely be seen elsewhere, we’d have the NHS 24 clinician book an actual appointment with a team that has agreed to see them. Check whether they got there and whether they ended up in A&amp;E anyway. A phone number on a slip of paper wouldn’t count.
      </P>

      <H2 id="cost">How we’d spend the £2.5 million</H2>
      <P>
        We’d ask the Scottish Government to fund a trial with new money for 26 weeks of cover. Each NHS board would name one person with the power to agree spending with local councils and care providers. Publish the name, the shift they bought and the bill.
      </P>
      <UL>
        <LI><strong>£2 million</strong> gives each of the five sites up to £400,000. They could share staff where it makes sense. The three Lanarkshire hospitals would need to agree one rota so they don’t all book the same nurse.</LI>
        <LI><strong>£250,000</strong> for a separate rural trial at Caithness General. It had 301 stays over 12 hours in just 2,704 visits. Test the cost of travel and transfers over long distances before rolling out a city plan in the Highlands.</LI>
        <LI><strong>£250,000</strong> to pay for staff to cover the reviews, bring patients and unpaid carers into them and commission an independent check of the results.</LI>
      </UL>
      <Aside title="What £400,000 could buy at one hospital">
        <p>Two care workers for six hours each day at £40 an hour would cost £87,360 over 26 weeks.</p>
        <p>Two extra clinical staff for eight hours each day at an average of £85 an hour would cost £247,520.</p>
        <p><strong>That comes to £334,880 and leaves £65,120</strong> for things like equipment, transport and cover for absence. If both rates were 25% higher the staff alone would cost £418,600. You’d have to change the rota or the budget.</p>
      </Aside>
      <P>
        Those are our allowances for the full cost of buying cover, including travel and employer costs. The Homecare Association put its minimum for Scotland at £32.88 an hour in 2025/26. We’ve allowed more for short notice work. We’d want local quotes and named staff before signing anything.
      </P>
      <P>
        A shift pinched from the next ward or a care visit taken off someone already at home would rule a bid out. If nobody can fill the gap, say so. Give the board the cost and time to recruit and train people. Leave the money unspent until it can buy extra care.
      </P>

      <H2 id="test">What would count as success?</H2>
      <P>
        We’d aim for a fifth fewer stays over 12 hours per 1,000 visits across the five sites. That takes them from about 132 to 105 per 1,000 on this autumn’s figures. It would still leave Scotland with more long stays than a year earlier.
      </P>
      <WaitScenario />
      <H3>Could the shifts actually do it?</H3>
      <P>
        A fifth works out at about 32 fewer long stays a day between them. If each cut its own rate by a fifth, Edinburgh would need to bring about 54 visits a week back inside 12 hours, the Queen Elizabeth 46, Wishaw 45, Hairmyres 44 and Monklands 32. Those are big asks.
      </P>
      <P>
        If Edinburgh finds just ten cases a week where a late scan made the difference, there’s no point claiming an extra radiologist will fix all 54. Show us what held up the other 44. If nobody can come up with a safe way to reach the target for the money, we’d want to know that before the first cheque goes out.
      </P>
      <P>
        Even if the five managed that, we’d still have the other 25 to deal with. And you could get someone out of A&amp;E at 11 hours and 59 minutes, put them in a corridor and make that figure look great.
      </P>
      <P>
        So we’d keep a second clock running until they actually reach a staffed bed, get home or arrive at the service taking over their care. Include time in the ambulance outside and in any holding area. Publish the hours people spend waiting after the decision to admit, per 1,000 visits. We’d want those down by at least 15% as well.
      </P>
      <H3>How we’d know if it worked</H3>
      <P>
        <strong>Before the first shift,</strong> publish 13 weeks of figures for each hospital. Pick comparison hospitals with similar patients, numbers and past trends before seeing the results. Start the three boards in a random order, four weeks apart. Give each the full 26 weeks. Keep normal urgent care running everywhere.
      </P>
      <P>
        <strong>Every week,</strong> show the shifts paid for and filled, the time to first care, the four, eight and 12 hour figures, ambulance delays and time spent in corridors. Show the waits for the slowest one in ten too. Split the results by age, area and how ill people were, grouping small numbers to keep patients private.
      </P>
      <P>
        <strong>At 13 and 26 weeks,</strong> compare the change with similar hospitals over the same weeks. If a site cuts its rate by 20% and its neighbours do just as well without the extra spend, we wouldn’t credit the trial. Publish the range of likely effects and the cost for each hour of waiting saved.
      </P>
      <P>
        Check deaths within 30 days, returns to A&amp;E within seven days, missed home visits, cancelled operations and the hours families have had to take on. Ask patients if they felt safe going home. Any serious harm linked to a change should halt it for review. Nobody goes home until they and the team have a safe plan.
      </P>
      <P>
        <strong>After six months of cover,</strong> we’d only expand work that beats the comparison, meets both targets and passes the safety checks. If the results are too close to call, publish that too. Give rural sites their own review. A handful of cases can change their figures quickly.
      </P>
      <H3>What happens to the rest of Scotland?</H3>
      <P>
        We wouldn’t ask the other 25 to wait six months. From the first week, each board should use its daily bed meeting to check tonight’s gaps with the ambulance service, wards and council teams. Give the duty manager a time to call back with a fix. An unsafe wait needs action on that shift, wherever you live.
      </P>
      <P>
        Each month, publish the number of nights when every suitable bed was full, even with the extra help in place. If the same ward is short most nights, we’d ask the board for a permanent staffing plan. If there’s no room on the ward, put the cost of extra space beside it. No amount of changing rotas will build a ward.
      </P>
      <P>
        In year two we’d offer the shifts that worked to the other boards with the same gaps. At £400,000 every 26 weeks, keeping that level of spending at the five sites alone would cost £4 million a year. Fund permanent posts from a named annual budget. An empty bed on a Friday night is useful. It won’t pay a carer’s wages on Monday morning.
      </P>
      <P>
        And we’d go back to your mum. Did the hoist turn up? Did the carer come back on Saturday? Did you have to take a week off work to do a job someone told you was covered? We’d give those answers as much space in the report as the four hour figure.
      </P>

      <H2 id="numbers">Check the figures</H2>
      <P>
        <a href={file} download>Download the 780 hospital and week records</a>. We used Public Health Scotland’s release of 22 December 2026. The dates run from 14 September to 13 December 2026 and 15 September to 14 December 2025. Each period starts on a Monday and ends on a Sunday.
      </P>
      <P>
        We counted visits, so one person can appear more than once. We used the total for each hospital once, including new planned visits. Using only unplanned visits, long stays at the same five still rose from 9,915 to 14,383. The same five also had the highest counts over the last four and eight weeks.
      </P>
      <P>
        We picked the five using this year’s figures. That can make a later fall look impressive if a bad spell happens to end. It’s one reason we’d want a comparison. The October chart uses separate monthly records. We can’t link one person leaving a ward to another person getting a bed.
      </P>
      <Aside title="If you need help now">
        If life or limb is at risk, phone 999 or go straight to A&amp;E. If you think you need A&amp;E and it’s less urgent, phone NHS 24 on 111. <a href="https://www.nhs24.scot/111/">Read the NHS 24 guidance</a>.
      </Aside>
    </Prose>
  );
}
