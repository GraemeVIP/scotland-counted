"use client";

import { useState } from "react";
import { paymentDate, paymentGap, winterDates } from "@/lib/paymentGap";
import { trackEvent } from "@/lib/analytics";
import s from "./tools.module.css";

const benefits = ["Scottish Child Payment", "Adult Disability Payment", "Child Disability Payment", "Carer Support Payment", "Pension Age Disability Payment", "Scottish Adult Disability Living Allowance", "Best Start Foods"];
export default function PaymentGap() {
  const [benefit, setBenefit] = useState("");
  const [due, setDue] = useState("");
  const [weekly, setWeekly] = useState(false);
  const card = benefit === "Best Start Foods";
  const result = due && benefit ? paymentGap(Number(due), weekly ? 1 : 4, card) : null;
  return <section className={s.panel} id="payment-check" aria-labelledby="payment-title" data-clarity-mask="true">
    <h2 id="payment-title">How long will your money have to last?</h2>
    <p>Use the date on your award letter, before any change for Christmas or New Year. This covers regular payments from Social Security Scotland.</p>
    <div className={s.grid}>
      <label className={s.payment}>Your payment
        <select value={benefit} onChange={e => {setBenefit(e.target.value); setWeekly(false); setDue("");}}>
          <option value="">Choose a payment</option>
          {benefits.map(b => <option key={b}>{b}</option>)}
        </select>
      </label>
      {!card && <label>How often do you get it?
        <select value={weekly ? "1" : "4"} onChange={e => setWeekly(e.target.value === "1")}>
          <option value="4">Every four weeks</option><option value="1">Every week</option>
        </select>
      </label>}
      <label>Usual due date
        <select disabled={!benefit} value={due} onChange={e => {
          setDue(e.target.value);
          if (e.target.value) trackEvent("payment_gap_checked");
        }}>
          <option value="">Choose a date</option>
          {winterDates.map(d => <option key={d} value={d}>{paymentDate(d)}</option>)}
        </select>
      </label>
    </div>
    <div aria-live="polite">{result && <div className={s.result}>
      <strong>{result.gap} days between payments</strong>
      <div className={s.row}>Expected payment <b>{paymentDate(result.paid)}</b></div>
      <div className={s.row}>Next payment <b>{paymentDate(result.next)}</b></div>
      <p>{card ? "Bank holidays do not change when your Best Start Foods card is topped up." : "Your usual payment cycle stays the same even if the money arrives early."} Check your letter if your award has changed.</p>
    </div>}</div>
    <p><a href="https://www.mygov.scot/bank-holiday-payment-dates">Check the official dates</a>. Universal Credit and the State Pension have their own dates.</p>
  </section>;
}
