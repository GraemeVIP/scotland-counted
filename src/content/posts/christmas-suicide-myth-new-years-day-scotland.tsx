import Link from "@/components/IntentLink";
import { Aside, BigStat, H2, H3, Lead, LI, P, PostCTA, Prose, UL } from "@/components/Prose";
import Figure, { DataTable } from "@/components/charts/Figure";

const HOLIDAY_RISK_ROWS = [
  {
    day: "Christmas Eve (self-harm)",
    changePct: -26,
    riskRatio: "0.74",
    note: "Lower than an average day",
  },
  {
    day: "Christmas Day (suicide)",
    changePct: -17,
    riskRatio: "0.83",
    note: "17% lower than an average day",
  },
  {
    day: "Average day",
    changePct: 0,
    riskRatio: "1.00",
    note: "Baseline",
  },
  {
    day: "New Year's Day (suicide)",
    changePct: 33,
    riskRatio: "1.33",
    note: "33% higher than an average day",
  },
] as const;

function SignedBar({
  value,
  minNeg,
  maxPos,
  colorVar,
}: {
  value: number;
  minNeg: number;
  maxPos: number;
  colorVar: string;
}) {
  const span = minNeg + maxPos;
  const zeroPct = (minNeg / span) * 100;
  const widthPct = (Math.min(Math.abs(value), value < 0 ? minNeg : maxPos) / span) * 100;
  const leftPct = value < 0 ? zeroPct - widthPct : zeroPct;
  return (
    <div className="relative h-4 overflow-hidden rounded-full bg-[var(--surface-2)]" aria-hidden="true">
      <div className="absolute inset-y-0 w-px bg-[var(--rule-strong)]" style={{ left: `${zeroPct}%` }} />
      {value !== 0 && (
        <div
          className="absolute inset-y-0 rounded-full"
          style={{
            background: `var(${colorVar})`,
            width: `${Math.max(widthPct, 2)}%`,
            left: `${leftPct}%`,
          }}
        />
      )}
    </div>
  );
}

function HolidayRiskChart() {
  return (
    <div className="not-prose my-8">
      <Figure
        n={1}
        title="Risk drops at Christmas, then jumps on 1 January"
        sub="Change in daily risk against an average day (0%) · 2025 meta-analysis of 28 studies"
        legend={[
          { name: "Lower than average", colorVar: "--good" },
          { name: "Higher than average", colorVar: "--action" },
        ]}
        caption="Pooled results from 28 studies covering over 2.18 million deaths. Source: Frontiers in Public Health (2025)."
        table={
          <DataTable
            head={["Day", "Change vs average", "Risk ratio", "Plain meaning"]}
            rows={HOLIDAY_RISK_ROWS.map((row) => [
              row.day,
              row.changePct > 0 ? `+${row.changePct}%` : row.changePct < 0 ? `${row.changePct}%` : "0%",
              row.riskRatio,
              row.note,
            ])}
          />
        }
      >
        <div
          className="mt-6 space-y-3.5"
          role="img"
          aria-label="Bar chart showing risk drops 26% for self-harm on Christmas Eve and 17% for suicide on Christmas Day, then jumps 33% above average on New Year's Day."
        >
          {HOLIDAY_RISK_ROWS.map((row) => {
            const colorVar = row.changePct < 0 ? "--good" : row.changePct > 0 ? "--action" : "--brand";
            const label = row.changePct > 0 ? `+${row.changePct}%` : row.changePct < 0 ? `${row.changePct}%` : "0%";
            return (
              <div
                key={row.day}
                className="grid grid-cols-[11rem_1fr_4rem] sm:grid-cols-[14rem_1fr_4.5rem] items-center gap-3"
              >
                <span
                  className={`text-[15px] leading-[1.35] ${
                    row.changePct !== 0 ? "font-[650] text-[var(--ink)]" : "text-[var(--ink-2)]"
                  }`}
                >
                  {row.day}
                </span>
                <SignedBar value={row.changePct} minNeg={30} maxPos={38} colorVar={colorVar} />
                <span className="tnum text-right text-[15px] font-[620] text-[var(--ink)]">{label}</span>
              </div>
            );
          })}
        </div>
      </Figure>
    </div>
  );
}

