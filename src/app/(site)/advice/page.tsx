import Image from "next/image";
import Link from "@/components/IntentLink";
import { Page } from "@/components/Blocks";
import { AdviceTimelineLink } from "@/components/AdvicePromotion";
import SharePage from "@/components/SharePage";
import { ENTITY, JsonLd, meta } from "@/lib/seo";
import { site } from "@/lib/site";
import AdviceForm from "./AdviceForm";

const title = "Free Advice in Scotland | Benefits, Housing, Work and Debt";
const description = "Free, confidential advice in Scotland on benefits, bills, housing, work and family issues. Personal reply within 48 hours and unlimited free follow up by email.";

export const metadata = meta({
  title, description, path: "/advice",
  image: "/images/social/ask-scotland-counted-photo.jpg",
  imageWidth: 1200, imageHeight: 630, imageType: "image/jpeg",
  imageAlt: "Free, confidential advice from Scotland Counted. A personal reply within 48 hours.",
});

const examples = [
  {
    question: "What benefits can I get if I work or care for someone?",
    answer: "Tell us a bit about your work or who you care for. We can help you check what you could claim, from Universal Credit and Carer Support Payment to council tax help and school grants.",
    path: "/where-to-apply-scotland",
    link: "See where to apply",
  },
  {
    question: "I have no money left for food or heat. Where do I go?",
    answer: "We can help you find your local food bank, apply for a Crisis Grant, or get help with your gas and power meter. If you need help today, don’t wait for an email. Follow the link to find local contacts.",
    path: "/struggling-right-now-scotland",
    link: "Get urgent local help now",
  },
  {
    question: "I am behind on rent, council tax or energy bills. Where do I start?",
    answer: "We can help you check the bill is right, spot grants or discounts you missed, and point you to free debt help. If you need to write to your council or supplier, we can help you put it in words.",
    path: "/electricity-cost-calculator-scotland",
    link: "Check your electricity costs",
  },
  {
    question: "My landlord won’t do repairs or wants me out. What can I do?",
    answer: "Tell us if you rent from a private landlord, the council, or a housing body. We will walk you through your rights on repairs, rent rises, or a notice to leave, and where to get fast housing help.",
  },
  {
    question: "Can I get help for a health issue, care costs or getting around?",
    answer: "Ask us about Adult Disability Payment, care for an older relative, a Blue Badge, or help at home. We will help you find the right route. You do not need to share medical details unless you want to.",
    path: "/disability-support-scotland",
    link: "See disability support",
  },
  {
    question: "My pay looks wrong or I might lose my job. What should I check?",
    answer: "We can help you check your hours, pay slips, sick pay, holiday pay, or redundancy terms. If you are being treated badly at work, we can help you plan your next move.",
    path: "/take-home-pay-calculator-scotland",
    link: "Check your take home pay",
  },
  {
    question: "We are splitting up. How do I sort child maintenance and housing?",
    answer: "We can help you take it one step at a time. That covers child maintenance, childcare costs, benefit changes, and keeping a roof over your head.",
  },
  {
    question: "I paid for something and cannot get my money back. Can you help?",
    answer: "Faulty car, botched job, or an order that never turned up? We can help you work out who to contact, what proof to keep, and how to ask for a refund.",
  },
  {
    question: "I think I have been scammed. What do I do now?",
    answer: "If money or bank details are at risk, call your bank straight away on the number on your card. Do not wait for our reply. Once your account is safe, we can help you put a timeline together and chase a complaint.",
  },
  {
    question: "Someone close to me has died. Is there help with funeral costs?",
    answer: "We can help you check Funeral Support Payment and other bereavement help. We can also walk you through what to do about bills and benefits in their name.",
  },
  {
    question: "My grant was turned down. Can I challenge it?",
    answer: "We will look at the grant rules, check the reason they gave, and spot the deadline to ask for a review. If they did not explain why they said no, we can help you write back.",
    wording: "Could you tell me which part of the grant rules I did not meet, what facts you used, and how I ask for a review?",
    path: "/benefit-or-crisis-grant-rejected-scotland",
    link: "Help with a turned down claim",
  },
  {
    question: "The NHS, council or a service has not sorted my complaint. What next?",
    answer: "Tell us who you spoke to and what they said so far. We will show you the next step in the complaints process and help you set out your case clearly.",
    path: "/nhs-patient-rights-scotland",
    link: "Check your NHS rights in Scotland",
  },
];

