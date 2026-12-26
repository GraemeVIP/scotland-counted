import { councils } from "@/lib/data/councils";
import { councilTaxByBand } from "@/lib/data/councilTax";
import { meta } from "@/lib/seo";
import Calculator from "./Calculator";
export const metadata = meta({
  title: "Scottish benefits calculator",
  description:
    "Check Universal Credit, Scottish Child Payment, Pension Credit and Council Tax support. Get a free checklist for your household.",
  path: "/benefits-calculator",
  image: "/og?path=%2Fbenefits-calculator&v=glasgow",
  imageAlt: "Scottish benefits calculator. A man walking through Glasgow city centre.",
});
export default function Page() {
  return (
    <Calculator
      areas={councils
        .map(({ name, slug, code }) => ({
          name,
          code,
          slug,
          rates: councilTaxByBand[slug],
        }))
        .sort((a, b) => a.name.localeCompare(b.name, "en-GB"))}
    />
  );
}