function SupportNowBox() {
  return (
    <div className="not-prose my-7 rounded-[var(--r-m)] bg-[var(--surface)] border border-[var(--rule)] border-l-[5px] border-l-[var(--good)] p-5 sm:p-6">
      <p className="ui text-[13px] font-[650] uppercase tracking-[0.06em] text-[var(--good-text)]">
        Free help in Scotland right now
      </p>
      <p className="mt-1.5 text-[19px] font-[650] leading-[1.35] text-[var(--ink)]">
        If tonight feels too heavy, you do not have to face it alone.
      </p>
      <p className="mt-2 text-[16px] leading-[1.55] text-[var(--ink-2)]">
        Every service below is free and private. If you or a friend are in danger right now,{" "}
        <a href="tel:999" className="font-[650] underline text-[var(--ink)]">
          call 999
        </a>{" "}
        or go to A&amp;E.
      </p>
      <div className="mt-4 grid gap-2.5 sm:grid-cols-2 text-[15px] leading-[1.45]">
        <div className="rounded-[var(--r-s)] bg-[var(--surface-2)] px-4 py-3">
          <p className="font-[650] text-[var(--ink)]">
            Samaritans:{" "}
            <a href="tel:116123" className="underline">
              116 123
            </a>
          </p>
          <p className="text-[var(--ink-2)]">Free, 24 hours a day, every day of the year.</p>
        </div>
        <div className="rounded-[var(--r-s)] bg-[var(--surface-2)] px-4 py-3">
          <p className="font-[650] text-[var(--ink)]">
            Breathing Space:{" "}
            <a href="tel:0800838587" className="underline">
              0800 83 85 87
            </a>
          </p>
          <p className="text-[var(--ink-2)]">Scotland phone and webchat. Evenings and all weekend.</p>
        </div>
        <div className="rounded-[var(--r-s)] bg-[var(--surface-2)] px-4 py-3">
          <p className="font-[650] text-[var(--ink)]">
            NHS 24:{" "}
            <a href="tel:111" className="underline">
              Call 111
            </a>
          </p>
          <p className="text-[var(--ink-2)]">Open 24/7. Pick the Mental Health Hub option.</p>
        </div>
        <div className="rounded-[var(--r-s)] bg-[var(--surface-2)] px-4 py-3">
          <p className="font-[650] text-[var(--ink)]">
            Shout:{" "}
            <a href="sms:85258?&body=SHOUT" className="underline">
              Text SHOUT to 85258
            </a>
          </p>
          <p className="text-[var(--ink-2)]">Free, quiet text help if you cannot talk out loud.</p>
        </div>
      </div>
      <p className="mt-4 text-[15px] font-[600]">
        <Link href="/suicide-scotland-statistics-and-support" className="underline text-[var(--brand)]">
          Open our full Scottish suicide data and 1-minute Safety Plan →
        </Link>
      </p>
    </div>
  );
}

