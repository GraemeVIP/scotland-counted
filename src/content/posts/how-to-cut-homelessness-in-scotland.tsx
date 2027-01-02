import Link from "@/components/IntentLink";
import { H2, H3, Lead, P, PostCTA, Prose } from "@/components/Prose";
import { CouncilHousing } from "@/components/HomelessnessPlan";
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

      <Lead>Picture an ordinary family crisis. Your sister splits up with her partner, stays for a few weeks, and six months later is still in your son’s room when you need it back on Friday.</Lead>
      <P>Who do you phone on Monday to make sure she has somewhere safe to go?</P>
      <P>Most plans for tackling homelessness start with building homes. We need those homes, of course, but building takes years and your sister has until Friday. So we asked who finds out first that a place to stay is about to fall through, and very often it is the person who offered the room.</P>
      <P>That is the question we would put straight onto the front page of every Scottish council’s housing site.</P>

      <aside className={box}>
        <strong className="block text-lg">Need help tonight?</strong>
        <p className="mt-2">You can be <Source id="hidden">homeless on a mate’s sofa</Source>. You don’t need to sleep outside first. <Source id="emergency">Ring your council day or night</Source>, and check <Source id="refusal">what to do if they say no</Source>. If you are <Source id="safety">leaving abuse</Source>, staff cannot ring the abuser or force you to call police.</p>
      </aside>

      <H2 id="causes">What made people leave?</H2>
      <P>Across <Source id="tables">41,443 homelessness applications</Source> in 2025/26, the top reason was being asked to leave at 10,382. Next came a dispute or split with no violence recorded at 7,277.</P>
      <P>Put those two together and you get <strong>17,659 applications, or 43% of the total</strong>. The form still does not tell us who asked them to leave or whether staying was safe.</P>
      <ReasonChart />
      <P>A separate count tracks the <strong>35,002 households assessed as homeless</strong>. Of those, 8,757 came from a family home and 6,589 from friends or partners, nearly 44% of that group. You cannot add the two datasets together.</P>
      <P>Rent arrears look tiny as the main reason at just 762 applications, or under 2%. Look at the <Source id="why">follow up question</Source> on the same form, though, and the real picture comes out.</P>
      <P>Out of 31,065 people who answered it, 4,330 mentioned debt, money worries or lost work. Lack of help from friends or family came up 4,963 times, and mental health came up 7,947 times, as people could pick more than one answer.</P>

      <H2 id="early">Who could have made the first call?</H2>
      <P>When <Source id="case">Crisis spoke to 15 people in Scotland</Source>, those 15 had been in touch with at least 80 services before becoming homeless. It is a small study, yet it makes you wonder how many early chances to help were missed.</P>
      <H3>The person putting you up</H3>
      <P>You care about your sister, and you also need your house back. If calling the council feels like putting her on the street, most people will put it off for weeks.</P>
      <P>Let the host ask for advice without giving a name, and give the guest a private route to get help too. Ask both of them straight what needs to change before Friday.</P>
      <P>Say your sister has found a flat she can afford, only she is six days short of payday for the deposit. Would the landlord take a written council guarantee? Get that answer while the flat is still hers to take.</P>
      <P>If the rent is £250 a month more than she can afford, a deposit guarantee won’t fix a £3,000 yearly gap. That is the time to check what support she is due and what else she can rent.</P>
      <P><strong>Safety always comes first.</strong> Violence or abuse at home was the main reason in 5,358 applications. Staff must never contact an abuser or try to talk someone into staying; agree a safe way to call and help them get out.</P>
      <H3>The boss cutting shifts</H3>
      <P>Put paid time for a private money advice call in every letter cutting someone’s hours. That way nobody has to tell their boss they cannot pay rent, the worker picks a slot before their next shift, and the adviser tells the boss nothing.</P>
      <P>There is good evidence for making the offer direct. In <Source id="stigma">two US trials</Source>, people sent details of rent help were 52% more likely to ask for a form than those sent nothing. That starts the first conversation, though we still need to check where people end up living.</P>
      <H3>The landlord thinking of selling</H3>
      <P>Give landlords a named contact to agree viewings and move dates, ask if the buyer would keep the tenant on, and give the tenant their own adviser before signing anything.</P>
      <P>Public bodies know ahead of time when other stays end too. In 2,005 cases the person left prison, hospital, care or another institution, and 1,211 cited leaving asylum housing. As soon as staff know the date, check where they will actually sleep rather than putting an old address on a form.</P>

      <H2 id="missed">Six ways help can fall through</H2>
      <P>In 2025/26, councils logged <Source id="prevention">48,397 requests for housing advice</Source> through Housing Options. One household can ask more than once.</P>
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
      <P>Out of 48,177 closed cases that year, 23,403 moved on to a homeless application, which can be the right step. Yet in <strong>3,823 closed cases</strong>, staff lost contact or logged an unknown outcome, so nobody knows how many found a home.</P>
      <P>Here are the six breakdown points we would check on every case where help fell through.</P>
      <MissedChances />
      <P>In parts of Glasgow, <Source id="field">GP staff could book a money adviser</Source> straight into the surgery. Asking someone if you can book them in on Tuesday at lunch beats handing them a number to ring while they are at work.</P>
      <P>For people who need a settled home and long term help, keep that route open too. Scotland’s <Source id="housing-first">Housing First figures</Source> put the share still housed after a year at 84%.</P>

      <H2 id="bill">What happens when help comes too late?</H2>
      <P>Councils have a legal duty to offer homeless households temporary accommodation while they wait for a settled home. In 2025/26 they <Source id="stays">failed to do that 21,800 times</Source>, up from 16,460 the year before, which the Scottish Government says is unlawful.</P>
      <P><strong>Glasgow and Edinburgh made up 97% of those failures.</strong> In Edinburgh the total more than doubled in a single year.</P>
      <figure className={dark}>
        <figcaption className="text-xl font-bold">How often councils failed to offer a place</figcaption>
        <p className="mt-2 text-[#d4e4f9]">Times in 2025/26, with the year before underneath. One household can be counted more than once.</p>
        <dl className="mt-5 space-y-4">
          {([["Glasgow", 13730, 12780], ["Edinburgh", 7465, 3245], ["The other 30 councils", 605, 435]] as const).map(([area, now, before]) => (
            <div key={area}>
              <div className="flex justify-between gap-2"><dt>{area}</dt><dd className="font-bold tabular-nums">{count(now)}</dd></div>
              <dd className="mt-1 h-3 rounded-sm bg-white/15" aria-hidden="true"><div className="h-full rounded-sm bg-[#8ac4ff]" style={{ width: `${now / 13730 * 100}%` }} /></dd>
              <dd className="mt-1 text-[15px] text-[#cfdef4]">Up from {count(before)}</dd>
            </div>
          ))}
        </dl>
      </figure>
      <P>Waiting until crisis point costs a fortune too. Scottish Labour used freedom of information requests to check hostel and B&amp;B bills, with <Source id="hostel-bill">STV reporting a total</Source> of <strong>£100.4 million</strong> in 2024/25, up from £44 million four years earlier. We haven’t seen the individual council replies ourselves.</P>
      <P>Back in 2023, <Source id="promise">ministers pledged to cut the use of temporary homes</Source>. Instead, between March 2023 and March 2026, households in them rose 26% from 15,039 to <strong>19,004</strong>, with <strong>10,715 children</strong> at the last count.</P>

      <H2 id="homes">Don’t we just need more homes?</H2>
      <P>Yes, of course we do. An early call cannot create a flat that does not exist.</P>
      <P>When cases closed in 2025/26, households placed in temporary housing had <Source id="stays">spent 237 days there on average</Source>. In Edinburgh that average hit 517 days, or roughly 17 months.</P>
      <P>So build the homes. That being said, if a call on Monday keeps your sister somewhere safe until her own flat is ready, that is one fewer household in a B&amp;B, and we can start on that now.</P>

      <H2 id="cities">Where more people reported sleeping rough</H2>
      <P>Across Scotland, councils logged 2,949 claims where someone slept rough the night before. That is 485 more in one year, even though total claims rose by just 197.</P>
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
      <P>Look at Glasgow to see why raw claim numbers can mislead. Total applications <strong>fell by 450</strong>, yet reports of sleeping rough the night before <strong>rose by about 210</strong>. Judge the system on fewer applications alone and you miss that completely.</P>
      <P>Pick your area below to see your council’s figures. <Source id="prevention-note">Councils log advice in different ways</Source>, so use these counts to ask your councillors what actually happens next.</P>
      <CouncilHousing />

      <H2 id="money">Would early help save £86.6 million?</H2>
      <P>A <Source id="alma">study for Crisis</Source> puts the public costs Scotland could avoid in 2029 at £112 million, against £25.3 million in running costs, giving a net gain of £86.6 million before rounding. Even on paper, though, avoided costs do not land back in a council’s bank account as spare cash.</P>
      <P>Turn to page 38 and you see the big assumption. The authors assume 84.5% of people given help would have become homeless without it, using the share of homeless applications that lead to a homeless assessment.</P>
      <P>Someone a nurse spots months ahead of trouble doesn’t automatically face the same odds as someone at the council desk. We need to check how many keep a home specifically because of that help.</P>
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
      <P>We took £112 million, multiplied it by each rate above, divided by 84.5% and took off £25.3 million. On those numbers, early help needs to work for roughly 19 in every 100 people just to cover its running costs.</P>

      <H2 id="test">Start with 180 cases</H2>
      <P>Give Glasgow, Edinburgh and Aberdeen 30 days to check 180 real cases. In each city, pull 30 cases where someone slept rough alongside 30 similar cases where someone stayed housed, and ask street teams to speak to people who never applied too.</P>
      <P>Work back from the last safe night. Who knew first, what did they do, where did the chain break, and when it worked, what made the difference?</P>
      <P>Test the simplest fixes with ten households in each city first. If a £60 train fare took three days to sign off, let the duty worker approve it on the spot before hiring anyone new.</P>
      <H3>What would a proper trial cost?</H3>
      <P>If those reviews show clear gaps, offer the extra help to 1,500 at risk households and compare them with 1,500 getting usual support. We would cap it at <strong>£900,000</strong> for the year, or £600 per household offered the extra help.</P>
      <P>Most of that pays for nine workers who can chase agencies and approve small payments. Taking part is voluntary, and anyone needing a bed tonight, urgent care or help due by law gets it straight away.</P>
      <H3>How would we know it worked?</H3>
      <P>Check where both groups slept over the next 90 days. We want <strong>at least a third fewer</strong> households spending a night outside in the group offered extra help, plus more of them in safe homes six months later.</P>
      <P>Here is a simple example. Say 9 in 100 households on usual help spend a night outside, against 6 in 100 with extra help. That is 45 fewer households on the street at £20,000 each, though we need the real baseline numbers before setting final trial sizes.</P>
      <P>Why a third? That is our bar: it is big enough to matter in real life, and a trial this size has a solid chance of spotting it cleanly instead of losing it in noise.</P>
      <P>If the gap could be down to chance or missing answers, do not expand it. And moving someone from the pavement onto a dangerous sofa is a failure, not a win.</P>
      <P><a href={brief} className={link} download>The full costs and rules are in our plan (PDF)</a>.</P>

      <H2 id="action">Who can make the first move?</H2>
      <P>Scotland’s <Source id="statute">new law</Source> gives public bodies duties to ask about housing risks and act, though they are not <Source id="duty">due to start until November 2028</Source>. The three cities can review their cases right now.</P>
      <P>On <Source id="gov">9 December</Source>, <Link className={link} href="/representatives/msps/constituencies/dunfermline">Shirley-Anne Somerville</Link> told MSPs £5 million was set aside for prevention in 2027/28. Our cap is 18% of that pot, so ask ministers how much is still free, accepting any trial needs separate sign off and funding.</P>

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
