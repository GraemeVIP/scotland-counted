"use client";

import { Suspense, useState } from "react";
import Link from "@/components/IntentLink";
import BookingTerm from "./BookingTerm";
import LeadCalculator from "./LeadCalculator";
import ContactForm from "../contact/ContactForm";
import s from "./advertise.module.css";

type Enquiry = "advert" | "custom" | "sponsor";
const amount = (value: number) => `£${value.toLocaleString("en-GB")}`;

type Area = { slug: string; name: string; href: string };

function offers(selected: Area[], example?: string) {
  const region = new Intl.ListFormat("en-GB").format(selected.map(a => a.name));
  const localExamples = [
    { id: "heating", ad: `Get a fixed price for a replacement boiler from a team covering ${region}.` },
    { id: "property", ad: `Thinking of selling in ${region}? Find out what your home could be worth.` },
    { id: "plumber", ad: `Leaking pipe or a toilet that won’t flush? Call a local plumber covering ${region} and check the callout price before we visit.` },
    { id: "electrician", ad: `Power keeps tripping? Book a fault check with an electrician covering ${region}.` },
    { id: "roof", ad: `Spotted a leak? Arrange a roof inspection and a written repair quote in ${region}.` },
    { id: "appliance", ad: `Washing machine stopped mid cycle? Check repair prices and appointment times in ${region}.` },
    { id: "garage", ad: `MOT coming up? Check available dates for a test or service in ${region}.` },
    { id: "solar", ad: `Is your roof a good fit for solar? Ask for a local survey and a quote for panels and battery storage in ${region}.` },
    { id: "newhomes", ad: `Looking for a new home in ${region}? See available plots, prices and viewing times.` },
    { id: "furniture", ad: `Furnishing a new home in ${region}? See our latest sofas and book a showroom visit.` },
    { id: "windows", ad: `Replacing your windows in ${region}? Ask us for a quote for your home.` },
    { id: "storage", ad: `Need more space in ${region}? See our storage sizes and prices.` },
    { id: "insulation", ad: `Looking to insulate your home in ${region}? Ask about our loft and wall insulation.` },
  ];
  const sample = localExamples.find(item => item.id === example);
  return [
    {
      id: "local", label: "Up to 3 council areas", rate: 75,
      pages: selected.flatMap(a => [[`Council tax bands in ${a.name}`, a.href], [`${a.name} area guide`, `/areas/${a.slug}`]]),
      ad: sample?.ad ?? `Moving home in ${region}? Get one fixed price for packing, removals and storage.`,
    },
    {
      id: "homepage", label: "Homepage", rate: 75,
      pages: [["Scotland Counted homepage", "/"]],
      ad: example === "windows" ? "See your home with new windows and doors. Book a free design visit anywhere in Scotland."
        : example === "furniture" ? "Furnishing your new home? Find your nearest showroom and book a design appointment."
        : "Leaking pipe? No hot water? Check the callout cost and book a local plumber today.",
    },
    {
      id: "property", label: "Property and council tax", rate: 100,
      pages: [["Check your council tax band", "/check-council-tax-band"], ["Council tax bands in Scotland", "/council-tax-bands-scotland"], ["Property tax calculator", "/lbtt-calculator-scotland"]],
      ad: example === "moving" ? "Got a moving date? Get a fixed price for packing, removals and storage across Scotland."
        : example === "property" ? "Thinking about selling? Book a valuation with your local estate agent."
        : "Buying a home in Scotland? Get a fixed quote for your solicitor’s fees before you make an offer.",
    },
    {
      id: "energy", label: "Heating and boilers", rate: 150,
      pages: [["Winter fuel payment", "/winter-fuel-payment-scotland"], ["Winter heating payment", "/winter-heating-payment"], ["Warm Home Discount", "/warm-home-discount-scotland"]],
      ad: example === "plumber" ? "No hot water? Check the callout price and book a local heating engineer." : "Boiler breaking down again? Get a repair quote and see what a replacement would cost.",
    },
    {
      id: "solar", label: "Solar and electricity", rate: 150,
      pages: [["Electricity cost calculator", "/electricity-cost-calculator-scotland"], ["Energy price cap", "/energy-price-cap-scotland"], ["£100 energy payment", "/100-energy-payment-scotland"]],
      ad: "Would solar panels pay for themselves on your roof? See the cost and likely savings with and without a battery.",
    },
  ];
}

