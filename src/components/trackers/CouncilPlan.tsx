import Link from "@/components/IntentLink";
import { plans } from "@/lib/data/councilPlans";

export default function CouncilPlan({ slug, name }: {slug: string; name: string}) {
  const plan = plans[slug];
  return <aside className="mt-5 max-w-[760px] rounded-[var(--r-s)] border border-[var(--rule-strong)] bg-[var(--surface)] px-5 py-4 text-[17px] leading-relaxed">
    <strong>{name} council tax for 2027/28 · {plan.stage}{plan.rate !== undefined && " · " + plan.rate + "%"}</strong>
    <p className="my-2">{plan.note}{plan.meeting && " Budget meeting planned for " + plan.meeting + "."}</p>
    <Link href={"/council-tax-increase-scotland#tax-plan-" + slug}>Check the effect on your band and see the sources</Link>
  </aside>;
}