export default function AdvicePage() {
  return (
    <Page>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": `${site.url}/advice#service`,
        url: `${site.url}/advice`,
        name: "Free advice in Scotland",
        description,
        provider: { "@id": ENTITY.org },
        areaServed: { "@type": "AdministrativeArea", name: "Scotland" },
        availableChannel: { "@type": "ServiceChannel", serviceUrl: `${site.url}/advice#question` },
        offers: { "@type": "Offer", price: 0, priceCurrency: "GBP" },
      }} />
      <section className="mt-5 grid overflow-hidden rounded-[24px] bg-[#082459] text-white sm:mt-7 md:grid-cols-[1.12fr_1fr]">
        <div className="flex flex-col items-start justify-center px-6 py-8 sm:p-9 xl:px-12 xl:py-10">
          <p className="ui flex items-center gap-2 text-[16px] font-semibold text-[#ffdb87]">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <rect x="4" y="10" width="16" height="12" rx="3" /><path d="M7 10V7a5 5 0 0 1 10 0v3M12 15v3" />
            </svg>
            Free and confidential by email
          </p>
          <h1 className="display mt-4 text-[clamp(40px,10.7vw,60px)] md:text-[clamp(44px,5.6vw,72px)]">
            Free advice{" "}<span className="serif-accent block text-[#ffdb87]">in Scotland</span>
          </h1>
          <p className="mt-5 max-w-[39ch] text-[clamp(18px,1.7vw,21px)] leading-[1.48]">
            Stuck with benefits, bills, housing, work or family? Tell us what is going on. We give you clear, tailored advice and stick with you until it is sorted.
          </p>
          <div className="ui mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href="#question" className="btn bg-[#ffda80] text-[#061d46] hover:bg-[#ffe6ac]">Ask for free advice <span aria-hidden="true">↓</span></a>
            <a href="#examples" className="inline-flex min-h-11 items-center text-[16px] font-semibold underline underline-offset-4">What can I ask?</a>
          </div>
          <p className="ui mt-4 max-w-[44ch] text-[16px] leading-relaxed text-[#e1ecff]">
            We reply to everyone <strong className="text-white">within 48 hours</strong>, and often much sooner.
          </p>
        </div>
        <div className="relative aspect-[1.32] md:aspect-auto">
          <Image src="/images/brand/advice-letter-photo.webp" alt="A woman reading a letter by a window overlooking sandstone tenements" fill preload sizes="(min-width: 1200px) 540px, (min-width: 768px) 47vw, 100vw" className="object-cover object-top md:object-[60%_20%]" />
        </div>
      </section>

      <div className="ui flex flex-wrap items-center justify-center gap-x-3 gap-y-1 border-b border-[var(--rule-strong)] py-5 text-[16px]">
        <span>Need food, heat or a safe place to stay today?</span>
        <Link className="font-semibold text-[var(--action-text)] underline underline-offset-4" href="/struggling-right-now-scotland">Get urgent local help now →</Link>
      </div>

      <div className="grid items-start gap-9 py-8 sm:py-12 lg:grid-cols-[1.35fr_1fr] lg:gap-14 xl:gap-16">
        <AdviceForm />
        <section className="lg:pt-4">
          <h2 className="h2 text-[clamp(30px,3vw,40px)]">Real advice, <span className="serif-accent text-[var(--action-text)]">for as long as it takes</span></h2>
          <ol className="mt-7">
            {[
              ["A real reply within 48 hours", "Often much sooner. We do not send copy and paste FAQ answers. We look at what you have tried and build a clear plan around your case."],
              ["Practical help with the next move", "Say the council turns down your rent help. We look at why they said no, check your options, and help you write back."],
              ["We stick with you until it is sorted", "If they ask for more proof or knock you back again, just reply to our email. No new forms. Even months later, we pick up right where we left off."],
            ].map(([heading, body], i) => (
              <li key={heading} className="relative flex gap-4 pb-6 last:pb-0 after:absolute after:top-10 after:bottom-0 after:left-[19px] after:w-px after:bg-[var(--rule-strong)] last:after:hidden">
                <span aria-hidden="true" className="ui grid size-10 shrink-0 place-items-center rounded-full bg-[var(--action-tint)] text-[18px] font-semibold text-[var(--action-text)]">{i + 1}</span>
                <div className="pt-1.5">
                  <h3 className="h3 text-[20px]">{heading}</h3>
                  <p className="mt-2 text-[17px] leading-[1.55] text-[var(--ink-2)]">{body}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-7 border-t border-[var(--rule-strong)] pt-6">
            <h3 className="h3 text-[21px]">No limits. No fees, ever.</h3>
            <p className="mt-2 text-[17px] leading-relaxed">We run this to support the good people of Scotland. No proof of income, no referral, and no catch. Everyone should be able to get solid, honest help, no matter what is in their bank account.</p>
          </div>
          <div className="mt-6 rounded-2xl bg-[var(--action-tint)] p-5">
            <h3 className="h3 flex items-center gap-2 text-[19px]">
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M12 2 3 6v5c0 5 4 9 9 11 5-2 9-6 9-11V6zM8 12l3 3 5-6" /></svg>
              We take your privacy very seriously
            </h3>
            <p className="mt-2 text-[16px] leading-relaxed">Whether you give your name or stay anonymous is completely up to you. We do not check who you are, and we have no wish to. We can often give you the exact same quality of help without knowing your name. Your message stays private and is never published.</p>
          </div>
        </section>
      </div>

      <section id="examples" className="scroll-mt-4 border-t border-[var(--rule-strong)] py-10 sm:py-14">
        <h2 className="h2 text-[clamp(32px,3.4vw,44px)]">What can you <span className="serif-accent text-[var(--action-text)]">ask us about?</span></h2>
        <p className="mt-3 text-[18px] leading-relaxed">Here are some of the most common things people ask. If your problem is not on this list, ask us anyway.</p>
        <div className="mt-7 grid items-start md:grid-cols-2 md:gap-x-12">
          {[examples.slice(0, 6), examples.slice(6)].map(group => (
            <div key={group[0].question} className="divide-y divide-[var(--rule-strong)] border-t border-[var(--rule-strong)] md:border-b">
              {group.map(item => (
                <details key={item.question} className="group">
                  <summary className="ui flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[17px] font-semibold leading-snug hover:text-[var(--action-text)] [&::-webkit-details-marker]:hidden">
                    {item.question}
                    <svg viewBox="0 0 24 24" width="24" height="24" className="shrink-0 text-[var(--action-text)]" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M4 12h16" /><path className="group-open:hidden" d="M12 4v16" />
                    </svg>
                  </summary>
                  <div className="space-y-4 pb-6 text-[17px] leading-relaxed text-[var(--ink-2)]">
                    <p>{item.answer}</p>
                    {item.wording && (
                      <div className="rounded-r-xl border-l-4 border-[var(--action)] bg-[var(--action-tint)] p-5 text-[var(--ink)]">
                        <p className="ui mb-2 text-[15px] font-semibold text-[var(--action-text)]">A line you can use in your email</p>
                        <blockquote>“{item.wording}”</blockquote>
                      </div>
                    )}
                    {item.path && <Link href={item.path} className="block font-semibold text-[var(--action-text)] underline underline-offset-4">{item.link} →</Link>}
                  </div>
                </details>
              ))}
            </div>
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <a href="#question" className="btn btn-primary">Ask your own question ↑</a>
        </div>
      </section>

      <section id="how-we-help" className="mb-8 grid scroll-mt-4 gap-y-6 border-t border-[var(--rule-strong)] pt-9 text-[16px] leading-relaxed lg:grid-cols-[1.2fr_1fr] lg:gap-x-12 lg:gap-y-3">
        <div className="grid content-start gap-y-3 lg:row-span-4 lg:grid-rows-subgrid">
          <h2 className="h3 text-[23px]">Who answers your question?</h2>
          <p>
            We work in a similar way to Citizens Advice, giving free, private help with everyday problems. Scotland Counted is fully separate from Citizens Advice Scotland and its local offices.
          </p>
          <p>
            A lay adviser reads your message and replies in plain English. We explain your options, point you to the right rules, and help you write a reply or complaint when you need one.
          </p>
          <p>
            If you need a solicitor or a regulated debt adviser, we will tell you where to find one. We help you get ready and know what to ask, but we do not pick debt plans or speak for you in court or at a tribunal.
          </p>
        </div>
        <div className="grid content-start gap-y-3 lg:row-span-4 lg:grid-rows-subgrid">
          <h2 className="h3 text-[23px]">What if it is a legal or debt issue?</h2>
          <p>
            We provide free plain-English information, practical signposting and help writing clear letters or complaints. We do not give regulated legal, financial or debt advice.
          </p>
          <p>
            If your case needs a solicitor or regulated debt adviser, we will point you straight to free qualified services such as Citizens Advice Scotland, Shelter Scotland or MoneyHelper.
          </p>
          <p>
            We treat your message in strict confidence, though writing to our volunteer lay adviser does not make a solicitor act for you.
          </p>
        </div>
      </section>
      <aside className="rounded-[var(--r-m)] border border-[var(--rule)] bg-[var(--surface)] px-5 py-8 text-center sm:p-9">
        <div className="mx-auto max-w-[68ch]">
          <h2 className="h3 text-[24px]">Know someone who needs a hand?</h2>
          <p className="mt-3 text-balance text-[17px] leading-relaxed">Someone on your feed might be stuck right now and too proud to ask. Share this free service on your timeline or in a local group. Your own message and email always stay private.</p>
        </div>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          <AdviceTimelineLink />
          <SharePage className="justify-center" hideFacebook title={title} text="Scotland Counted gives free, confidential advice on benefits, bills, housing, work and family issues. Personal reply within 48 hours and free follow up for as long as you need." path="/advice" label="More ways to share" />
        </div>
      </aside>
    </Page>
  );
}
