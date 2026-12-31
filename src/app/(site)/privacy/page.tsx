import { ExplainText } from "@/components/ExplainServer";
import Link from "@/components/IntentLink";
import { Page, ContentFrame, PageHeader, InShort, SectionHead } from "@/components/Blocks";
import { meta } from "@/lib/seo";
import { site } from "@/lib/site";
import Breadcrumbs from "@/components/Breadcrumbs";
import { CookieSettingsButton } from "@/components/CookieBanner";

/**
 * Written to describe what the code actually does, not what would be
 * convenient. If a form or a third-party call changes, this page changes with
 * it — a privacy policy that has drifted from the software is worse than none,
 * because it is a written statement that is no longer true.
 *
 * Which is why the analytics wording is derived rather than typed. This page
 * and the scripts in src/components/Analytics.tsx read the same two config
 * values. Vercel Web Analytics is always enabled separately.
 */

const GA4_ON = Boolean(site.analytics.ga4);
const CLARITY_ON = Boolean(site.analytics.clarity);
const ANALYTICS_ON = true;

const TOOL_NAMES = ["Vercel Web Analytics", GA4_ON && "Google Analytics", CLARITY_ON && "Microsoft Clarity"].filter(
  Boolean
) as string[];

/** "A and B", or just "A". */
const toolList = new Intl.ListFormat("en-GB", { style: "long", type: "conjunction" }).format(TOOL_NAMES);

export const metadata = meta({
  title: "Privacy",
  description: ANALYTICS_ON
    ? `How Scotland Counted uses ${toolList}, what it collects, and how to have data deleted. Postcode lookups and temporary browser storage explained.`
    : "What this site collects, what it does not, and how to have it deleted. How we protect your details. Postcode lookups and temporary browser storage explained.",
  path: "/privacy",
});

