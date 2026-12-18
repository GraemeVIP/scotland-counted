"use client";

import { useState } from "react";
import BookingTerm, { type TermProps } from "./BookingTerm";
import { leadEstimate, monthlyViews } from "./leadEstimate";
import s from "./advertise.module.css";

const pounds = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 2, minimumFractionDigits: 0 });
const number = new Intl.NumberFormat("en-GB", { maximumFractionDigits: 2 });
function count(n: number) {
  return n > 0 && n < 0.01 ? "Under 0.01" : number.format(n);
}

const fields = [
  { id: "views", label: "Monthly page views", max: 10000000, unit: "views" },
  { id: "click", label: "Readers who click your advert", max: 100, unit: "%" },
  { id: "enquire", label: "Clicks that lead to an enquiry", max: 100, unit: "%" },
  { id: "win", label: "Enquiries you turn into sales", max: 100, unit: "%" },
  { id: "profit", label: "Profit per sale before advertising", max: 10000000, unit: "£" },
] as const;

export default function LeadCalculator({ placement, label, price, months, setMonths, onEnquire }: TermProps & {
  placement: string; label: string; price: number; onEnquire: () => void;
}) {
  const projected = monthlyViews(placement);
  const defaults = { views: String(projected), click: "1", enquire: "5", win: "25", profit: "500" };
  const [values, setValues] = useState(defaults);
  const [previousPlacement, setPreviousPlacement] = useState(placement);
  if (previousPlacement !== placement) {
    setPreviousPlacement(placement);
    setValues({ ...values, views: defaults.views });
  }
  const invalid = fields.find(({ id, max }) => {
    const n = Number(values[id]);
    return values[id] === "" || !Number.isFinite(n) || n < 0 || n > max || (id === "views" && !Number.isInteger(n));
  });
  const result = invalid ? null : leadEstimate(
    Number(values.views), Number(values.click), Number(values.enquire),
    Number(values.win), Number(values.profit), price, months,
  );

  return (
    <section className={s.calculator} id="calculator" aria-labelledby="lead-title">
      <p className={s.eyebrow}>Conversion calculator</p>
      <h2 id="lead-title">What could a lead be worth to you?</h2>
      <p className={s.lead}>Say you make £500 on a job and win one in four quotes. Each enquiry is worth £125 to you on average. Put your own figures in and see how many enquiries the advert could bring in.</p>

      <div className={s.model}>
        <div className={s.assumptions}>
          <h3>{label}</h3>
          <p>{projected > 0
            ? "We’ve put in an estimate for the pages you’ve chosen. Try your own figures to see how many jobs you’d need to cover the advert."
            : "Try a monthly page view figure below, or ask us about the best pages to reach customers in your area."}</p>
          {fields.map(({ id, label: title, max, unit }) => (
            <label className={s.assumption} key={id}>
              <span>{title}</span>
              <span>
                {unit === "£" && <span aria-hidden="true">£</span>}
                <input type="number" inputMode={id === "views" ? "numeric" : "decimal"}
                  aria-label={title + (unit === "%" ? " (%)" : unit === "£" ? " (£)" : "")}
                  min={0} max={max} step={id === "views" ? 1 : "any"} required
                  value={values[id]} aria-invalid={invalid?.id === id}
                  onChange={event => setValues({ ...values, [id]: event.target.value })} />
                {unit === "%" && <span aria-hidden="true">%</span>}
              </span>
            </label>
          ))}
          <button type="button" className={s.reset} onClick={() => setValues(defaults)}>Reset example</button>
        </div>
        <div className={s.results}>
          <BookingTerm months={months} setMonths={setMonths} label="Calculator booking period" />
          <div aria-live="polite" aria-atomic="true">
            {invalid && <p role="alert">Enter {invalid.id === "views" ? "a whole number" : "a figure"} between 0 and {number.format(invalid.max)} for {invalid.label.toLowerCase()}.</p>}
            {result && <>
              <div className={s.headline}>
                <p><strong>{count(result.leads)}</strong>Estimated enquiries</p>
                <p><strong>{pounds.format(result.value)}</strong>Average value per lead</p>
              </div>
              <dl>
                <div><dt>Page views</dt><dd>{count(result.views)}</dd></div>
                <div><dt>Clicks to your website</dt><dd>{count(result.clicks)}</dd></div>
                <div><dt>Estimated sales</dt><dd>{count(result.sales)}</dd></div>
                <div><dt>Full cost upfront</dt><dd>{pounds.format(result.spend)}</dd></div>
                {result.refund > 0 && <div><dt>Refund for no clicks</dt><dd>{pounds.format(result.refund)}</dd></div>}
                <div><dt>Cost per enquiry</dt><dd>{result.cost === null ? "No leads" : pounds.format(result.cost)}</dd></div>
                <div><dt>Profit after advertising</dt><dd>{pounds.format(result.balance)}</dd></div>
              </dl>
              <p className={s.breakEven}>{result.refund > 0
                ? "With no clicks throughout the booking, you’d get your entire payment back."
                : result.breakEven
                ? `You’d need ${number.format(result.breakEven)} ${result.breakEven === 1 ? "sale" : "sales"} to cover the ${pounds.format(result.spend)} advert.`
                : "With no profit per sale, sales won’t cover the advert."}</p>
            </>}
          </div>
          <a className={s.cta} href="#enquire" onClick={onEnquire}>Ask about this space <span aria-hidden="true">↓</span></a>
        </div>
      </div>
      <details className={s.explain}>
        <summary>How the calculator works</summary>
        <p>We estimate a month’s views by taking the UK views of your chosen pages over three busy days, 15 to 17 December 2026, and multiplying by ten. The other figures are examples you can change.</p>
        <p>If 100 people click through to your website and five ask for a quote, that’s a 5% enquiry rate. If you win one of those five jobs, you turn 20% of enquiries into sales.</p>
        <p>We use your chances of winning a job to work out what each enquiry is worth on average. We then take the full cost of the advert off your estimated profit from sales. We assume each month is as busy as the last. With clicks in the forecast we show the full cost. We’ll refund any actual month without a click.</p>
      </details>
    </section>
  );
}
