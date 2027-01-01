import Link from "@/components/IntentLink";
import { G } from "@/components/Glossary";
import { Aside, BigStat, H2, H3, LI, Lead, P, PostCTA, Prose, UL } from "@/components/Prose";
import ScotlandCouncilsDmarc from "@/components/ScotlandCouncilsDmarc";
import { COUNCIL_DMARC_ROWS, NATIONAL_DMARC_BENCHMARKS } from "@/lib/data/councilDmarc";

const link = "font-semibold text-[var(--action-text)] underline underline-offset-4";
const card = "my-7 rounded-[var(--r-m)] border border-[var(--rule)] bg-[var(--surface)] p-5 sm:p-6 text-base";

const glasgowRecord = COUNCIL_DMARC_ROWS[0].record;

function SpoofCompare() {
  return (
    <figure className="my-8 rounded-[var(--r-m)] bg-[#071b3b] p-5 text-base text-white sm:p-7">
      <figcaption className="text-[20px] font-bold sm:text-[22px]">
        What happens when a scammer fakes a council email?
      </figcaption>
      <p className="mt-2 text-[#d5e1f7]">
        A scammer sends a fake bill from a server the council does not own. Mail apps check the council’s public rule.
      </p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg border border-emerald-400/40 bg-emerald-500/15 p-4">
          <p className="text-[14px] font-bold uppercase tracking-wide text-[#72e4c2]">
            Edinburgh, Fife, Highland and 13 more
          </p>
          <p className="mt-2 text-[17px] font-semibold">Fake email from @edinburgh.gov.uk</p>
          <p className="mt-2 text-[15.5px] text-[#e6f7f1]">
            The council rule says reject. Mail apps block the fake message before it hits your inbox.
          </p>
        </div>
        <div className="rounded-lg border border-red-400/50 bg-red-500/20 p-4">
          <p className="text-[14px] font-bold uppercase tracking-wide text-[#ff9b9b]">
            Glasgow City Council
          </p>
          <p className="mt-2 text-[17px] font-semibold">Fake email from @glasgow.gov.uk</p>
          <p className="mt-2 text-[15.5px] text-[#ffe5e5]">
            The council rule says none. Glasgow tells mail apps not to block or bin the fake email.
          </p>
        </div>
      </div>
    </figure>
  );
}