export default function Privacy() {
  return (
    <>
      <Breadcrumbs crumbs={[
          { name: "Home", path: "/" },
          { name: "Privacy", path: "/privacy" },
        ]} />

      <Page>
        <PageHeader
          updated="2026-12-31"
          eyebrow="What happens to your information"
          title="Privacy"
          lede={
            ANALYTICS_ON
              ? `This site is built to need as little from you as possible. We never sell your details. ${toolList} measure which pages get used, and this page says exactly what that means, what else is collected, and how to have it removed.`
              : "This site is built to need as little from you as possible. We never sell your details. This page says exactly what is collected, when, and how to have it removed."
          }
        />

        <InShort expert={false}>
          <p><ExplainText>
            <strong>
              {ANALYTICS_ON
                ? `Vercel Web Analytics counts visits without cookies.${GA4_ON ? " Google Analytics only starts if you accept its cookies." : ""}${CLARITY_ON ? " Microsoft Clarity runs without cookies until you accept its cookies." : ""}`
                : "No visit tools are running."}
            </strong>{" "}
            Your sums and drafts stay on your own device unless you send them.
          </ExplainText></p>
          <p><ExplainText>
            Postcodes go to lookup tools to find your area, MP and MSPs. Your tab holds a
            postcode only until the email tool reads it. Sum tools run inside your browser.
          </ExplainText></p>
          <p><ExplainText>
            We have no login accounts. Signing up for The Count is optional. Sending a question does not add you to the list.
          </ExplainText></p>
        </InShort>

        <ContentFrame as="section" className="pt-16 sm:pt-20">
          <SectionHead eyebrow="The short version" title="What is collected, and when" />

          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            {[
              {
                t: "Asking for advice",
                b: "You can ask for advice without giving your name. Please keep your first message brief and leave out private documents, medical details and account numbers. We need a working email address to reply. Web3Forms receives your message over an encrypted connection and sends your question, type of help, any topics, organisation and deadline you provide and reply address to our inbox. We treat your enquiry in confidence and won’t publish it. Web3Forms may record your IP address and browser details for delivery and spam checks. It stores an encrypted copy of your submission for three years by default. This is separate from the emails in our inbox. We keep a daily count of requests accepted by Web3Forms. The count contains no details of your enquiry." + (GA4_ON ? " If you allow visit counts, we count advice links seen and clicked, form starts, use of the topic picker, errors and successful requests. We don’t send Google Analytics your question, selected topics, email address or reference." : ""),
              },
              {
                t: "Taking up your case",
                b: "We’ll agree what we can do in writing before acting. We need permission covering the organisation, what we may discuss and how long we can act. Some organisations need their own form. You can withdraw permission by replying to us. We keep the correspondence in our private mailbox. We use a separate private register for your reference, deadlines, agreed actions, permissions and results. We use totals to report our work. We won’t use your case in a story without separate permission.",
              },
              {
                t: "Drafting a letter",
                b: "The advice guides prepare your draft on your device. We count starts and copies or downloads in daily totals without sending the text, dates, answers or a personal identifier to the counter. You decide whether to save or send your draft.",
              },
              {
                t: "Using the contact form",
                b: "Your name, email, topic, note and any business or booking details you send go through Web3Forms to our inbox. That lets us write back. Leave out private case notes. We never add you to a mailing list.",
              },
              {
                t: "Entering a postcode",
                b: "Your postcode goes to a public tool to find your council, MP and MSPs. This tab keeps it briefly for the email tool, then clears it. Closing the tab wipes it. We never store postcodes or send emails for you.",
              },
              {
                t: "Using the calculators",
                b: "Sums run on your own device. We count how often people start the benefits and £100 payment checks and reach a result. We count council lookups separately. These daily totals contain no answers, results or personal details. We don’t record sessions in the benefits calculator. Council tax lookups only send the postcode to find your council.",
              },
              {
                t: "Checking bin days",
                b: "We use your postcode, street or address choice to check your council’s public bin calendar. Where a direct check is available, we send the search to your council or its collection service. East Ayrshire and Stirling use ReCollect. Dundee and Fife match postcodes through the One Scotland Gazetteer. We don’t keep your address or postcode. Shared links only include the council or a public street reference. When you open a guide from the results, this tab holds your collection dates briefly so you don’t have to search again.",
              },
              {
                t: "Making a local guide",
                b: "You can download guides without an email address. We count downloads, print requests and shares by guide, council and format. We count how many include a custom logo. Your own images, contact details and QR code stay on your device. If you ask us to find a logo, we use the public website or social profile you give us to fetch the picture. Your browser remembers if you close the email invitation for this visit.",
              },
              {
                t: "The Count and weekly emails",
                b: "When you start the form, hCaptcha checks for automated submissions. Web3Forms sends us your email address, any topics you tick and, on articles, the title and link. Vercel checks for bots and stores a private code made from your address so we can count it once. Only the total is public. We keep requests in our inbox. Registering interest only asks us to let you know if The Count launches. If you sign up after downloading a local guide, you’re asking us to send you a weekly email on your chosen topics when The Count launches. We’ll only use your address for the request you make. We won’t spam you, try to sell you anything or pass your details to others for their own use. You can ask us to remove your address at any time." + (GA4_ON ? " If you allow visit counts, we record where the invitation appears, when you see or open it, what kind of file you download and whether you register. We leave your email address and topic choices out of those reports." : ""),
              },
            ].map((row) => (
              <div
                key={row.t}
                id={row.t === "The Count and weekly emails" ? "the-count-privacy" : undefined}
                className="rounded-[var(--r-m)] border border-[var(--rule)] bg-[var(--surface)] px-6 py-6"
                style={{ boxShadow: "var(--shadow-1)" }}
              >
                <p className="ui text-[17px] font-[600]">{row.t}</p>
                <p className="mt-2.5 text-[16px] leading-[1.6] text-[var(--ink-2)]"><ExplainText>{row.b}</ExplainText></p>
              </div>
            ))}
          </div>
        </ContentFrame>

        {ANALYTICS_ON && (
          <ContentFrame as="section" className="pt-16 sm:pt-20">
            <SectionHead
              eyebrow="Be aware"
              title="How visits are measured"
            />
            <div className="mt-7 grid gap-4 max-w-[1000px]">
              <p className="text-[17px] leading-[1.65] text-[var(--ink-2)] max-w-[68ch]"><ExplainText>
                {toolList} show which pages help most. Vercel Web Analytics does not use cookies. {GA4_ON && "Google Analytics starts after you agree. "}
                {CLARITY_ON && "Microsoft Clarity runs without cookies until then. "}
                {(GA4_ON || CLARITY_ON) && <>Change your pick anytime using{" "}
                <CookieSettingsButton className="cursor-pointer underline decoration-[var(--rule-strong)] underline-offset-4 text-[var(--ink)] hover:text-[var(--action-text)]">
                  Cookie settings
                </CookieSettingsButton>
                .</>}
              </ExplainText></p>

              <div className="rounded-[var(--r-m)] border border-[var(--rule)] bg-[var(--surface)] px-6 py-6">
                <p className="ui text-[15px] font-[600] mb-3"><ExplainText>What they record</ExplainText></p>
                <ul className="grid gap-2.5">
                  {[
                    "Which pages you visit, your rough area, and where you came from.",
                    "Your phone or computer type and screen size.",
                    ...(CLARITY_ON
                      ? [
                          "Clarity logs clicks and scrolls to find bugs. Words you type are hidden.",
                        ]
                      : []),
                  ].map((line) => (
                    <li
                      key={line}
                      className="flex gap-3 text-[16.5px] leading-[1.6] text-[var(--ink-2)]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[9px] h-[7px] w-[7px] shrink-0 rounded-full bg-[var(--warn)]"
                      />
                      {line}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[var(--r-m)] border border-[var(--rule)] bg-[var(--surface-2)] px-6 py-6">
                <p className="ui text-[15px] font-[600] mb-3"><ExplainText>How to turn it off</ExplainText></p>
                <ul className="grid gap-2.5 text-[16.5px] leading-[1.6] text-[var(--ink-2)]">
                  <li>
                    Use tracking protection in your browser or a content blocker to block visit tools.
                  </li>
                  {GA4_ON && (
                    <li>
                      Install Google&apos;s official{" "}
                      <a
                        href="https://tools.google.com/dlpage/gaoptout"
                        rel="noopener noreferrer nofollow"
                        target="_blank"
                      >
                        Analytics opt out add on
                      </a>
                      , which stops it on every site, not just this one.
                    </li>
                  )}
                  <li>
                    Use any content blocker. Nothing on this site breaks when these are
                    blocked — every page, the letter builder and the postcode lookup all work
                    exactly the same.
                  </li>
                </ul>
              </div>

              <p className="text-[15.5px] leading-[1.55] text-[var(--muted)] max-w-[68ch]"><ExplainText>
                Vercel Web Analytics counts visits without identifying you. Nothing is sold.
              </ExplainText></p>
            </div>
          </ContentFrame>
        )}

        <ContentFrame as="section" className="pt-16 sm:pt-20">
          <SectionHead eyebrow="Just as important" title="What is never collected" />
          <ul className="mt-7 grid gap-3 lg:grid-cols-2 max-w-[1000px]">
            {[
              ...(ANALYTICS_ON
                ? [
                    "Private form boxes stay masked in Clarity. Stats leave out postcodes, names, emails, pay and message words.",
                  ]
                : [
                    "No visit stats run. There is no Google Analytics, no pixel and no heatmap.",
                    "No tracking cookies. Your browser remembers your colour scheme and dismissed invitations.",
                  ]),
              "We deal directly with businesses. We never sell your details or use them to target adverts.",
              "No profiling and no automated checks. We never try to guess who you are.",
              "No account, no password and no sign up needed on any page.",
              "Postcodes never go on a server list. Your tab only holds them briefly for the email tool.",
            ].map((item) => (
              <li
                key={item}
                className="flex gap-3 text-[16.5px] leading-[1.6] text-[var(--ink-2)]"
              >
                <span
                  aria-hidden="true"
                  className="mt-[9px] h-[7px] w-[7px] shrink-0 rounded-full bg-[var(--good)]"
                />
                {item}
              </li>
            ))}
          </ul>
        </ContentFrame>

        <ContentFrame as="section" className="pt-16 sm:pt-20">
          <SectionHead eyebrow="Who else is involved" title="The services this site uses" />
          <p className="mt-6 max-w-[62ch] text-[18px] leading-[1.6] text-[var(--ink-2)]"><ExplainText>
            A handful of other companies are involved in making the site work. None of them are
            given anything about you beyond what is needed for the job described.
          </ExplainText></p>

          <div className="mt-8 overflow-x-auto rounded-[var(--r-m)] border border-[var(--rule)]">
            <table className="w-full border-collapse text-[15.5px]">
              <thead>
                <tr>
                  {["Service", "What it does", "What it sees"].map((h) => (
                    <th
                      key={h}
                      className="ui border-b-2 border-[var(--ink)] bg-[var(--surface-2)] px-5 py-3.5 text-left text-[15px] font-[600] text-[var(--muted)]"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["Vercel", "Hosts the site and measures visits without cookies", "Server logs include IP addresses. Visit statistics include page paths, approximate location, device and referral information"],
                  ["hCaptcha", "Checks for automated submissions to The Count", "IP address, browser and device information and how you interact with the check"],
                  ["Web3Forms", "Sends advice enquiries, contact notes and requests for The Count to our inbox", "For advice, your email address, question, type of help and any topics, organisation or deadline you provide. For The Count, your address, topics, request and any article title and link. For the contact form, your name, email address, topic and message"],
                  ...(GA4_ON ? [["Google Analytics", "Measures visits and existing tool actions", "Page paths, device details, approximate location, referral information and limited action events"]] : []),
                  ...(CLARITY_ON ? [["Microsoft Clarity", "Helps find usability problems", "Page interaction and session recordings with private form fields masked"]] : []),
                  ["postcodes.io", "Turns a postcode into a council area", "The postcode you entered"],
                  ["OpenFreeMap", "Draws the street background on the SIMD map, but only after you check a postcode there", "Your IP address and which part of the map you are looking at. Your postcode is not sent to OpenFreeMap"],
                  ["UK Parliament", "Provides the public record of who your MP is", "The constituency found from your postcode. Your postcode is not sent to UK Parliament"],
                  ["Scottish Parliament", "Provides the public record of who your MSPs are", "Usually only an area name. If postcodes.io cannot identify your Scottish Parliament areas, the postcode you entered is sent to the Scottish Parliament postcode finder"],
                  ["YouTube", "Plays the video, but only after you press play", "Nothing until you click. Nothing loads from YouTube on a normal page view"],
                ].map(([a, b, c]) => (
                  <tr key={a} className="transition-colors hover:bg-[var(--surface-2)]">
                    <td className="ui border-b border-[var(--rule)] px-5 py-4 font-[580]">{a}</td>
                    <td className="border-b border-[var(--rule)] px-5 py-4 text-[var(--ink-2)]">
                      {b}
                    </td>
                    <td className="border-b border-[var(--rule)] px-5 py-4 text-[var(--ink-2)]">
                      {c}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ContentFrame>

        <ContentFrame as="section" className="pt-16 sm:pt-20">
          <SectionHead eyebrow="Your rights" title="Asking for your information back, or gone" />
          <div className="mt-6 grid gap-x-14 gap-y-5 lg:grid-cols-2">
            <div className="space-y-4 text-[17px] leading-[1.6] text-[var(--ink-2)]">
              <p><ExplainText>
                Under UK data protection law you can ask what is held about you, ask for it to be
                corrected, and ask for it to be deleted, for example any message you sent through
                the <Link href="/contact">contact page</Link>.
              </ExplainText></p>
              <p><ExplainText>
                You can also use the contact page to ask us to remove your address from The Count.
              </ExplainText></p>
            </div>
            <div className="space-y-4 text-[17px] leading-[1.6] text-[var(--ink-2)]">
              <p><ExplainText>
                Read more about how the site works on the <Link href="/about">about page</Link> and{" "}
                <Link href="/methods">methods page</Link>.
              </ExplainText></p>
              <p><ExplainText>
                If you have concerns about privacy or data rights in the UK you can check guidance
                from the Information Commissioner&apos;s Office at{" "}
                <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer">
                  ico.org.uk
                </a>
                .
              </ExplainText></p>
            </div>
          </div>
        </ContentFrame>

        <ContentFrame as="section" className="mt-16 border-t-2 border-[var(--ink)] pt-8">
          <p className="max-w-[70ch] text-[15.5px] leading-[1.6] text-[var(--ink-2)]"><ExplainText>
            {site.name} is run independently on a non profit basis. Every figure links to
            its official source, and any updates are logged on the{" "}
            <Link href="/corrections">corrections page</Link>.
          </ExplainText></p>
        </ContentFrame>
      </Page>
    </>
  );
}
