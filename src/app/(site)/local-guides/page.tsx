import { meta } from "@/lib/seo";
import GuideLocation from "./GuideLocation";
import { councils } from "@/lib/data/councils";

export const metadata = meta({
  title: "Free local guides to print and share",
  description: "Make a one page guide for your home, charity, tenants, staff or school. Add a logo, phone numbers and a QR code. Save a PDF or an image for your phone.",
  path: "/local-guides",
});

export default function LocalGuidesPage() {
  return (
    <div className="mx-auto max-w-[1192px] px-3 pb-8 pt-3 sm:px-6 sm:pt-4">
      <GuideLocation councils={councils.map(({ name, slug }) => ({ name, slug }))} />
    </div>
  );
}
