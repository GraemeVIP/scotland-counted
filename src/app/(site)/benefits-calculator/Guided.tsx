"use client";
import { useDraft } from "./drafts";
import { useRef, useState } from "react";
import {
  careOptions,
  careRate,
  HELP,
  type Answers,
  type Field as Key,
  working,
} from "./check";
import { ukToday } from "./pensionAge";
import { splitPostcode } from "@/lib/simd";
import { postcodeMatch } from "./postcode";
import {
  awards,
  careHours,
  componentFor,
  enhancedFor,
  ratedParts,
  support,
  childInfo,
  valid,
} from "./plain";
import { Choices, Multi, Field, Select } from "./inputs";
import { Finance } from "./Finance";
import s from "./plain.module.css";
export type Submit = (
  value: string,
  patch?: Partial<Answers>,
  summary?: string,
) => void;
type Areas = { name: string; slug: string; code: string }[];
const unsure = "Not sure";
export const guided = new Set<Key>([
  "council",
  "household",
  "help",
  "disability",
  "carerQualifies",
  "caring",
  "carerPay",
  "partnerCare",
  "carerAmount",
  "children",
  "workSimple",
  "simple",
  "pension",
  "savings",
  "rentEligible",
  "housing",
  "childcare",
  "pay",
  "liable",
  "guarantee",
]);
export function Next({
  ready = true,
  run,
  label = "Continue",
}: {
  ready?: boolean;
  run: () => void;
  label?: string;
}) {
  return (
    <button className={s.next} type="button" disabled={!ready} onClick={run}>
      {label}
    </button>
  );
}
function Location({
  areas,
  submit,
  a,
}: {
  areas: Areas;
  submit: Submit;
  a: Answers;
}) {
  const [postcode, setPostcode] = useState(""),
    [chosen, choose] = useDraft("chosen", a.council),
    [rental, setRental] = useDraft("rental", a.rentalArea),
    [busy, setBusy] = useState(false),
    [info, message] = useState("");
  const lookup = useRef(0);
  async function find(value: string) {
    const id = ++lookup.current;
    setBusy(true);
    message("");
    choose("");
    setRental(undefined);
    try {
      const match = await postcodeMatch(value);
      if (id !== lookup.current) return;
      const council = areas.find((c) => c.code === match?.code);
      if (!council) throw Error();
      choose(council.slug);
      setRental(match?.rental);
      message(
        "We found " +
          council.name +
          ". " +
          (match?.rental
            ? "The suggested rental area is " + match.rental + ". "
            : "") +
          "Check the council below.",
      );
    } catch {
      if (id !== lookup.current) return;
      message(
        "We couldn’t match that postcode. Check it or choose the council below.",
      );
    } finally {
      if (id === lookup.current) setBusy(false);
    }
  }
  return (
    <>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (chosen && !busy) submit(chosen, { rentalArea: rental });
          else if (!busy && postcode.trim()) void find(postcode);
        }}
        autoComplete="off"
      >
        <label className={s.field}>
          Postcode
          <input
            type="text"
            placeholder="For example, G12 8QQ"
            maxLength={9}
            value={postcode}
            onChange={(e) => {
              const value = e.target.value;
              lookup.current++;
              setBusy(false);
              setPostcode(value);
              choose("");
              setRental(undefined);
              message("");
              if (splitPostcode(value)) void find(value);
            }}
          />
        </label>
        <span role="status">
          {busy
            ? "Finding your council…"
            : postcode.trim() && !splitPostcode(postcode)
              ? "Enter the full postcode, including the last three characters."
              : ""}
        </span>
      </form>
      {info && (
        <p className={s.summary} role="status">
          {info}
        </p>
      )}
      <label className={s.field}>
        Or choose the council directly
        <select
          value={chosen}
          onChange={(e) => {
            lookup.current++;
            setBusy(false);
            choose(e.target.value);
            message("");
            setRental(undefined);
            setPostcode("");
          }}
        >
          <option value="">Choose a council</option>
          {areas.map((c) => (
            <option value={c.slug} key={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
      </label>
      <Next
        ready={!!chosen && !busy}
        run={() => submit(chosen, { rentalArea: rental })}
      />
      <details>
        <summary>How does the postcode check work?</summary>We fetch a list for
        the first part of the postcode and match the rest on this device. We
        keep only the council and suggested rental area. A newer postcode may be
        missing.
      </details>
    </>
  );
}
function People({ submit, a }: { submit: Submit; a: Answers }) {
  const [people, select] = useDraft<string[]>("people", a.people ?? []);
  const partner = people.includes("Partner"),
    kids = people.includes("Children or young people"),
    adults = people.some((v) => v === "Parents" || v === "Other adults");
  return (
    <>
      <Multi
        items={[
          "Partner",
          "Children or young people",
          "Parents",
          "Other adults",
          "Nobody else",
          unsure,
        ]}
        selected={people}
        change={select}
        exclusive={["Nobody else", unsure]}
      />
      <Next
        ready={!!people.length}
        run={() =>
          submit(
            partner
              ? "With a partner"
              : adults || people.includes(unsure)
                ? "With other adults"
                : "Alone",
            {
              people,
              sharedAdults: adults,
              children: kids || people.includes(unsure) ? "" : "0",
              ...(kids || people.includes(unsure)
                ? {}
                : { childSummary: undefined }),
            },
            people.join(", "),
          )
        }
      />
    </>
  );
}
function Children({ submit }: { submit: Submit }) {
  const [n, N] = useDraft("n", ""),
    [rows, set] = useDraft<{ birth: string; study: string }[]>("rows", []),
    [main, M] = useDraft("main", "");
  const count = valid(n, 30) && Number.isInteger(+n) ? +n : 0;
  const list = Array.from(
    { length: count },
    (_, i) => rows[i] ?? { birth: "", study: "" },
  );
  const info = list.map((r) => childInfo(r.birth, r.study));
  const update = (i: number, v: (typeof rows)[number]) =>
    set(list.map((r, j) => (i === j ? v : r)));
  const [disabilities, setDisabilities] = useDraft<Record<number, string>>(
    "disabilities",
    {},
  );
  const ready = info.every(
    (c, i) => c && (!c.ask || !c.uncertain) && (!c.counts || !!disabilities[i]),
  );
  const skip = () =>
    submit(
      "Not sure",
      { young: "", first: "", childSummary: undefined },
      "Children need a separate check",
    );
  function finish() {
    if (main !== "Yes" && count) return skip();
    const included = info.filter((c) => c?.counts),
      young = included.filter((c) => c?.under16).length;
    const summary = count + " at home, " + young + " under 16";
    if (info.some((c) => c && c.age >= 18 && !c.counts))
      return submit(
        "Not sure",
        { sharedAdults: true, young: "", first: "", childSummary: undefined },
        "Adult living at home, check family support",
      );
    submit(
      String(included.length),
      {
        young: String(young),
        childcareCount: info.filter((c) => c?.childcare).length,
        childDisabled: info.filter(
          (c, i) =>
            c?.counts &&
            disabilities[i] === "Disability payment at another rate",
        ).length,
        childSevere: info.filter(
          (c, i) =>
            c?.counts &&
            [
              "Highest care or enhanced daily living award",
              "Registered blind or severely sight impaired without a payment",
            ].includes(disabilities[i]),
        ).length,
        childSight: info.filter(
          (c, i) =>
            c?.counts &&
            disabilities[i] ===
              "Registered blind or severely sight impaired without a payment",
        ).length,
        childExempt: info.some(
          (c, i) =>
            c &&
            c.age < 18 &&
            [
              "Disability payment at another rate",
              "Highest care or enhanced daily living award",
            ].includes(disabilities[i]),
        ),
        childNeeds: info.some(
          (c, i) =>
            c?.counts &&
            [
              "Extra help needed, no award yet",
              "Registered blind or severely sight impaired without a payment",
              unsure,
            ].includes(disabilities[i]),
        ),
        childUnknown: info.some(
          (c, i) => c?.counts && disabilities[i] === unsure,
        ),
        first: included.some((c) => c?.older) ? "Yes" : "No",
        bestStart: included.some((c) => c?.bestStart),
        bestFoods: included.some((c) => c?.bestFoods),
        childSummary: summary,
      },
      summary,
    );
  }
  return (
    <>
      <Field
        label="Children and young people under 20"
        v={n}
        set={(v) => {
          N(v);
          setDisabilities({});
          set([]);
          M("");
        }}
        whole
        max={30}
      />
      {count > 0 && (
        <>
          <p>
            Are you or your partner mainly responsible for all of them? If
            checking for someone else, answer for their family.
          </p>
          <Choices items={["Yes", "No", unsure]} value={main} set={M} />
        </>
      )}
      {main === "Yes" &&
        list.map((r, i) => (
          <div className={s.group} key={i}>
            <label className={s.field}>
              Child {i + 1} · date of birth
              <input
                type="date"
                value={r.birth}
                max={ukToday()}
                onChange={(e) => {
                  update(i, { birth: e.target.value, study: "" });
                  setDisabilities({ ...disabilities, [i]: "" });
                }}
              />
            </label>
            {r.birth && !info[i] && (
              <p role="alert">Check this date. Include only people under 20.</p>
            )}
            {info[i]?.ask && (
              <>
                <p>
                  Are they still at school, studying full time up to Scottish
                  Highers or similar, or in approved unpaid training?
                </p>
                <p>
                  They must have started, enrolled or been accepted before
                  turning 19. A university degree or paid apprenticeship doesn’t
                  count here.
                </p>
                <Choices
                  items={["Yes", "No", unsure]}
                  value={r.study}
                  set={(study) => update(i, { ...r, study })}
                />
              </>
            )}
            {info[i]?.counts && (
              <>
                <Select
                  label="Does this child get disability support?"
                  v={disabilities[i] ?? ""}
                  set={(value) =>
                    setDisabilities({ ...disabilities, [i]: value })
                  }
                  items={[
                    "No",
                    "Extra help needed, no award yet",
                    "Highest care or enhanced daily living award",
                    "Registered blind or severely sight impaired without a payment",
                    "Disability payment at another rate",
                    unsure,
                  ]}
                />
                <p>
                  Include Child Disability Payment, DLA, PIP or Adult Disability
                  Payment. If the child is registered blind or severely sight
                  impaired and also gets a disability payment, choose the
                  highest rate option. Choose Not sure if you need help.
                </p>
              </>
            )}
          </div>
        ))}
      {count > 0 && (
        <p>
          Birthdays stay in this page while you check. They aren’t included in
          the plan.
        </p>
      )}
      <Next
        ready={n === "0" || (count > 0 && !!main && (main !== "Yes" || ready))}
        run={finish}
      />
      <button className={s.secondary} type="button" onClick={skip}>
        I’m not sure about the children’s details
      </button>
    </>
  );
}
function Care({ submit }: { submit: Submit }) {
  const [items, set] = useDraft<string[]>("items", []),
    [when, W] = useDraft("when", ""),
    [duration, D] = useDraft("duration", ""),
    [day, setDay] = useDraft("day", ""),
    [night, setNight] = useDraft("night", "");
  const byDay = when === "Daytime" || when === "Day and night";
  const byNight = when === "At night" || when === "Day and night";
  const evidence = {
    day: byDay ? day : "",
    night: byNight ? night : "",
    duration,
  };
  const needs = items.some((x) => support.includes(x));
  return (
    <>
      <Multi
        items={[...support, "None of these", unsure]}
        selected={items}
        exclusive={["None of these", unsure]}
        change={(next) => {
          set(next);
          if (!next.some((x) => support.includes(x))) {
            W("");
            D("");
            setDay("");
            setNight("");
          }
        }}
      />
      {needs && (
        <>
          <Select
            label="When is help needed?"
            items={["Daytime", "At night", "Day and night", unsure]}
            v={when}
            set={W}
          />
          {byDay && (
            <Select
              label="How much help is needed during the day?"
              items={careOptions.day}
              v={day}
              set={setDay}
            />
          )}
          {byNight && (
            <Select
              label="How much help is needed at night?"
              items={careOptions.night}
              v={night}
              set={setNight}
            />
          )}
          <p>
            Think about how often help is needed within a day or night. For
            example, getting dressed once each morning counts as once a day.
          </p>
          <Select
            label="How long has this been going on?"
            items={["Less than six months", "Six months or more", unsure]}
            v={duration}
            set={D}
          />
          <p>
            These answers help us suggest a check. Only Social Security Scotland
            can decide an award.
          </p>
        </>
      )}
      <Next
        ready={
          needs
            ? !!(when && duration && (!byDay || day) && (!byNight || night))
            : !!items.length
        }
        run={() =>
          submit(
            needs
              ? when === unsure
                ? unsure
                : when === "Day and night"
                  ? HELP.both
                  : HELP.either
              : items.includes(unsure)
                ? unsure
                : "No",
            {
              careEvidence: needs ? evidence : undefined,
              careReview: needs && !careRate(evidence),
            },
            needs
              ? [items.join(", "), when, evidence.day, evidence.night, duration]
                  .filter(Boolean)
                  .join(" · ")
              : items[0],
          )
        }
      />
    </>
  );
}
function Disability({
  submit,
  forCarer,
  rated,
}: {
  submit: Submit;
  forCarer: boolean;
  rated: boolean;
}) {
  const [name, N] = useDraft("name", ""),
    [part, P] = useDraft("part", "");
  const i = awards.indexOf(name),
    parts =
      i === 2 || i === 3
        ? [
            ...(rated
              ? ratedParts.living
              : ["Daily living (with or without mobility)"]),
            "Mobility only",
            unsure,
          ]
        : i >= 4 && i <= 6
          ? [
              ...(rated ? ratedParts.care : ["Middle or highest care rate"]),
              "Lowest care rate",
              "Mobility only",
              unsure,
            ]
          : [];
  const value = componentFor(name, part);
  const route =
    name === unsure ? unsure : name === "No disability payment" ? "No" : "Yes";
  return (
    <>
      <Choices
        items={awards.filter(
          (n) => forCarer || n !== "Child Disability Payment",
        )}
        value={name}
        set={(v) => {
          N(v);
          P("");
        }}
      />
      {parts.length > 0 && (
        <fieldset>
          <legend>Which part does the letter show?</legend>
          {rated && (i === 2 || i === 3) && (
            <p>Go by the daily living rate. The mobility rate is separate.</p>
          )}
          <Choices items={parts} value={part} set={P} />
        </fieldset>
      )}
      <Next
        ready={!!name && (!parts.length || !!part)}
        run={() =>
          submit(
            forCarer ? value : route,
            forCarer
              ? {}
              : {
                  component: value,
                  awardName: name,
                  enhanced:
                    rated && route === "Yes"
                      ? enhancedFor(name, part)
                      : undefined,
                },
            [name, part].filter(Boolean).join(", "),
          )
        }
      />
    </>
  );
}
function Caring({ submit }: { submit: Submit }) {
  const [does, set] = useDraft("does", ""),
    [days, D] = useDraft("days", ""),
    [hours, H] = useDraft("hours", "");
  const sum = careHours(days, hours);
  return (
    <>
      <Choices items={["Yes", "No", unsure]} value={does} set={set} />
      {does === "Yes" && (
        <>
          <div className={s.pair}>
            <Field label="Days each week" v={days} set={D} whole max={7} />
            <Field label="Hours on those days" v={hours} set={H} max={24} />
          </div>
          {sum !== null && (
            <p className={s.summary}>
              {sum} hours a week.{" "}
              {sum >= 35
                ? "That reaches 35 hours."
                : "That’s below 35 hours. If it varies, ask for a check."}
            </p>
          )}
          <p>
            Count unpaid care for one person, including shopping and keeping
            them safe. Leave out work as a paid care worker.
          </p>
        </>
      )}
      <Next
        ready={!!does && (does !== "Yes" || (sum !== null && sum > 0))}
        run={() =>
          submit(
            does === "Yes" ? (sum! >= 35 ? "Yes" : "No") : does,
            {},
            does === "Yes" ? sum + " hours a week" : does,
          )
        }
      />
      {does === "Yes" && (
        <button
          type="button"
          className={s.secondary}
          onClick={() => submit(unsure)}
        >
          My hours vary
        </button>
      )}
    </>
  );
}
const exceptions = [
  "Self employment",
  "Studying full time",
  "A pension, maintenance for an adult or other income we haven’t asked about",
  "An extra amount because benefits changed to Universal Credit",
  "A visa or residence rule might affect benefits",
  "Another property or money I can’t use",
  "Temporary or supported housing",
];
function Screen({ submit, pensions }: { submit: Submit; pensions: boolean }) {
  const [items, set] = useDraft<string[]>("items", []);
  return (
    <>
      <p>
        {pensions
          ? "Leave out disability and carer payments you’ve already told us about."
          : "Leave out wages, Universal Credit, Child Benefit, Scottish Child Payment and child maintenance here. We’ve already asked about disability and carer payments."}
      </p>
      <Multi
        selected={items}
        change={set}
        items={[
          ...(pensions
            ? [
                "Paid work",
                "Rent from another home",
                "A pension I could take but have put off",
                "Another property or money I can’t use",
                "Other income besides pensions and savings",
                "A visa or residence rule may affect benefits",
              ]
            : exceptions),
          "None of these",
          unsure,
        ]}
      />
      <Next
        ready={!!items.length}
        run={() =>
          submit(
            items.includes("None of these")
              ? "Yes"
              : items.includes(unsure)
                ? unsure
                : "No",
            {},
            items.join(", "),
          )
        }
      />
    </>
  );
}
const partnerParts: Record<string, string> = {
  "Attendance Allowance, Pension Age Disability Payment or Armed Forces Independence Payment":
    "Yes",
  "Daily living part of Adult Disability Payment or PIP": "Yes",
  "Middle or highest care rate of DLA or Scottish Adult DLA": "Yes",
  "Mobility only or the lowest care rate": "No",
  "Not sure": "Not sure",
};
const partnerRates: Record<string, [string, string]> = {
  "Enhanced daily living, or highest rate care": ["Yes", "Yes"],
  "Standard daily living, or middle rate care": ["Yes", "No"],
  "One of those, not sure which rate": ["Yes", "Not sure"],
  "Armed Forces Independence Payment": ["Yes", "Yes"],
  "Mobility only or the lowest care rate": ["No", "No"],
  "Not sure": ["Not sure", "Not sure"],
};
function PartnerCare({ submit, rated }: { submit: Submit; rated: boolean }) {
  const [items, set] = useDraft<string[]>("items", []),
    [award, A] = useDraft("award", ""),
    [part, setPart] = useDraft("part", ""),
    [amount, N] = useDraft("amount", "");
  const disabled = items.includes("Gets a disability payment");
  const partnerComponent = !disabled
    ? undefined
    : rated
      ? partnerRates[part]?.[0]
      : partnerParts[part];
  const partnerEnhanced =
    disabled && rated ? partnerRates[part]?.[1] : undefined;
  const caring = items.includes("Provides care for at least 35 hours a week");
  const paid = caring && award === "Yes, money is paid";
  return (
    <>
      <Multi
        items={[
          "Needs help with everyday tasks or staying safe",
          "Gets a disability payment",
          "Provides care for at least 35 hours a week",
          "None of these",
          unsure,
        ]}
        selected={items}
        change={set}
      />
      <p>
        Count Attendance Allowance, Pension Age Disability Payment, Adult
        Disability Payment, PIP, DLA or Scottish Adult DLA.
      </p>
      {disabled && (
        <Select
          label="Which disability payment does the partner get?"
          v={part}
          set={setPart}
          items={Object.keys(rated ? partnerRates : partnerParts)}
        />
      )}
      {caring && (
        <Select
          label="Does the partner get Carer Support Payment or Carer’s Allowance?"
          v={award}
          set={A}
          items={[
            "Yes, money is paid",
            "Yes, but the award pays £0",
            "No, but the person gets a qualifying disability payment",
            "No qualifying payment",
            unsure,
          ]}
        />
      )}
      {caring && (
        <p>
          Check{" "}
          <a
            href="https://www.mygov.scot/qualifying-benefits"
            target="_blank"
            rel="noreferrer"
          >
            which payments count
          </a>{" "}
          for the person receiving care.
        </p>
      )}
      {paid && (
        <Field
          label="Weekly payment without supplements"
          v={amount}
          set={N}
          pounds
          max={86.45}
        />
      )}
      <Next
        ready={
          !!items.length &&
          (!disabled || !!part) &&
          (!caring || !!award) &&
          (!paid || (valid(amount, 86.45) && +amount > 0))
        }
        run={() =>
          submit(items.join(", "), {
            partnerDisabled: disabled,
            partnerComponent,
            partnerEnhanced,
            partnerHelp: items.includes(
              "Needs help with everyday tasks or staying safe",
            ),
            partnerCarer: caring
              ? award.startsWith("No, but")
                ? "Eligible care"
                : award
              : "",
            partnerPaid: paid ? amount : undefined,
          })
        }
      />
      {paid && (
        <button
          type="button"
          className={s.link}
          onClick={() =>
            submit(items.join(", "), {
              partnerCarer: unsure,
              partnerDisabled: disabled,
              partnerComponent,
              partnerEnhanced,
              partnerHelp: items.includes(
                "Needs help with everyday tasks or staying safe",
              ),
            })
          }
        >
          I don’t know the amount
        </button>
      )}
    </>
  );
}
export function Guided({
  k,
  a,
  areas,
  submit,
  other,
}: {
  k: Key;
  a: Answers;
  areas: Areas;
  other: boolean;
  submit: Submit;
}) {
  let content;
  switch (k) {
    case "council":
      content = <Location a={a} areas={areas} submit={submit} />;
      break;
    case "partnerCare":
      content = <PartnerCare submit={submit} rated={working(a)} />;
      break;
    case "household":
      content = <People a={a} submit={submit} />;
      break;
    case "children":
      content = <Children submit={submit} />;
      break;
    case "help":
      content = <Care submit={submit} />;
      break;
    case "disability":
    case "carerQualifies":
      content = (
        <Disability
          submit={submit}
          forCarer={k === "carerQualifies"}
          rated={k === "disability" && working(a)}
        />
      );
      break;
    case "caring":
      content = <Caring submit={submit} />;
      break;
    case "workSimple":
    case "simple":
      content = <Screen pensions={k === "simple"} submit={submit} />;
      break;
    case "liable":
      content = (
        <Choices
          items={[
            other ? "Their name or their partner’s" : "My name or my partner’s",
            "Someone else’s name",
            "The home is exempt",
            unsure,
          ]}
          value=""
          set={(v) =>
            submit(
              v === unsure ? unsure : v.includes("partner") ? "Yes" : "No",
              {},
              v,
            )
          }
        />
      );
      break;
    case "guarantee":
      content = (
        <>
          <div className={s.summary}>
            <strong>Example from a Pension Credit letter</strong>
            <p>Guarantee Credit … £24.50 a week</p>
            <p>Savings Credit … £0.00 a week</p>
          </div>
          <p>
            Look for the amount next to Guarantee Credit, even if Savings Credit
            appears too.
          </p>
          <Choices
            items={[
              "Guarantee Credit is more than £0",
              "Only Savings Credit is paid",
              "I can’t check the letter",
            ]}
            value=""
            set={(v) =>
              submit(
                v.startsWith("Guarantee")
                  ? "Yes"
                  : v.startsWith("Only")
                    ? "No"
                    : unsure,
                {},
                v,
              )
            }
          />
        </>
      );
      break;
    default:
      content = <Finance k={k} a={a} submit={submit} />;
  }
  return <div className={s.wrapper}>{content}</div>;
}
