import Image from "next/image";
import Link from "@/components/IntentLink";
import { H2, H3, Lead, P, PostCTA, Prose } from "@/components/Prose";
import { DeathsByYear, DrugDeathsByCouncil, EuropeCompare, FridayToMonday, LastSixMonths, WorksOrNot } from "@/components/DrugDeathsPlan";
import { OpioidCompare, RehabPlaces, UkCompare, WhyChain, WorkedAbroad } from "@/components/DrugDeathsWorld";
import { ReportTracker, TraceDrug, WhyQuiet } from "@/components/DrugDeathsSupply";
import { AskThem, DealerCourts, HolyroodVoteSplit, OnlyScotland, TheFlip, WordsMsps } from "@/components/DrugDeathsFlip";
import { HiddenDropouts, LivesSlider, WhatItDoes } from "@/components/DrugDeathsLost";
import { ExplainText } from "@/components/ExplainServer";
import ShareFact from "@/components/ShareFact";
import { sourcesById } from "@/lib/data/sources";
import type { ReactNode } from "react";

const link = "font-semibold text-[var(--action-text)] underline underline-offset-4";
const box = "rounded-xl border border-[var(--rule)] bg-[var(--surface)] p-5 text-base leading-relaxed sm:p-6";

function Source({ id, children }: { id: string; children: string }) {
  return <a href={sourcesById[id].url} className={link}>{children}</a>;
}

/** Closed dropdown matching our card style, so extra detail stays one tap away without building walls of text. */
function Detail({ label, children }: { label: string; children: ReactNode }) {
  return (
    <details className="ui group rounded-xl border border-[var(--rule)] bg-[var(--surface)] open:border-[var(--action)]">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-4 text-[17px] font-bold text-[var(--action-text)] sm:p-5 [&::-webkit-details-marker]:hidden">
        <span>{label}</span>
        <span aria-hidden="true" className="text-2xl leading-none transition-transform group-open:rotate-45">+</span>
      </summary>
      <div className="space-y-3 border-t border-[var(--rule)] p-4 text-[17px] leading-relaxed text-[var(--ink-2)] sm:p-5"><ExplainText>{children}</ExplainText></div>
    </details>
  );
}

/** Short cards that open one at a time, all closed at first so nobody faces a wall of text. */
function Cards({ items, name }: { items: { head: string; hook: string; body: ReactNode }[]; name: string }) {
  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <details key={item.head} name={name} className="ui group rounded-xl border border-[var(--rule)] bg-[var(--surface)] open:border-[var(--action)]">
          <summary className="flex cursor-pointer list-none items-start gap-3 p-4 sm:p-5 [&::-webkit-details-marker]:hidden">
            <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-[var(--action-tint)] font-bold text-[var(--action-text)]">{i + 1}</span>
            <span className="min-w-0 flex-1">
              <strong className="block text-lg leading-snug">{item.head}</strong>
              <span className="mt-1 block text-base text-[var(--ink-2)]">{item.hook}</span>
            </span>
            <span aria-hidden="true" className="text-2xl leading-none text-[var(--action-text)] transition-transform group-open:rotate-45">+</span>
          </summary>
          <div className="space-y-3 border-t border-[var(--rule)] p-4 text-[17px] leading-relaxed text-[var(--ink-2)] sm:p-5"><ExplainText>{item.body}</ExplainText></div>
        </details>
      ))}
    </div>
  );
}

const plan = [
  {
    cost: "Police Scotland to price",
    bar: 0,
    head: "Shut dealers down and make reporting safe",
    hook: "Dedicated dealer teams, closed problem houses, help for people whose homes a gang took over, the 28 day reporting rule, and hitting labs and big importers.",
    proof: "A review of 26 studies found street policing cut drug crime, best with councils and neighbours. In the Netherlands, anonymous tips rose 32% in 2025 alongside a big campaign, and the hotline published results.",
    first: "Set up dedicated dealer teams and switch on sections 52 and 53 of the 2025 pill press law. Back Police Scotland, Border Force and the National Crime Agency on labs and importers. Pair raids with same day NHS naloxone and methadone handoffs plus fast batch warnings.",
    test: "Did drugs get harder to buy instead of quoting street value, how many dealer reports got a decision in 28 days, and did local deaths fall?",
    stop: "If raids push overdoses up nearby or police close reports without acting, change course straight away.",
  },
  {
    cost: "£600,000 local trial (£4.7m nationwide)",
    bar: 600,
    head: "Find people who drop out, and fix the NHS test",
    hook: "The find them rule: miss three days at any chemist and a named worker reaches you in 72 hours. Replace the six month score with a real starter test.",
    proof: "Fife and Forth Valley already do parts of this. In Philadelphia, 21 more people in 100 went back to treatment when they had a worker.",
    first: "Six specialist nurses in a local trial check who dropped out and why, starting with weekends. Nationwide rollout would use 85 workers.",
    test: "How many people were found in 72 hours, came back to treatment and stayed 90 days?",
    stop: "If people still drop out or medicine mistakes rise, stop and fix it.",
  },
  {
    cost: "£1.78 million (three local trials)",
    bar: 1780,
    head: "Close gaps after overdoses, prison, hospital or cocaine",
    hook: "Add 12 weekend overdose workers (£800,000), six prison and hospital release workers (£430,000), and six mental health nurses with cocaine rewards (£550,000).",
    proof: "In Massachusetts, places with post overdose outreach had a 6% lower yearly death trend than places without it, though that isn’t proof. In England, people leaving prison on medicine were far less likely to die in four weeks. In a review of 157 studies covering 11 cocaine treatments, small rewards were the only one clearly linked to more clean tests.",
    first: "Start weekend overdose visits, plan prison and hospital releases with medicine, a bed, a lift and naloxone, and let A&Es and paid GPs start treatment.",
    test: "Were people seen within 24 hours, did they get medicine the next day, and are more staying off cocaine?",
    stop: "If waits stay high or people aren’t seen face to face, change the model.",
  },
  {
    cost: "£2.75 million (buildings extra)",
    bar: 2750,
    head: "Fund more NHS rehab places and test the Thistle fairly",
    hook: "Pay for places for 200 more people a year in NHS rehab, list empty public buildings, allow methadone in rehab, and test a narrow court hold.",
    proof: "Scotland has 619 rehab beds (up to 33 NHS) and 59 in 100 people in drug rehab left early in 2023. The Thistle study runs to 2029.",
    first: "Publish one list of empty NHS and council buildings with fix up costs, put both rehab and the Thistle on quarterly tests, and test court holds in one area with all seven safeguards.",
    test: "How many people finish rehab, stay alive, or move from the Thistle into treatment?",
    stop: "Move Thistle money to rehab if it makes little difference, and stop court holds if they don’t save lives.",
  },
  {
    cost: "£590,000 (local trial)",
    bar: 590,
    head: "Help children and families before problems start",
    hook: "Eight workers offering help and £500 each to 300 families, better school lessons, one person in charge per area, and a real death target.",
    proof: "Teen drinking and smoking fell sharply in Iceland while its youth model ran, and six studies backed school lessons on handling stress and pressure.",
    first: "Offer voluntary help to 300 families who lost a parent or live with drugs at home, drop scary school films, and count people seen instead of phone calls tried.",
    test: "Are children in school more, do families say life is better a year on, and are deaths falling towards a published target?",
    stop: "If family visits make parents scared to ask for help, stop and rethink.",
  },
];
const trialsTotal = 600 + 800 + 430 + 550 + 590;
const maxBar = 2750;
/** An outside team to check the five local care trials, in thousands of pounds. */
const check = 300;

