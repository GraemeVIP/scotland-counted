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
        If you had asked us where to start with Scotland’s A&amp;E waits, we would have said straight away: put more help in place for patients ready to go home. Then we got into the Lanarkshire figures.
      </Lead>
      <P>
        In October, patients in Lanarkshire spent <strong>1,120 fewer days</strong> in hospital after they were ready to leave than a year earlier. Yet in the same month, across the board’s three A&amp;Es, <strong>421 more visits</strong> dragged past 12 hours.
      </P>
      <P>
        That should make anyone stop and think. If we hand those hospitals extra cash for home care without checking what is jamming the doors, how do we know we bought the shift that gets you out of A&amp;E sooner?
      </P>
      <P>
        Our proposal is simple: give five hospitals and their local care teams a share of £2.5 million to find out. Have each site walk back through four weeks of long stays, pick the extra shift that would have helped most, and put it on the rota for six months. Then publish what happened on the days those staff were in.
      </P>

      <H2 id="five">Where the long waits are</H2>
      <P>
        In the week to 13 December, Scotland’s 30 major A&amp;Es logged 27,787 visits, with 16,017 ending inside four hours. Another <strong>2,291 lasted over 12 hours</strong>, which is roughly one patient in 12.
      </P>
      <P>
        Think about what that looks like in real life. Someone arrives at six in the evening, sees a nurse promptly, gets tests and sees a doctor, yet is still in A&amp;E after breakfast next morning. The published clock tells us the length of the visit, not which step took all night.
      </P>
      <P>
        One bad week can skew any hospital’s picture. So we added up 13 full weeks for each site and compared them with the same 13 weeks a year earlier.
      </P>
      <FiveHospitals />
      <P>
        Look at the top two hospitals on the chart. The Royal Infirmary of Edinburgh and Glasgow’s Queen Elizabeth University Hospital had <strong>783 fewer visits between them</strong>, down from 59,344 to 58,561. Even so, stays over 12 hours jumped from 3,962 to 6,544, an extra 2,582.
      </P>
      <P>
        Across all 30 major units, visits rose 4.4%, while stays over 12 hours jumped 26.9% from 23,548 to 29,888. Those five sites saw 29.5% of visits yet 48.3% of long stays, driving 4,506 of the 6,340 net increase.
      </P>
      <P>
        We would start with those five because the biggest number of patients stand to gain. A count of visits still cannot tell you how ill people were, how many staff were off, or how many beds were open.
      </P>

      <H2 id="hospital">How did your hospital do?</H2>
      <P>
        Try looking up Ayr and then Edinburgh below. Ayr had fewer than half as many long waits in raw numbers, yet as a share of all visits it was worse. The answer depends on the question you ask.
      </P>
      <HospitalWaits />
      <P>
        Children’s hospitals, island units and big city departments see very different patients, and some can send people straight to specialist teams. Judge each place against its own track record rather than jumping to conclusions about the staff.
      </P>
      <P>
        <a href={file} download>Download both years for all 30 hospitals (CSV)</a>
      </P>
      <Aside title="What about the four hour target?">
        Scotland aims to admit, transfer or discharge 95% of patients within four hours. The monthly figures include smaller units too, and in October 91,762 of 145,456 visits met it (63.1%). Weekly figures cover major departments only.
      </Aside>

      <H2 id="beds">Why we’d look twice at Lanarkshire</H2>
      <P>
        Say your mum is well enough to go home on Friday afternoon. She needs a carer to help her out of bed, only the first visit anyone can offer is Monday morning. That means three extra nights on a ward while someone downstairs waits for a bed just like hers.
      </P>
      <P>
        Across Scotland in October, adults spent 60,789 days in hospital after they were ready to leave, tying up about 1,961 beds every day. Some needed a care home place and others had complex needs, so sending round a home carer wouldn’t empty every bed.
      </P>
      <BoardComparison />
      <P>
        In Lothian and Greater Glasgow and Clyde, delayed days and long A&amp;E waits both went up. In Lanarkshire they moved in opposite directions, and Scotland as a whole showed the exact same split. Delayed days fell from 61,410 to 60,789, while 12 hour stays at major A&amp;Es rose from 7,463 to 9,274.
      </P>
      <P>
        That doesn’t tell us how long waits would have been without those extra discharges. What it does show is how little you learn by asking how many beds a board freed without asking <strong>which ward, which day and what time</strong>.
      </P>

      <H2 id="shift">Which extra shift would you buy?</H2>
      <P>
        The Scottish Government already backs more home care, more same day treatment and more weekend help (<a href="https://www.gov.scot/publications/health-care-improving-flow-plan-2026-2031/pages/7/">read its plan here</a>). Audit Scotland has asked how much difference the work so far has made to what patients face now.
      </P>
      <P>
        Here is what we would add. Before any board spends a penny on extra shifts, give the ward nurse, the A&amp;E team and care planners paid time to walk through last month’s rotas together.
      </P>
      <P>
        Pull every stay over eight hours so you catch cases close to 12 too. Mark when the patient arrived, when staff first saw them, when results came back, when the team decided what to do, and when they left. Check gaps against the notes and leave unknowns blank.
      </P>
      <P>
        Then test adding one extra person to the rota. With everything else left exactly as it was, what is the earliest time that patient could safely have moved?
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
        Say the carer can now come at 6pm on Friday. Your mum has her tablets, her lift home, a plan she is happy with, and someone confirmed for Saturday morning. She gets her weekend at home.
      </P>
      <P>
        Now change one thing: she needs a hoist, and it won’t arrive until Monday. That extra Friday shift achieves nothing for her, and you could pay for it every week and still hit the exact same wall.
      </P>
      <P>
        So price the Friday delivery alongside the care shift, and count the hours saved together once. Check when the bed can be cleaned and staffed, and whether anyone in A&amp;E needed that type of bed then. Keep your mum’s time saved separate from the time saved downstairs.
      </P>
      <P>
        If three patients miles apart all needed that carer at 6pm, put the driving time on the rota so nobody claims all three visits. Fund the safe option that cut the most waiting hours per £1,000 over those four weeks, then test it on the next four.
      </P>

      <H3>What if the hold up was in A&amp;E?</H3>
      <ArrivalChart />
      <P>
        At the Queen Elizabeth, Wishaw and Hairmyres, arrivals peaked between 11am and noon. At Monklands it was noon to 1pm, and at Edinburgh it was 2pm to 3pm.
      </P>
      <P>
        That chart might tempt someone to trim midnight cover, except you have to check how many lunchtime patients are still there at midnight. Put the number still waiting beside the number coming in, hour by hour, before moving a single shift.
      </P>
      <UL>
        <LI><strong>Waiting to be seen:</strong> if queues build before the evening shift starts, bring senior staff in earlier with paid cover for the gap they leave behind. Check time to first care for the sickest patients first.</LI>
        <LI><strong>Waiting for a result:</strong> if scans finish by 5pm but nobody can act until morning, buy evening hours for both the person reading the scan and the team who can act on it.</LI>
        <LI><strong>Waiting for a bed:</strong> if a ward has empty beds and too few nurses, price a staffed shift. If every suitable bed is full even after safe moves, publish how many extra staffed beds are needed and take that cost to the board.</LI>
      </UL>
      <P>
        Where someone can safely be seen elsewhere, have the NHS 24 clinician book a real appointment with a team that agrees to take them. Then check whether they got seen and whether they ended up in A&amp;E anyway. A phone number on a slip of paper does not count.
      </P>

      <H2 id="cost">How we’d spend the £2.5 million</H2>
      <P>
        We would ask the Scottish Government for new money to fund 26 weeks of cover. Each NHS board names one person with the power to agree spending with councils and care providers, and publishes their name, the shift bought, and the bill.
      </P>
      <UL>
        <LI><strong>£2 million</strong> gives each of the five sites up to £400,000, with the freedom to share staff where practical. The three Lanarkshire hospitals agree one rota so they don’t all book the same nurse.</LI>
        <LI><strong>£250,000</strong> funds a separate rural trial at Caithness General, which logged 301 stays over 12 hours in just 2,704 visits. That tests travel and long transfers before dropping a city plan onto the Highlands.</LI>
        <LI><strong>£250,000</strong> pays staff cover for the reviews, brings patients and unpaid carers into them, and funds an independent check of the results.</LI>
      </UL>
      <Aside title="What £400,000 could buy at one hospital">
        <p>Two care workers for six hours a day at £40 an hour come to £87,360 over 26 weeks.</p>
        <p>Two extra clinical staff for eight hours a day at an average of £85 an hour come to £247,520.</p>
        <p><strong>That totals £334,880 and leaves £65,120</strong> for equipment, transport and absence cover. If both rates were 25% higher, staff alone would cost £418,600, so either the rota or budget would have to move.</p>
      </Aside>
      <P>
        Those sums allow for the full cost of cover, including travel and employer costs. The Homecare Association put its Scotland minimum at £32.88 an hour in 2025/26, and we allowed extra for short notice work. Even so, we would want local quotes and named staff before signing anything.
      </P>
      <P>
        A shift pinched from the next ward or a care visit taken off someone already at home would rule a bid out. If nobody can fill the gap, say so openly, cost the recruitment and training properly, and leave the cash unspent until it buys extra care.
      </P>

      <H2 id="test">What would count as success?</H2>
      <P>
        We would aim for a fifth fewer stays over 12 hours per 1,000 visits across the five sites. On this autumn’s figures that cuts them from about 132 to 105 per 1,000, which still leaves Scotland with more long stays than a year ago.
      </P>
      <WaitScenario />
      <H3>Could the shifts actually do it?</H3>
      <P>
        A fifth works out at about 32 fewer long stays a day across the five sites. If each cut its own rate by 20%, Edinburgh would need to bring about 54 visits a week inside 12 hours, the Queen Elizabeth 46, Wishaw 45, Hairmyres 44 and Monklands 32. Those are big asks.
      </P>
      <P>
        If Edinburgh only finds ten cases a week where a late scan made the difference, an extra radiologist won’t fix all 54. Show what held up the other 44, because if there is no safe way to hit the target for the money, we should know before the first cheque goes out.
      </P>
      <P>
        Even if all five hit the mark, the other 25 hospitals still need sorting. Worse, someone could be moved out of A&amp;E at 11 hours and 59 minutes into a corridor to make the target look good.
      </P>
      <P>
        So run a second clock until the patient reaches a staffed bed, gets home, or reaches the team taking over their care. Include ambulance waits outside and holding bays too, and cut waiting hours after the decision to admit by at least 15% per 1,000 visits.
      </P>
      <H3>How we’d know if it worked</H3>
      <P>
        <strong>Before the first shift,</strong> publish 13 weeks of baseline data for each hospital and pick comparison sites with similar patients and trends. Start the three boards in a random order, four weeks apart, giving each the full 26 weeks while normal urgent care runs everywhere.
      </P>
      <P>
        <strong>Every week,</strong> publish shifts paid for and filled, time to first care, four, eight and 12 hour waits, ambulance delays and corridor time, plus the slowest one in ten. Split results by age, area and severity, grouping small counts to protect privacy.
      </P>
      <P>
        <strong>At 13 and 26 weeks,</strong> compare each site against similar hospitals over the same dates. If a hospital cuts waits by 20% while neighbours do just as well with no extra cash, we don’t credit the trial. Publish the likely range of impact and the cost per waiting hour saved.
      </P>
      <P>
        Check safety closely too: 30 day deaths, seven day returns to A&amp;E, missed home visits, cancelled ops and extra unpaid hours pushed onto families. Ask patients if they felt safe going home, pause any change linked to serious harm, and never discharge anyone without a safe plan.
      </P>
      <P>
        <strong>After six months of cover,</strong> only expand shifts that beat comparison sites, hit both targets and pass every safety check. If results are too close to call, say so, and review rural sites on their own since a handful of cases can swing their numbers fast.
      </P>
      <H3>What happens to the rest of Scotland?</H3>
      <P>
        We would not ask the other 25 hospitals to wait six months. From week one, each board should use its daily bed meeting with ambulance staff, wards and councils to flag tonight’s gaps and give the duty manager a set time to call back with a fix. An unsafe wait needs action on that shift wherever you live.
      </P>
      <P>
        Every month, publish how many nights every suitable bed was full even with extra help in place. Where a ward is short most nights, require a permanent staffing plan; where there is no physical room left, cost the extra space beside it. Shuffling rotas will never build a ward.
      </P>
      <P>
        In year two, offer proven shifts to other boards facing the same gaps. At £400,000 every 26 weeks, keeping that cover at the five sites alone costs £4 million a year, so fund permanent posts from a named annual budget. An empty bed on Friday night helps, yet it won’t pay a carer’s wages on Monday morning.
      </P>
      <P>
        Above all, go back and ask your mum. Did the hoist turn up, did the carer come back on Saturday, and did you lose a week’s work covering something someone promised was sorted? Those answers deserve just as much space in the report as the four hour figure.
      </P>

      <H2 id="numbers">Check the figures</H2>
      <P>
        <a href={file} download>Download all 780 hospital and week records</a>. Everything comes from Public Health Scotland’s 22 December 2026 release, running 14 September to 13 December 2026 against 15 September to 14 December 2025, Monday to Sunday.
      </P>
      <P>
        We counted visits, so one person can appear more than once. Using each hospital’s full total once (including planned visits) gives the chart above, and using unplanned visits alone still pushes 12 hour stays at the same five sites from 9,915 to 14,383. Those same five led over the last four and eight weeks too.
      </P>
      <P>
        Picking the five from this year’s worst numbers can make a later fall look big simply because a bad spell ends, which is another reason we want comparison sites. The October chart uses separate monthly files, and we cannot link one person leaving a ward to another getting a bed.
      </P>
      <Aside title="If you need help now">
        If life or limb is at risk, phone 999 or go straight to A&amp;E. If you think you need A&amp;E and it’s less urgent, phone NHS 24 on 111. <a href="https://www.nhs24.scot/111/">Read the NHS 24 guidance</a>.
      </Aside>
    </Prose>
  );
}
