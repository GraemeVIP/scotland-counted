import Image from "next/image";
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
            The council rule says block. Mail apps stop the fake message before it hits your inbox.
          </p>
        </div>
        <div className="rounded-lg border border-red-400/50 bg-red-500/20 p-4">
          <p className="text-[14px] font-bold uppercase tracking-wide text-[#ff9b9b]">
            Glasgow City Council
          </p>
          <p className="mt-2 text-[17px] font-semibold">Fake email from @glasgow.gov.uk</p>
          <p className="mt-2 text-[15.5px] text-[#ffe5e5]">
            The council rule asks for no action. Glasgow tells mail apps not to block or bin the fake email.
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
        Even Glasgow’s own leisure charity has stronger protection than the council.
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
        Glasgow City Council is the only council in Scotland that does not block or filter fake emails sent in its name.
      </Lead>

      <P>
        Scotland Counted ran a live check on the email rules for all 32 Scottish councils. Thirty one tell Gmail, Outlook and Apple Mail to stop forged messages.
      </P>
      <P>
        Sixteen councils block fake emails outright. Fifteen send them straight to spam. Only Glasgow leaves its rule turned off.
      </P>
      <P>
        Turning the block on is free and takes minutes once a council checks its own mail systems. Yet Glasgow’s email rule is still left in test mode, telling mail apps to let fake emails straight through.
      </P>
      <P>
        This is the same council that was caught up in a <G t="cyber-attack">cyber attack</G> in June 2025. Back then it told people to watch out for anyone claiming to be from the council.
      </P>

      <BigStat
        value="31 of 32"
        label="Scottish councils block or spam-filter fake emails using DMARC"
        exact="Glasgow City Council is the only council with no block turned on. It serves 297,021 homes on the Council Tax roll."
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
          <strong>Block (reject):</strong> stop any fake email so it never reaches you. Sixteen Scottish councils use this.
        </LI>
        <LI>
          <strong>Spam (quarantine):</strong> send any fake email straight to spam or junk. Fifteen Scottish councils use this.
        </LI>
        <LI>
          <strong>No action (none):</strong> let fake emails through and only log reports. Only Glasgow City Council is still on this setting.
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

      <H2 id="proof">We sent a fake Glasgow email to prove it</H2>
      <P>
        To show this is not just theory, we sent ourselves a test email. We made it look like a council tax demand and put <span data-verbatim="true">@glasgow.gov.uk</span> in the sender line.
      </P>
      <P>
        We did not touch any council computer. We only used Glasgow’s own open setting. The email landed straight in the inbox, and nothing flagged it as fake.
      </P>
      <P>
        The sender line showed a real council address, <span data-verbatim="true">john.smith@glasgow.gov.uk</span>. We made that name up, but a scammer could forge any address ending in <span data-verbatim="true">@glasgow.gov.uk</span>.
      </P>
      <P>
        Anyone can claim a still picture was edited or made with AI. So we also took a live screen recording of the inbox, opening the sender card and scrolling the whole message, to prove it is real.
      </P>
      <figure className="not-prose my-8 overflow-hidden rounded-[var(--r-m)] border border-[var(--rule)] bg-[var(--surface)]">
        <Image
          src="/images/editorial/glasgow-dmarc-spoof-email.webp"
          width={2000}
          height={1299}
          sizes="(min-width: 800px) 760px, 100vw"
          className="block h-auto w-full"
          alt="A fake Glasgow City Council council tax demand sitting in an email inbox. The sender line reads John Smith, Collections, Glasgow City Council, john.smith@glasgow.gov.uk. The email demands payment within 24 hours and threatens the sheriff court."
        />
        <figcaption className="px-5 py-3 text-[15px] leading-[1.55] text-[var(--muted)]">
          Everything in this email is invented. The name, the account, the address and the bank details are all made up for this test. Glasgow City Council was not hacked. We forged the <span data-verbatim="true">@glasgow.gov.uk</span> sender using Glasgow’s own open setting and sent it to our own inbox.
        </figcaption>
      </figure>
      <figure className="not-prose my-8">
        <div
          className="overflow-hidden rounded-[var(--r-m)] border border-[var(--rule)] bg-[var(--deep)]"
          style={{ boxShadow: "var(--shadow-2)" }}
        >
          <video
            src="/video/glasgow-dmarc-spoof-proof.mp4"
            poster="/images/editorial/glasgow-dmarc-spoof-poster.jpg"
            controls
            playsInline
            preload="none"
            aria-label="Screen recording of the fake Glasgow City Council email in a live inbox"
            className="block h-auto w-full"
          />
        </div>
        <figcaption className="mt-3 text-[15px] leading-[1.55] text-[var(--muted)]">
          Live screen recording of the fake email in our inbox, filmed so readers can see it is genuine and not an AI-made image. Every detail is made up. Glasgow City Council was not hacked, and the email was sent only to our own inbox.
        </figcaption>
      </figure>
      <P>
        The receiving mail server knew the message was not from Glasgow City Council. Its own log recorded that the email failed Glasgow’s sender checks and failed <G t="dmarc">DMARC</G>, then let it straight into the inbox anyway because Glasgow’s rule asked for no action.
      </P>
      <P>
        This is exactly how a scammer would reach a Glasgow resident. The only thing we did differently is aim it at ourselves.
      </P>

      <div id="why-publish">
        <Aside title="Not a hack, breaks no law, and why we published this now">
          <p>
            <strong>This was not a hack.</strong> We did not break into any Glasgow City Council computer, access any staff inbox, or see any real council emails or resident data. Sending a fake email like this only puts a council address on the outside of an email, like writing someone else’s return address on the back of a paper envelope.
          </p>
          <p>
            <strong>What we did breaks no law.</strong> We sent this test email only to our own inbox and to no one else. No real person was tricked, and every name, address, account reference and bank number inside the email was made up.
          </p>
          <p>
            <strong>Why we published without telling the council first.</strong> We thought hard about alerting Glasgow City Council in private before publishing. In the end, we chose to publish openly. Sending a fake email like this is not something just anyone can copy with a click. It takes real cyber security skill and mail server know-how, and anyone with those skills can already read Glasgow’s public setting in two seconds.
          </p>
          <p>
            We hope real proof holds Glasgow City Council to account and pushes its IT team to switch on a free fix that should have been in place years ago.
          </p>
          <p>
            <strong>Have you received a similar email?</strong> We have no idea if anyone in Glasgow has already fallen victim to a fake <span data-verbatim="true">@glasgow.gov.uk</span> email. If someone has, no one would know. If you have had a suspect message like this, please{" "}
            <Link className={link} href="/contact">
              get in touch with us in confidence
            </Link>.
          </p>
        </Aside>
      </div>

      <H2 id="cyber-attack">The June 2025 cyber attack should have been the wake up call</H2>
      <P>
        On 19 June 2025, a <G t="cyber-attack">cyber attack</G> was found on computers that help run the council’s website. They belonged to a firm working for CGI, which runs the council’s IT.
      </P>
      <P>
        The council took those computers offline. People could not pay parking fines online or order birth certificates. Some services took months to come back.
      </P>
      <P>
        At first the council feared that people’s details had been stolen. If you had used those services, it told you to be extra careful. Someone could get in touch and claim to be the council.
      </P>
      <P>
        Days later, scam texts about unpaid parking fines were going around. The council thought crooks were cashing in on the chaos, or that it was part of a wider scam.
      </P>
      <P>
        Experts later found no sign that any data was stolen. They also said the attack did not come in by email. We have found nothing that links it to the email rule in this story.
      </P>
      <P>
        But the council knew scammers could pretend to be it. It warned the public about just that. Eighteen months later, its own email rule does not ask anyone to stop the fakes.
      </P>

      <H2 id="unfinished">Stuck in test mode</H2>
      <P>
        When we checked Glasgow’s live <G t="dns">DNS</G> record, the setting was still <span data-verbatim="true">p=none</span>. That is a test setting meant only for the first stage of setup, before you switch blocking on.
      </P>
      <P>
        Glasgow also sets no rule for a <G t="subdomain">subdomain</G>. That means fake emails using addresses under <span data-verbatim="true">glasgow.gov.uk</span> inherit the same open setting.
      </P>
      <P>
        We also checked <span data-verbatim="true">glasgow.sch.uk</span>, used across Glasgow schools. That address has no <G t="dmarc">DMARC</G> record at all.
      </P>

      <H3>Still sending reports to a tool that has shut down</H3>
      <P>
        Glasgow’s record asks mail firms to send in reports on who is using its address. One copy goes to <G t="mail-check">Mail Check</G>, a free tool run by the <G t="ncsc">NCSC</G>, the UK’s cyber safety agency.
      </P>
      <P>
        <strong>Mail Check was shut down on 31 March 2026.</strong> The NCSC told everyone to have something else in place by then. Nine months later, Glasgow’s record still points there.
      </P>
      <P>
        It is like posting your letters to an office that has closed. Nobody there is going to write back and tell you something is wrong.
      </P>
      <P>
        Glasgow is not the only one. We found the same old address on 24 of the 32 council records. But the other 23 have their protection switched on. Glasgow has the old address and no protection.
      </P>
      <P>
        A second copy of the reports goes to the council’s own inbox. So we are asking if anyone there reads them, and what they show.
      </P>

      <Aside title="What Glasgow’s live email record says right now">
        <p>
          Anyone can check a council’s email rule in two seconds. It is public data. Glasgow’s live record reads:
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
        The <G t="ncsc">NCSC</G>, the UK’s cyber safety agency, tells every public body to move from test mode, to spam filtering, to full blocking. Test mode is only meant to be a short first step.
      </P>
      <P>
        Once a council checks its real mail senders, changing one line in its <G t="dns">DNS</G> file takes five minutes. Even moving to spam filtering first protects residents straight away while IT teams fix any stray systems.
      </P>
      <P>
        Small councils with tiny IT budgets managed it. Orkney, Shetland, Comhairle nan Eilean Siar, Moray and Angus all block fake mail outright. Scotland’s biggest city has not even reached spam filtering.
      </P>

      <H2 id="all-32">Check all 32 Scottish councils</H2>
      <P>
        Use the table below to check your own council. Every entry comes from a live check of public <G t="dns">DNS</G> records.
      </P>
      <ScotlandCouncilsDmarc />

      <H2 id="questions">Six questions for Glasgow City Council</H2>
      <P>
        We are putting these questions to Glasgow City Council and will add its reply here as soon as we hear back.
      </P>
      <UL>
        <LI>Why is Glasgow the only council in Scotland that still does not block or spam-filter fake emails?</LI>
        <LI>Why did the council stay in test mode while the other 31 councils turned protection on?</LI>
        <LI>Did the council look at its email protection after the June 2025 <G t="cyber-attack">cyber attack</G>? If so, why was this left?</LI>
        <LI>Why does its record still point to <G t="mail-check">Mail Check</G>, which shut in March 2026? Who reads the copy sent to the council?</LI>
        <LI>How many spoofed emails using <span data-verbatim="true">glasgow.gov.uk</span> have its own reports logged in the past year?</LI>
        <LI>On what exact date will the council move to spam filtering or full blocking?</LI>
      </UL>

      <H2 id="protect">How to stay safe from scam emails</H2>
      <P>
        Whether or not Glasgow City Council fixes this soon, these five habits will protect you against fake bills from any council, bank or firm.
      </P>
      <UL>
        <LI>
          <strong>Never trust an email just because it looks 100% real.</strong> A council crest, a neat layout and a real address in the sender line do not prove who sent it.
        </LI>
        <LI>
          <strong>Google the number yourself and call the office.</strong> If you have any doubt, search for the official number online and ask to speak to someone. Never call a phone number printed inside the email.
        </LI>
        <LI>
          <strong>Always check the bank account name before you pay.</strong> Your bank’s name check should match who you think you are paying. If it does not match, stop.
        </LI>
        <LI>
          <strong>If you have any doubt at all, pause and wait.</strong> Never send money straight away. Take a breath, check your account by typing <span data-verbatim="true">glasgow.gov.uk</span> yourself, or ask someone you trust.
        </LI>
        <LI>
          <strong>Never trust anyone who tries to rush or push you.</strong> Panic deadlines like 24 hours to pay or threats of <G t="sheriff-officers">sheriff officers</G> are built to stop you thinking.
        </LI>
      </UL>
      <P>
        You can forward any suspect email to <span data-verbatim="true">report@phishing.gov.uk</span> so the <G t="ncsc">NCSC</G> can shut down fake links. And if you have had a suspect email claiming to be from <span data-verbatim="true">@glasgow.gov.uk</span>, please{" "}
        <Link className={link} href="/contact">
          let us know in confidence
        </Link>.
      </P>
      <P>
        If you have already sent money to a scammer, call your bank straight away. Under UK rules, banks must refund most scam victims. Read our plain guide on{" "}
        <Link className={link} href="/blog/scammed-bank-refund-scotland">
          getting your money back after a scam in Scotland
        </Link>.
      </P>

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
            We ran public <span data-verbatim="true">TXT</span> lookups on{" "}
            <span data-verbatim="true">_dmarc</span> for every Scottish council (checked January 2027). We also checked{" "}
            <span data-verbatim="true">gov.scot</span>, <span data-verbatim="true">parliament.scot</span>,{" "}
            <span data-verbatim="true">nhs.scot</span>, <span data-verbatim="true">scotland.police.uk</span>,{" "}
            <span data-verbatim="true">glasgowlife.org.uk</span> and <span data-verbatim="true">glasgow.sch.uk</span>.
          </P>
          <P>
            We also checked each council’s <G t="spf">SPF</G> record to see whether fake senders trigger a hard block or a soft check.
          </P>
          <P>
            In our live test to our own inbox, the receiving mail server logged the exact failure chain (with server details removed so this cannot be used as a guide):
          </P>
          <p className="break-all rounded bg-[var(--surface-2)] px-3 py-2 font-mono text-[13.5px] text-[var(--ink)]" data-verbatim="true">
            spf=softfail (domain of glasgow.gov.uk does not designate [outside server] as permitted sender); dkim=none; dmarc=fail(p=none dis=none) header.from=glasgow.gov.uk
          </p>
          <P>
            In plain words: the inbox saw that the email did not come from Glasgow City Council, saw there was no digital signature, failed <G t="dmarc">DMARC</G>, and still delivered the message because Glasgow’s published rule told it to take no action.
          </P>
          <P>
            Glasgow’s 297,021 Council Tax homes come from the official Scottish Assessors band totals across Bands A to H.
          </P>
        </div>
      </details>
    </Prose>
  );
}
