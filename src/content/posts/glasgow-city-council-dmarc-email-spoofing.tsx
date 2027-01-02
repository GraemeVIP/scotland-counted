import Link from "@/components/IntentLink";
import { G } from "@/components/Glossary";
import { Aside, BigStat, H2, LI, Lead, P, PostCTA, Prose, UL } from "@/components/Prose";
import GlasgowSpoofProof from "@/components/GlasgowSpoofProof";
import ScotlandCouncilsDmarc from "@/components/ScotlandCouncilsDmarc";
import { COUNCIL_DMARC_ROWS, NATIONAL_DMARC_BENCHMARKS } from "@/lib/data/councilDmarc";

const link = "font-semibold text-[var(--action-text)] underline underline-offset-4";
const card = "my-7 rounded-[var(--r-m)] border border-[var(--rule)] bg-[var(--surface)] p-5 sm:p-6 text-base";

const glasgowRecord = COUNCIL_DMARC_ROWS[0].record;

function NationalCheck() {
  return (
    <div className={card}>
      <p className="text-[18px] font-bold text-[var(--ink)]">How major Scottish public bodies compare</p>
      <p className="mt-1 text-[15.5px] text-[var(--ink-2)]">
        Even Glasgow’s own leisure charity has stronger email protection than the council itself.
      </p>
      <dl className="mt-4 divide-y divide-[var(--rule)]">
        {NATIONAL_DMARC_BENCHMARKS.map((item) => {
          const isNone = item.policy === "none";
          const status =
            item.policy === "reject"
              ? "Blocks fake mail"
              : item.policy === "quarantine"
                ? "Sends fake mail to spam"
                : "No block (lets fake mail through)";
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
        Glasgow City Council is the only council in Scotland that still doesn’t block or filter fake emails sent in its name.
      </Lead>

      <P>
        We checked the live email rules for all 32 Scottish councils. Sixteen tell email providers to block forged messages outright, and fifteen send them straight to spam. Only Glasgow leaves the door wide open across 297,021 homes on its Council Tax roll.
      </P>
      <P>
        And to prove this isn’t just theory on a spreadsheet, we sent ourselves a fake Council Tax demand from <span data-verbatim="true">@glasgow.gov.uk</span>. It landed straight in the main inbox with no warning at all.
      </P>

      <H2 id="proof">Watch: we sent ourselves a fake Glasgow email</H2>
      <P>
        We didn’t touch a single Glasgow City Council computer, and we sent this test only to our own inbox. Nobody else was contacted.
      </P>
      <P>
        We used a made up sender, <span data-verbatim="true">john.smith@glasgow.gov.uk</span>, though a scammer could easily forge any address ending in <span data-verbatim="true">@glasgow.gov.uk</span>. Because anyone can claim a still screenshot was edited or made with AI, we filmed a 22 second live screen recording along with three ordered screenshots showing the full email from top to bottom.
      </P>

      <GlasgowSpoofProof />

      <P>
        The receiving mail server knew straight away that the email hadn’t come from Glasgow City Council. Its own logs showed the message failed Glasgow’s sender checks and failed <G t="dmarc">DMARC</G>, yet it still dropped it straight into the inbox because Glasgow’s public rule told it to do nothing.
      </P>
      <P>
        You might look at our test email and wonder how a scammer would actually take payment, given we used made up bank numbers and the real council web address, and UK banks now flag mismatched account names on bank transfers. That’s simply because we weren’t building a real scam, just proving the email lands. In the real world, a crook wouldn’t send you to the council’s site or rely on a bank transfer under a personal name. They’d register a lookalike domain (something like <span data-verbatim="true">payglasgowcounciltax.co.uk</span>), hide it behind the payment link and take card details straight off a cloned checkout page. Once you have the skill to spoof the email, spinning up the fake payment page is the easy bit.
      </P>

      <BigStat
        value="31 of 32"
        label="Scottish councils block or spam-filter fake emails using DMARC"
        exact="Glasgow City Council is the only council with no protection turned on. It serves 297,021 homes on the Council Tax roll."
      />

      <H2 id="only-one">How this works, and what it lets scammers do</H2>
      <P>
        Every major organisation publishes a public email rule called <G t="dmarc">DMARC</G>. Think of it like a bouncer’s list at the door of your inbox, telling Gmail, Outlook and Apple Mail what to do when an email turns up claiming to be from that organisation.
      </P>
      <UL>
        <LI>
          <strong>Block (reject):</strong> stop fake emails completely so they never reach you. Sixteen Scottish councils use this.
        </LI>
        <LI>
          <strong>Spam (quarantine):</strong> push fake emails into the junk or spam folder. Fifteen Scottish councils use this.
        </LI>
        <LI>
          <strong>No action (none):</strong> let fake emails straight through and just log reports. Glasgow City Council is the only council in Scotland still sitting on this setting.
        </LI>
      </UL>
      <P>
        Without a working block, <G t="spoofing">spoofing</G> and <G t="phishing">phishing</G> become much easier. Scammers can fire off convincing overdue Council Tax demands, parking or Low Emission Zone fines, fake refund offers, or bogus supplier invoices showing a real <span data-verbatim="true">@glasgow.gov.uk</span> address.
      </P>
      <P>
        Glasgow’s second email check, called <G t="spf">SPF</G>, is also set to a soft warning instead of a hard fail. Neither rule tells mail providers to stop a forged Glasgow email, which puts people who are already stressed about late fees or <G t="sheriff-officers">sheriff officers</G> right in the firing line.
      </P>
      <P>
        Even Glasgow’s own culture and sport charity, <span data-verbatim="true">glasgowlife.org.uk</span>, tells mail providers to send fake emails to spam. Meanwhile, the Scottish Government, the Scottish Parliament, NHS Scotland and Police Scotland all block them outright.
      </P>

      <NationalCheck />

      <H2 id="cyber-attack">After its 2025 cyber attack, Glasgow warned residents about council scammers</H2>
      <P>
        On 19 June 2025, a <G t="cyber-attack">cyber attack</G> hit servers helping run Glasgow City Council’s website, belonging to a firm working for its IT supplier CGI. Online parking fine payments and birth certificate orders went offline, and some services took months to come back.
      </P>
      <P>
        At the time, the council feared personal details had been stolen and warned residents to be careful of anyone getting in touch pretending to be from the council. Days later, scam texts chasing unpaid parking fines started doing the rounds across the city.
      </P>
      <P>
        Investigators later found no sign that any customer data was stolen, and confirmed the attack didn’t come in by email. The council wasn’t talking about this email loophole back then, and there’s no link between the two.
      </P>
      <P>
        But that’s exactly what makes this so stark. Glasgow City Council already knows crooks pretend to be the council to catch people out, and publicly warned residents to stay on guard. Yet 18 months later, it still leaves basic protection against fake council emails turned off.
      </P>

      <H2 id="unfinished">Stuck in test mode, reporting to a dead tool, and free to fix</H2>
      <P>
        Glasgow’s live <G t="dns">DNS</G> record is still stuck on <span data-verbatim="true">p=none</span>, which is a temporary test setting meant only for the early stage of setup. It sets no rule for any <G t="subdomain">subdomain</G> either, and <span data-verbatim="true">glasgow.sch.uk</span>, used across Glasgow schools, has no <G t="dmarc">DMARC</G> record at all.
      </P>
      <P>
        Worse still, Glasgow’s record still sends failure reports to <G t="mail-check">Mail Check</G>, a free <G t="ncsc">NCSC</G> tool that <strong>shut down for good on 31 March 2026</strong>. Twenty four Scottish councils still list that closed address, but the other 23 actually have email protection switched on. Glasgow has the closed address and zero protection. A second copy goes to an internal council inbox, so we’re asking whether anyone there even looks at them.
      </P>

      <Aside title="What Glasgow’s live email record says right now">
        <p>
          You don’t need to take our word for it. Anyone can check Glasgow City Council’s public email rule live in two seconds. Right now, it reads:
        </p>
        <p className="break-all rounded bg-[var(--surface)] px-3 py-2 font-mono text-[14px] text-[var(--ink)]" data-verbatim="true">
          {glasgowRecord}
        </p>
        <p>
          The key bit is <span data-verbatim="true">p=none</span>, which tells mail providers to do nothing when a fake email turns up.{" "}
          <a
            className={link}
            href="https://mxtoolbox.com/SuperTool.aspx?action=dmarc%3aglasgow.gov.uk&run=toolpage"
            target="_blank"
            rel="noopener noreferrer"
          >
            Check glasgow.gov.uk live here
          </a>{" "}
          and keep checking back until it switches to full blocking.
        </p>
      </Aside>

      <P>
        There’s no red tape, no new budget and no massive IT project holding this up. Turning it on costs nothing. Once a council checks its genuine mail systems, changing one line in <G t="dns">DNS</G> takes one person five minutes. Small councils with tiny IT budgets sorted this years ago: Orkney, Shetland, Comhairle nan Eilean Siar, Moray and Angus all block fake mail outright.
      </P>

      <H2 id="all-32">Check all 32 Scottish councils</H2>
      <P>
        <strong>Don’t let the 15 spam only councils off the hook either.</strong> Sending a fake council email to spam is better than Glasgow’s open door, but it’s nowhere near safe. Millions of people check their junk folder every week when they’re expecting a bill, an appointment or a council reply.
      </P>
      <P>
        If a convincing payment demand sits in spam showing a genuine council address, plenty of people will still open it and pay. Every single council in Scotland should be on full blocking, just like the 16 that already are. Check your own council below, and if it’s still sitting on spam only, ask why it hasn’t moved to full blocking.
      </P>
      <ScotlandCouncilsDmarc />

      <H2 id="protect">How to stay safe from scam emails</H2>
      <P>
        Whether Glasgow City Council fixes this tomorrow or drags its heels, these five habits will keep you safe from fake bills claiming to come from any council, bank or company.
      </P>
      <UL>
        <LI>
          <strong>Never trust an email just because it looks 100% genuine.</strong> A council crest, tidy layout and a real address in the sender line don’t prove who actually sent it.
        </LI>
        <LI>
          <strong>Google the number yourself and call the office.</strong> If you’re in any doubt, look up the official number independently and ask to speak to someone. Never call a phone number printed inside the email.
        </LI>
        <LI>
          <strong>Always check the bank account name before you send money.</strong> Your bank’s name check should match who you think you’re paying. If it doesn’t match, stop straight away.
        </LI>
        <LI>
          <strong>If you’ve got any doubt whatsoever, pause and wait.</strong> Never send money on the spot. Type <span data-verbatim="true">glasgow.gov.uk</span> into your browser yourself, or ask someone you trust to take a look.
        </LI>
        <LI>
          <strong>Never believe anyone trying to rush or push you.</strong> Panic deadlines like 24 hours to pay and threats of <G t="sheriff-officers">sheriff officers</G> are there to stop you thinking clearly.
        </LI>
      </UL>
      <P>
        You can forward any suspect email to <span data-verbatim="true">report@phishing.gov.uk</span> so the <G t="ncsc">NCSC</G> can look into it and take down fake links. And if you’ve already sent money to a scammer, call your bank straight away and read our guide on{" "}
        <Link className={link} href="/blog/scammed-bank-refund-scotland">
          getting your money back after a scam in Scotland
        </Link>.
      </P>

      <Aside title="Run a company or charity? Check your own email in seconds">
        <p>
          This problem isn’t just for councils. Thousands of firms, clubs and charities across Scotland leave their own email wide open without having a clue.
        </p>
        <p>
          If you run a business or organisation, take ten seconds to check your web address on the free{" "}
          <a
            className={link}
            href="https://mxtoolbox.com/dmarc.aspx"
            target="_blank"
            rel="noopener noreferrer"
          >
            MXToolbox DMARC checker
          </a>.
        </p>
        <p>
          If it shows no record, or says <span data-verbatim="true">p=none</span>, scammers can impersonate your company and send fake invoices straight to your customers. Tell whoever handles your website or email to switch on full blocking once your real mail tools are checked. It’s free and takes minutes.
        </p>
      </Aside>

      <H2 id="who-is-responsible">Who runs Glasgow City Council’s IT</H2>
      <P>
        Leaving 297,021 homes open to fake council bills over a free, five minute change is an unforgivable basic failure. Every other council in Scotland managed to put protection in place, including rural and island councils with a fraction of Glasgow’s budget and staff.
      </P>
      <P>
        This isn’t about party politics. Elected councillors don’t configure mail servers or touch <G t="dns">DNS</G> files. Taxpayers pay senior tech bosses and major IT firms to get basic security right, and when something this simple is left wide open for years, residents deserve names and straight answers rather than a faceless press line.
      </P>
      <P>
        From the outside, we can’t see inside the council’s private IT deals to know exactly who dropped the ball. These are the senior paid bosses who oversee Glasgow’s IT and digital work, alongside its IT supplier CGI.
      </P>
      <UL>
        <LI>
          <strong>Laura Heggie, Head of Digital Services:</strong> runs Glasgow’s in house Digital Services team and oversees the move away from CGI to new IT suppliers.
        </LI>
        <LI>
          <strong>Colin Birchenall, Chief Digital Officer:</strong> leads Glasgow’s digital strategy and also serves as Chief Technology Officer for the Digital Office for Scottish Local Government, which works across all 32 Scottish councils. Yet his own council is the only one in Scotland with no email protection switched on.
        </LI>
        <LI>
          <strong>Susanne Millar, Chief Executive:</strong> Glasgow City Council’s top paid boss. The Digital Services department sits directly inside her office.
        </LI>
        <LI>
          <strong>CGI:</strong> ran Glasgow’s main seven year IT contract from April 2018 through March 2025 and still supports parts of the setup during the supplier handover. In fairness to CGI, it also runs major IT contracts for City of Edinburgh Council (which enforces strict full blocking on its main address and subdomains) and Scottish Borders Council (which enforces spam filtering and full subdomain blocking). That shows CGI clearly knows how to lock this down, pointing the spotlight back inside Glasgow City Council itself.
        </LI>
      </UL>
      <P>
        Glasgow’s open email setting has been sitting in plain sight online for years. It seems very unlikely that Scotland Counted is the first to spot it. So that leaves an obvious question for the bosses above: how many people or businesses in Glasgow have already paid a fake <span data-verbatim="true">@glasgow.gov.uk</span> email without anyone ever knowing?
      </P>

      <H2 id="questions">Six questions for Glasgow City Council</H2>
      <P>
        We’re putting these questions directly to Glasgow City Council and the IT bosses named above, and we’ll publish their reply here in full. We’re also offering to work with the council’s IT team for free to help test and sort this out.
      </P>
      <UL>
        <LI>Why is Glasgow the only council in Scotland that still doesn’t block or filter fake emails?</LI>
        <LI>Why has the council stayed stuck in test mode while all 31 other Scottish councils moved to active protection?</LI>
        <LI>Did the council check its email rules after the June 2025 <G t="cyber-attack">cyber attack</G>, and if so, why was this left unfixed?</LI>
        <LI>Why does its public record still point to <G t="mail-check">Mail Check</G>, which shut down in March 2026, and who actually reads the copy sent to the council’s own inbox?</LI>
        <LI>How many spoofed emails trying to use <span data-verbatim="true">glasgow.gov.uk</span> have the council’s own reports logged over the last year?</LI>
        <LI>On what exact date will Glasgow City Council switch on full blocking?</LI>
      </UL>

      <H2 id="author-and-proof">Who ran this test, press proof and our offer to help</H2>
      <P>
        <strong>Who is writing this.</strong> Scotland Counted was founded by Graeme, who led and wrote this investigation. Behind this site is more than 15 years of hands on specialist work across web platforms, online data and server setup. We build full software systems from scratch and work directly with domains, <G t="dns">DNS</G> records and mail routing.
      </P>
      <P>
        That technical background matters here. Getting a forged council email past modern inbox filters and cleanly into a live mailbox isn’t something an ordinary computer user can pull off. We’ve deliberately kept every technical server step out of this article so it can’t be used as a how to guide.
      </P>
      <P>
        <strong>Live proof for senior newsrooms.</strong> We’ll share the full mail logs and run a live demo for verified senior journalists at established UK and Scottish newsrooms. Please email us from an official newsroom address so we can check who you are. We won’t share logs or run live demos for solo blogs, unverified accounts or independent outlets.
      </P>
      <P>
        <strong>Our offer to Glasgow City Council.</strong> We’re happy to work directly with the council’s IT team, free of charge, to share what we found and help test the fix. The goal here is getting Glasgow residents properly protected, not just scoring points.
      </P>

      <H2 id="check-and-press">Check it yourself and keep up the pressure</H2>
      <P>
        You don’t need to sit around waiting for a council press release to see whether Glasgow has actually fixed this. Anyone can check the live rule in two seconds using the{" "}
        <a
          className={link}
          href="https://mxtoolbox.com/SuperTool.aspx?action=dmarc%3aglasgow.gov.uk&run=toolpage"
          target="_blank"
          rel="noopener noreferrer"
        >
          free live DMARC check for glasgow.gov.uk
        </a>.
      </P>
      <P>
        Bookmark that link and keep checking it. As long as it still says <span data-verbatim="true">p=none</span>, the door is still wide open. Even moving to spam filtering (<span data-verbatim="true">p=quarantine</span>) is only a half step. Proper protection means <span data-verbatim="true">p=reject</span>, so forged emails are killed dead at the door.
      </P>
      <P>
        There’s no red tape, no budget fight and no big IT programme holding this up. Once real mail systems are verified, one person in IT can make the change in minutes.
      </P>
      <P>
        If it’s still not fixed, keep up the pressure. Contact Glasgow City Council direct, and write to your{" "}
        <Link className={link} href="/email-your-mp-and-msp">
          MP and MSP
        </Link>{" "}
        plus your{" "}
        <Link className={link} href="/who-is-my-local-councillor-by-postcode">
          local councillor
        </Link>. Ask them why a free five minute fix still hasn’t been switched on.
      </P>

      <section
        id="part-2"
        className="not-prose my-9 rounded-[var(--r-m)] border border-[var(--rule-strong)] bg-[#071b3b] p-6 text-white sm:p-7"
        style={{ boxShadow: "var(--shadow-2)" }}
      >
        <p className="text-[14px] font-bold uppercase tracking-wider text-[#f5b53d]">
          Coming next on Scotland Counted
        </p>
        <h2 className="mt-2 text-[24px] font-bold leading-tight text-white sm:text-[26px]">
          Part 2 is much worse than Glasgow City Council
        </h2>
        <p className="mt-3 text-[17px] leading-[1.6] text-[#e1ebfb]">
          While digging into this story, we uncovered a far bigger security failure affecting major public bodies across Scotland. In our view, it’s much worse than what we found at Glasgow City Council.
        </p>
        <p className="mt-3 text-[17px] leading-[1.6] text-[#e1ebfb]">
          We aren’t publishing the details yet. The risk to ordinary people is too serious to put out in the open before giving the organisations involved a fair chance to lock things down, so we’ll be contacting them privately first to warn them.
        </p>
        <p className="mt-3 text-[17px] leading-[1.6] text-[#e1ebfb]">
          Follow Scotland Counted on X and Facebook and keep checking back so you’re the first to see Part 2 the moment we can reveal it.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href="https://x.com/ScotlandCounted"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-[var(--r-s)] bg-[#f5b53d] px-4 py-2.5 text-[15.5px] font-bold text-[#071b3b] no-underline transition hover:opacity-90"
          >
            Follow on X (@ScotlandCounted)
          </a>
          <a
            href="https://www.facebook.com/ScotlandCounted/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-[var(--r-s)] border border-white/35 bg-white/10 px-4 py-2.5 text-[15.5px] font-bold text-white no-underline transition hover:bg-white/20"
          >
            Follow on Facebook
          </a>
        </div>
      </section>

      <PostCTA
        title="Ask your councillor, MP and MSP why this is still not fixed"
        body="Find your local Glasgow councillor by postcode and ask why a free five minute fix still hasn’t been switched on."
        href="/who-is-my-local-councillor-by-postcode"
        cta="Find your local councillor"
      />

      <div id="why-publish">
        <Aside title="Legal note, not a hack, and why we published this now">
          <p>
            <strong>Nothing we did was illegal.</strong> Sending a test email to our own inbox breaks no law. We didn’t touch a single council system, nobody else was contacted or tricked, and every name, address, account code and bank number inside the email was completely made up.
          </p>
          <p>
            <strong>This wasn’t a hack.</strong> We didn’t break into any Glasgow City Council computer or staff inbox, and we had zero access to real council emails or resident data. Faking a sender line is basically the digital version of writing someone else’s return address on the back of an envelope.
          </p>
          <p>
            <strong>Why we published without telling the council privately first.</strong> Pulling off a spoof test like this isn’t something just anyone can copy with a click. It takes real mail server know how, and anyone who already has those skills can spot Glasgow’s public setting in two seconds. We think clear, real proof is the fastest way to force a free fix that should’ve been done years ago.
          </p>
          <p>
            <strong>Have you had a similar email?</strong> Because Glasgow’s open rule is public, it’s hard to believe Scotland Counted is the first to spot it. If you’ve received a suspect email claiming to come from <span data-verbatim="true">@glasgow.gov.uk</span>, please{" "}
            <Link className={link} href="/contact">
              get in touch with us in confidence
            </Link>.
          </p>
        </Aside>
      </div>

      <H2 id="method">How we checked all 32 councils</H2>
      <details className={card}>
        <summary className="cursor-pointer font-bold text-[var(--ink)]">Our live DNS checks</summary>
        <div className="mt-4 space-y-3 text-[16px] text-[var(--ink-2)]">
          <P>
            We ran live public <span data-verbatim="true">TXT</span> lookups on{" "}
            <span data-verbatim="true">_dmarc</span> and <G t="spf">SPF</G> records for all 32 Scottish councils (checked January 2027), along with{" "}
            <span data-verbatim="true">gov.scot</span>, <span data-verbatim="true">parliament.scot</span>,{" "}
            <span data-verbatim="true">nhs.scot</span>, <span data-verbatim="true">scotland.police.uk</span>,{" "}
            <span data-verbatim="true">glasgowlife.org.uk</span> and <span data-verbatim="true">glasgow.sch.uk</span>.
          </P>
          <P>
            During our test to our own inbox, the receiving mail server logged the exact failure chain (with server details stripped out so this can’t be used as a guide):
          </P>
          <p className="break-all rounded bg-[var(--surface-2)] px-3 py-2 font-mono text-[13.5px] text-[var(--ink)]" data-verbatim="true">
            spf=softfail (domain of glasgow.gov.uk does not designate [outside server] as permitted sender); dkim=none; dmarc=fail(p=none dis=none) header.from=glasgow.gov.uk
          </p>
          <P>
            All <G t="dns">DNS</G> checks use public records. Glasgow’s 297,021 Council Tax homes come from the official Scottish Assessors band totals across Bands A to H.
          </P>
        </div>
      </details>
    </Prose>
  );
}
