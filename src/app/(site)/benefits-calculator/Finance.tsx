"use client";
import { useDraft } from "./drafts";

import {
  HOME,
  socialRentExample,
  couple,
  pensioner,
  type Answers,
  type Field as Key,
} from "./check";
import type { Submit } from "./Guided";
import { Choices, Field, Select, Frequency, PayCalculator } from "./inputs";
import {
  averageMonthlyPay,
  childcareCounts,
  childcareReasons,
  childcareWork,
  assessmentEnd,
  needsStatementEnd,
  validStatementWindow,
  recentPayWindow,
  savingsWarning,
  pensionCheck,
  carerIncome,
  totalWeekly,
  valid,
  paySum,
  round,
  periods,
  rentPerPeriod,
  type Period,
  type Income,
} from "./plain";
import { ukToday } from "./pensionAge";
import { money } from "./results";
import { RentLimit } from "./LocalChecks";
import s from "./plain.module.css";

type Props = { a: Answers; submit: Submit };
const unsure = "Not sure";
function Continue({
  enabled = true,
  run,
}: {
  enabled?: boolean;
  run: () => void;
}) {
  return (
    <button type="button" className={s.next} disabled={!enabled} onClick={run}>
      Continue
    </button>
  );
}
function Pensions({ a, submit }: Props) {
  const [chosenPeriods, setChosenPeriods] = useDraft<boolean[]>(
    "frequencies",
    a.pensions?.map(() => true) ?? [false],
  );
  const [rows, setRows] = useDraft<Income[]>(
    "rows",
    a.pensions ?? [
      {
        kind: couple(a) ? "First person · State Pension" : "State Pension",
        amount: "",
        period: "four",
      },
    ],
  );
  const weekly = totalWeekly(rows);
  const [ack, confirm] = useDraft("ack", "");
  const review = pensionCheck(rows, couple(a));
  const signature = JSON.stringify(rows);
  const stateRows = rows.filter((r) => r.kind.endsWith("State Pension"));
  const duplicate =
    new Set(stateRows.map((r) => r.kind)).size !== stateRows.length;
  const allPeriods = rows.every((r, i) => chosenPeriods[i] || r.amount === "0");
  const ready =
    allPeriods &&
    !duplicate &&
    (!review.confirm || ack === signature) &&
    !review.missing.length;
  const sample = stateRows.find(
    (r) => r.period !== "week" && +r.amount > 0 && +r.amount <= 400,
  );
  const kinds = [
    "State Pension",
    "Workplace pension",
    "Private pension",
    "Other pension",
  ];
  const options = couple(a)
    ? ["First person", "Partner"].flatMap((who) =>
        kinds.map((k) => who + " · " + k),
      )
    : kinds;
  function update(i: number, patch: Partial<Income>) {
    setRows(rows.map((r, j) => (i === j ? { ...r, ...patch } : r)));
  }
  return (
    <>
      {rows.map((row, i) => (
        <fieldset className={s.group} key={i}>
          <legend>Pension {i + 1}</legend>
          <Select
            label="Which pension?"
            items={options}
            v={row.kind}
            set={(kind) => update(i, { kind })}
          />
          <div className={s.pair}>
            <Field
              label="Amount after tax"
              pounds
              v={row.amount}
              set={(amount) => update(i, { amount })}
            />
            <Frequency
              prompt
              v={chosenPeriods[i] || row.amount === "0" ? row.period : ""}
              set={(period) => {
                const next = chosenPeriods.slice();
                next[i] = true;
                setChosenPeriods(next);
                update(i, { period });
              }}
            />
          </div>
          {rows.length > 1 && (
            <button
              type="button"
              className={s.link}
              onClick={() => {
                setChosenPeriods(chosenPeriods.filter((_, j) => i !== j));
                setRows(rows.filter((_, j) => i !== j));
              }}
            >
              Remove pension {i + 1}
            </button>
          )}
        </fieldset>
      ))}
      <button
        type="button"
        className={s.secondary}
        onClick={() =>
          setRows([...rows, { kind: "", amount: "", period: "month" }])
        }
      >
        + Add another pension
      </button>
      <p>Every four weeks means 13 payments a year. Monthly means 12.</p>
      {review.missing.map((person) => (
        <div key={person} className={s.summary}>
          <p>
            {person === "Partner"
              ? "Does the partner have a pension?"
              : "Does the first person have a pension?"}{" "}
            We need an answer for both people.
          </p>
          <button
            type="button"
            className={s.secondary}
            onClick={() =>
              setRows([
                ...rows,
                {
                  kind: person + " · State Pension",
                  amount: "",
                  period: "four",
                },
              ])
            }
          >
            Add their pension
          </button>
          <button
            type="button"
            className={s.link}
            onClick={() =>
              setRows([
                ...rows,
                {
                  kind: person + " · State Pension",
                  amount: "0",
                  period: "week",
                },
              ])
            }
          >
            They have no pension income
          </button>
        </div>
      ))}
      {duplicate && (
        <p role="alert" className={s.summary}>
          There are two State Pensions for the same person. Remove the duplicate
          or change the pension type.
        </p>
      )}
      {allPeriods && review.confirm && sample && (
        <div className={s.summary}>
          <strong>Is the amount on the letter for one week?</strong>
          <p>
            The amount on a pension letter is often weekly.{" "}
            {money(+sample.amount)} a week would mean{" "}
            {money(+sample.amount * 4)} every four weeks. If the letter says “a
            week”, choose Weekly above.
          </p>
          <label>
            <input
              type="checkbox"
              checked={ack === signature}
              onChange={(e) => confirm(e.target.checked ? signature : "")}
            />{" "}
            I’ve checked the amounts and how often they’re paid.
          </label>
        </div>
      )}
      {weekly !== null && !allPeriods && (
        <p role="status">
          Choose how often each pension is paid before continuing.
        </p>
      )}
      {weekly !== null && ready && (
        <p aria-live="polite" className={s.summary}>
          Total after tax <strong>{money(weekly)} a week</strong>
        </p>
      )}
      <Continue
        enabled={
          ready &&
          weekly !== null &&
          rows.every((r) => options.includes(r.kind))
        }
        run={() =>
          submit(
            String(weekly),
            { pensions: rows, frequency: "week" },
            rows
              .map(
                (r) =>
                  r.kind + " " + money(+r.amount) + " · " + periods[r.period],
              )
              .join(", "),
          )
        }
      />
    </>
  );
}
function Savings({ a, submit }: Props) {
  const pc = pensioner(a),
    threshold = pc ? 10000 : 6000;
  const [band, B] = useDraft("band", ""),
    [exact, E] = useDraft("exact", "");
  const low = money(threshold) + " or less",
    mid = pc ? "Over £10,000" : "Over £6,000 up to £16,000";
  return (
    <>
      <Choices
        value={band}
        set={(value) => {
          B(value);
          if (value !== mid) E("");
          if (value === low) submit("0", {}, low);
          if (value === "Over £16,000")
            submit("Above limit", {}, "Over £16,000");
        }}
        items={[low, mid, ...(pc ? [] : ["Over £16,000"])]}
      />
      {band === mid && (
        <>
          <Field
            label="Total savings and investments"
            v={exact}
            set={E}
            pounds
          />
          <p>
            Each extra {pc ? "£500" : "£250"} or part of it can change the
            estimate. That’s why we need the amount.
          </p>
          <p role="status">{savingsWarning(exact, pc)}</p>
          <Continue
            enabled={
              valid(exact) && +exact > threshold && (pc || +exact <= 16000)
            }
            run={() => submit(exact)}
          />
        </>
      )}
      <details>
        <summary>What money counts?</summary>Include cash, bank balances, ISAs,
        savings and investments for both partners. Leave out the home. If any
        money is set aside under special rules, such as certain backdated
        benefit payments, choose “I’m not sure” for a separate check.
      </details>
    </>
  );
}
function CarerPay({ a, submit }: Props) {
  const [choice, C] = useDraft("choice", ""),
    [net, N] = useDraft("net", ""),
    [freq, F] = useDraft<Period>("freq", "week"),
    [ded, D] = useDraft("ded", ""),
    [pen, P] = useDraft("pen", ""),
    [exp, E] = useDraft("exp", ""),
    [costs, X] = useDraft("costs", "");
  const paid = choice === "Use a payslip",
    estimate = choice === "Use hourly pay and hours";
  const value = carerIncome(
    net,
    freq,
    ded === "Yes" ? pen : "0",
    costs === "Yes" ? exp : "0",
  );
  return (
    <>
      <Choices
        value={choice}
        items={[
          "No paid work",
          "Use hourly pay and hours",
          "Use a payslip",
          "Variable pay or self employment",
        ]}
        set={(v) => {
          C(v);
          N("");
          F("week");
          D("");
          X("");
          if (v === "No paid work") submit("0");
          if (v === "Variable pay or self employment") submit("Skipped");
        }}
      />
      {estimate && (
        <PayCalculator
          older={pensioner(a)}
          onEdit={() => N("")}
          apply={(v) => N(v.toFixed(2))}
        />
      )}
      {paid && (
        <>
          <Field label="Pay after deductions" pounds v={net} set={N} />
          <Frequency v={freq} set={F} year={false} />
        </>
      )}
      {(paid || (estimate && net)) && (
        <>
          {estimate ? (
            <p>
              Estimated weekly pay <b>{money(+net)}</b>. If money goes into a
              work pension, use a payslip instead.
            </p>
          ) : (
            <>
              <Select
                label="Did the employer take off a pension contribution?"
                items={["Yes", "No", unsure]}
                v={ded}
                set={D}
              />
              {ded === "Yes" && (
                <>
                  <Field
                    label="Pension taken off this payslip"
                    pounds
                    v={pen}
                    set={P}
                  />
                  <p>
                    We add half back because only half the pension contribution
                    can come off earnings for this check.
                  </p>
                </>
              )}
            </>
          )}
          <Select
            label="Any work expenses that haven’t been paid back?"
            items={["Yes", "No", unsure]}
            v={costs}
            set={X}
          />
          {costs === "Yes" && (
            <>
              <Field
                label="Confirmed costs for the same pay period"
                pounds
                v={exp}
                set={E}
              />
              <p>
                Only include costs Social Security Scotland accepts, such as
                essential work travel. Leave out journeys to the usual
                workplace.
              </p>
            </>
          )}
          <p>
            If there are care fees, other deductions or uncertainty about costs,
            skip this for an individual check.
          </p>
          {value !== null &&
            costs &&
            costs !== unsure &&
            (estimate || (ded && ded !== unsure)) && (
              <>
                <p className={s.summary}>
                  Earnings for the carer check{" "}
                  <strong>{money(value)} a week</strong>
                </p>
                <Continue
                  run={() =>
                    submit(
                      String(value),
                      {},
                      money(value) +
                        " a week" +
                        (estimate ? " (estimate)" : ""),
                    )
                  }
                />
              </>
            )}
        </>
      )}
    </>
  );
}
function Wages({ a, submit }: Props) {
  const [method, M] = useDraft("method", ""),
    [freq, F] = useDraft<Period>("freq", "month"),
    [start, S] = useDraft("start", a.periodStart ?? ""),
    [rows, set] = useDraft("rows", [{ date: "", amount: "" }]),
    [monthly, N] = useDraft("monthly", ""),
    [partner, P] = useDraft("partner", "");
  const [usual, setUsual] = useDraft("usualPay", "");
  const [usualPeriod, setUsualPeriod] = useDraft<Period | "">(
    "usualPeriod",
    "",
  );
  const average = averageMonthlyPay(usual, usualPeriod);
  const [recent, setRecent] = useDraft("recent", a.recentPay ?? a.uc !== "Yes");
  const [printedEnd, setEnd] = useDraft("printedEnd", a.periodEnd ?? "");
  const askEnd = !recent && needsStatementEnd(start);
  const windowDates = recent
    ? recentPayWindow()
    : { start, end: askEnd ? printedEnd : assessmentEnd(start) };
  const { start: from, end } = windowDates;
  const total =
      !recent && (start > ukToday() || end > ukToday())
        ? null
        : paySum(from, rows, end),
    estimate = method === "Estimate from hourly pay";
  const patch = (i: number, p: Partial<(typeof rows)[number]>) =>
    set(rows.map((r, j) => (i === j ? { ...r, ...p } : r)));
  const joint = couple(a);
  return (
    <>
      <Choices
        items={[
          "No wages" + (joint ? " for either partner" : ""),
          "Use usual take-home pay",
          "Estimate from hourly pay",
          "Add up payslips",
          ...(a.uc === "No" ? [] : ["Use my Universal Credit statement"]),
        ]}
        value={method}
        set={(v) => {
          M(v);
          N("");
          P("");
          if (v.startsWith("No wages"))
            submit("0", { estimatedPay: false, periodStart: undefined });
        }}
      />
      {method === "Use usual take-home pay" && (
        <>
          <Field
            label={
              joint
                ? "Total take-home pay for both partners"
                : "Usual take-home pay"
            }
            v={usual}
            set={setUsual}
            pounds
          />
          <Frequency v={usualPeriod} set={setUsualPeriod} prompt year={false} />
          <p>
            Use pay after tax, National Insurance and pension contributions.{" "}
            {joint &&
              "Use the same period for both people. If paydays differ, add up payslips instead."}
          </p>
          {average !== null && (
            <p role="status" className={s.summary}>
              We’ll use <strong>{money(average)} a month</strong>. This is an
              average. Extra paydays can change a month’s award.
            </p>
          )}
          <Continue
            enabled={average !== null}
            run={() => {
              if (average !== null && usualPeriod)
                submit(
                  String(average),
                  { estimatedPay: true, payFrequency: usualPeriod },
                  "About " + money(average) + " a month",
                );
            }}
          />
        </>
      )}
      {method === "Add up payslips" && (
        <>
          <Frequency v={freq} set={F} year={false} />
          <p>
            {freq === "month"
              ? "Include any extra payday in the same month."
              : "A month can include extra paydays. Add each payment separately."}{" "}
            Include both partners’ wages if you live together as a couple.
          </p>
          <Choices
            items={["Use the last 30 days", "Use dates from a UC statement"]}
            value={
              recent ? "Use the last 30 days" : "Use dates from a UC statement"
            }
            set={(choice) => setRecent(choice === "Use the last 30 days")}
          />
          {recent ? (
            <p>
              This uses the last month of pay, including today, for a rough
              estimate. A new claim will use pay received from the day the claim
              starts.
            </p>
          ) : (
            <label className={s.field}>
              First day on the Universal Credit statement
              <input
                type="date"
                value={start}
                max={ukToday()}
                onChange={(e) => {
                  S(e.target.value);
                  setEnd("");
                }}
              />
            </label>
          )}
          {askEnd && (
            <label className={s.field}>
              Last day on the same statement
              <input
                type="date"
                min={start}
                max={ukToday()}
                value={printedEnd}
                onChange={(e) => setEnd(e.target.value)}
              />
              <span>
                Short months can change the end date. Use the dates shown
                together on the statement.
              </span>
            </label>
          )}
          {askEnd && end && !validStatementWindow(start, end) && (
            <p role="alert">
              Check both dates. They need to cover one month on the same
              statement.
            </p>
          )}
          {!recent && end > ukToday() && (
            <p role="alert">
              That month hasn’t finished. Choose a completed statement or use
              the last 30 days for an estimate.
            </p>
          )}
          {end && (
            <p className={s.summary}>
              Include pay from {dateLabel(from)} to {dateLabel(end)}, including
              both days. Use the dates on the UC statement if paydays have
              moved.
            </p>
          )}
          {rows.map((r, i) => (
            <fieldset key={i} className={s.group}>
              <legend>Payment {i + 1}</legend>
              <label className={s.field}>
                Payday
                <input
                  type="date"
                  min={from}
                  max={end}
                  value={r.date}
                  onChange={(e) => patch(i, { date: e.target.value })}
                />
              </label>
              {r.date && end && (r.date < from || r.date > end) && (
                <p role="alert">This payment falls outside the dates above.</p>
              )}
              <Field
                label="Pay after tax, National Insurance and pension"
                pounds
                v={r.amount}
                set={(amount) => patch(i, { amount })}
              />
              {rows.length > 1 && (
                <button
                  className={s.link}
                  type="button"
                  onClick={() => set(rows.filter((_, j) => j !== i))}
                >
                  Remove payment {i + 1}
                </button>
              )}
            </fieldset>
          ))}
          <button
            type="button"
            className={s.secondary}
            onClick={() => set([...rows, { date: "", amount: "" }])}
          >
            + Add a payday
          </button>
          {total !== null && (
            <p className={s.summary}>Total wages {money(total)}</p>
          )}
          <Continue
            enabled={total !== null}
            run={() =>
              submit(
                String(total),
                {
                  periodStart: from,
                  periodEnd: end,
                  recentPay: recent,
                  payFrequency: freq,
                  estimatedPay:
                    recent || freq !== "month" || joint || rows.length !== 1,
                },
                money(total!) +
                  " from " +
                  dateLabel(from) +
                  " to " +
                  dateLabel(end),
              )
            }
          />
        </>
      )}
      {estimate && (
        <>
          {joint && (
            <>
              <p>First person</p>
              <button type="button" className={s.link} onClick={() => N("0")}>
                No wages for the first person
              </button>
            </>
          )}
          <PayCalculator
            monthly
            onEdit={() => N("")}
            apply={(v) => N(v.toFixed(2))}
          />
          {joint && (
            <>
              <p>Second person</p>
              <PayCalculator
                draftId="second"
                monthly
                onEdit={() => P("")}
                apply={(v) => P(v.toFixed(2))}
              />
              <button type="button" className={s.link} onClick={() => P("0")}>
                No wages for the second person
              </button>
            </>
          )}
          <p>
            This gives an average month. The amount can change with pay dates.
            We keep this example out of the yearly total.
          </p>
          {monthly && (!joint || partner) && (
            <>
              <p className={s.summary}>
                Estimated monthly wages {money(+monthly + +partner)}
              </p>
              <Continue
                run={() =>
                  submit(
                    String(round(+monthly + +partner)),
                    { estimatedPay: true, periodStart: undefined },
                    "Estimated " + money(+monthly + +partner) + " a month",
                  )
                }
              />
            </>
          )}
        </>
      )}
      {method === "Use my Universal Credit statement" && (
        <>
          <Field
            label="Total take home pay used by Universal Credit"
            pounds
            v={monthly}
            set={N}
          />
          <p>
            Use the earnings figure for all jobs and both partners, before the
            work allowance. Leave out the benefit payment itself.
          </p>
          <Continue
            enabled={valid(monthly)}
            run={() =>
              submit(monthly, { periodStart: undefined, estimatedPay: false })
            }
          />
        </>
      )}
    </>
  );
}
function dateLabel(d: string) {
  return d
    ? new Date(d).toLocaleDateString("en-GB", {
        dateStyle: "long",
        timeZone: "UTC",
      })
    : "";
}
function Childcare({ a, submit }: Props) {
  const [answer, A] = useDraft("answer", ""),
    [registered, R] = useDraft("registered", ""),
    [working, W] = useDraft("working", ""),
    [reason, setReason] = useDraft("reason", ""),
    [amount, N] = useDraft("amount", "");
  const counts = childcareCounts(working, reason);
  const answered = !!working && (working !== childcareWork.one || !!reason);
  return (
    <>
      {a.periodStart && (
        <p>
          Use {dateLabel(a.periodStart)} to{" "}
          {dateLabel(a.periodEnd ?? assessmentEnd(a.periodStart))}.
        </p>
      )}
      <Choices
        items={["Yes", "No"]}
        value={answer}
        set={(v) => {
          A(v);
          if (v === "No") submit("0");
        }}
      />
      {answer === "Yes" && (
        <>
          <Select
            label="Is the childcare provider registered?"
            v={registered}
            set={R}
            items={["Yes", "No", unsure]}
          />
          <Select
            label={
              couple(a)
                ? "Do both partners work and need childcare for work?"
                : "Is the childcare needed for paid work?"
            }
            v={working}
            set={(v) => {
              W(v);
              setReason("");
            }}
            items={
              couple(a)
                ? Object.values(childcareWork)
                : [childcareWork.yes, childcareWork.no, childcareWork.unsure]
            }
          />
          {working === childcareWork.one && (
            <Select
              label="Why can’t the other partner look after the children?"
              v={reason}
              set={setReason}
              items={Object.values(childcareReasons)}
            />
          )}
          {registered === "Yes" && counts ? (
            <>
              <Field
                label="Amount paid for care in this month"
                pounds
                v={amount}
                set={N}
              />
              <p>
                Leave out free hours and costs paid by someone else. If one
                payment covers several months, use the statement or skip this.
              </p>
              <Continue enabled={valid(amount)} run={() => submit(amount)} />
            </>
          ) : registered && answered ? (
            <>
              <p>
                Some exceptions need a separate check. We won’t guess a
                childcare amount.
              </p>
              <Continue run={() => submit("Skipped")} />
            </>
          ) : null}
        </>
      )}
    </>
  );
}
function Rent({ a, submit, hb }: { a: Answers; submit: Submit; hb: boolean }) {
  const [amount, N] = useDraft("amount", ""),
    [freq, F] = useDraft<Period>("freq", hb ? "week" : "month"),
    [route, R] = useDraft(
      "route",
      a.mode === "Quick check" ? "Just the rent amount" : "",
    ),
    [confirmed, C] = useDraft("confirmed", ""),
    [excluded, E] = useDraft("excluded", "");
  const target = hb ? "week" : "month",
    priv = a.renting === HOME.private;
  const [weeks, setWeeks] = useDraft("freeWeeks", "");
  const weeklyRent = freq === "week" && valid(amount) && +amount > 0;
  const [customWeeks, setCustomWeeks] = useDraft("customWeeks", "");
  const actual = weeks === "other" ? customWeeks : weeks;
  const raw =
    weeklyRent &&
    (actual === "" ||
      (weeks === "other" && !/^([1-9]|[1-4][0-9]|5[01])$/.test(actual)))
      ? null
      : rentPerPeriod(
          amount,
          freq,
          target,
          weeklyRent && weeks !== "unsure" ? Number(actual) : 0,
        );
  const weeksUnknown = weeklyRent && weeks === "unsure";
  const estimate = hb ? null : socialRentExample(a, raw ?? 0);
  const converted =
    raw !== null && confirmed === "Yes" && valid(excluded) && +excluded <= raw
      ? round(raw - +excluded)
      : null;
  return (
    <>
      <Field
        label="Full rent before benefits"
        pounds
        v={amount}
        set={(v) => {
          N(v);
          E("");
          C("");
        }}
      />
      <Frequency
        v={freq}
        set={(v) => {
          F(v);
          E("");
          C("");
        }}
        year={false}
      />
      {weeklyRent && (
        <>
          <label className={s.field}>
            Are there weeks when the landlord charges no rent?
            <select
              value={weeks}
              onChange={(e) => {
                setWeeks(e.target.value);
                E("");
                C("");
              }}
            >
              <option value="">Choose one</option>
              <option value="0">No, rent is charged every week</option>
              <option value="2">2 weeks free (50 weeks charged)</option>
              <option value="4">4 weeks free (48 weeks charged)</option>
              <option value="other">A different number of weeks</option>
              <option value="unsure">Not sure</option>
            </select>
          </label>
          {weeks === "other" && (
            <Field
              label="Weeks with no rent charge each year"
              v={customWeeks}
              set={(v) => {
                setCustomWeeks(v);
                C("");
                E("");
              }}
              max={51}
              whole
            />
          )}
          {weeks === "other" && customWeeks === "0" && (
            <p role="alert">Choose “No, rent is charged every week” above.</p>
          )}
          <p>
            Some councils charge rent for 48 or 50 weeks. Count only weeks with
            no rent due, even if benefits usually cover the bill.
          </p>
          {weeksUnknown && (
            <p className={s.summary}>
              We’ll assume 52 weeks for illustration. A confirmed housing amount
              on a benefit statement takes priority.
            </p>
          )}
        </>
      )}
      {raw !== null && (
        <>
          <p className={s.summary}>
            That’s {money(raw)} {hb ? "a week" : "a month"} before any help.
          </p>
          <Select
            label="What information do you have?"
            v={route}
            set={(v) => {
              R(v);
              E("");
              C("");
            }}
            items={[
              "A letter or statement showing how much rent counts",
              "A breakdown of charges and limits",
              "Just the rent amount",
            ]}
          />
          {route.startsWith("A letter") && (
            <>
              <Field
                label={
                  hb
                    ? "Weekly eligible rent on the council letter"
                    : "Monthly housing amount on the UC statement"
                }
                pounds
                v={excluded}
                set={E}
              />
              <p>
                Enter the amount used to work out help with rent. It may differ
                from what goes to the landlord.
              </p>
              <Continue
                enabled={
                  valid(excluded) &&
                  +excluded <= (hb && weeklyRent ? +amount : raw)
                }
                run={() => {
                  const adjusted =
                    hb && weeklyRent
                      ? rentPerPeriod(
                          excluded,
                          "week",
                          "week",
                          weeksUnknown ? 0 : Number(actual),
                        )
                      : null;
                  submit(adjusted === null ? excluded : String(adjusted), {
                    rentEstimate: hb && weeksUnknown,
                  });
                }}
              />
              {valid(excluded) &&
                +excluded > (hb && weeklyRent ? +amount : raw) && (
                  <p role="alert">
                    This is higher than the rent above. Check the amounts and
                    how often rent is charged, or skip this for advice.
                  </p>
                )}
            </>
          )}
          {route.startsWith("A breakdown") && (
            <>
              <Select
                label="Does it show how much of the rent to leave out?"
                v={confirmed}
                set={C}
                items={["Yes", "No", unsure]}
              />
              {confirmed === "Yes" && (
                <>
                  <Field
                    label={
                      hb
                        ? "Weekly amount to leave out"
                        : "Monthly amount to leave out"
                    }
                    pounds
                    v={excluded}
                    set={E}
                  />
                  <p>
                    Include charges such as personal heating and any reduction
                    for spare rooms or other adults shown in the breakdown.
                    Enter 0 only if the whole rent counts.
                  </p>
                  {converted !== null && (
                    <p className={s.summary}>
                      {money(converted)} of the rent counts.
                    </p>
                  )}
                  {valid(excluded) && +excluded > raw && (
                    <p role="alert">
                      The amount to leave out is higher than the rent. Check
                      that both amounts cover the same period.
                    </p>
                  )}
                  <Continue
                    enabled={converted !== null}
                    run={() =>
                      submit(String(converted), { rentEstimate: weeksUnknown })
                    }
                  />
                </>
              )}
            </>
          )}
          {hb && !priv && raw > 0 && route === "Just the rent amount" ? (
            <>
              <p>
                With Guarantee Credit, Housing Benefit could cover up to the
                rent that counts. We’ll show the full rent separately until the
                council confirms it.
              </p>
              <button
                type="button"
                className={s.next}
                onClick={() =>
                  submit(
                    String(raw),
                    { rentEstimate: true },
                    "Up to " + money(raw) + " a week if all the rent counts",
                  )
                }
              >
                Use {money(raw)} a week as an upper limit
              </button>
            </>
          ) : estimate &&
            (route === "Just the rent amount" ||
              (route === "A breakdown of charges and limits" &&
                ["No", unsure].includes(confirmed))) ? (
            <>
              <p>
                We can show a rough monthly Universal Credit figure using the
                full rent. It could be lower if some charges don’t count, there
                are spare rooms or another adult lives here. We’ll leave this
                out of the yearly total.
              </p>
              <button
                type="button"
                className={s.next}
                onClick={() =>
                  submit(
                    estimate.housing,
                    estimate,
                    money(+estimate.housing) + " a month (full rent estimate)",
                  )
                }
              >
                Use {money(+estimate.housing)} a month as an estimate
              </button>
            </>
          ) : (
            route === "Just the rent amount" && (
              <p>
                Rent alone doesn’t tell us how much help is available.{" "}
                {priv && !hb
                  ? "Choose the rental area and room rate below to continue."
                  : "Ask the housing team how much rent counts."}
              </p>
            )
          )}
        </>
      )}
      {priv && !hb && (
        <RentLimit
          initialArea={a.rentalArea}
          household={a}
          autoOpen={route === "Just the rent amount"}
          initialRent={raw ?? undefined}
          key={String(raw)}
          onAmount={(n) => submit(n.toFixed(2), { rentEstimate: true })}
        />
      )}
    </>
  );
}
function CarerAmount({ submit }: Props) {
  const [amount, set] = useDraft("amount", "");
  return (
    <>
      <Field
        label="Weekly amount before supplements"
        pounds
        v={amount}
        set={set}
        max={86.45}
      />
      {valid(amount) && +amount === 0 && (
        <p role="alert">
          Go back and choose the £0 award if another benefit stops the payment.
        </p>
      )}
      <button
        type="button"
        className={s.secondary}
        onClick={() => set("86.45")}
      >
        Use the full £86.45 weekly rate
      </button>
      <Continue
        enabled={valid(amount, 86.45) && +amount > 0}
        run={() => submit(amount)}
      />
    </>
  );
}
export function Finance({ k, a, submit }: Props & { k: Key }) {
  const props = { a, submit };
  return (
    <>
      {k === "carerAmount" ? (
        <CarerAmount {...props} />
      ) : k === "pay" ? (
        <Wages {...props} />
      ) : k === "pension" ? (
        <Pensions {...props} />
      ) : k === "carerPay" ? (
        <CarerPay {...props} />
      ) : k === "savings" ? (
        <Savings {...props} />
      ) : k === "childcare" ? (
        <Childcare {...props} />
      ) : (
        <Rent {...props} hb={k === "rentEligible"} />
      )}
      <button
        type="button"
        className={s.link}
        onClick={() => submit("Skipped")}
      >
        I’m not sure, skip this
      </button>
    </>
  );
}
