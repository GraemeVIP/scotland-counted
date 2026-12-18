import s from "./advertise.module.css";

export type TermProps = {
  months: 6 | 12;
  setMonths: (months: 6 | 12) => void;
};

export default function BookingTerm({ months, setMonths, label }: TermProps & { label: string }) {
  return (
    <div className={s.switch} role="group" aria-label={label}>
      {([6, 12] as const).map(n => (
        <button key={n} type="button" aria-pressed={months === n} onClick={() => setMonths(n)}>
          {n} months
        </button>
      ))}
    </div>
  );
}