function Plan() {
  return (
    <ol className="space-y-4">
      {plan.map((p, i) => (
        <li key={p.head} className={`ui ${box}`}>
          <div className="flex items-start gap-3">
            <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-[var(--action)] font-bold text-[var(--action-ink)]">{i + 1}</span>
            <div className="min-w-0 flex-1">
              <h3 className="text-xl font-bold leading-snug">{p.head}</h3>
              <p className="mt-1 text-[17px] text-[var(--ink-2)]"><ExplainText>{p.hook}</ExplainText></p>
            </div>
          </div>
          <p className="mt-4 flex flex-wrap items-baseline justify-between gap-2 font-bold"><span>Our estimate for a year</span><span className="text-lg tabular-nums">{p.cost}</span></p>
          {p.bar > 0 && <div aria-hidden="true" className="mt-1 h-2.5 rounded-[4px] bg-[var(--paper-3)]"><div className="h-full rounded-[4px] bg-[var(--action)]" style={{ width: `${(100 * p.bar) / maxBar}%` }} /></div>}
          <details className="mt-4 border-t border-[var(--rule)] pt-3">
            <summary className="cursor-pointer py-1 font-bold text-[var(--action-text)]">Why we picked it and how we’d test it</summary>
            <dl className="mt-2 space-y-3 text-[17px]">
              <div><dt className="font-bold">Where the idea comes from</dt><dd className="text-[var(--ink-2)]"><ExplainText>{p.proof}</ExplainText></dd></div>
              <div><dt className="font-bold">First 30 days</dt><dd className="text-[var(--ink-2)]"><ExplainText>{p.first}</ExplainText></dd></div>
              <div><dt className="font-bold">What we’d measure</dt><dd className="text-[var(--ink-2)]"><ExplainText>{p.test}</ExplainText></dd></div>
              <div><dt className="font-bold">When we’d stop</dt><dd className="text-[var(--ink-2)]"><ExplainText>{p.stop}</ExplainText></dd></div>
            </dl>
          </details>
        </li>
      ))}
    </ol>
  );
}