export default function ChristmasSuicideMythNewYearsDayScotland() {
  return (
    <Prose>
      <SupportNowBox />

      <Lead>
        Most people think suicide spikes on Christmas Day. Big studies prove the opposite. Risk drops on 25 December, then jumps sharply on New Year&apos;s Day.
      </Lead>

      <P>
        This matters if you are having a hard winter. It also matters if you worry about a mate. Too many people check in on 25 December, then go quiet when 1 January hits.
      </P>

      <P>
        Need the full Scottish numbers or a free 1-minute Safety Plan? Visit our{" "}
        <Link href="/suicide-scotland-statistics-and-support" className="underline font-[580]">
          Scotland suicide data and 24/7 support guide
        </Link>
        .
      </P>

      <H2 id="what-the-data-shows">What the big data shows</H2>

      <P>
        Large UK and world studies tell the same clear story. Christmas Eve and Christmas Day show a dip. The real peak comes a week later on 1 January.
      </P>

      <BigStat
        value="+33%"
        label="Higher suicide risk on New Year's Day than a normal day"
        exact="Christmas Day is 17% lower (risk ratio 0.83). New Year's Day is 33% higher (risk ratio 1.33). Frontiers in Public Health (2025), 28 studies, 2.18 million deaths."
      />

      <HolidayRiskChart />

      <UL>
        <LI>
          <strong>Christmas dip:</strong> A 2025 meta-analysis looked at 2.18 million deaths across 28 studies. Suicide risk was 17% lower on Christmas Day (a risk ratio of 0.83). Self-harm also fell on Christmas Eve (a risk ratio of 0.74).
        </LI>
        <LI>
          <strong>UK proof including Scotland:</strong> A major UK mental health study found the same dip over Christmas. The drop was strongest in women.
        </LI>
        <LI>
          <strong>New Year&apos;s Day jump:</strong> A 2024 British Medical Journal study looked at 1.7 million deaths in 26 countries. Both studies flagged 1 January as a peak day. Mondays were the other main peak.
        </LI>
        <LI>
          <strong>Winter is not the peak:</strong> In UK data, December sits lower than January. Wider peaks tend to fall in spring, not mid-winter.
        </LI>
      </UL>

      <H2 id="scotland-data-quirks">What Scotland&apos;s own numbers show</H2>

      <P>
        National Records of Scotland logged 703 probable suicide deaths in 2025. That is 14.2 per 100,000 people. See the Scottish trend, age figures, and local support on our{" "}
        <Link href="/suicide-scotland-statistics-and-support" className="underline font-[580]">
          Scottish suicide stats and support page
        </Link>
        .
      </P>

      <P>
        Scotland&apos;s records office does not publish a daily Christmas count. Two quirks can trip you up in monthly charts.
      </P>

      <H3>1. Date logged is not the date of death</H3>

      <P>
        Official monthly charts count when a death was logged, not when it took place. Offices shut over Christmas and Hogmanay. Sudden deaths also go to the Procurator Fiscal first.
      </P>

      <P>
        So late December deaths often roll into January counts. Even so, official Scottish figures in 2023 showed December was lower than any of the past five Decembers.
      </P>

      <H3>2. Small local totals bounce around</H3>

      <P>
        Local Health Board reviews cover far fewer deaths than all of Scotland. In a small group, one month can look high by chance.
      </P>

      <P>
        NHS Tayside looked at 320 deaths from 2020 to 2024. December had the highest share at 11%. May had the lowest at 7%. That is normal small-area bounce, not a national Christmas spike.
      </P>

      <H2 id="why-new-year-hits-hard">Why Christmas dips and New Year hits hard</H2>

      <P>
        Experts call the New Year rebound the &ldquo;broken promise effect&rdquo;. On 25 December, visits, texts, and meals act like a short shield. Even brief company can hold the dark back for a day.
      </P>

      <P>
        Then the noise stops. Being alone hits back hard. Scottish data also shows drinking peaks in December. Heavy booze, empty rooms, and bills collide on 1 January.
      </P>

      <P>
        There is another part charts cannot count. It is not just that people leave after Christmas. It is the dread of facing another whole year of hell.
      </P>

      <P>
        Every ad and TV show screams &ldquo;fresh start&rdquo;. When your life still hurts, a new year does not feel fresh. It feels like twelve more months of the same slog.
      </P>

      <H2 id="step-off-the-calendar">Step off the calendar</H2>

      <P>
        One way to take the sting out of 1 January is simple. Stop letting a calendar run your head.
      </P>

      <Aside title="A different way to look at 1 January">
        <p>
          Dates only have power because we hand it to them. Forget the countdown. Step back from the calendar. Treat 1 January like any plain Tuesday in March.
        </p>
        <p>
          Stop tracking the days. Stop keeping score against a calendar. Treat each day as its own win, just the same as the day before.
        </p>
      </Aside>

      <P>
        You do not have to fix a whole year on 1 January. You do not have to set goals or act bright. You only have to get through today.
      </P>

      <H2 id="if-you-are-at-risk">If you are struggling right now: what to do</H2>

      <P>
        You do not have to wait for breaking point. Small steps work better than big plans when your head is loud.
      </P>

      <UL>
        <LI>
          <strong>Talk or text tonight:</strong> Call Samaritans on{" "}
          <a href="tel:116123" className="underline font-[580]">
            116 123
          </a>
          . Call Breathing Space on{" "}
          <a href="tel:0800838587" className="underline font-[580]">
            0800 83 85 87
          </a>
          . Or text <strong>SHOUT</strong> to{" "}
          <a href="sms:85258?&body=SHOUT" className="underline font-[580]">
            85258
          </a>
          . None go on your work file.
        </LI>
        <LI>
          <strong>Buy yourself 24 hours:</strong> The New Year wave is sharp, but it passes. Put off big choices until tomorrow. Then do the same again.
        </LI>
        <LI>
          <strong>Skip alcohol for a few days:</strong> Booze numbs pain for an hour. Then it drags mood straight down the next morning.
        </LI>
        <LI>
          <strong>Make a 1-minute Safety Plan:</strong> Use the free private tool on our{" "}
          <Link href="/suicide-scotland-statistics-and-support" className="underline font-[580]">
            Scotland suicide support page
          </Link>
          . Keep key names ready before a bad night hits.
        </LI>
        <LI>
          <strong>Freeze money panic fast:</strong> Bills and debt pile on real stress. Use our{" "}
          <Link href="/struggling-right-now-scotland" className="underline font-[580]">
            urgent Scottish money help hub
          </Link>{" "}
          for Crisis Grants and free debt freeze help.
        </LI>
        <LI>
          <strong>Not safe right now?</strong> Call{" "}
          <a href="tel:999" className="underline font-[580]">
            999
          </a>
          , call NHS 24 on{" "}
          <a href="tel:111" className="underline font-[580]">
            111
          </a>
          , or walk into A&amp;E.
        </LI>
      </UL>

      <H2 id="worried-about-a-friend">If you are worried about a friend</H2>

      <P>
        You do not need special training to help a mate. Showing up after Christmas matters more than most people know.
      </P>

      <UL>
        <LI>
          <strong>Check in on 1 January and the week after:</strong> Send a plain text once the festive rush dies down. That is when the crash often lands.
        </LI>
        <LI>
          <strong>Ask the plain question:</strong> Ask, &ldquo;Are you thinking about ending your life?&rdquo; Studies show asking does not plant the idea. It often brings relief.
        </LI>
        <LI>
          <strong>Listen more than you talk:</strong> You do not need to fix their life tonight. Make a cup of tea and stay on the line. Let them speak without judgement.
        </LI>
        <LI>
          <strong>Help with one small step:</strong> Sit with them while they phone NHS 24 on 111 or Breathing Space. Offer a lift to their GP if they feel stuck.
        </LI>
        <LI>
          <strong>Do not keep danger a secret:</strong> If they feel unsafe right now, stay with them. Call 999 or go to A&amp;E together.
        </LI>
      </UL>

      <PostCTA
        title="Full Scottish suicide data, proven steps and 24/7 support"
        body="See the latest official Scottish figures, read what medical tests prove helps, and build a private 1-minute Safety Plan."
        href="/suicide-scotland-statistics-and-support"
        cta="Open Scotland suicide support guide"
      />

      <Aside title="Safe reporting note">
        <p>
          This piece follows Samaritans media rules. No methods are named, and free 24/7 Scottish help comes first.
        </p>
      </Aside>
    </Prose>
  );
}
