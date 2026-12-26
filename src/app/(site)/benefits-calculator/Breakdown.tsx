import {
  creditEstimate,
  universal,
  savingsAge,
  type Answers,
  type Reduction,
} from "./check";
import { money } from "./results";
import { monthlyLines, weeklyLines, type Entry } from "./presentation";
import s from "./calculator.module.css";

function Lines({ rows }: { rows: Entry[] }) {
  return (
    <dl className={s.lines}>
      {rows.map(({ label, amount }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>
            {amount < 0 ? "−" : ""}
            {money(Math.abs(amount))}
          </dd>
        </div>
      ))}
    </dl>
  );
}
export default function Breakdown({
  a,
  reduction,
}: {
  a: Answers;
  reduction?: Reduction | null;
}) {
  const uc = universal(a),
    pc = creditEstimate(a);
  if (!uc && !pc) return null;
  return (
    <details className={s.math} data-plan>
      <summary>How we worked this out</summary>
      {pc && (
        <>
          <h3>Pension Credit each week</h3>
          {pc.carer.pcExtra > 0 && (
            <p>The minimum includes {money(pc.carer.pcExtra)} for caring.</p>
          )}
          <Lines rows={weeklyLines(pc)} />
          <Lines
            rows={[
              { label: "Guarantee Credit", amount: pc.guarantee },
              ...(pc.savings
                ? [{ label: "Savings Credit", amount: pc.savings }]
                : []),
            ]}
          />
          <strong>Estimated weekly payment {money(pc.amount)}</strong>
          {savingsAge(a) === "check" && (
            <p>
              We haven’t included Savings Credit. Ask the Pension Service about
              the rules for people who reached State Pension age before 6 April
              2016.
            </p>
          )}
          {pc.guarantee === 0 && (
            <p>
              The income counted is at or above the minimum used here. Housing
              costs and some disability additions can change the answer.
            </p>
          )}
        </>
      )}
      {uc && (
        <>
          <h3>Universal Credit this month</h3>
          <Lines rows={monthlyLines(uc)} />
          <strong>Estimated monthly payment {money(uc.amount)}</strong>
          {uc.allowance > 0 && (
            <p>
              We ignored the first {money(uc.allowance)} of wages before
              applying the earnings reduction.
            </p>
          )}
          {uc.earnings > 0 && (
            <p>
              Every £1 above the earnings allowance reduces the payment by 55p.
            </p>
          )}
          {a.estimatedPay && (
            <p>
              We used estimated pay. Different payday dates can change the
              amount.
            </p>
          )}
          {a.rentEstimate && (
            <p>
              We used an estimate for housing. Check the amount on the statement
              before budgeting.
            </p>
          )}
          {uc.capRisk && (
            <p>
              The benefit cap may reduce this amount. Check exemptions and any
              grace period.
            </p>
          )}
          {a.uc === "Yes" && (
            <p>
              This is the whole estimated award. Compare it with the payment on
              the statement for the same month.
            </p>
          )}
          <p>Advances, debts and sanctions could reduce the amount received.</p>
          <a
            href="https://www.gov.uk/universal-credit/what-youll-get"
            target="_blank"
            rel="noreferrer"
          >
            Check the rates on GOV.UK
          </a>
        </>
      )}
      {reduction && reduction.route !== "guarantee" && (
        <>
          <h3>Council Tax Reduction</h3>
          <p>The weekly level set for this household.</p>
          <Lines
            rows={[
              ...reduction.levelLines,
              { label: "Level for this household", amount: reduction.level },
            ]}
          />
          <p>The weekly income the council counts.</p>
          <Lines
            rows={[
              ...reduction.incomeLines,
              { label: "Income counted", amount: reduction.income },
            ]}
          />
          <p>The council tax for the year.</p>
          <Lines
            rows={
              reduction.byBand
                ? [
                    {
                      label: "Most the band E to H rule can cover",
                      amount: reduction.bandMost,
                    },
                    {
                      label: "20% of income over " + money(reduction.bandLimit),
                      amount: -reduction.taper,
                    },
                  ]
                : [
                    {
                      label: reduction.discounted
                        ? "Bill after the 25% discount"
                        : "Bill without water",
                      amount: reduction.bill,
                    },
                    {
                      label: "20% of income over the level",
                      amount: -reduction.taper,
                    },
                  ]
            }
          />
          <strong>
            {reduction.firm ? "Estimated" : "Rough"} reduction{" "}
            {money(reduction.yearly)} a year
          </strong>
          {reduction.route === "work" && (
            <p>
              The council only takes off half of any pension contribution. If a
              pension comes out of the wages, the reduction could be a little
              lower.
            </p>
          )}
          <a
            href="https://www.mygov.scot/council-tax/discounts-exemptions-and-reductions"
            target="_blank"
            rel="noreferrer"
          >
            Check the rules on mygov.scot
          </a>
        </>
      )}
    </details>
  );
}
