import Link from "@/components/IntentLink";
import EditorialImage from "@/components/EditorialImage";
import SnpMoneyTimeline from "@/components/SnpMoneyTimeline";
import { G } from "@/components/Glossary";
import { ExplainText } from "@/components/ExplainServer";
import { Aside, BigStat, H2, H3, Lead, LI, P, Prose, UL } from "@/components/Prose";
import {
  snpMoneyTimelineEvents,
  snpMoneyTimelineSourcesById,
} from "@/lib/data/snpMoneyTimeline";

const currentStatus = [
  {
    name: "Peter Murrell",
    status: "Convicted",
    tone: "var(--bad)",
    body: "Admitted stealing £400,310.65 from the SNP between August 2010 and October 2022. Jailed for five years and three months.",
  },
  {
    name: "Nicola Sturgeon",
    status: "Not charged",
    tone: "var(--good-text)",
    body: "Arrested in 2023, then cleared of any further inquiry under Operation Branchform on 20 March 2025. A separate 2026 complaint has not named her as a suspect.",
  },
  {
    name: "Colin Beattie",
    status: "Not charged",
    tone: "var(--good-text)",
    body: "Arrested in 2023 and released without charge. Police closed their inquiry into him on 20 March 2025.",
  },
  {
    name: "The SNP",
    status: "Victim party",
    tone: "var(--brand)",
    body: "Murrell stole from the party, so the SNP wasn't prosecuted. A separate Electoral Commission check on past filings was still open at the last update.",
  },
] as const;

const courtFigures = [
  ["£400,310.65", "total embezzled"],
  ["12+ years", "August 2010 to October 2022"],
  ["383", "Amazon buys without permission"],
  ["238", "other shop buys without permission"],
] as const;