export default function DrugDeathsInvestigation() {
  return (
    <Prose>
      <Lead>Every day in Scotland, about three people die from drugs. Our death rate is more than double the next country we checked, and two big holes stand out: one inside NHS care, and one on drug dealers.</Lead>
      <aside className={`ui ${box} border-l-4 border-l-[var(--bad)]`}>
        <ExplainText>
          <strong className="block text-xl">Think someone has overdosed? Phone 999 now</strong>
          <p className="mt-2 text-[17px]">They might not wake up, or may snore, breathe slowly or have blue lips. <Source id="drugs-nhs-overdose">Stay with them and follow what the call handler says</Source>. If they won’t respond and you have naloxone, give it straight away.</p>
          <p className="mt-2 text-[17px]">Naloxone can bring breathing back after an overdose of drugs like heroin, though it can wear off, so stay until help arrives. If they aren’t breathing normally, the call handler can talk you through chest compressions. <a className={link} href="#help">See who you can talk to today</a>.</p>
        </ExplainText>
      </aside>

      <H2 id="gone">The test that hides patients who drop out</H2>
      <P>In 2023/24, drugs like heroin killed 377 people who were not in treatment at the time. The NHS had treated <Source id="drugs-lost-count">201 of them</Source> in the previous few years, which is roughly four former patients every week.</P>
      <P>The <Source id="drugs-lost-weeks">first four weeks after stopping</Source> methadone are the deadliest. Yet Scotland’s <Source id="drugs-mat24">six month score</Source> only counts people still in treatment on one snapshot day, with a pass mark of 75 out of 100. Try the slider to see how that breaks.</P>
      <HiddenDropouts />
      <P><strong>Lose every new patient and the score hits 100; take on 20 new people and you can fail.</strong> Between February 2025 and <Source id="drugs-mat26">February 2026</Source>, six month numbers fell by nearly 2,000 (not all dropouts), yet Scotland still scored 86.</P>
      <P>Ministers are also well short of their 2022 target of <Source id="drugs-lost-promise">32,000 people</Source> on opioid medicine by 2024. Numbers dropped from 29,817 in 2023/24 to <Source id="drugs-lost-missed">28,015</Source>, then down to <Source id="drugs-oat">26,308 in the year to June 2026</Source>.</P>
      <Detail label="The full detail: treatment scores, Fife, Forth Valley and outreach studies">
        <p>The fall from 18,995 to 17,036 does not mean 2,000 people dropped out; some finish safely while others start. Teams log unplanned exits and the 2024/25 report calls them low, yet that count <Source id="drugs-mat24">isn’t in the score</Source> and we couldn’t find it published. Public Health Scotland called the score <Source id="drugs-mat23">“a proxy”</Source>.</p>
        <p>Some areas already act fast. In Fife, chemists alert teams after <Source id="drugs-lost-fife">two missed doses</Source>, and one project helped <Source id="drugs-lost-fife-project">92 people</Source> in five months. Forth Valley sends <Source id="drugs-lost-forth">automatic alerts</Source>. Across Scotland, teams got 2,053 high risk warnings in three months, with just 27 logged from chemists.</p>
        <p>In a small Philadelphia trial 20 years ago, <Source id="drugs-lost-back">29 in 100 people</Source> given a worker went back to treatment, against 8 in 100 given a referral alone. A <Source id="drugs-lost-newyork">New York study</Source> saw weaker results. Scotland’s own <Source id="drugs-lost-phoenix">homeless outreach trial</Source> reports from 2027.</p>
      </Detail>
      <H3>649 of 996 people had already been seen</H3>
      <P>Scotland’s <Source id="drugs-database">newest full death record</Source> covers 996 people from 2022. In their last six months, <strong>649</strong> had been in drug care, custody or hospital, half had survived an overdose before, and at least 387 children lost a parent or carer.</P>
      <LastSixMonths />
      <H3>After an overdose, teams get credit for trying</H3>
      <P>Since 2021 Scotland has had a <Source id="drugs-outreach">72 hour outreach rule</Source>, and it can save lives. Someone found a woman left to die in an empty building and called 999, and an <Source id="drugs-audit">outreach team</Source> tracked her down and got her a safe home.</P>
      <P>Look at page 37 of <Source id="drugs-mat">this year’s report</Source>, though, and teams get credit simply for <strong>trying</strong> to reach someone within three days. We could not find a national count of how many people teams actually reached or kept in help 90 days later.</P>
      <FridayToMonday />
      <H3>Our fix: the find them rule</H3>
      <P>Miss three days at any chemist and the chemist alerts your drug team that day. One named worker gets 72 hours to speak to or see you. Nobody is forced, and every area publishes quarterly results.</P>
      <P>Then fix the test so it tracks every new starter at three, six and 12 months. The NHS <Source id="drugs-lost-weeks">already links these records</Source> for research, and you can see what it costs in <a className={link} href="#plan">our plan below</a>.</P>
      <LivesSlider />
      <ShareFact label="Share this" path="/blog/scotland-drug-deaths-worst-in-europe#gone" text="In one year, drugs like heroin killed 201 people whose NHS treatment had stopped. Yet Scotland’s test can give full marks when every new patient drops out." />

      <H2 id="vote">How party games kept dealers out of Holyrood’s vote</H2>
      <aside className={`ui ${box} border-l-4 border-l-[var(--action)] bg-[var(--action-tint)]`}>
        <ExplainText>
          <strong className="block text-xl">Why buckets are not enough</strong>
          <p className="mt-2 text-[17px]">Picture a burst pipe flooding your kitchen. Of course you grab towels and help anyone who slips; you don’t leave people to drown.</p>
          <p className="mt-2 text-[17px]">Nobody sane leaves the water pouring for seven years while arguing over buckets, though. You turn the water off at the source.</p>
          <p className="mt-2 text-[17px]">Naloxone, methadone and rehab are the towels and buckets we need every day to save lives. Turning off the tap means shutting down dealers, pill presses and imports, and helping children before drugs ever pull them in.</p>
        </ExplainText>
      </aside>
      <P>On 29 October 2026, MSPs voted on a <Source id="drugs-flip-motion">motion on stopping alcohol and drug deaths</Source> and agreed to use “every lever available”. Yet the final text never mentions dealers, gangs, police, courts or prison once.</P>
      <WordsMsps />
      <P>Even drugs minister <Link className={link} href="/representatives/msps/regions/highlands-and-islands/maree-todd">Maree Todd</Link> agreed in the debate that Scotland must <Source id="drugs-flip-debate">“tackle the criminals who are wreaking death and destruction on our streets”</Source>. So how did dealers vanish from the final vote?</P>
      <P>Party point scoring. The SNP and Greens left dealers out of the first motion, then voted down <Source id="drugs-flip-labour">Labour’s drug gangs amendment</Source> and the <Source id="drugs-flip-con">Tory justice amendment</Source>. Both rivals had bolted party digs onto their amendments.</P>
      <P>The other parties played the exact same game. Tories and Reform UK voted down Labour’s drug gangs amendment, while Labour abstained on the Tory justice and targets amendment.</P>
      <P>In the end, the SNP, Greens and Lib Dems voted 76 to 24 for a <Source id="drugs-flip-green">Green amendment</Source> to expand safe drug rooms across Scotland. Backers cited around 200 Thistle call outs, though its own data counts closer watching too rather than only lives saved. Every line on dealers, gangs and targets went in the bin.</P>
      <HolyroodVoteSplit />
      <H3>Why MSPs rubbish each other’s ideas, and how to fix it</H3>
      <P>Holyrood doesn’t reward parties for fixing a crisis together. It rewards headlines, attacks on rivals and winning the next vote, so backing a rival’s amendment hands them credit and parties block it instead.</P>
      <P>Grown ups would split big votes into clean single choices with no party digs bolted on. Put dealers on one vote, a death target on the next, and safe drug rooms on a third, so every MSP puts their name to each choice.</P>
      <P>Scotland should also lift major crises out of the five year party fight. Set one public death target checked every quarter by a watchdog like Audit Scotland, with clear rules on who answers when numbers climb.</P>
      <Detail label="The full detail: what MSPs said in the debate, and Northern Ireland">
        <p>In the debate, <Link className={link} href="/representatives/msps/regions/mid-scotland-and-fife/stephen-kerr">Stephen Kerr</Link> told Maree Todd she <Source id="drugs-flip-debate">“did not mention organised crime gangs”</Source>. Reform UK MSPs raised Calton residents’ worries near the Thistle and backed tougher dealer sentences, while Conservative MSPs pushed for a legal right to recovery and a methadone review.</p>
        <p>Reform UK’s amendment noting higher death rates in poor areas passed 36 to 18 (with 59 abstentions). Once the Green consumption rooms amendment passed, Reform UK (14), Conservatives (9) and Independent Amanda Bland voted against the final motion, and Labour (14) abstained.</p>
        <p>Northern Ireland has a similar prison gap, with 81 drug prisoners against <Source id="drugs-flip-ni">219 drug misuse deaths in 2024</Source>. It is not on the European list below.</p>
      </Detail>
      <H3>Only in Scotland: more deaths than drug prisoners</H3>
      <P>On one day in January 2025, Scotland held <Source id="drugs-supply-prison">382 sentenced prisoners</Source> whose main crime was a drug offence. In 2024, <Source id="drugs-europe">879 people aged 15 to 64</Source> died from drugs (rising to 987 in 2025).</P>
      <P><strong>Across 30 countries we checked, Scotland is the only one where drugs kill more people in a year than sit in prison for drug crimes.</strong> That is 23 deaths per 10 prisoners, against 6 in Norway and Ireland.</P>
      <OnlyScotland />
      <P>Court records show how fast that flipped. In 2014/15, courts handed out <Source id="drugs-supply-courts">752 prison sentences</Source> for dealing, ahead of the 614 <Source id="nrs-drug-deaths-2025">drug deaths in 2014</Source>. By 2023/24, nearly three people died for every dealer jailed.</P>
      <TheFlip />
      <P>In 2014/15, 40 in 100 convicted dealers went to jail; by 2023/24 it was 28. Prison alone won’t end deaths, yet dealers profit while fewer pay. That is why we want the <a className={link} href="#report">28 day rule</a>, and why you can <a className={link} href="#act">ask your MSP</a>.</P>
      <ShareFact label="Share this" path="/blog/scotland-drug-deaths-worst-in-europe#vote" text="MSPs voted to use every lever available to stop drug deaths, yet voted down every amendment on drug gangs, justice and death targets. Out of 30 countries, Scotland is the only one where drugs kill more people in a year than are in prison for drug crimes." />

      <H2 id="supply">Dealers, cocaine and why fewer get jailed</H2>
      <P><strong>Take away the dealer and there are no street drugs to overdose on.</strong> Street tablets played a part in <Source id="nrs-drug-deaths-2025">879 deaths in 2020</Source> and 300 in 2025. Cocaine now leads at 589, ahead of heroin (468), methadone (338) and nitazenes (247).</P>
      <TraceDrug />
      <H3>Can cocaine kill you, and do surveys lie?</H3>
      <P><strong>Yes, even on its own.</strong> Cocaine was the <Source id="drugs-supply-one-drug">only drug blamed in 101 deaths</Source> in 2025, up from 14 in 2015. It can trigger heart attacks, and falls or crashes linked to it <Source id="drugs-supply-counted">don’t even count</Source> as drug deaths.</P>
      <P>Surveys miss a lot of cocaine use too. Only <Source id="drugs-supply-survey">8 in 100 people aged 25 to 34</Source> admitted taking it in a 2023 Scottish survey, yet hair tests in Zurich found cocaine in <Source id="drugs-supply-hair">more than twice as many</Source> people as admitted it.</P>
      <Detail label="The full detail: cocaine risk, sewage tests and Zurich hair study">
        <p>One study put heart attack risk <Source id="drugs-supply-heart">24 times higher</Source> in the hour after cocaine, though only nine patients had used it that recently so the real figure could be much lower or higher. Some of the 101 deaths may also have involved alcohol.</p>
        <p>In 2018, nearly half of 15 year olds in Scotland had <Source id="drugs-supply-school">been offered drugs</Source>. UK sewage tests put Scotland alone on the high list for <Source id="drugs-supply-sewage">both cocaine and heroin</Source>.</p>
        <p>In Scotland’s 2023 survey, 3 in 100 adults admitted cocaine use in the past year (8 in 100 aged 25 to 34). In Zurich, 70 of 760 people aged 24 admitted use over three months while hair tests found it in 173, pointing closer to 20 in 100 here as a rough guide.</p>
      </Detail>
      <H3>Courts, police and other countries</H3>
      <P>Scotland jails a smaller share of guilty dealers than most countries we checked. <strong>The catch</strong> is that we convict far more people for our size than Poland, so we still hand out more dealer jail terms per head.</P>
      <DealerCourts />
      <P><strong>We have softened over time.</strong> In 2019 MSPs told judges to <Source id="drugs-supply-short">avoid sentences of a year or less</Source>, and in 2021 police got power to issue <Source id="drugs-supply-class-a">warnings for having Class A drugs</Source>. Meanwhile, <Source id="drugs-supply-gangs">62 of the gangs police track</Source> involve drugs.</P>
      <P><strong>Does tougher policing cut deaths?</strong> Across 29 countries, having more police for a country’s size showed a clear link with fewer recorded deaths, even allowing for wealth and cocaine use. Prison rates showed no clear link.</P>
      <P><strong>It still isn’t proof.</strong> Countries count differently, and Scotland doesn’t fit the pattern: we have <Source id="drugs-supply-police">298 police per 100,000</Source> against Poland’s 263, yet 19 times the death rate. Meanwhile, the UK’s <Source id="drugs-supply-press">2025 pill press law</Source> still hasn’t started.</P>
      <Detail label="How we checked this: Italy, Poland, softer sentences and seizures">
        <p>Cocaine reaches Italy by sea too: police seized <Source id="drugs-supply-italy">11 tonnes in 2024</Source>, mostly at Gioia Tauro. Italy’s <Source id="drugs-supply-italy-first">first known nitazene death</Source> was in September 2024, though many overdoses aren’t tested. Police Scotland tracks <Source id="drugs-supply-gangs">135 organised crime gangs</Source>, 62 involving drugs (about one per 90,000 people). Italy has 25 drug prisoners per 100,000, Poland 9, Scotland 7, and England and Wales nearly three times Scotland’s rate.</p>
        <p>In Scotland, dealing Class A carries <Source id="drugs-supply-life">up to life</Source>, yet in 2023/24, 1,887 went to court, <Source id="drugs-supply-courts">1,479 were convicted</Source> and 420 were jailed (down from 752). In 2019 MSPs backed a <Source id="drugs-supply-short">presumption against sentences of a year or less</Source>. In 2021 police got <Source id="drugs-supply-class-a">Class A possession warnings</Source> (<Source id="drugs-supply-warnings">6,805 in 2023/24</Source>, for possession not dealing). Scotland has 943 fewer police than in 2013. Recorded dealing crimes fell from 5,550 in 2015/16 to 4,223, then rose <Source id="drugs-supply-crimes">to 4,802</Source>. We tested <Source id="drugs-supply-police-europe">Eurostat police and crime data</Source>; recorded drug crimes leaned slightly towards more deaths.</p>
        <p>In Poland, small possession carries up to 3 years, though cases can be dropped, and pub bosses must report dealing. In a <Source id="drugs-supply-easy">2014 survey</Source>, 17 in 100 young people there said cocaine was easy to get, against 36 in 100 across the UK. Read <Source id="drugs-supply-poland-law">Poland’s law</Source>, <Source id="drugs-supply-premises">ours</Source> and <Source id="drugs-supply-poland-courts">2020 court figures</Source>. Reporters in Poland also found drugs easy to buy online and said <Source id="drugs-supply-poland-police">police often targeted buyers</Source>.</p>
        <p>When heroin grew scarce in Australia in 2001, <Source id="drugs-supply-australia">deaths dropped sharply</Source>, though deaths also fell in <Source id="drugs-supply-canada">western Canada</Source>. In Indianapolis, <Source id="drugs-supply-raids">fatal overdoses doubled</Source> within a week near police seizures, and gangs switch drugs fast (etizolam to bromazolam to nitazenes). Sections 52 and 53 of the 2025 pill press law (up to five years in prison) had not started on 24 December 2026. Police Scotland cited <Source id="drugs-supply-seized">£100 million in seizures</Source> in 2026 without showing if drugs got harder to buy.</p>
      </Detail>
      <ShareFact label="Share this" path="/blog/scotland-drug-deaths-worst-in-europe#supply" text="In Scotland, 40 in 100 convicted dealers went to prison in 2014/15. By 2023/24 it was 28, and a 2025 law targeting pill presses still hasn’t been switched on." />

      <H2 id="report">15,000 drug tips, and no answers</H2>
      <figure className="ui">
        <Image src="/images/editorial/drug-deaths-neighbour-window.webp" alt="A neighbour holds back a net curtain and looks across a wet street at two people standing at a lit tenement door." width={1600} height={900} sizes="(min-width: 800px) 760px, 100vw" className="h-auto w-full rounded-xl" />
        <figcaption className="mt-2 text-[15px] text-[var(--ink-2)]">AI generated image.</figcaption>
      </figure>
      <P>Neighbours know exactly which door the drugs come from. <strong>They are the best weapon police have, and right now we are wasting them.</strong> People are scared of being called a grass, and convinced nothing will happen.</P>
      <P>In 2024/25, <Source id="drugs-supply-tips">Crimestoppers got 15,000 reports</Source> about making and selling drugs in Scotland, about 41 a day. <strong>We could not find out how many led to a search, a charge or a dealer being shut down.</strong></P>
      <Detail label="The full detail: fear, the watchdog case and Dutch tips">
        <p>In Scottish Government research in gang areas, one person put it plainly: <Source id="drugs-supply-silence">“everybody is scared or nobody has trust and confidence in the public bodies”</Source>. Others spoke of doors kicked in and houses set on fire, while an officer said “we can’t be standing beside everyone’s front door”.</p>
        <p>One resident reported a nearby flat <Source id="drugs-supply-watchdog">for three years</Source>. The watchdog said their complaint was poorly handled; police apologised for the delay yet still didn’t uphold it.</p>
        <p>The Netherlands’ anonymous line passed on <Source id="drugs-supply-dutch">32,007 tips in 2025</Source> (up 32%, nearly half on drugs) and published results including 1,140 weapons seized. Young people here asked for an <Source id="drugs-supply-silence">anonymous school app</Source> back in 2018.</p>
      </Detail>
      <WhyQuiet />
      <H3>The 28 day rule</H3>
      <P>Put a 28 day rule into law. Police check every tip and decide what to do within 28 days, every area publishes how many it closed with no action, and someone outside the police audits repeat addresses.</P>
      <ReportTracker />
      <div className={box}>
        <p className="text-lg font-bold">Do you know about a dealer?</p>
        <p className="mt-2 text-[17px]">Want to stay anonymous? Phone Crimestoppers free on <a className={link} href="tel:0800555111">0800 555 111</a>. Happy to speak to police? Phone <a className={link} href="tel:101">101</a>, or <a className={link} href="tel:999">999</a> in danger. Don’t follow anyone, take photos or tell people you’ve reported it. If someone checks your phone, use one they can’t get to.</p>
      </div>
      <ShareFact label="Share this" path="/blog/scotland-drug-deaths-worst-in-europe#report" text="Crimestoppers got 15,000 reports about making and supplying drugs in Scotland in one year. We couldn’t find out how many dealers were caught." />

      <H2 id="uk">How Scotland compares with the UK and Europe</H2>
      <P>In 2025, <Source id="nrs-drug-deaths-2025">1,133 people in Scotland died</Source> from drug misuse, up 116 in one year. Move the slider below to see how Scotland got here.</P>
      <DeathsByYear />
      <H3>Per person: Scotland and the UK</H3>
      <P>England has <Source id="drugs-uk-people">over ten times our population</Source>, yet only four times our deaths. Picture 100,000 people from each nation, about two full Hampden Parks: allowing for age, Scotland’s rate is <Source id="nrs-drug-deaths-2025">2.4 times England’s</Source>.</P>
      <UkCompare />
      <H3>Worst of 30 countries in Europe</H3>
      <P>Across all <Source id="drugs-europe">30 countries we compared</Source>, Scotland has the highest recorded rate at 246 deaths per million aged 15 to 64 in 2024, more than double Estonia’s 112. We even logged more deaths in raw numbers than France or Italy.</P>
      <EuropeCompare />
      <Detail label="The full detail: why 2024 has three totals, and newer 2026 trends">
        <p>Scotland’s main 2024 count is 1,017 drug misuse deaths. The European rule (ages 15 to 64) gives 879, and the wider UK poisoning count (more medicines) gives 1,156. Allowing for age, Scotland’s UK rate is 1.5 times Wales and 1.6 times Northern Ireland.</p>
        <p>For ages 15 to 64, Scotland’s 879 beat France (705), Poland (298) and Italy (226). Scotland tests bodies closely and some countries miss deaths, so National Records of Scotland urges care. Even so, our UK gap shows it isn’t just counting.</p>
        <p>Police logged <Source id="drugs-radar">232 suspected drug deaths</Source> from June to August 2026, down from 292 a year earlier. Deaths under 25 fell from 73 in 2000 to 34 in 2025.</p>
      </Detail>
      <ShareFact label="Share this" path="/blog/scotland-drug-deaths-worst-in-europe#uk" text="France has more than 12 times as many people as Scotland. Scotland still recorded more drug deaths among people aged 15 to 64: 879 here in 2024 against 705 in France." />

      <H2 id="why">Why Scotland has 19 times Poland’s death rate</H2>
      <P>Using <Source id="drugs-eurostat">European data</Source> across up to 29 countries, we tested five ideas: poverty, inequality, national wealth, unemployment and medicine coverage. <strong>None explained the gap between countries,</strong> even though poverty matters hugely inside Scotland.</P>
      <P>One big difference is how many people got hooked in the first place. Scotland has about <Source id="drugs-opioid-numbers">43,400 people</Source> with an opioid problem, around 12 in 1,000 aged 15 to 64, whereas Poland’s <Source id="drugs-edr">last count</Source> was under 1 in 1,000.</P>
      <OpioidCompare />
      <Detail label="How we checked this: five European clues, poverty and France">
        <p>Across countries, poverty and inequality showed no clear link with drug deaths, while unemployment and medicine coverage showed weak links. Richer countries logged slightly more deaths, likely through better testing. Italy has 19 in 100 people in poverty against <Source id="drugs-poverty">Scotland’s 15</Source>, yet our death rate is 41 times higher.</p>
        <p>Inside Scotland, deaths are 15 times higher in our poorest areas than our richest (<Link className={link} href="/blog/drug-deaths-scotland-deprivation">see our area guide</Link>). Poland’s opioid estimate dates from 2014 and no study proves why so few started. France has half our opioid share (6 in 1,000) and similar treatment, yet our death rate is 14 times higher.</p>
      </Detail>
      <P>Saying people die because they take drugs explains nothing. We traced Scotland’s crisis back over 40 years; nobody has proved the exact weight of each step, yet together they show where it began.</P>
      <WhyChain />
      <P>Three daily risks push deaths much higher. <strong>Mixing drugs</strong> played a part in 78 in 100 deaths in 2025, <strong>living alone</strong> mattered too (60 in 100, with someone in the room in just 18 in 100 cases), and <strong>fewer people are on methadone</strong> (down 11% to <Source id="drugs-oat">26,308</Source>).</P>
      <ShareFact label="Share what we found" path="/blog/scotland-drug-deaths-worst-in-europe#why" text="Why did so many people in Scotland get hooked? We traced it back to lost jobs, struggling estates, cheap street tablets and hard childhoods." />

      <H2 id="wrong">Where Scotland keeps getting it wrong</H2>
      <P>Plenty of drug workers are brilliant. These six mistakes sit with the people in charge; open each card to see the numbers.</P>
      <Cards name="wrong" items={[
        { head: "Ministers cut the money as deaths went up", hook: "Local drug teams lost over a fifth of their main funding in 2016.", body: <p>Main funding fell <Source id="drugs-audit-2022">from £69.2 million to £53.8 million</Source> in 2016/17 as deaths rose from 706 to 868, hitting 1,339 in 2020. You can’t prove the cut caused that, yet it was a terrible time to cut.</p> },
        { head: "Local teams get the blame without control of the money", hook: "Audit Scotland says local teams lack power over budgets.", body: <p>Audit Scotland found local alcohol and drug teams <Source id="drugs-audit">have limited power over the money</Source> and called for clear rules on who is in charge.</p> },
        { head: "The £250 million mission focused on heroin while cocaine surged", hook: "Cocaine now plays a part in over half of deaths.", body: <p>The <Source id="drugs-final">official review</Source> found the five year plan helped with rehab and speed, yet stayed focused on heroin. Cocaine has no drug like methadone; <Source id="drugs-cocaine">talking help and small rewards</Source> are what work.</p> },
        { head: "Glasgow waited two years for drug checking", hook: "A whole year passed after the Home Office granted the licence.", body: <p>Glasgow <Source id="drugs-checking-asked">asked in August 2024</Source>, got its licence by October 2025, and <Source id="drugs-checking-open">opened on 9 November 2026</Source>. Why did it take a whole extra year?</p> },
        { head: "The new ten year plan has no target for cutting deaths", hook: "It promises 1,000 rehab places a year, with no goal on lives.", body: <p>We read all 18 pages of the <Source id="drugs-plan">2026 to 2035 plan</Source>. It never says how many fewer people should die, or by when.</p> },
        { head: "Prevention and mental health were left behind", hook: "The government’s own review flagged both gaps.", body: <p>That same <Source id="drugs-final">final review</Source> saw “relatively less focus” on stopping problems early and warned many people still can’t get mental health help.</p> },
      ]} />

      <H2 id="abroad">What works in other countries</H2>
      <P>Stopping problems early matters because new people keep getting hooked. Over ten years, Scotland’s opioid group shrank by <Source id="drugs-lost-count">about 4,100</Source>, yet researchers reckon over 14,000 of them died, so the number would have risen without those deaths.</P>
      <WorksOrNot />
      <P>Lessons on <Source id="drugs-school">handling stress and pressure</Source> help, whereas scary films <Source id="drugs-education">don’t</Source>. Scotland spends <Source id="drugs-planet">up to £750,000</Source> on Iceland’s Planet Youth model, at most 46p in every £100 of the <Source id="drugs-money">£162 million budget</Source>.</P>
      <Detail label="The full detail: childhood risk, prevention spend and Portugal">
        <p>Most children who lose a parent to drugs will never have a drug problem. Yet children facing <Source id="drugs-aces">four or more hard things growing up</Source> carry far higher odds later. Researchers reckon about 1,000 more people got hooked each year than stopped.</p>
        <p>Scotland also spends £6.5 million a year on families, though we couldn’t find one total for prevention spend. In 2001, Portugal stopped treating small amounts as a crime and funded treatment heavily; <Source id="drugs-portugal">deaths fell</Source> (now 15 per million against our 246). Both changes came together so nobody can say which did it, and Westminster controls that law.</p>
      </Detail>
      <WorkedAbroad />

      <H2 id="rehab">The Thistle, NHS rehab and leaving early</H2>
      <P>Glasgow’s Thistle lets people inject their own drugs with nurses nearby, with no smoking allowed. Over <Source id="drugs-rooms-world">150 rooms run in 18 countries</Source>, so we already know plenty without waiting until 2029.</P>
      <P>Nobody has died inside the Thistle, which logged <Source id="drugs-thistle">231 call outs</Source> from closer watching to revival. Yet <Source id="drugs-rooms-rand">RAND’s review</Source> found city death proof is weak, a Vancouver study saw no change in quitting, and Glasgow deaths rose to 196 in 2025.</P>
      <P><strong>People living and working nearby matter too.</strong> Police studies abroad did not find lasting crime spikes, and Calton hotspot needles <Source id="drugs-thistle-needles">fell 79%</Source> after extra clean ups. Even so, <Source id="drugs-thistle-neighbours">locals</Source> and <Source id="drugs-thistle-business">shops putting up gates</Source> report crowds, dealing and needles nearby, and MSPs brushed that aside in October.</P>
      <P>Four years until 2029 is far too slow for basic answers. Publish yearly checks on treatment entry, lives saved and street impact before opening any new room.</P>
      <P>Scotland has <Source id="drugs-rehab-beds">619 rehab beds</Source>, with up to 33 run by the NHS. We shouldn’t copy the US, where only <Source id="drugs-us-rehab">8 in 100 places</Source> are public and the <Source id="drugs-us-deaths">overdose rate</Source> matched ours in 2024.</P>
      <P>Instead, fund places for 200 more people a year in NHS rehab and let people stay on methadone inside. Publish one list of empty NHS and council buildings with fix up costs.</P>
      <RehabPlaces />
      <Detail label="The full detail: the Thistle, Vancouver, Edinburgh rehab and leaving early">
        <p>In Vancouver, a study of <Source id="drugs-rooms-use">871 people</Source> found no real change in stopping or restarting injecting, though users were <Source id="drugs-rooms-detox">more likely to enter detox</Source>. The Thistle costs <Source id="drugs-thistle-cost">up to £2.3 million a year</Source>, and the <Source id="drugs-thistle-study">University of Glasgow study</Source> ends in 2029.</p>
        <p>One Edinburgh NHS rehab followed <Source id="drugs-rehab-leap">87 of 145 patients</Source> at four years. 48 in 100 hadn’t used in the past month, rising to 61 among finishers, while 12 died including five from drugs.</p>
        <p>In 2023, <Source id="drugs-rehab-results">59 in 100 people</Source> in drug rehab left early right when tolerance drops. In Norway, all six early overdose deaths in a <Source id="drugs-rehab-leaving">study of 276 people</Source> were dropouts, and Public Health Scotland’s check of 146 leavers found one drug death days after leaving early. Studies still haven’t proved whether rehab cuts deaths.</p>
      </Detail>
      <H3>Should courts force people to stay in rehab?</H3>
      <P>With 59 in 100 people leaving rehab early in 2023, calls for forced care keep coming up. Under Scots law, <Source id="drugs-force-law">drug addiction alone isn’t enough</Source> to hold someone. Reviews haven’t proved forced care saves lives, and deaths spiked after release in Sweden.</P>
      <Detail label="The full detail: Scots law and Sweden’s forced care">
        <p>Scots law lets doctors act in emergencies or hold someone for mental illness, not addiction alone. Sweden sends about 1,000 people a year into <Source id="drugs-force-sweden-law">forced care</Source> for up to six months.</p>
        <p>Neither a <Source id="drugs-force-old-review">2016 review</Source> nor a <Source id="drugs-force-review">December 2026 review of 14 studies</Source> proved benefit, and some studies found harm. In Sweden, overdose and accident deaths <Source id="drugs-force-sweden">jumped about three times</Source> in the first two weeks out among under 36s. Once Sweden allowed methadone inside care from 2016, people who took it were <Source id="drugs-force-medicine">far less likely to die</Source> afterwards.</p>
      </Detail>
      <P><strong>Our view:</strong> don’t lock everyone in. Test a narrow rule in one area only for someone who could die and is too ill to grasp the danger, with seven clear safeguards:</P>
      <ul className="ui list-disc space-y-1.5 pl-6 text-[17px]">
        <li>Two doctors must agree, and a court sets a short time limit.</li>
        <li>The person gets a free lawyer and the right to appeal at any time.</li>
        <li>They stay in an NHS unit with nurses day and night.</li>
        <li>Doctors check every day and release them as soon as it is safe.</li>
        <li>They are offered medicine, plus a home and a worker when they leave.</li>
        <li>The law must respect human rights, with an independent check.</li>
        <li>If it does not save lives, does harm or puts people off asking for help, stop it.</li>
      </ul>
      <P>Keep the Thistle running while it is tested, put both it and rehab on clear quarterly tests, and move the money to rehab if the Thistle makes little difference.</P>
      <ShareFact label="Share this" path="/blog/scotland-drug-deaths-worst-in-europe#rehab" text="Scotland has 619 rehab beds, and the NHS runs up to 33 of them. See how many places the Thistle’s money might pay for." />

      <H2 id="plan">Our five point plan, what it costs and what it could do</H2>
      <P>Scotland spends <Source id="drugs-next">more than £160 million a year</Source> on alcohol and drugs. Save the people hurt today, and shut the tap off at the source: keep naloxone, methadone, drug checking and the Thistle while it is tested, then trial five linked changes.</P>
      <Plan />
      <P>Closing problem houses is <Source id="drugs-supply-close">already in Scots law</Source>, and a review of 26 studies found <Source id="drugs-supply-street">street policing cut drug crime</Source>. Test every part against similar areas and keep only what saves lives.</P>
      <div className={`ui ${box} bg-[var(--action-tint)]`}>
        <p className="text-xl font-bold">What the whole plan would cost</p>
        <p className="mt-2 text-[17px]">The five local care trials in points 2, 3 and 5 come to <strong>£{((trialsTotal + check) / 1000).toFixed(2)} million</strong> in year one (£{(trialsTotal / 1000).toFixed(2)} million plus £300,000 for an outside check), about 2p in every £1 of the £160 million budget.</p>
        <p className="mt-2 text-[17px]">Extras on top: <strong>£2.75 million</strong> a year for 200 more NHS rehab places (buildings extra), <strong>£4.7 million</strong> if the find them rule goes nationwide with 85 workers (instead of the £600,000 trial), plus dealer policing, which Police Scotland should price.</p>
      </div>
      <H3 id="numbers">How many lives could this save?</H3>
      <P>Here is what the proof backs up, split cleanly between changes with study numbers and changes we must measure ourselves.</P>
      <WhatItDoes />
      <P>These are our own sums (<a className={link} href="#gone">see how we worked out the lives</a>). Measure what really happens and publish it.</P>

      <H2 id="act">Ask your MSP, check your area and get help</H2>
      <P>At Holyrood, <Link className={link} href="/representatives/msps/constituencies/airdrie">Neil Gray</Link> runs justice and <Link className={link} href="/representatives/msps/regions/highlands-and-islands/maree-todd">Maree Todd</Link> leads <Source id="drugs-flip-ministers">drugs policy</Source>, while MPs in London control drug laws and borders. Ask for both rules in two minutes.</P>
      <AskThem />
      <H3 id="area">How many people died from drugs in your area?</H3>
      <DrugDeathsByCouncil />
      <div className={`ui ${box} border-l-4 border-l-[var(--action)]`}>
        <p className="text-lg font-bold">Seven years after calling it an emergency</p>
        <p className="mt-2 text-[17px]">Back in 2019, Scotland’s public health minister <Source id="drugs-emergency-2019">called drug deaths an emergency</Source>. Years on, over a thousand people still died in 2025, even though the NHS already knew hundreds of their names and neighbours know the dealers’ doors.</p>
        <p className="mt-2 text-[17px]">Stop arguing over buckets and stop playing party games. Find the people who vanish from treatment, shut off the dealers’ tap by acting on the 15,000 tips people send in, and publish the results.</p>
      </div>
      <H3 id="help">Who can I talk to today?</H3>
      <P>You don’t need to wait until things get really bad, and you can ring about someone else too. Hours can change over Christmas and New Year.</P>
      <ul className="ui grid gap-3 sm:grid-cols-2">
        {[
          ["Someone has overdosed", "999", "999", "Any time, day or night."],
          ["Scottish Families", "08080 10 10 11", "08080101011", "Free help if you’re worried about someone you love."],
          ["Know the Score", "0800 587 5879", "08005875879", "Free advice about drugs, for anyone."],
          ["Samaritans", "116 123", "116123", "Free, any time. Talk about anything."],
        ].map(([who, shown, dial, what]) => (
          <li key={who} className={box}>
            <strong className="block text-[17px]">{who}</strong>
            <a className={`${link} my-1 inline-block text-2xl tabular-nums`} href={`tel:${dial}`}>{shown}</a>
            <span className="block text-[var(--ink-2)]">{what}</span>
          </li>
        ))}
      </ul>
      <P><Source id="drugs-naloxone-post">Get a free naloxone kit in the post</Source> after short training (over 14 for spray, over 16 for injection), or <Source id="drugs-find">find drug and alcohol help near you</Source>.</P>
      <ShareFact label="Send the phone numbers" path="/blog/scotland-drug-deaths-worst-in-europe#help" text="Free help with drugs in Scotland. Know the Score: 0800 587 5879. Worried about someone you love? Scottish Families: 08080 10 10 11. If someone has overdosed, phone 999. You can get a free naloxone kit in the post too." />

      <PostCTA
        title="See the full figures for your area"
        body="Compare all 32 councils, see which drugs are involved and find out why the poorest places lose the most people."
        href="/blog/drug-deaths-scotland-deprivation"
        cta="See the figures"
      />
    </Prose>
  );
}
