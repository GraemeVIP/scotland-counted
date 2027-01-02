import Image from "next/image";
import Link from "@/components/IntentLink";
import { H2, H3, Lead, LI, P, Prose, UL } from "@/components/Prose";
import { BoardRates, GrampianComparison, RegionalRates } from "@/components/GrampianSurgeryCharts";
import GrampianTimeline from "@/components/GrampianTimeline";
import { sourcesById } from "@/lib/data/sources";

const link = "font-semibold text-[var(--action-text)] underline underline-offset-4";
const panel = "rounded-2xl border border-[var(--rule)] bg-[var(--surface)] p-5 sm:p-6 text-lg leading-relaxed";

function RecordLink({ id = "hpb-emails", page, children }: { id?: string; page?: number; children: string }) {
  const { url } = sourcesById[id];
  return <a className={link} href={page ? `${url}#page=${page}` : url}>{children}</a>;
}

export default function GrampianCancerSurgery() {
  return (
    <Prose>
      <Lead>
        In some cases, the warning was already sitting on the scan before the patient even got to theatre.
      </Lead>
      <P>
        The scans showed where surgeons risked hitting trouble with a major blood vessel. Yet in those cases the call for help only went out after the damage was done.
      </P>
      <P>
        That is one of the findings from <RecordLink id="grampian-report" page={6}>two outside surgeons who went through the patient notes</RecordLink>. Again and again, they found the same mistakes.
      </P>

      <section id="start" className="rounded-2xl border border-[var(--rule)] border-t-4 border-t-[var(--action)] bg-[var(--action-tint)] p-5 sm:p-6">
        <h2 className="mb-4 text-2xl font-bold tracking-tight">The story in 60 seconds</h2>
        <ul className="space-y-4 text-lg leading-relaxed">
          <li><strong>What happened?</strong> Staff raised concerns about 45 patients at Aberdeen Royal Infirmary. In 2022, two outside surgeons concluded 19 people had died who could have been saved.</li>
          <li><strong>Why?</strong> Some patients had surgery when it was unlikely to help, while others lost too much blood or got help too late. An expert later warned the unit did too few of these ops to stay safe.</li>
          <li><strong>Who knew?</strong> NHS Grampian got the report in September 2022 and Scotland’s health secretary was briefed in October. The public waited over four years to see it.</li>
          <li><strong>Did the operations stop?</strong> Complex cases moved to Edinburgh while some surgery restarted in Aberdeen. After more deaths, the board halted liver and pancreas removals in January 2026.</li>
          <li><strong>How did we find out?</strong> An Aberdeen surgeon, Dr Mohammed Habib, made the findings public in November 2026 after writing to the Scottish Government four times.</li>
        </ul>
        <p className="mt-5 border-t border-[var(--rule-strong)] pt-4 text-base"><a className={link} href="#aberdeen">See the death rates</a> · <a className={link} href="#timeline">Follow the timeline</a> · <a className={link} href="#help">Help for families</a></p>
      </section>

      <H2 id="why">Why did patients die?</H2>
      <P>
        Sometimes the first mistake was deciding to operate at all. In other cases, things went wrong in theatre or back on the ward.
      </P>

      <H3>Before surgery: was an operation going to help?</H3>
      <P>
        In several cases, scans showed the cancer had spread too far for surgery to work. The team still went ahead, and patients suffered serious harm or died.
      </P>
      <P>
        Professors Stephen Wigmore and Giles Toogood found some patients were rushed into theatre without enough checks on how well the remaining part of their liver would cope. <RecordLink id="grampian-report" page={5}>Read their findings on planning</RecordLink>.
      </P>

      <figure className="overflow-hidden rounded-2xl border border-[var(--rule)] bg-[var(--surface)]">
        <a href="/images/editorial/grampian-pancreas-and-bile-duct.jpg" className="block bg-white p-3 sm:p-5" aria-label="Open the full size drawing of the pancreas and nearby organs">
          <Image src="/images/editorial/grampian-pancreas-and-bile-duct.jpg" alt="The head of the pancreas sits in the bend of the small bowel, with the bile duct running through it." width={1050} height={766} sizes="(max-width: 740px) 88vw, 625px" className="w-full" />
        </a>
        <figcaption className="space-y-2 border-t border-[var(--rule)] p-5 text-base leading-relaxed">
          <p><strong>Why this is such a hard area to operate on.</strong> The head of the pancreas sits next to the first part of the small bowel, called the duodenum. The tube carrying bile from the liver runs right through the same tight space.</p>
          <p><RecordLink id="grampian-anatomy">Illustration from the National Cancer Institute</RecordLink> · Select the drawing to enlarge it.</p>
        </figcaption>
      </figure>

      <H3>In theatre: how much blood did people lose?</H3>
      <P>
        In a second review, Wigmore found several cases of heavy bleeding during pancreas ops where patients lost <strong>between 1.5 and 4.5 litres of blood</strong>. The notes did not make clear why the blood loss got so bad.
      </P>
      <P>
        The first report had already flagged cases where surgeons waited too long to call for help. In several ops the team tried to repair major blood vessels, only for too little blood to get through afterwards, leaving part of the bowel dying or the liver failing.
      </P>

      <H3>On the ward: did anyone spot the danger in time?</H3>
      <P>
        A small bleed after pancreas surgery can be the first warning of a much bigger one. Everything turns on who spots it and how fast the right team acts.
      </P>
      <P>
        Wigmore found that in one or two cases the surgeons who operated seemed unaware their patients were getting worse. Other surgeons on duty were less used to these risks, so they missed warning signs or took too long to call the team back.
      </P>
      <P>
        To be fair, the same review gives two cases where care worked well. Patients took a sudden turn for the worse, staff rushed them straight back to theatre to wash out and drain the area, and Wigmore praised the team for handling most problems well. <RecordLink id="grampian-nov-review" page={9}>Both accounts sit on the same page</RecordLink>.
      </P>

      <H3>Why did the problems keep coming back?</H3>
      <P>
        In March 2026, a Cambridge surgeon called in to review the unit <RecordLink id="grampian-expert" page={18}>gave a blunt verdict</RecordLink>. Raaj Praseedom said Aberdeen did too few of these ops, and had too few staff, to keep doing them safely.
      </P>
      <P>
        Major surgery is never just about one consultant’s hands. The whole team needs regular practice, so the doctor seeing a patient go downhill at two in the morning knows what to look for and can call in specialist help fast.
      </P>

      <H2 id="aberdeen">How did Grampian compare with the rest of Scotland?</H2>
      <P>
        We pulled the national figures from <RecordLink page={185}>page 185</RecordLink> of a file released by the Scottish Government on 18 December. The table runs across nine years, from 2016 to 2024.
      </P>
      <P>
        It groups three cancers that start in the same small part of the body and counts deaths within 90 days of surgery.
      </P>
      <GrampianComparison />
      <P>
        Out of 689 cases across Scotland, Grampian had 79. Out of 36 patients who died nationwide, 14 had their surgery in Grampian.
      </P>
      <P>
        Grampian handled <strong>11.5% of the cases, yet recorded 38.9% of the deaths</strong>. That is roughly one in nine cases and nearly two in five deaths.
      </P>
      <details className={panel}>
        <summary className="cursor-pointer font-bold">How we got the figure of nearly five times</summary>
        <div className="mt-4 space-y-3 text-base">
          <p>For the shares, we divided 79 by 689 and 14 by 36. For the death rates, we took Grampian out of the Scottish total so nobody was counted on both sides.</p>
          <p><strong>Grampian</strong> had 14 deaths in 79 cases. Divide 14 by 79 and multiply by 100 to get 17.7%.</p>
          <p><strong>Elsewhere</strong> there were 36 less 14 deaths and 689 less 79 cases, leaving 22 deaths in 610 cases, or 3.6%. Dividing the two rates before rounding gives 4.91.</p>
          <p>The report uses a separate column for the number of operations a team performs. We used the column for patients included in the 90 day check, which is why the Grampian count here is 79 even though another column shows 75.</p>
        </div>
      </details>
      <P>
        <strong>Do those 14 deaths overlap with the 19?</strong> We cannot tell how many appear in both counts. The 19 came from 45 cases flagged by staff between 2015 and 2021, including liver surgery, and asked if each death could have been avoided. The nine year table counts everyone in that group who died inside 90 days for any cause, so you cannot add them together.
      </P>
      <P>
        Notice too that the first three rows of the <RecordLink id="grampian-report" page={4}>chart on page four of the first report</RecordLink> add up to 17 deaths while the text says 19. The report never explains the gap.
      </P>

      <H3>What did the hospital’s figures show?</H3>
      <P>
        Were those 45 cases just the worst ones? To check, the reviewers looked at every patient who had two types of surgery across Grampian from 2017 to 2020.
      </P>
      <div className="divide-y divide-[var(--rule)] overflow-hidden rounded-2xl border border-[var(--rule)] bg-[var(--surface)] text-lg leading-relaxed">
        <section className="space-y-3 p-5">
          <h4 className="text-xl font-bold">Major liver surgery</h4>
          <p>Within 30 days, <RecordLink id="grampian-report" page={7}>2 of 17 patients in Grampian had died (12%)</RecordLink>. In the <RecordLink id="grampian-liver-study">study the surgeons used for comparison</RecordLink>, the 30 day death rate ranged from <strong>0.5% to 2.2%</strong>, depending on how frail patients were.</p>
          <p>By 90 days, the Grampian figure had risen to <strong>3 of 17 (18%)</strong>.</p>
          <p className="text-base text-[var(--ink-2)]">The study of 8,477 patients included smaller liver operations too.</p>
        </section>
        <section className="space-y-3 p-5">
          <h4 className="text-xl font-bold">Surgery to remove the head of the pancreas</h4>
          <p>Within 90 days of this operation, known as a Whipple, <RecordLink id="grampian-report" page={8}>8 of 47 patients in Grampian had died (17%)</RecordLink>. The rate over the same period in the <RecordLink id="grampian-pancreas-study">US study the surgeons cited</RecordLink> was <strong>7.4%</strong>.</p>
          <p className="text-base text-[var(--ink-2)]">The US study covered 21,482 operations for pancreatic cancer. It included other types of pancreas surgery as well as Whipples.</p>
        </section>
      </div>
      <P>
        With small groups like these, one death shifts the rate quite a bit. Which ops you bundle together matters just as much.
      </P>

      <H3>How the same two deaths gave two different rates</H3>
      <P>
        You can see that clearly in what happened when Wigmore checked the next set of pancreas ops from 2021 and 2022.
      </P>
      <figure className={panel}>
        <figcaption className="mb-5 text-xl font-bold">One dot for each patient</figcaption>
        <div className="mb-5 flex flex-wrap gap-x-5 gap-y-2 text-base">
          <span><span aria-hidden="true" className="mr-2 inline-block size-3.5 rounded-full bg-[var(--ink)]" />Died within 90 days</span>
          <span><span aria-hidden="true" className="mr-2 inline-block size-3.5 rounded-full border-2 border-[var(--muted)]" />Alive at 90 days</span>
        </div>
        {[17, 27].map(count => (
          <div className="my-5 border-t border-[var(--rule)] pt-4" key={count}>
            <p className="font-bold">{count === 17 ? "The 17 larger operations" : "All 27 operations, including 10 smaller ones"}</p>
            <div className="my-3 grid grid-cols-9 gap-2 sm:flex sm:flex-wrap sm:gap-1.5" aria-hidden="true">
              {Array.from({ length: count }, (_, i) => <span key={i} className={`size-4 rounded-full ${i < 2 ? "bg-[var(--ink)]" : "border-2 border-[var(--muted)]"}`} />)}
            </div>
            <p>2 deaths in {count} cases · <strong>{(200 / count).toFixed(1)}%</strong></p>
          </div>
        ))}
        <p className="text-base"><RecordLink id="grampian-nov-review" page={6}>Wigmore’s second review, page 6</RecordLink>. The larger operations included 16 to remove the head of the pancreas and one to remove it all.</p>
      </figure>
      <P>
        All ten patients who had smaller ops were alive 90 days later. Add them in and the rate drops below the Scottish network’s 7.5% limit. Both numbers are right, yet if you were booked in for one of the bigger ops, you know straight away which figure you would want to see.
      </P>

      <H2 id="north">Was it just Aberdeen?</H2>
      <P>
        Concerns did not stop at Aberdeen. Two senior doctors helping oversee cancer care, Graham MacKay and Cameron Martin, saw high death rates across the north after surgery for two other cancers. On 1 February 2026 they <RecordLink page={179}>wrote to the government’s lead doctor for patient safety</RecordLink>.
      </P>
      <P>
        One affects the gullet, the tube carrying food from your mouth to your stomach. The other affects the stomach itself.
      </P>
      <RegionalRates />
      <P>
        In the north, six of 105 patients died within 90 days of stomach cancer surgery, against under 1% in the South East. These are small counts: Grampian had one death in 39 cases, Highland had two in 30, and Tayside had three in 36.
      </P>
      <P>
        The picture changed with the type of surgery. Tayside had the highest death rate for gullet cancer surgery at 10 deaths in 96 cases, yet the lowest for the group with pancreas surgery at one death in 47.
      </P>
      <P>
        Where you had surgery and which op you needed both matter here. A postcode on its own doesn’t tell you the risk you faced, and these figures run to 2024 before recent changes.
      </P>

      <H3>Could patients in the north have been more ill?</H3>
      <P>
        They could, so Public Health Scotland checked a separate group diagnosed with one type of gullet cancer between 2013 and 2019. It tracked them from diagnosis, showing survival over years rather than just 90 days after surgery.
      </P>
      <figure className={panel}>
        <figcaption className="text-xl font-bold">Survival after a diagnosis of gullet cancer</figcaption>
        <p className="mt-1 text-base text-[var(--ink-2)]">For one type called adenocarcinoma</p>
        <dl className="my-5 grid grid-cols-2 gap-4 border-y border-[var(--rule)] py-4">
          <div><dt>North</dt><dd className="text-2xl font-bold tabular-nums sm:text-4xl">2.4 years</dd></div>
          <div><dt>South East</dt><dd className="text-2xl font-bold tabular-nums sm:text-4xl">4.2 years</dd></div>
        </dl>
        <p>The researchers took account of age, sex, how deprived the area was and how far the cancer had spread. Even then, they estimated the <strong>risk of dying was 14% higher in the north</strong> than in the South East.</p>
        <p className="mt-3 text-base"><RecordLink page={183}>Read the survival findings on page 183</RecordLink></p>
      </figure>
      <P>
        Even after taking all those factors into account, the gap stayed put. The study cannot tell us how much of that gap came from surgery.
      </P>

      <H2 id="boards">Compare the health boards</H2>
      <BoardRates />

      <GrampianTimeline />
      <P>
        More deaths followed that first report. On 16 December, <RecordLink id="grampian-later-deaths">Wigmore told MSPs</RecordLink> he believed three more lives could have been saved. What had Scotland actually done in the meantime to stop this happening elsewhere?
      </P>

      <H2 id="promise">How much practice is enough?</H2>
      <P>
        In 2024, 20 surgeons across Scotland carried out 62 ops to remove cancer from the pancreas. Against a guide of four a year per surgeon, only 11 hit that mark, even though two surgeons can get credit for the same case.
      </P>
      <aside className="rounded-2xl bg-[var(--action-tint)] p-5 sm:p-6">
        <p className="text-4xl font-bold tracking-tight text-[var(--action-text)]">9 out of 20</p>
        <p className="mt-2 text-lg leading-relaxed">surgeons fell short of that recommendation. The paper doesn’t say where those nine worked. Falling short doesn’t establish that a surgeon was unsafe.</p>
        <p className="mt-3 text-base"><RecordLink page={182}>Check the Scotland figures for 2024</RecordLink></p>
      </aside>
      <P>
        We checked what the Scottish Government promised to do about minimum numbers. Back in June 2023, it gave itself until March 2026 to write minimum volumes into treatment guides where appropriate, listed as <RecordLink id="grampian-action">action 57 of the cancer plan</RecordLink>.
      </P>
      <P>
        On 18 February 2026, before that deadline, <RecordLink page={181}>MacKay’s paper</RecordLink> laid out the death rates. The chairs of the national cancer quality board asked for an urgent review, saying concerns over gaps in death rates had been raised for ten years.
      </P>
      <figure className="overflow-hidden rounded-2xl border border-[var(--rule)] bg-[var(--surface)]">
        <figcaption className="bg-[var(--deep)] px-5 py-4 text-xl font-bold text-white">What happened to action 57?</figcaption>
        <div className="divide-y divide-[var(--rule)] text-lg leading-relaxed">
          <div className="space-y-2 p-5">
            <p className="font-bold">March 2026 · The deadline</p>
            <p>The government’s plan said the guides should set out how often a doctor should give a particular treatment each year, where that advice was appropriate.</p>
            <RecordLink id="grampian-action">Read the original commitment</RecordLink>
          </div>
          <div className="space-y-2 p-5">
            <p className="font-bold">13 November · The internal email</p>
            <p>An official said the national cancer team had concerns about using the guides to set minimum numbers. The email says they were <strong>“not actively delivering on that”</strong>.</p>
            <p>The sticking point was who should set the rules. The view put to the official was that local boards should decide what experience their staff needed.</p>
            <RecordLink page={130}>See the email on page 130</RecordLink>
          </div>
          <div className="space-y-2 p-5">
            <p className="font-bold">16 December · The public update</p>
            <p>The government published its progress report covering the year to June. It grouped actions 56 to 69 together. It didn’t say which treatments had minimum numbers in place by March.</p>
            <RecordLink id="grampian-progress">Read the update from paragraph 3.41</RecordLink>
          </div>
        </div>
      </figure>
      <P>
        Nowhere in that update could we find a list showing where the government kept its promise. Some surgery types already had their own guidance, yet patients still cannot see which rules applied, who checked them, or what happened when a team fell short.
      </P>

      <H3>Did it take a press conference to get things moving?</H3>
      <P>
        Look at the shift in tone across three emails from the same week. The first two came from the government’s cancer team, while the third reports what Scotland’s NHS planners wanted to do.
      </P>
      <ol className="divide-y divide-[var(--rule)] rounded-2xl border border-[var(--rule)] bg-[var(--surface)] text-lg leading-relaxed">
        <li className="space-y-2 p-5">
          <RecordLink page={118}>Monday 16 November · 10.29am</RecordLink>
          <p>The head of the cancer team was <strong>“reluctant to offer a meeting”</strong> to talk through the paper informally. The official wanted the planners’ views first and said staff should cut down on meetings over winter.</p>
        </li>
        <li className="space-y-2 p-5">
          <RecordLink page={111}>Wednesday 18 November · 3.49pm</RecordLink>
          <p>The team supported a review in principle but said it was <strong>“several steps away from any potential formal commission”</strong>. It wanted the first check with planners kept <RecordLink page={112}>“fairly light touch”</RecordLink>.</p>
        </li>
        <li className="space-y-2 p-5">
          <RecordLink page={109}>Thursday 19 November · 5.28pm</RecordLink>
          <p>By now Habib had gone public. Susan Scotland, a deputy director, said the planners wanted to get moving <strong>“straight away”</strong>. She said one in particular saw it as a <RecordLink page={110}>“critical priority”</RecordLink>.</p>
        </li>
      </ol>
      <P>
        To be fair, the request for views went out before Habib spoke to the press, so we cannot say for certain if going public sped things up.
      </P>
      <P>
        On 16 December, Health Secretary Angela Constance <RecordLink id="hpb-letter" page={3}>gave MSPs an update</RecordLink>. Teams across Scotland had been asked to review where rare cancer ops should happen, and she said it was safe for Grampian patients to get their care in NHS Lothian.
      </P>

      <H2 id="letters">What did the public know while all this was going on?</H2>
      <P>
        NHS Grampian drew up a <RecordLink id="hpb-first" page={66}>written plan in 2022</RecordLink> to tell the public what the surgeons found and apologise once families were contacted. Two families couldn’t be traced, and by December the plan had shifted to <RecordLink id="hpb-first" page={75}>answering questions if asked</RecordLink>.
      </P>
      <P>
        Caroline Hiscox ran NHS Grampian at the time and <RecordLink id="hpb-hearing" page={22}>told MSPs the call on sharing the report was hers</RecordLink>, as she wanted families to hear from staff first. She spoke with then health secretary Humza Yousaf, though nobody kept a formal note so we cannot say what he agreed to.
      </P>
      <P>
        Changes did happen: some patients went to Edinburgh, and Wigmore worked alongside the Aberdeen surgeons. <RecordLink id="grampian-wigmore" page={7}>He says he backed a return to lower risk ops</RecordLink>, with limits on what could be done locally.
      </P>
      <P>
        In October 2024, Habib warned the government that more patients could be harmed. An official working on his reply <RecordLink id="grampian-2024" page={217}>decided against contacting the boards</RecordLink>, and the government later said it found no record of that letter reaching its own doctors.
      </P>
      <P>
        Then the Cambridge surgeon raised the alarm on 20 January 2026 after reading <RecordLink id="hpb-update" page={1}>about 15 of the 103 files</RecordLink> the board had <RecordLink page={48}>sent over</RecordLink>. Next day, senior doctors met on four serious cases, the medical director proposed stopping liver and pancreas ops, and everyone <RecordLink id="hpb-first" page={19}>agreed</RecordLink>, leaving some gallbladder and bile duct surgery running. The board <RecordLink id="grampian-board" page={4}>later said sorry</RecordLink> for not telling the public at the time.
      </P>
      <P>
        On 27 November the board finally <RecordLink id="grampian-release">published the first report</RecordLink>, 1,520 days after receiving it. By then Habib had already shown it to reporters.
      </P>

      <H3>What else was being said behind the scenes?</H3>
      <div className="divide-y divide-[var(--rule)] overflow-hidden rounded-2xl border border-[var(--rule)] bg-[var(--surface)] text-lg leading-relaxed">
        <section className="space-y-3 p-5">
          <p className="text-base font-semibold text-[var(--action-text)]">12 July 2023</p>
          <h4 className="text-xl font-bold">An adviser asked why it took outsiders to spot the high death rate</h4>
          <p>A government adviser drew a comparison with the Bristol heart surgery scandal, where high death rates had gone unacknowledged. She said she didn’t have all the facts about Aberdeen.</p>
          <p>She also expected the Lucy Letby trial to draw attention to how the NHS treated staff who spoke up. That was the link she made with Aberdeen.</p>
          <p><RecordLink page={608}>Read the adviser’s email</RecordLink></p>
        </section>
        <section className="space-y-3 p-5">
          <p className="text-base font-semibold text-[var(--action-text)]">26 June 2026</p>
          <h4 className="text-xl font-bold">Grampian’s medical director couldn’t yet say the new safety checks would work</h4>
          <p>Two national NHS bodies asked what a new group set up to check care would do about the problems. They wrote that Dr Hugh Farrow Bishop couldn’t yet give them that assurance. He said outside help could reveal problems the board had missed.</p>
          <p><RecordLink id="hpb-update" page={98}>Read the letter to NHS Grampian</RecordLink></p>
        </section>
        <section className="space-y-3 p-5">
          <p className="text-base font-semibold text-[var(--action-text)]">16 November 2026</p>
          <h4 className="text-xl font-bold">The government’s NHS pay chief asked if managers’ ratings could be cancelled</h4>
          <p>After reading the watchdog’s report, the official asked a colleague to find out whether a national committee could cancel all the senior management performance ratings for Grampian.</p>
          <p>The email doesn’t tell us what scores managers got, whether the ratings changed or what happened to anyone’s pay.</p>
          <p><RecordLink page={470}>Read the pay chief’s email</RecordLink></p>
        </section>
        <section id="certificates" className="scroll-mt-28 space-y-3 p-5">
          <p className="text-base font-semibold text-[var(--action-text)]">20 November 2026</p>
          <h4 className="text-xl font-bold">Asked about other death certificates, Scotland’s Chief Medical Officer replied in three minutes</h4>
          <p>A patient died in theatre in November 2025 after a surgical instrument <RecordLink page={356}>damaged the main artery</RecordLink> carrying blood from the heart. The <RecordLink id="hpb-his" page={41}>hospital’s first review</RecordLink> barely examined what the surgeons did. A year later two senior doctors questioned what was on the death certificate.</p>
          <p>At 7.17pm, <RecordLink page={509}>Gillian Russell asked</RecordLink> if anyone was checking other forms signed by the same doctor. At 7.20pm, Sir Gregor Smith <RecordLink page={508}>replied</RecordLink> that it was viewed as a one off at that stage. He said the local team could look more widely.</p>
          <p>The watchdog later said it was <RecordLink id="hpb-wider">considering other certificates linked to the unit</RecordLink>. That still leaves the question about the doctor.</p>
          <p><RecordLink id="hpb-hearing" page={18}>Read what NHS Grampian told MSPs about the family’s case</RecordLink></p>
        </section>
      </div>

      <H2 id="answers">What families still need to know</H2>
      <P>
        How often does your surgical team do this op? No family should have to wade through <RecordLink id="hpb-release">1,337 pages of government papers</RecordLink> to find out. Here are the four basics the NHS should publish:
      </P>
      <UL>
        <LI><strong>How much practice does the team get?</strong> Publish annual counts for each op and each hospital right beside the official guide.</LI>
        <LI><strong>How many patients died?</strong> Show 30 day and 90 day death rates clearly, and explain how results adjust for how ill patients were.</LI>
        <LI><strong>What happens if something goes wrong tonight?</strong> Spell out who steps in out of hours, what specialist cover is on site, and how fast a patient can be moved.</LI>
        <LI><strong>Who acts on a warning?</strong> Name the person in charge of checking concerns and give families a clear date for an answer.</LI>
      </UL>

      <H2 id="help">If you’re worried about your care</H2>
      <aside className={panel + " space-y-3"}>
        <p>For questions about care at NHS Grampian, patients and families can call the board’s dedicated line.</p>
        <a className={link + " inline-block text-2xl tabular-nums"} href="tel:08085202030">08085 202030</a>
        <p className="text-base">The <RecordLink id="grampian-later">board’s 30 November update</RecordLink> lists 9am to 5pm Monday to Thursday and 9am to 3pm on Friday.</p>
        <p>If you have an operation booked, ask your own team where it will take place and what the figures mean for you.</p>
        <p>Read about <Link className={link} href="/nhs-patient-rights-scotland">your rights as an NHS patient in Scotland</Link> or check <Link className={link} href="/nhs-scotland-waiting-times">NHS waiting times in Scotland</Link>.</p>
      </aside>
      <nav className={panel + " space-y-3"} aria-label="More from the NHS Grampian investigation">
        <h3 className="text-xl font-bold">The letters and the death certificates</h3>
        <Link className={link + " block"} href="#letters">A surgeon wrote four times. Who checked the risk?</Link>
        <Link className={link + " block"} href="#certificates">Did anyone check the doctor’s other death certificates?</Link>
      </nav>
      <details className="rounded-xl border border-[var(--rule)] p-5 text-base leading-relaxed">
        <summary className="cursor-pointer font-bold">How we checked the story and picture credits</summary>
        <p className="mt-4">We compared the board’s clinical reports with public minutes, evidence to MSPs, the cancer plan and its progress report. Our main comparison uses the <RecordLink id="grampian-nine-years">paper dated 18 February 2026</RecordLink>. The figures are historical. We don’t know which patients in the first review also appear in the national tables. The board figures use the place of surgery. The regional rates come from the authors’ summary on page 182.</p>
        <p className="mt-3">The <RecordLink id="grampian-entrance">photograph of Aberdeen Royal Infirmary</RecordLink> is by Éimívici, taken on 22 December 2025. It has been resized and cropped for display under <a className={link} href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. The anatomical drawing is from the US National Cancer Institute.</p>
      </details>
    </Prose>
  );
}
