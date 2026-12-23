"use client";
import { useDraft } from "./drafts";

import { rentAreas, sizes } from "@/lib/data/rentAreas";
import {
  fundingAdvice,
  work,
  type Answers as Funding,
} from "@/lib/funding/check";
import { money } from "./results";
import { under35RentRate, fundingTenure, type Answers } from "./check";
import s from "./calculator.module.css";

export function RentLimit({
  onAmount,
  initialArea,
  initialRent,
  household,
  autoOpen = false,
}: {
  onAmount?: (n: number) => void;
  initialArea?: string;
  initialRent?: number;
  household?: Answers;
  autoOpen?: boolean;
}) {
  const rate = household ? under35RentRate(household) : null;
  const shared = rate === "shared";
  const draftKey = JSON.stringify([initialRent, initialArea, rate]);
  const [exception, allow] = useDraft("exception" + draftKey, false);
  const [area, setArea] = useDraft("area" + draftKey, initialArea ?? ""),
    [size, setSize] = useDraft(
      "size" + draftKey,
      shared ? "0" : rate === "one" ? "1" : "",
    ),
    [rent, setRent] = useDraft(
      "rent" + draftKey,
      initialRent?.toString() ?? "",
    );
  const limit = rentAreas.find((r) => r.area === area)?.cap[Number(size)];
  const eligible =
    limit !== undefined &&
    size !== "" &&
    rent !== "" &&
    Number.isFinite(+rent) &&
    +rent >= 0
      ? Math.min(limit, +rent)
      : null;
  return (
    <details className={s.script} open={autoOpen || undefined}>
      <summary>Check the rent limit for a private tenant</summary>
      <p>
        {initialArea
          ? "We’ve suggested " +
            initialArea +
            " from the April 2023 postcode list. Please check it before using the figure. "
          : ""}
        Use the{" "}
        <a
          href="https://lha-direct.voa.gov.uk/BedroomCalculator.aspx"
          target="_blank"
          rel="noreferrer"
        >
          official bedroom calculator
        </a>{" "}
        and{" "}
        <a
          href="https://lha-direct.voa.gov.uk/"
          target="_blank"
          rel="noreferrer"
        >
          check the rental area
        </a>{" "}
        first. The entitlement can differ from the number of rooms rented.
      </p>
      <label>
        Rental area
        <select
          className={s.input}
          value={area}
          onChange={(e) => setArea(e.target.value)}
        >
          <option value="">Choose area</option>
          {rentAreas.map((r) => (
            <option key={r.area}>{r.area}</option>
          ))}
        </select>
      </label>
      {rate === "one" && (
        <p>
          We’ve selected the one-bedroom rate because of the disability payment
          you entered. Check whether you can include another room for overnight
          care.
        </p>
      )}
      {rate === "check" && (
        <p>
          Check the award letter before choosing a rate. The daily living part
          of ADP or PIP, or middle or highest rate DLA care, can allow the
          one-bedroom rate even if you’re under 35.
        </p>
      )}
      {shared && (
        <>
          <p>
            Most people under 35 who live alone get the shared room rate, even
            in a flat of their own.{" "}
            <a
              href="https://www.gov.uk/housing-and-universal-credit/renting-from-private-landlord"
              target="_blank"
              rel="noreferrer"
            >
              Check exceptions
            </a>
            .
          </p>
          <label>
            <input
              type="checkbox"
              checked={exception}
              onChange={(e) => {
                allow(e.target.checked);
                setSize(e.target.checked ? "" : "0");
              }}
            />{" "}
            I’ve checked that a higher rate applies
          </label>
        </>
      )}
      <label>
        How many bedrooms does the checker allow?
        <select
          className={s.input}
          disabled={shared && !exception}
          value={size}
          onChange={(e) => setSize(e.target.value)}
        >
          <option value="">Choose rate</option>
          {sizes.map((n, i) => (
            <option value={i} key={n}>
              {n}
            </option>
          ))}
        </select>
      </label>
      <label>
        Monthly rent without extras such as personal heating (£)
        <input
          className={s.input}
          type="number"
          min="0"
          step="0.01"
          inputMode="decimal"
          value={rent}
          onChange={(e) => setRent(e.target.value)}
        />
      </label>
      {eligible !== null && (
        <>
          <p aria-live="polite">
            Monthly limit <strong>{money(limit!)}</strong>. Up to{" "}
            {money(eligible)} of this rent could count, leaving{" "}
            {money(+rent - eligible)} above the limit. Other deductions can
            reduce support further.
          </p>
          {onAmount && (
            <button
              type="button"
              className={s.secondary}
              onClick={() => onAmount(eligible)}
            >
              Continue with {money(eligible)} a month before deductions
            </button>
          )}
        </>
      )}
      <a
        href="https://www.gov.uk/csv-preview/69d657392ea7bc150a394ae5/scotland-rates-2026-to-2027.csv"
        target="_blank"
        rel="noreferrer"
      >
        DWP monthly limits for Scotland
      </a>
    </details>
  );
}