export default function Post() {
  return (
    <Prose>
      <Lead>
        Peter Murrell stole £400,310.65 from the Scottish National Party. Nicola Sturgeon and
        Colin Beattie were both looked at by police, and neither was charged. This Operation
        Branchform timeline sets out the full story: how questions over party funds led to a High
        Court jail term, and what is still live.
      </Lead>

      <div className="not-prose rounded-[var(--r-m)] border border-[var(--rule)] bg-[var(--deep)] p-6 text-[var(--deep-ink)] sm:p-8">
        <p className="ui text-[15px] font-[620] text-[var(--action-text)]">Living timeline</p>
        <p className="mt-2 text-[22px] font-[620] leading-[1.3]">
          Last updated: 29 December 2026
        </p>
        <p className="ui mt-1 text-[14.5px] opacity-80">
          First published: 2 August 2026 · Next scheduled court date: 8 February 2027 (Proceeds of Crime hearing)
        </p>
        <p className="mt-3 max-w-[58ch] text-[16px] leading-[1.6] opacity-80">
          Updated after the 7 December 2026 High Court hearing was pushed back to 8 February 2027
          so both sides could check bank payments. On this page, we keep the date an event took
          place apart from the date the public found out.
        </p>
      </div>

      <H2 id="short-answer">Operation Branchform: the whole story in one minute</H2>
      <P>
        Supporters chipped in money to SNP appeals for another vote on independence. At first,
        the party told people the cash was <strong>ring fenced</strong>. Later, it said the cash
        went into the main pot and was tracked on paper as a promise to spend the same sum on
        campaign work. That gap between what donors thought and how the party booked the cash led
        to police complaints in 2021.
      </P>
      <P>
        Once officers started digging, they found something much simpler and far older. Chief
        executive Peter Murrell had been taking cash out of the party&apos;s main bank account for
        himself since 2010. He hid his buys behind fake invoices, false account tags and bogus
        expense claims. In 2026, he pleaded guilty to one charge of embezzlement.
      </P>
      <P>
        That does <strong>not</strong> mean the appeal money and the stolen cash are the same pot.
        Prosecutors said the main account held funds mostly from member fees, gifts and legacies.
        The agreed court facts don&apos;t tie specific stolen pounds straight to the referendum
        appeals.
      </P>

      <div className="not-prose my-8 grid gap-4 sm:grid-cols-2">
        {currentStatus.map((person) => (
          <article
            key={person.name}
            className="rounded-[var(--r-m)] border border-[var(--rule)] bg-[var(--surface)] p-5 sm:p-6"
            style={{ borderTopWidth: 4, borderTopColor: person.tone }}
          >
            <p className="ui text-[15px] font-[600] text-[var(--muted)]">{person.name}</p>
            <p className="mt-1 text-[22px] font-[620] leading-[1.2]" style={{ color: person.tone }}>
              <ExplainText>{person.status}</ExplainText>
            </p>
            <p className="mt-3 text-[16px] leading-[1.58] text-[var(--ink-2)]"><ExplainText>{person.body}</ExplainText></p>
          </article>
        ))}
      </div>

      <Aside title="Why this is not called “Sturgeon stole the money”">
        <p>
          No court found that Nicola Sturgeon took a penny, and prosecutors chose not to charge
          her. Senior Scottish prosecutors decided no charge or further inquiry was needed, and a
          second senior lawyer checked the file and agreed. She stays in the story because she led
          the party, was married to Murrell at the time, spoke publicly about the party&apos;s
          books and was arrested before being cleared, not because one person&apos;s guilt rubs
          off on another.
        </p>
      </Aside>

      <H2 id="money">Three money figures people often mix up</H2>
      <P>
        Most of the online confusion clears up straight away once you keep three separate sums
        apart.
      </P>

      <div className="not-prose my-7 overflow-hidden rounded-[var(--r-m)] border border-[var(--rule)] bg-[var(--surface)]">
        <div className="grid gap-1 border-b border-[var(--rule)] p-5 sm:grid-cols-[165px_1fr] sm:gap-6 sm:p-6">
          <p className="display-stat text-[25px] text-[var(--brand)]">£666,953</p>
          <div>
            <p className="text-[18px] font-[600]">Raised by independence appeals through 2020</p>
            <p className="mt-2 text-[16px] leading-[1.55] text-[var(--ink-2)]">
              <ExplainText>
                The SNP&apos;s 2020 accounts said £51,760 had been spent and the rest was
                earmarked inside the books. That was the party&apos;s own figure in a filed
                return.
              </ExplainText>
            </p>
          </div>
        </div>
        <div className="grid gap-1 border-b border-[var(--rule)] p-5 sm:grid-cols-[165px_1fr] sm:gap-6 sm:p-6">
          <p className="display-stat text-[25px] text-[var(--action-text)]">£400,310.65</p>
          <div>
            <p className="text-[18px] font-[600]">
              <G t="embezzled">Embezzled</G> by Murrell
            </p>
            <p className="mt-2 text-[16px] leading-[1.55] text-[var(--ink-2)]">
              The final sum proved in court, taken out of the party&apos;s main bank account over
              more than 12 years.
            </p>
          </div>
        </div>
        <div className="grid gap-1 p-5 sm:grid-cols-[165px_1fr] sm:gap-6 sm:p-6">
          <p className="display-stat text-[25px] text-[var(--good-text)]">£2,248,353</p>
          <div>
            <p className="text-[18px] font-[600]">Public grants for party policy research, 2010 to 2022</p>
            <p className="mt-2 text-[16px] leading-[1.55] text-[var(--ink-2)]">
              <ExplainText>
                Public grants paid to parties for policy work, completely separate from referendum
                donations. The Electoral Commission said its yearly checks found no sign those
                grants were misused, though it is now checking past party filings after the
                conviction.
              </ExplainText>
            </p>
          </div>
        </div>
      </div>

      <H3>“Ring fenced” did not mean a separate bank account</H3>
      <P>
        Back in 2017, the SNP told supporters the appeal cash was ring fenced. In October 2020,
        treasurer Colin Beattie said £593,501 could be spent &ldquo;instantaneously&rdquo;, even
        though the cash was sitting in the party&apos;s general income. The 2020 accounts later
        made clear there was no separate bank pot: donor wishes were noted on paper and the pledge
        would be met out of normal cashflow.
      </P>
      <Aside title="Everyday translation">
        <p>
          The appeal cash went straight into the same pot as the party&apos;s other money. The SNP
          kept a running tally of what donors wanted it spent on and promised to put that amount
          into independence campaigning later. Done that way, you can end up with a paper promise
          bigger than the actual cash left in the bank, which is why donors asked if &ldquo;ring
          fenced&rdquo; was ever a fair way to put it.
        </p>
      </Aside>

      <H2 id="timeline">The full Operation Branchform timeline</H2>
      <P>
        This timeline runs from Murrell taking charge of the party&apos;s office right through to
        the live inquiries still going on today. We only bring in wider politics where it explains
        why money was raised, why the promised vote didn&apos;t happen, or why a key moment
        mattered.
      </P>
      <P>
        Treat the tags on each entry as a clear evidence key. &ldquo;Established in court&rdquo;
        is admitted fact. &ldquo;Officially confirmed&rdquo; comes straight from police, courts,
        regulators, government or filed accounts. &ldquo;Reported at the time&rdquo; is press
        reporting with the source named. &ldquo;Allegation at that stage&rdquo; wasn&apos;t proved
        yet, and &ldquo;Context&rdquo; is background rather than proof of wrongdoing.
      </P>

      <SnpMoneyTimeline events={snpMoneyTimelineEvents} sources={snpMoneyTimelineSourcesById} />

      <H2 id="court-proved">What the court actually proved</H2>
      <BigStat
        value="£400,310.65"
        label="taken from the SNP by Peter Murrell"
        exact="One charge of embezzlement · August 2010 to October 2022"
      />
      <P>
        Murrell was trusted to run the SNP&apos;s main bank account and sign off spending. He
        abused that access to buy things for himself. Staff whose cards were also used had no idea
        what was going on. Fake entries made personal buys look like event kit, legal bills, IT
        gear or normal party costs.
      </P>

      <EditorialImage
        src="/images/editorial/refresh-court-records.webp"
        alt="Paper receipts and closed ledger representing Operation Branchform court records"
        caption="The agreed court record lays out the spending groups and how Murrell logged them."
        className="my-8"
      />

      <div className="not-prose my-8 grid grid-cols-2 gap-3 sm:gap-4">
        {courtFigures.map(([value, label]) => (
          <div
            key={label}
            className="rounded-[var(--r-m)] border border-[var(--rule)] bg-[var(--surface)] p-4 sm:p-5"
          >
            <p className="display-stat text-[25px] text-[var(--action-text)] sm:text-[30px]">{value}</p>
            <p className="mt-2 text-[15px] font-[540] leading-[1.45] text-[var(--ink-2)]">
              <ExplainText>{label}</ExplainText>
            </p>
          </div>
        ))}
      </div>

      <H3>The biggest proved transactions</H3>
      <UL>
        <LI>
          A £124,550 motorhome bought from the party account, hidden behind a fake vehicle invoice
          and parked at Murrell&apos;s mother&apos;s house. It was insured for his private use and
          had just four miles on the clock when police seized it.
        </LI>
        <LI>
          £57,500 of party cash put towards a Jaguar i-Pace. When it was later sold, £47,378.76
          went straight into Murrell&apos;s own bank account.
        </LI>
        <LI>
          £16,489 towards a Volkswagen Golf that was Murrell&apos;s private car rather than a
          party vehicle.
        </LI>
        <LI>
          £18,408.91 in false expense claims backed up by made up or doctored invoices.
        </LI>
        <LI>
          Hundreds of smaller buys including watches, stationery, coffee kit, kitchenware,
          gadgets, garden tools and everyday home items.
        </LI>
      </UL>
      <P>
        It&apos;s easy to get distracted by the shopping list, because some of the items sound
        wild. At heart, though, the legal case was simple: someone in charge of an
        organisation&apos;s money kept taking it without permission and hid what he&apos;d done.
        Lord Young called it calculated dishonesty and a serious breach of trust.
      </P>

      <Aside title="What was not proved">
        <p>
          Scotland&apos;s prosecution service warned clearly that anything left out of the agreed
          court facts wasn&apos;t proved. The court record doesn&apos;t name anyone described only
          as getting items &ldquo;for others&rdquo;, so guessing who got what, pinning unlisted
          buys on Sturgeon, or treating rumour as court fact isn&apos;t safe.
        </p>
      </Aside>

      <H2 id="investigation">How the inquiry became a court case</H2>
      <div className="not-prose my-7 space-y-3">
        {[
          ["1", "Complaints", "Questions over referendum donations reached Police Scotland from March 2021."],
          ["2", "Formal inquiry", "Police opened the case in July 2021 and followed the money trail well past the first complaints."],
          ["3", "Warrants and arrests", "A sheriff granted search warrants in April 2023. Officers searched homes, took away records and arrested Murrell, Beattie and Sturgeon at separate points."],
          ["4", "Different paths", "Murrell was charged. Sturgeon and Beattie weren't reported for trial; instead police asked prosecutors if any more checks were needed."],
          ["5", "Independent check", "Prosecutors went through 516 witness statements, tens of thousands of files and a 542 page report. A second senior lawyer reviewed the main calls and agreed."],
          ["6", "Plea and sentence", "Murrell pleaded guilty in May 2026. The agreed facts were read out in June and he was jailed later that month."],
        ].map(([number, title, body]) => (
          <div
            key={number}
            className="grid grid-cols-[44px_1fr] gap-4 rounded-[var(--r-s)] border border-[var(--rule)] bg-[var(--surface)] p-4 sm:p-5"
          >
            <span className="display-stat flex h-11 w-11 items-center justify-center rounded-full bg-[var(--brand)] text-[20px] text-white">
              {number}
            </span>
            <div>
              <p className="text-[18px] font-[600]">
                <ExplainText>{title}</ExplainText>
              </p>
              <p className="mt-1.5 text-[16px] leading-[1.55] text-[var(--ink-2)]"><ExplainText>{body}</ExplainText></p>
            </div>
          </div>
        ))}
      </div>

      <Aside title="Why the legal word is embezzlement, not fraud">
        <p>
          Police never reported anyone for fraud. Embezzlement is when someone already has lawful
          access to another person&apos;s or group&apos;s cash and then uses it dishonestly for
          themselves. People often call it &ldquo;fraud&rdquo; in everyday chat, but that
          isn&apos;t the charge Murrell admitted.
        </p>
      </Aside>

      <H2 id="what-is-live">What is still live now (December 2026 update)</H2>
      <P>
        Murrell&apos;s conviction and jail term are done and dusted, but three separate strands
        are still playing out.
      </P>
      <UL>
        <LI>
          <strong>8 February 2027 Proceeds of Crime hearing:</strong> At the High Court in
          Edinburgh on 7 December 2026, the Proceeds of Crime Act (POCA) hearing to claw back
          stolen cash was put off. Both legal teams asked for more time to check bank records.
          Murrell&apos;s lawyer told the judge he wanted it wrapped up as soon as possible. The
          next date is set for 8 February 2027.
        </LI>
        <LI>
          <strong>Crown Office email mix up (November 2026):</strong> In late October 2026,
          COPFS turned down a formal Victims&apos; Right to Review bid from three former SNP
          donors who asked why Nicola Sturgeon wasn&apos;t charged. A mistaken follow up email
          then mentioned a live police probe. COPFS confirmed it was an office error and Operation
          Branchform hasn&apos;t been reopened.
        </LI>
        <LI>
          <strong>Electoral Commission:</strong> The watchdog is checking past SNP accounts and
          filings after the conviction. A check isn&apos;t a finding of fault.
        </LI>
        <LI>
          <strong>Yes Scotland:</strong> Police are looking into a separate complaint over the
          2014 campaign group&apos;s books. Yes Scotland says no cash is missing and handed over
          its accounts. Police haven&apos;t publicly named Sturgeon or anyone else as a suspect.
        </LI>
      </UL>
      <P>
        Lawmakers are also talking about tighter checks on party cash. Holyrood backed an all
        party review with an outside chair. The Commons Scottish Affairs Committee also asked
        Holyrood committees about working together, though neither has finished an inquiry yet.
      </P>

      <P>
        Want to follow the rest of the money in Scottish politics? We also track{" "}
        <Link href="/mp-expenses-scotland">every Scottish MP&apos;s expenses, donations and free trips</Link>
        , from second home council tax to London hotels, plus the{" "}
        <Link href="/blog/worst-scottish-mp-expenses">standout Scottish MP expense claims</Link> we
        found.
      </P>

      <H2 id="updates">Bookmark this living record</H2>
      <P>
        You can bookmark this page with <strong>⌘D on a Mac</strong> or{" "}
        <strong>Ctrl+D on Windows</strong>, or track all site changes on the{" "}
        <Link href="/updates">public update log</Link> (including the RSS feed).
      </P>

      <H3>How updates and corrections work</H3>
      <P>
        We don&apos;t add a claim as fact just because it&apos;s loud or doing the rounds online.
        Before any update goes up, we check the court status, contempt rules and the best primary
        record we can get. Where we only have press reports, we name the source and tag it that
        way. If anyone&apos;s official status changes, those four cards at the top change first.
      </P>
      <P>
        Any proper fix goes into our dated <Link href="/corrections">corrections log</Link>. Small
        wording tidies never rewrite the record, and the date at the top shows when the facts were
        last checked.
      </P>
    </Prose>
  );
}
