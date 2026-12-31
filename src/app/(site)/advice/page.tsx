import { ExplainText } from "@/components/ExplainServer";
import ReviewStamp from "@/components/ReviewStamp";
import Directory from "./Directory";
import FaqList from "@/components/FaqList";
import FaqRow from "@/components/FaqRow";
import Image from "next/image";
import Link from "@/components/IntentLink";
import { Page } from "@/components/Blocks";
import { AdviceTimelineLink } from "@/components/AdvicePromotion";
import SharePage from "@/components/SharePage";
import { ENTITY, JsonLd, meta } from "@/lib/seo";
import { site } from "@/lib/site";
import AdviceForm from "./AdviceForm";

const title = "Free advice in Scotland | Benefits, housing and complaints";
const description = "Get free advice in Scotland. Challenge a benefit decision, complain about your council or landlord, or ask us to take up a case for you. We reply within 48 hours.";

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
    answer: "Ask us about Adult Disability Payment, care for an older relative, a Blue Badge, or help at home. We will help you find the right route. Please leave medical details out of your first message.",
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
      <section className="mt-5 grid overflow-hidden rounded-[24px] bg-[var(--advice-navy)] text-white [&_button.gl]:border-[#98caff] sm:mt-7 md:grid-cols-[1.12fr_1fr]">
        <div className="flex flex-col items-start justify-center px-6 py-8 sm:p-9 xl:px-12 xl:py-10">
          <p className="ui flex items-center gap-2 text-[16px] font-semibold text-[var(--advice-gold)]"><ExplainText>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <rect x="4" y="10" width="16" height="12" rx="3" /><path d="M7 10V7a5 5 0 0 1 10 0v3M12 15v3" />
            </svg>
            Free and confidential by email
          </ExplainText></p>
          <h1 className="display mt-4 text-[clamp(40px,10.7vw,60px)] md:text-[clamp(44px,5.6vw,72px)]">
            Free advice{" "}<span className="serif-accent block text-[var(--advice-gold)]">in Scotland</span>
          </h1>
          <ReviewStamp dark updated="2026-12-31" />
          <p className="mt-5 max-w-[39ch] text-[clamp(18px,1.7vw,21px)] leading-[1.48]"><ExplainText>
            If your council has turned you down, your landlord won’t do repairs or your pay looks wrong, tell us what’s happened. We can help you write back and, in some cases, take it up for you.
          </ExplainText></p>
          <div className="ui mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href="#question" className="btn bg-[var(--advice-gold)] text-[#061d46] hover:bg-[#ffe6ac]">Ask for free advice <span aria-hidden="true">↓</span></a>
            <a href="#guides" className="inline-flex min-h-11 items-center text-[16px] font-semibold underline underline-offset-4">Find a guide or write a letter ↓</a>
          </div>
          <p className="ui mt-4 max-w-[44ch] text-[16px] leading-relaxed text-[#e1ecff]"><ExplainText>
            We reply to everyone <strong className="text-white">within 48 hours</strong>, and often much sooner.
          </ExplainText></p>
        </div>
        <div className="relative aspect-[1.32] md:aspect-auto">
          <Image src="/images/brand/advice-letter-photo.webp" alt="A woman reading a letter by a window overlooking sandstone tenements" fill preload sizes="(min-width: 1200px) 540px, (min-width: 768px) 47vw, 100vw" className="object-cover object-top md:object-[60%_20%]" />
        </div>
      </section>

      <div className="ui flex flex-wrap items-center justify-center gap-x-3 gap-y-1 border-b border-[var(--rule-strong)] py-5 text-[16px]">
        <span>Need food, heat or a safe place to stay today?</span>
        <Link className="cta-link" href="/struggling-right-now-scotland">Get urgent local help now →</Link>
      </div>

      <div className="grid items-start gap-9 py-8 sm:py-12 lg:grid-cols-[1.35fr_1fr] lg:gap-14 xl:gap-16">
        <AdviceForm />
        <section className="lg:pt-4">
          <h2 className="h2 text-[clamp(30px,3vw,40px)]">How can <span className="serif-accent text-[var(--action-text)]">we help?</span></h2>
          <ol className="mt-7">
            {[
              ["Advice by email", "You can leave your name out. We’ll check the rules, explain your options and help you write a reply. If you get another letter, just reply to our email."],
              ["Taking up your case", "If we can take it on, we’ll agree what you want us to do, get your permission and contact the organisation. We can ask for reasons, challenge a decision and chase a reply."],
              ["Help with a hearing", "We can help organise your evidence and prepare what to say. We consider requests for lay representation individually, where the rules allow. Keep your hearing date unless the court or tribunal tells you otherwise."],
            ].map(([heading, body], i) => (
              <li key={heading} className="relative flex gap-4 pb-6 last:pb-0 after:absolute after:top-10 after:bottom-0 after:left-[19px] after:w-px after:bg-[var(--rule-strong)] last:after:hidden">
                <span aria-hidden="true" className="ui grid size-10 shrink-0 place-items-center rounded-full bg-[var(--action-tint)] text-[18px] font-semibold text-[var(--action-text)]">{i + 1}</span>
                <div className="pt-1.5">
                  <h3 className="h3 text-[20px]">{heading}</h3>
                  <p className="mt-2 text-[17px] leading-[1.55] text-[var(--ink-2)]"><ExplainText>{body}</ExplainText></p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-7 border-t border-[var(--rule-strong)] pt-6">
            <h3 className="h3 text-[21px]">There’s no charge.</h3>
            <p className="mt-2 text-[17px] leading-relaxed"><ExplainText>We run this to support the good people of Scotland. No proof of income, no referral, and no catch. Everyone should be able to get solid, honest help, no matter what is in their bank account.</ExplainText></p>
          </div>
          <div className="mt-6 rounded-2xl bg-[var(--action-tint)] p-5">
            <h3 className="h3 flex items-center gap-2 text-[19px]">
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M12 2 3 6v5c0 5 4 9 9 11 5-2 9-6 9-11V6zM8 12l3 3 5-6" /></svg>
              We take your privacy very seriously
            </h3>
            <p className="mt-2 text-[16px] leading-relaxed"><ExplainText>You don’t need to give your name for advice. To act for you we’ll need to establish who you are and what we have permission to share. We’ll explain this privately before you decide. We won’t publish your enquiry.</ExplainText></p>
          </div>
        </section>
      </div>

      <Directory />

      <section id="examples" className="scroll-mt-24 border-t border-[var(--rule-strong)] py-8">
        <FaqList
          id="advice-questions"
          title="What can you ask us about?"
          intro="Here are some of the most common things people ask. If your problem is not on this list, ask us anyway."
        >
          {examples.map(item => (
            <FaqRow key={item.question} question={item.question}>
              <div className="space-y-3">
                <p><ExplainText>{item.answer}</ExplainText></p>
                {item.wording && (
                  <div className="rounded-r-xl border-l-4 border-[var(--action)] bg-[var(--action-tint)] p-5 text-[var(--ink)]">
                    <p className="ui mb-2 text-[15px] font-semibold text-[var(--action-text)]"><ExplainText>A line you can use in your email</ExplainText></p>
                    <blockquote><ExplainText>“{item.wording}”</ExplainText></blockquote>
                  </div>
                )}
                {item.path && <Link href={item.path} className="cta-link">{item.link} →</Link>}
              </div>
            </FaqRow>
          ))}
        </FaqList>
        <div className="mt-8 flex justify-center">
          <a href="#question" className="btn btn-primary">Ask your own question ↑</a>
        </div>
      </section>

      <section id="how-we-help" className="mb-8 grid scroll-mt-4 gap-y-6 border-t border-[var(--rule-strong)] pt-9 text-[16px] leading-relaxed lg:grid-cols-[1.2fr_1fr] lg:gap-x-12 lg:gap-y-3">
        <div className="grid content-start gap-y-3 lg:row-span-4 lg:grid-rows-subgrid">
          <h2 className="h3 text-[23px]">Who answers your question?</h2>
          <p><ExplainText>
            We’re Scotland Counted. We’re independent of the council, the NHS, Citizens Advice Scotland and the organisations you’re dealing with.
          </ExplainText></p>
          <p><ExplainText>
            A lay adviser reads your message and replies in plain English. We explain your options, point you to the right rules, and help you write a reply or complaint when you need one.
          </ExplainText></p>
          <p><ExplainText>
            If you need a solicitor or a regulated debt adviser, we will tell you where to find one. We don’t choose debt plans. Only rely on us to attend a hearing once we’ve confirmed that specific arrangement in writing.
          </ExplainText></p>
        </div>
        <div className="grid content-start gap-y-3 lg:row-span-4 lg:grid-rows-subgrid">
          <h2 className="h3 text-[23px]">What if it is a legal or debt issue?</h2>
          <p><ExplainText>
            We can check a letter with you. We can help you write back or make a complaint. We don’t give regulated legal, financial or debt advice.
          </ExplainText></p>
          <p><ExplainText>
            If your case needs a solicitor or regulated debt adviser, we will point you straight to free qualified services such as Citizens Advice Scotland, Shelter Scotland or MoneyHelper.
          </ExplainText></p>
          <p><ExplainText>
            We keep your message private. If you need a solicitor to act for you, you’ll need to arrange that with them.
          </ExplainText></p>
        </div>
      </section>
      <aside className="rounded-[var(--r-m)] border border-[var(--rule)] bg-[var(--surface)] px-5 py-8 text-center sm:p-9">
        <div className="mx-auto max-w-[68ch]">
          <h2 className="h3 text-[24px]">Know someone who needs a hand?</h2>
          <p className="mt-3 text-balance text-[17px] leading-relaxed"><ExplainText>Someone on your feed might be stuck right now and too proud to ask. Share this free service on your timeline or in a local group. Your own message and email always stay private.</ExplainText></p>
        </div>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          <AdviceTimelineLink />
          <SharePage className="justify-center" hideFacebook title={title} text="Scotland Counted gives free, confidential advice on benefits, bills, housing, work and family issues. Personal reply within 48 hours and free follow up for as long as you need." path="/advice" label="More ways to share" />
        </div>
      </aside>
    </Page>
  );
}
