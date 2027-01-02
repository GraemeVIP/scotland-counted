export default function CouncilWatch({ councilName }: { councilName?: string }) {
  const area = councilName?.replace(/ Council$/, "") ?? "your area";
  return <p className="mt-8 text-[18px] leading-relaxed">
    Want to know how spending and services in {area} change next year?{" "}
    <a href="#the-count" className="font-semibold text-[var(--action-text)] underline underline-offset-4">Join The Count for free weekly updates</a>.
  </p>;
}