function NationalCheck() {
  return (
    <div className={card}>
      <p className="text-[18px] font-bold text-[var(--ink)]">How major Scottish public bodies compare</p>
      <p className="mt-1 text-[15.5px] text-[var(--ink-2)]">
        Checked live on 1 January 2027. Even Glasgow’s own leisure charity has stronger protection than the council.
      </p>
      <dl className="mt-4 divide-y divide-[var(--rule)]">
        {NATIONAL_DMARC_BENCHMARKS.map((item) => {
          const isNone = item.policy === "none";
          const status =
            item.policy === "reject"
              ? "Blocks fake mail"
              : item.policy === "quarantine"
                ? "Sends fake mail to spam"
                : "No block (none)";
          return (
            <div key={item.domain} className="flex flex-wrap items-baseline justify-between gap-2 py-2.5">
              <dt className="font-semibold text-[var(--ink)]">
                {item.name}{" "}
                <span className="font-normal text-[var(--muted)]" data-verbatim="true">
                  ({item.domain})
                </span>
              </dt>
              <dd className={isNone ? "font-bold text-[var(--bad-text)]" : "font-semibold text-[var(--ink-2)]"}>
                {status}
              </dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}

export default function GlasgowCityCouncilDmarcEmailSpoofing() {
  return (
    <Prose>
      <Lead>
        Glasgow City Council is the only council in Scotland that does not block or filter fake emails sent in its name.
      </Lead>

      <P>
        On 1 January 2027, Scotland Counted ran a live check on the email rules for all 32 Scottish councils. Thirty one tell Gmail, Outlook and Apple Mail to stop forged messages.
      </P>
      <P>
        Sixteen councils block fake emails outright. Fifteen send them straight to spam. Only Glasgow leaves its rule turned off.
      </P>
      <P>
        It is free to fix and takes minutes to switch on once mail checks are done. Yet Glasgow started the setup years ago and never finished turning protection on. On New Year’s Day 2027, the open door was still live.
      </P>

      <BigStat
        value="31 of 32"
        label="Scottish councils block or spam-filter fake emails using DMARC"
        exact="Glasgow City Council is the sole council still set to none. It serves 297,021 homes on the Council Tax roll."
      />

      <H2 id="only-one">The only council in Scotland with no block</H2>
      <P>
        Every big organisation publishes a public rule called <G t="dmarc">DMARC</G>. Think of it like a bouncer’s list at the door of your inbox.
      </P>
      <P>
        When an email arrives claiming to be from a council, your inbox checks that public list. The council can pick one of three settings.
      </P>
      <UL>
        <LI>
          <strong>Reject:</strong> block any fake email so it never reaches you. Sixteen Scottish councils use this.
        </LI>
        <LI>
          <strong>Quarantine:</strong> send any fake email straight to spam or junk. Fifteen Scottish councils use this.
        </LI>
        <LI>
          <strong>None:</strong> do nothing and only log reports. Only Glasgow City Council is still on this setting.
        </LI>
      </UL>
      <P>
        Even Glasgow’s own culture and sport charity does better. We checked <span data-verbatim="true">glasgowlife.org.uk</span> on the same day. It tells mail apps to send fake emails to spam.
      </P>
      <P>
        National Scottish bodies all block fake mail outright. The Scottish Government, the Scottish Parliament, NHS Scotland and Police Scotland all use reject.
      </P>

      <NationalCheck />

      <H2 id="scammers">What this lets scammers do</H2>
      <P>
        Without a working <G t="dmarc">DMARC</G> block, <G t="spoofing">spoofing</G> is far easier. A scammer does not need to hack the council to fake its address.
      </P>
      <P>
        They can send an email that displays a real <span data-verbatim="true">@glasgow.gov.uk</span> address in the sender line. The message can look just like an urgent demand from the city.
      </P>
      <UL>
        <LI>A fake overdue Council Tax bill with a link to pay today.</LI>
        <LI>A fake parking fine or Low Emission Zone notice threatening court action.</LI>
        <LI>A fake refund email asking for your bank card or login details.</LI>
        <LI>A fake rent, school or supplier demand aimed at local firms and families.</LI>
      </UL>
      <P>
        This is classic <G t="phishing">phishing</G>. Some big mail firms still catch obvious fakes using their own spam checks. But Glasgow’s own published rules do not ask them to stop it.
      </P>
      <P>
        Glasgow’s second mail check, called <G t="spf">SPF</G>, is also set to a soft warning rather than a hard fail. Neither rule tells your inbox to block a forged Glasgow email.
      </P>

      <SpoofCompare />

      <P>
        The risk hits hardest on people who are already stressed about bills. Glasgow has 297,021 homes on its Council Tax roll. Many households open a council email and pay quickly to avoid late fees or <G t="sheriff-officers">sheriff officers</G>.
      </P>

      <H2 id="unfinished">Started years ago, never finished</H2>
      <P>
        Glasgow’s live <G t="dns">DNS</G> record shows the council began setting up email protection years ago, then stopped halfway.
      </P>
      <P>
        When we checked on 1 January 2027, the setting was still <span data-verbatim="true">p=none</span>. That is the test setting meant only for the first stage of setup.
      </P>
      <P>
        There are two more gaps inside that same record. First, Glasgow sets no rule for a <G t="subdomain">subdomain</G>. That means fake emails using addresses under <span data-verbatim="true">glasgow.gov.uk</span> inherit the same open setting.
      </P>
      <P>
        Second, Glasgow’s record still tries to send failure reports to <span data-verbatim="true">dmarc-rua@dmarc.service.gov.uk</span>. That address belonged to <G t="mail-check">Mail Check</G>, a free tool run by the <G t="ncsc">NCSC</G> that has now been shut down.
      </P>
      <P>
        We also checked <span data-verbatim="true">glasgow.sch.uk</span>, used across Glasgow schools. That address has no <G t="dmarc">DMARC</G> record at all.
      </P>

      <Aside title="What Glasgow’s live email record says right now">
        <p>
          Anyone can check a council’s email rule in two seconds. It is public data. On 1 January 2027, Glasgow’s record read:
        </p>
        <p className="break-all rounded bg-[var(--surface)] px-3 py-2 font-mono text-[14px] text-[var(--ink)]" data-verbatim="true">
          {glasgowRecord}
        </p>
        <p>
          The key part is <span data-verbatim="true">p=none</span>. It tells mail apps to take no action when an email fails checks.
        </p>
      </Aside>

      <H2 id="five-minutes">Free to fix and already standard across Scotland</H2>
      <P>
        Turning on <G t="dmarc">DMARC</G> enforcement costs nothing. You do not need to buy new kit or sign a new deal.
      </P>
      <P>
        The <G t="ncsc">NCSC</G>, the UK’s cyber safety agency, tells every public body to move from none, to spam, to full blocking. Monitoring mode is only meant to be a short first step.
      </P>
      <P>
        Once a council checks its real mail senders, changing one line in its <G t="dns">DNS</G> file takes five minutes. Even moving to spam filtering first protects residents straight away while IT teams fix any stray systems.
      </P>
      <P>
        Small councils with tiny IT budgets managed it. Orkney, Shetland, Comhairle nan Eilean Siar, Moray and Angus all block fake mail outright. Scotland’s biggest city has not even reached spam filtering.
      </P>

      <H2 id="all-32">Check all 32 Scottish councils</H2>
      <P>
        Use the table below to check your own council. Every entry comes from a live check of public <G t="dns">DNS</G> records on 1 January 2027.
      </P>
      <ScotlandCouncilsDmarc />

      <H2 id="protect">How to stay safe if you get a Glasgow email</H2>
      <P>
        Until Glasgow City Council fixes this, treat any email asking for money with care. Even if the sender ends in <span data-verbatim="true">@glasgow.gov.uk</span>, stop before you click.
      </P>
      <UL>
        <LI>Do not click payment links in unexpected council emails.</LI>
        <LI>Open a new tab and type <span data-verbatim="true">glasgow.gov.uk</span> yourself to check your account.</LI>
        <LI>Watch for sudden panic lines like pay today or face court action.</LI>
        <LI>Forward suspect emails to <span data-verbatim="true">report@phishing.gov.uk</span> so the <G t="ncsc">NCSC</G> can shut down fake links.</LI>
      </UL>
      <P>
        If you have already sent money to a scammer, call your bank straight away. Under UK rules, banks must refund most scam victims. Read our plain guide on{" "}
        <Link className={link} href="/blog/scammed-bank-refund-scotland">
          getting your money back after a scam in Scotland
        </Link>.
      </P>

      <H2 id="questions">Four questions for Glasgow City Council</H2>
      <P>
        We are putting these questions to Glasgow City Council and will add its reply here as soon as we hear back.
      </P>
      <UL>
        <LI>Why is Glasgow the only council in Scotland still set to none on <G t="dmarc">DMARC</G>?</LI>
        <LI>Why did the council stop at monitoring mode while the other 31 councils turned protection on?</LI>
        <LI>How many spoofed emails using <span data-verbatim="true">glasgow.gov.uk</span> have its own reports logged in the past year?</LI>
        <LI>On what exact date will the council move to spam filtering or full blocking?</LI>
      </UL>

      <PostCTA
        title="Ask Glasgow councillors when this will be fixed"
        body="Find your local councillor by postcode and ask why Scotland’s biggest council still does not block fake emails sent in its name."
        href="/who-is-my-local-councillor-by-postcode"
        cta="Find your local councillor"
      />

      <H2 id="method">How we checked all 32 councils</H2>
      <details className={card}>
        <summary className="cursor-pointer font-bold text-[var(--ink)]">Our live DNS checks</summary>
        <div className="mt-4 space-y-3 text-[16px] text-[var(--ink-2)]">
          <P>
            On 1 January 2027 we ran public <span data-verbatim="true">TXT</span> lookups on{" "}
            <span data-verbatim="true">_dmarc</span> for every Scottish council. We also checked{" "}
            <span data-verbatim="true">gov.scot</span>, <span data-verbatim="true">parliament.scot</span>,{" "}
            <span data-verbatim="true">nhs.scot</span>, <span data-verbatim="true">scotland.police.uk</span>,{" "}
            <span data-verbatim="true">glasgowlife.org.uk</span> and <span data-verbatim="true">glasgow.sch.uk</span>.
          </P>
          <P>
            We also checked each council’s <G t="spf">SPF</G> record to see whether fake senders trigger a hard block or a soft check.
          </P>
          <P>
            Glasgow’s 297,021 Council Tax homes come from the official Scottish Assessors band totals across Bands A to H.
          </P>
        </div>
      </details>
    </Prose>
  );
}