export default function Placement({ areas, initialArea, initialTopic, example }: {
  areas: Area[]; initialArea?: string; initialTopic?: string; example?: string;
}) {
  const [selected, setSelected] = useState(() => {
    const slugs = new Set(typeof initialArea === "string" ? initialArea.split(",") : []);
    const matches = areas.filter(a => slugs.has(a.slug)).slice(0, 3);
    return matches.length ? matches : [areas.find(a => a.slug === "fife")!];
  });
  const [topic, setTopic] = useState(initialTopic ?? (initialArea ? "local" : "energy"));
  const [business, setBusiness] = useState("");
  const [months, setMonths] = useState<6 | 12>(6);
  const [enquiry, setEnquiry] = useState<Enquiry>("advert");
  const options = offers(selected, example);
  const current = options.find(o => o.id === topic) ?? options[0];
  const local = current.id === "local";
  const label = local ? new Intl.ListFormat("en-GB").format(selected.map(a => a.name)) : current.label;
  const placement = local ? selected.map(a => a.slug).join(",") : current.id;
  const selection = `${label} · ${months} months · ${amount(current.rate * months)} upfront`;
  const term = { months, setMonths };
  const request = {
    advert: {
      title: "Advertising",
      selection,
      hint: "Tell us what you do, where you work and when you’d like to start.",
    },
    custom: {
      title: "Tailored quote",
      selection: `${months} months · Price by agreement`,
      hint: "Tell us which pages, towns or subjects interest you. If you have a budget in mind, let us know and we’ll suggest a mix of pages.",
    },
    sponsor: {
      title: "Sponsorship",
      selection: `${months} months · Advertising included · Price by agreement`,
      hint: "Tell us about your business, what you’d like to contribute and where you’d like your adverts to appear.",
    },
  }[enquiry];

  return (
    <>
      <section id="placements" className={s.placements}>
        <p className={s.eyebrow}>Exclusive advertising</p>
        <h2>Where would you like to be seen?</h2>
        <p className={s.lead}>You can advertise anywhere on Scotland Counted, including the homepage. Choose one of these five packages or ask us to put one together for you. You’ll be the only advertiser on each page you book.</p>
        <p className={s.terms}>Choose 6 or 12 months. You pay the full amount upfront. As readership grows, prices will rise for new bookings and renewals. Your price stays fixed for the whole period you’ve paid for.</p>
        <div className={s.shortcuts}>
          <a href="#enquire" onClick={() => setEnquiry("custom")}>Get a tailored quote ↓</a>
          <a href="#calculator">Calculate leads ↓</a>
          <a href="#guarantee">Our refund guarantee ↓</a>
          <a href="#sponsor">Sponsor Scotland Counted ↓</a>
        </div>
        <div className={s.grid}>
          <div className={s.choices}>
            <BookingTerm {...term} label="Choose a booking period" />
            <fieldset>
              <legend className={s.totalLabel}>Full price for {months} months, paid upfront</legend>
              {options.map(o => (
                <label key={o.id} className={s.choice}>
                  <input type="radio" name="placement" checked={o.id === current.id} onChange={() => { setTopic(o.id); setEnquiry("advert"); }} />
                  <span>{o.label}</span><span><b>{amount(o.rate * months)}</b></span>
                </label>
              ))}
            </fieldset>
            {local && (
              <fieldset className={s.areas}>
                <legend>Choose up to 3 areas for the same price</legend>
                {selected.map((area, i) => (
                  <div key={area.slug}>
                    <select aria-label={`Council area ${i + 1}`} value={area.slug} onChange={event => {
                      const next = areas.find(a => a.slug === event.target.value);
                      if (next) setSelected(selected.map((a, j) => i === j ? next : a));
                    }}>
                      {areas.filter(a => a === area || !selected.includes(a)).map(a => <option key={a.slug} value={a.slug}>{a.name}</option>)}
                    </select>
                    {selected.length > 1 && <button type="button" aria-label={`Remove ${area.name}`} onClick={() => setSelected(selected.filter(a => a !== area))}>Remove</button>}
                  </div>
                ))}
                {selected.length < 3 && (
                  <select aria-label="Add another council area" value="" onChange={event => {
                    const next = areas.find(a => a.slug === event.target.value);
                    if (next) setSelected([...selected, next]);
                  }}>
                    <option value="" disabled>+ Add another area</option>
                    {areas.filter(a => !selected.includes(a)).map(a => <option key={a.slug} value={a.slug}>{a.name}</option>)}
                  </select>
                )}
              </fieldset>
            )}
            <label className={s.field}>Your business name <span>(optional)</span>
              <input value={business} maxLength={100} onChange={event => setBusiness(event.target.value)} placeholder="Your business name" autoComplete="organization" />
            </label>
            <p className={s.note}>Only want one guide? Or the homepage and all three Ayrshire areas? <a href="#enquire" onClick={() => setEnquiry("custom")}>Ask for a tailored quote</a> for any mix of pages.</p>
          </div>
          <div className={s.preview} aria-live="polite">
            <p className={s.eyebrow}>Your booking</p>
            <h3>{business.trim() || label}</h3>
            <p>{current.id === "homepage" ? "Your advert goes just below the introduction on our homepage." : "Your advert goes just below the main answer or calculator result on each of these pages."}</p>
            <ul>{current.pages.map(([title, url]) => <li key={url}><Link href={url} target="_blank" rel="noopener">{title} <span aria-hidden="true">↗</span></Link></li>)}</ul>
            <div className={s.idea}>
              <strong>One idea for your advert</strong>
              <p>{current.ad}</p>
              <p className={s.note}>We’ll write and design it for you. You can <a href="#examples">see three examples above</a>.</p>
            </div>
          </div>
        </div>
        <div className={s.quote}>
          <div aria-live="polite"><strong>{selection}</strong><p>Equivalent to {amount(current.rate)} a month. One payment covers the full booking.</p></div>
          <a href="#enquire" className={s.cta} onClick={() => setEnquiry("advert")}>Check availability <span aria-hidden="true">↓</span></a>
        </div>
      </section>

      <section id="guarantee" className={s.guarantee} aria-labelledby="guarantee-title">
        <div>
          <p className={s.eyebrow}>Our guarantee</p>
          <h2 id="guarantee-title">No clicks? That month is free.</h2>
          <p>If nobody clicks your advert in any month of your booking, we’ll refund that month’s fee in full. It applies every month, whether you book for 6 or 12 months.</p>
          <p className={s.refund} aria-live="polite">On your selected package, that’s <strong>{amount(current.rate)} back</strong> for each month without a click.</p>
        </div>
        <div>
          <h3>See exactly what you’re paying for.</h3>
          <p>Every month we’ll email you a report showing how many people clicked your advert, which pages sent them to you and where they came from. We’ll include the area and how they found us, such as a Google search or a Facebook post, where we can tell.</p>
          <p>You’ll also get read only access to your advert’s figures. You can check them yourself at any time, without waiting for the next report.</p>
        </div>
      </section>

      <LeadCalculator {...term} placement={placement} label={label} price={current.rate} onEnquire={() => setEnquiry("advert")} />

      <section id="sponsor" className={s.sponsor} aria-labelledby="sponsor-title">
        <div>
          <p className={s.eyebrow}>Sponsor Scotland Counted</p>
          <h2 id="sponsor-title">Help keep it free <em>for everyone.</em></h2>
          <p>When someone needs to check a heating payment or work out what’s left of their wages, the last thing they need is another bill.</p>
          <p>We run Scotland Counted entirely on a non profit basis for the people of Scotland. Every penny from advertising and sponsorship goes back into keeping the site online, checking the figures and building free tools.</p>
        </div>
        <div>
          <h3>What your business gets</h3>
          <ul>
            <li>A public thank you on our <Link href="/about#governance">About page</Link> naming your business as a sponsor.</li>
            <li>Advertising included on pages we agree with you, from a local guide to the homepage.</li>
            <li>A monthly report, access to your own figures and the same refund guarantee on your advertising.</li>
          </ul>
          <p>Tell us what you have in mind. We’ll agree the price and pages with you before you pay in full for 6 or 12 months.</p>
          <a href="#enquire" className={s.cta} onClick={() => setEnquiry("sponsor")}>Enquire about sponsorship <span aria-hidden="true">↓</span></a>
        </div>
      </section>

      <section className={s.enquiry}>
        <div>
          <p className={s.eyebrow}>Advertising and sponsorship</p>
          <h2>Lock in today’s price.</h2>
          <p>Prices go up as our audience grows. Book for 12 months and you keep today’s rate for the full year, even if our readership doubles.</p>
          <h3>What happens next?</h3>
          <ol>
            <li>We’ll show you how many visits your chosen pages get and confirm the dates and full price.</li>
            <li>You pay for the full 6 or 12 months upfront. We’ll design the advert and show you how it looks on a phone and computer. Nothing goes live until you’re happy with it.</li>
            <li>You can check your figures from day one. We’ll email you a report every month and refund that month’s fee if nobody clicked.</li>
          </ol>
          <p className={s.note}>We keep readers’ details private and make our own decisions about what we investigate and publish.</p>
        </div>
        <div className={s.form} id="enquire">
          <label className={s.field}>What are you interested in?
            <select value={enquiry} onChange={event => setEnquiry(event.target.value as Enquiry)}>
              <option value="advert">A listed advertising package</option>
              <option value="custom">A tailored quote</option>
              <option value="sponsor">Sponsoring Scotland Counted</option>
            </select>
          </label>
          <BookingTerm {...term} label="Enquiry booking period" />
          <Suspense fallback={<p>Loading enquiry form…</p>}>
            <ContactForm advertising={{ ...request, business, setBusiness, kind: enquiry, months, listed: enquiry === "advert" }} />
          </Suspense>
        </div>
      </section>
    </>
  );
}
