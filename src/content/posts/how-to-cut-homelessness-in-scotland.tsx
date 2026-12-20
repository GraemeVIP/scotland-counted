import Link from "@/components/IntentLink";
import { H2, H3, Lead, P, PostCTA, Prose } from "@/components/Prose";
import { CouncilHousing, PreventionTest } from "@/components/HomelessnessPlan";
import { sourcesById } from "@/lib/data/sources";

const link = "font-semibold text-[var(--action-text)] underline underline-offset-4";
const box = "rounded-xl border border-[var(--rule)] bg-[var(--surface)] p-5 text-base leading-relaxed sm:p-6";
const dark = "rounded-xl bg-[#071b3b] p-5 text-base leading-relaxed text-white sm:p-7";
const brief = "/data/homelessness-scotland-proposal.pdf";
const count = (value: number) => value.toLocaleString("en-GB");

function Source({ id, children }: { id: string; children: string }) {
  return <a href={sourcesById[`homes-${id}`].url} className={link}>{children}</a>;
}

// All 19 main reasons, highest first. Scottish Government HL1 table 6a, 2025/26.
const reasons: [string, number][] = [
  ["Asked to leave", 10382],
  ["Dispute or split with no violence recorded", 7277],
  ["Violence or abuse at home", 5358],
  ["Lost home for another reason", 3556],
  ["Had to leave for another reason", 3220],
  ["Other action by the landlord ended the let", 2930],
  ["Left prison, hospital, care or another institution", 2005],
  ["Fleeing violence outside home", 1452],
  ["Left asylum housing", 1211],
  ["Harassment", 938],
  ["Gave up secure housing", 883],
  ["Overcrowding", 520],
  ["Private rent debt", 343],
  ["Lost home tied to a job", 342],
  ["Council rent debt", 257],
  ["Fire, flood or crisis", 237],
  ["Missed home loan bills", 201],
  ["Forced sale and split of a marital home", 169],
  ["Housing association rent debt", 162],
];

function ReasonChart() {
  const total = reasons.reduce((sum, [, n]) => sum + n, 0);
  function bars(rows: [string, number][]) {
    return rows.map(([label, n]) => (
      <div key={label} className="mt-4">
        <div className="flex items-end justify-between gap-3">
          <dt>{label}</dt>
          <dd className="shrink-0 text-right font-bold tabular-nums">
            {count(n)}
            <span className="block text-[15px] font-normal text-[#cfdef4] sm:ml-2 sm:inline">{(n / total * 100).toFixed(1)}%</span>
          </dd>
        </div>
        <dd aria-hidden="true" className="mt-1 h-2.5 rounded-sm bg-white/15">
          <div className="h-full rounded-sm bg-[#7be3cf]" style={{ width: `${100 * n / reasons[0][1]}%` }} />
        </dd>
      </div>
    ));
  }
  return (
    <figure className={dark}>
      <figcaption className="text-xl font-bold sm:text-2xl">Why people asked for help</figcaption>
      <p className="mt-1 text-[#d4e4f9]">One main reason for each of {count(total)} applications in 2025/26. The bars compare each count with the highest one.</p>
      <dl>{bars(reasons.slice(0, 7))}</dl>
      <details className="mt-5 border-t border-white/25 pt-4">
        <summary className="cursor-pointer font-bold">See the other 12 reasons</summary>
        <dl>{bars(reasons.slice(7))}</dl>
      </details>
      <a className="mt-4 inline-block font-semibold text-white underline underline-offset-4" href="/data/homelessness-reasons-scotland.csv" download>Download all 19 reasons (CSV)</a>
    </figure>
  );
}

