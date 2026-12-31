import Link from "@/components/IntentLink";
import { postPath } from "@/lib/routeMap";

/**
 * The £100 energy payment goes by council tax band, so this sits next to the
 * prices wherever a band is shown.
 *
 * Says nothing about the date itself: that lives on the guide, in one place.
 */
export default function EnergyPaymentNote({
  band,
  council,
  className = "mt-6",
}: {
  /** A single band's page. Leave out where every band is on show. */
  band?: string;
  council?: string;
  className?: string;
}) {
  return (
    <p
      className={`${className} max-w-[760px] rounded-[var(--r-s)] border-l-[4px] border-[var(--action)] bg-[var(--surface-2)] px-5 py-4 text-[16px] leading-[1.6] text-[var(--ink-2)]`}
    >
      <strong className="text-[var(--ink)]">£100 energy payment{band ? " for Band " + band : ""}</strong>{" "}
      The council uses your main home and bill on 30 November 2026.{" "}
      {band && "EFGH".includes(band)
        ? "Check whether you had Council Tax Reduction or a qualifying exemption. "
        : "If you paid in full, you could still qualify. "}
      <Link href={postPath("100-energy-payment-scotland") + (council ? "#credit-" + council : "#council-check")}>
        Check your council’s £100 payment update
      </Link>
      .
    </p>
  );
}