export function HomeSupport({ a }: { a: Answers }) {
  const [tenure, setTenure] = useDraft<Funding["tenure"] | "">(
      "tenure",
      fundingTenure(a),
    ),
    [job, setJob] = useDraft<Funding["job"] | "">("job", ""),
    [started, setStarted] = useDraft<Funding["started"] | "">("started", ""),
    [heating, setHeating] = useDraft<Funding["heating"] | "">("heating", "");
  const benefit =
    [a.reduction, a.guarantee, a.uc, a.hb].includes("Yes") ||
    a.scp === "All" ||
    a.scp === "Some";
  const advice =
    tenure && job && started && heating
      ? fundingAdvice({
          tenure,
          job,
          started,
          heating,
          household: benefit ? "benefit" : "unsure",
          home: "unsure",
        })
      : null;
  return (
    <details className={s.script}>
      <summary>Find help with heating and home improvements</summary>
      <label>
        Who owns the home?
        <select
          className={s.input}
          value={tenure}
          onChange={(e) => setTenure(e.target.value as Funding["tenure"])}
        >
          <option value="">Choose one</option>
          <option value="owner">Someone who lives here</option>
          <option value="rent">Private landlord</option>
          <option value="social">Council or housing association</option>
          <option value="other">Other</option>
        </select>
      </label>
      <label>
        What would help?
        <select
          className={s.input}
          value={job}
          onChange={(e) => setJob(e.target.value as Funding["job"])}
        >
          <option value="">Choose one</option>
          {Object.entries(work).map(([k, label]) => (
            <option key={k} value={k}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <label>
        Current heating
        <select
          className={s.input}
          value={heating}
          onChange={(e) => setHeating(e.target.value as Funding["heating"])}
        >
          <option value="">Choose one</option>
          <option value="gas">Gas</option>
          <option value="electric">Electric</option>
          <option value="oil">Oil</option>
          <option value="pump">Heat pump</option>
          <option value="other">Other</option>
          <option value="none">No working heating</option>
        </select>
      </label>
      <label>
        Has work started?
        <select
          className={s.input}
          value={started}
          onChange={(e) => setStarted(e.target.value as Funding["started"])}
        >
          <option value="">Choose one</option>
          <option value="no">No</option>
          <option value="yes">Yes</option>
        </select>
      </label>
      {advice && (
        <div aria-live="polite">
          {advice.urgent && (
            <p>
              <a
                href="/struggling-right-now-scotland"
                target="_blank"
                rel="noreferrer"
              >
                Find urgent help now
              </a>
            </p>
          )}
          {advice.tips.map((tip) => (
            <p key={tip}>{tip}</p>
          ))}
          <a href="tel:08088082282">Home Energy Scotland · 0808 808 2282</a>
        </div>
      )}
    </details>
  );
}