function MissedChances() {
  const checks = [
    ["The letter goes to the old flat", "Ask how and when it’s safe to get in touch. Agree a second way to reach them if the first call fails."],
    ["The form says “staying with friends”", "Ask the guest in private when the stay ends. Set a reminder for two working days before. If it ends tonight, act now."],
    ["Nobody picks up the referral", "The first worker stays on the case until someone takes it on. If that hasn’t happened by the next working day, the duty manager steps in."],
    ["The old keys go back on Thursday. The new ones arrive on Monday", "Ask both landlords to line up the dates. If they can’t, sort out the four nights before Thursday."],
    ["There’s a bed but no way to use it", "Can they get up the stairs? Is it near someone who hurt them? Has the last bus gone? Check they got in. If they didn’t, find a safe place that night."],
    ["The case closes when the keys change hands", "Book a call for 48 hours later and another on the first rent day. Check the heat works, the rent went through and they have a bed."],
  ];
  return (
    <ol className={`${box} divide-y divide-[var(--rule)]`}>
      {checks.map(([title, detail], i) => (
        <li key={title} className="flex items-start gap-3 py-4 first:pt-0 last:pb-0">
          <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-[var(--action-tint)] font-bold text-[var(--action-text)]">{i + 1}</span>
          <div>
            <h3 className="text-lg font-bold leading-snug">{title}</h3>
            <p className="mt-1 text-[var(--ink-2)]">{detail}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function HomelessnessScotland() {
  return (
    <Prose>
      <nav aria-label="Series navigation" className="rounded-xl border border-[var(--rule)] bg-[var(--action-tint)] p-4 text-base">
        <p className="text-[15px] font-bold uppercase tracking-wide text-[var(--action-text)]">Part 2 of 2</p>
        <p className="mt-1"><Link className={link} href="/blog/rough-sleeping-scotland-christmas">Read Part 1</Link> for the rise in rough sleeping claims and the figures we checked at Holyrood.</p>
      </nav>

      <Lead>Your sister splits up with her partner. You tell her she can stay for a few weeks. Six months later she’s still in your son’s room. You need it back on Friday.</Lead>
      <P>Who do you phone on Monday to make sure she has somewhere safe to go?</P>
      <P>We’d put that question on the front of every council’s housing page. The person who knows first that a place to stay is about to fall through might be the one who offered it.</P>

      <H2 id="bill">What did Scotland spend?</H2>
      <P>In 2024/25 councils <Source id="hostel-bill">spent £100.4 million on hostels and B&amp;Bs</Source>. Four years earlier it was £44 million.</P>
      <P>In 2023, <Source id="promise">ministers pledged to cut the use of temporary homes</Source>. From March 2023 to March 2026 the number of households in them rose by 26%, from 15,039 to <strong>19,004</strong>. There were <strong>10,715 children</strong> in temporary homes at the last count.</P>
      <P>In 2025/26 councils <Source id="stays">failed to offer a place when they should have</Source> on <strong>21,800 occasions</strong>. The same person can be turned away more than once.</P>

      <aside className={box}>
        <strong className="block text-lg">Need help tonight?</strong>
        <p className="mt-2">You can be <Source id="hidden">homeless on a mate’s sofa</Source>. You don’t need to sleep out first. <Source id="emergency">Ring your council day or night</Source>, and see <Source id="refusal">what to do if they say no</Source>. If you’re <Source id="safety">leaving abuse</Source>, staff can’t ring the abuser or make you call police.</p>
      </aside>

      <H2 id="causes">What made people leave?</H2>
      <P>In <Source id="tables">41,443 applications</Source>, the most common reason was being asked to leave. That came up 10,382 times. A dispute or split with no violence recorded came up 7,277 times.</P>
      <P>That’s <strong>17,659 applications, or 43%</strong>. The form doesn’t tell us who asked them to go or whether it was safe to stay.</P>
      <ReasonChart />
      <P>A separate count looks at the <strong>35,002 households assessed as homeless</strong>. Of those, 8,757 came from a family home and 6,589 from friends or partners. That’s nearly 44% of that group. We can’t add the two sets of figures together.</P>
      <P>Rent arrears were the main reason in just 762 applications. Does that mean money was a problem for fewer than 2%? Look at the <Source id="why">next question</Source>.</P>
      <P>Of the 31,065 who answered it, 4,330 mentioned debt, money worries or lost work. Lack of help from friends or family came up 4,963 times. Mental health came up 7,947 times. People could give more than one answer.</P>

      <H2 id="early">Who could have made the first call?</H2>
      <P><Source id="case">Crisis spoke to 15 people in Scotland</Source>. Between them, they’d been in touch with at least 80 services before they became homeless. It’s a small study. But it made us wonder how many times someone had the chance to help.</P>
      <H3>The person putting you up</H3>
      <P>You love your sister. You want your house back. You might put off that call for weeks if you think it means throwing her out.</P>
      <P>Let the host ask for advice without giving a name. Give the guest a private way to get help too. Ask each of them what would have to change by Friday.</P>
      <P>Say your sister has found a flat. She can afford the rent but she’s six days short of payday. Would the landlord take a written guarantee for the deposit? Get an answer while the flat is still hers to take.</P>
      <P>If the rent is £250 more than she can afford each month, that won’t work. She’s £3,000 short each year. Check what help she’s due and what else she can rent.</P>
      <P><strong>Check safety first.</strong> Violence or abuse at home was the main reason in 5,358 applications. Never contact an abuser or try to talk someone into staying. Agree a safe way to call and get help to leave.</P>
      <H3>The boss cutting shifts</H3>
      <P>Put an offer of paid time for a private money advice call in every letter cutting hours. That way nobody has to tell their boss they can’t pay the rent. Let the worker pick a time before their next shift. The adviser tells the boss nothing.</P>
      <P>There’s a reason to make the offer direct. In <Source id="stigma">two US trials</Source>, people sent details of rent help were 52% more likely to ask for a form than those sent nothing. That gets the first conversation started. We still need to check where they end up living.</P>
      <H3>The landlord thinking of selling</H3>
      <P>Offer owners a named contact to help agree dates for viewings and a move. Ask if the new owner would keep the tenant. Give the tenant their own adviser before they sign anything.</P>
      <P>Other people know when a home is due to end too. In 2,005 cases the person left prison, hospital, care or another institution. A further 1,211 applications cited leaving asylum housing. As soon as staff know the date, check where the person can sleep. An old address on a form won’t do.</P>

      <H2 id="missed">Six ways help can fall through</H2>
      <P>In 2025/26 councils logged <Source id="prevention">48,397 requests for housing advice</Source> through Housing Options. One household can ask more than once.</P>
      <figure className={dark}>
        <figcaption className="text-xl font-bold">What was the most help logged?</figcaption>
        <p className="mt-2 text-[#d4e4f9]">Highest level of help recorded for each request in 2025/26.</p>
        <dl className="mt-4 space-y-5">
          {([["Staff took on the case", 25369], ["Information, advice or directions to a service", 22902], ["Help at court or tribunal level", 126]] as const).map(([title, n]) => (
            <div key={title}>
              <div className="flex items-end justify-between gap-3"><dt>{title}</dt><dd className="font-bold tabular-nums">{count(n)}</dd></div>
              <dd className="mt-2 h-3 rounded-sm bg-white/15" aria-hidden="true"><div className="h-full rounded-sm bg-[#8ac4ff]" style={{ width: `${n / 48397 * 100}%` }} /></dd>
            </div>
          ))}
        </dl>
      </figure>
      <P>Of the 48,177 cases closed that year, 23,403 ended with a homeless application. That can be the right step. In <strong>3,823 closed cases</strong>, staff lost contact or the outcome was unknown. We can’t tell how many found a home.</P>
      <P>Here are six things we’d check on every case where help fell through.</P>
      <MissedChances />
      <P>In parts of Glasgow, <Source id="field">GP staff could book a money adviser</Source> at the surgery. We’d use the same idea elsewhere. “Can I book you in for Tuesday on your lunch break?” is a lot more use than a number to ring when you’re at work.</P>
      <P>If someone needs a home and long term help, keep that route open too. Scotland’s <Source id="housing-first">Housing First figures</Source> put the share still housed after a year at 84%.</P>

      <H2 id="cities">Three cities account for about 93% of the rise</H2>
      <P>Scotland logged 2,949 claims where someone slept rough the night before. That’s 485 more in one year, even though all claims rose by just 197.</P>
      <figure className={dark}>
        <figcaption className="text-xl font-bold">About 450 of the 485 extra reports came from three cities</figcaption>
        <p className="mt-2 text-[#d4e4f9]">Change from 2024/25 to 2025/26. Council figures round to five.</p>
        <dl className="mt-5 space-y-4">
          {([["Glasgow", 210], ["Edinburgh", 160], ["Aberdeen", 80], ["Rest of Scotland", 35]] as const).map(([area, n]) => (
            <div key={area}>
              <div className="flex justify-between gap-2"><dt>{area}</dt><dd className="font-bold">+{n}</dd></div>
              <dd className="mt-1 h-3 rounded-sm bg-white/15" aria-hidden="true"><div className="h-full rounded-sm bg-[#8ac4ff]" style={{ width: `${n / 210 * 100}%` }} /></dd>
            </div>
          ))}
        </dl>
      </figure>
      <P>Look at Glasgow. Total applications <strong>fell by 450</strong>, yet reports of sleeping rough the night before <strong>rose by about 210</strong>. If we judged the service on fewer applications alone, we’d miss that.</P>
      <P>Pick your area below to see your council’s figures. <Source id="prevention-note">Councils log advice in different ways</Source>. Use these counts to ask your council what happens next.</P>
      <CouncilHousing />

      <H2 id="money">Would early help save £86.6 million?</H2>
      <P>A <Source id="alma">study for Crisis</Source> puts the public costs Scotland could avoid in 2029 at £112 million. Its middle estimate puts running costs at £25.3 million. Using the sums before rounding, the authors give a net gain of £86.6 million. That doesn’t mean cash comes back to the council.</P>
      <P>Turn to page 38. The authors assume 84.5% of people given help would have become homeless without it. They use the share of homeless applications that lead to a homeless assessment.</P>
      <P>Why would someone a nurse spots months earlier face the same risk? And how many would keep a home thanks to that help alone?</P>
      <div className={box}>
        <p className="text-lg font-bold">What if fewer people need that help to keep a home?</p>
        <dl className="mt-3 divide-y divide-[var(--rule)]">
          {[
            ["If the help prevents homelessness for 10 in 100", "£12.0 million net cost"],
            ["If 20 in 100 keep a home", "£1.2 million net gain"],
            ["If 40 in 100 keep a home", "£27.7 million net gain"],
          ].map(([label, value]) => (
            <div className="flex flex-wrap justify-between gap-2 py-2.5" key={label}><dt>{label}</dt><dd className="font-bold">{value}</dd></div>
          ))}
        </dl>
      </div>
      <P>We took £112 million, multiplied it by each share above, divided by 84.5% and took off £25.3 million. It takes about 19 in 100 to cover that year’s running costs.</P>

      <H2 id="test">Start with 180 cases</H2>
      <P>Give Glasgow, Edinburgh and Aberdeen 30 days. In each city, look at 30 cases where someone slept rough and 30 where someone faced a similar problem but had a safe place to stay. Ask street teams to speak to people who never applied too.</P>
      <P>Work back from the last safe night. Who knew first? What did they do? Where did it go wrong? When it worked, what made the difference?</P>
      <P>Try the most useful changes with ten households in each city. If a £60 train fare took three days to approve, give the duty worker the power to decide. Test that before hiring anyone.</P>
      <H3>What would £900,000 buy?</H3>
      <P>If the first checks show a need, we’d invite 3,000 households at risk across the three cities to take part over a year. All get the usual help. If extra places are scarce, draw lots within each city and type of risk. Offer half a named worker who can chase up help and agree small payments.</P>
      <P>Joining is a choice. Anyone who needs a bed tonight, urgent care or help they’re due by law gets it straight away.</P>
      <dl className={`${box} divide-y divide-[var(--rule)]`}>
        {[
          ["Nine staff for a year at £60,000 each, including employer costs", "£540,000"],
          ["300 payments averaging £800 to fix a specific problem", "£240,000"],
          ["Travel, interpreters, safe contact and specialist help", "£60,000"],
          ["Independent checks, paid input from people who’ve been homeless and follow up", "£60,000"],
          ["Proposed limit including the review", "£900,000"],
        ].map(([item, sum]) => (
          <div key={item} className="flex flex-wrap justify-between gap-x-4 py-3 first:pt-0 last:pb-0 last:font-bold">
            <dt className="min-w-[50%] flex-1">{item}</dt>
            <dd className="ml-auto font-bold tabular-nums">{sum}</dd>
          </div>
        ))}
      </dl>
      <P>That’s our estimate. Use teams already in place where we can. Take any work already paid for off the bill.</P>
      <PreventionTest />
      <P>In the example, 180 households report a night outside with the usual help. With the extra offer it’s 120. That’s 60 fewer, or a third down. At the full cost that works out at £15,000 each.</P>
      <H3>When would we expand it?</H3>
      <P>Set the rules before we start. Ask both groups where they slept after 30 and 90 days. Count everyone in the group they were offered, even if they turned the help down.</P>
      <ul className={`${box} list-disc space-y-3 pl-10 sm:pl-12`}>
        <li><strong>Expand</strong> only if at least four fewer households in every 100 report a night outside over 90 days and more have safe homes at six months. Check again at a year.</li>
        <li><strong>Hold off</strong> if chance or missing answers could explain the gap. If one group has 60 fewer reports but 100 more missing replies, we can’t be sure it worked.</li>
        <li><strong>Stop any unsafe step at once.</strong> Check for harm to others waiting too. A move from the street to a dangerous sofa is a failure.</li>
      </ul>

      <H2 id="action">Who can make the first move?</H2>
      <P>The <Source id="statute">new law</Source> gives public bodies duties to ask about housing risks and act. They’re <Source id="duty">due to start by November 2028</Source>. The three cities can review their cases now.</P>
      <P>On <Source id="gov">9 December</Source>, <Link className={link} href="/representatives/msps/constituencies/dunfermline">Shirley-Anne Somerville</Link> told MSPs £5 million was set aside for prevention in 2027/28. Our limit is 18% of that. Ask ministers how much is free. The trial would need separate approval and funding.</P>

      <div className="rounded-xl border-l-4 border-[var(--action)] bg-[var(--action-tint)] p-5 text-lg leading-relaxed sm:p-6">
        <h3 className="text-xl font-bold">Ask your local reps before 21 January</h3>
        <p className="mt-2 text-base">Holyrood’s <Source id="stages">first budget debate is due on 21 January 2027</Source>. Send three short questions to <Link className={link} href="/who-is-my-local-councillor-by-postcode">your councillors</Link> and <Link className={link} href="/who-is-my-msp">your MSPs</Link>, or write to <Source id="committee">Holyrood’s housing team</Source>.</p>
        <blockquote className="my-4 space-y-2 text-base">
          <p>1. Will you back a 30 day check of 180 real cases across Glasgow, Edinburgh and Aberdeen?</p>
          <p>2. Where an early call or rule tweak could have saved a home, who will fix it?</p>
          <p>3. When will the public see the results?</p>
        </blockquote>
        <a href={brief} className={link} download>Download the motion, case review sheet and trial costs (PDF)</a>
      </div>

      <PostCTA
        title="Part 1: rough sleeping at Christmas and Reform’s £6.7m claim"
        body="Rough sleeping claims more than doubled to 2,949. See the five years of figures that don’t match and our check on Reform’s sums."
        href="/blog/rough-sleeping-scotland-christmas"
        cta="Read Part 1"
      />
    </Prose>
  );
}
