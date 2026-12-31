import AdviceHeader from "@/components/AdviceHeader";
import Link from "@/components/IntentLink";
import { Page, ContentFrame, CTA } from "@/components/Blocks";
import Breadcrumbs from "@/components/Breadcrumbs";
import { meta } from "@/lib/seo";
import ApplyDirectoryClient from "./ApplyDirectoryClient";
import { Icon } from "./icons";
import styles from "./apply.module.css";

const FACTS = [
  { value: "24", label: "direct official forms and free phone lines." },
  { value: "6", label: "clear groups from sight loss to urgent bills." },
  { value: "£0", label: "every link is free. Never pay a middleman." },
];

export const metadata = meta({
  title: "Where to Apply in Scotland: Direct Links for Benefits & Support",
  description:
    "Skip government website mazes. Direct verified links to apply for Scottish benefits, sight loss tax breaks, free bus passes, Blue Badges, Crisis Grants, and free advice.",
  path: "/where-to-apply-scotland",
});

export default function WhereToApplyScotlandPage() {
  return (
    <>
      <Breadcrumbs
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Benefits", path: "/benefits" },
          { name: "Where to apply", path: "/where-to-apply-scotland" },
        ]}
      />
      <Page>
        <AdviceHeader
          section="Applications in Scotland"
          title="Where to apply for help in Scotland"
          intro="Find the right form or phone number for a benefit, grant or travel pass. Choose what you need and go straight to the team that deals with it."
          action={{ href: "#find-a-form", label: "Find a form" }}
          heading="What you can find here"
          facts={FACTS}
        />

        <ContentFrame>
          <section id="find-a-form" className="scroll-mt-28 pb-12">
            <ApplyDirectoryClient />
          </section>

          <section className="pb-10">
            <div className={styles.note}>
              <span className={styles.noteIcon}>
                <Icon name="link" />
              </span>
              <p>
                <strong>Spot a broken link?</strong> Government pages move. Tell us on our{" "}
                <Link href="/contact">contact page</Link> and we will fix it fast.
              </p>
            </div>
          </section>

          <CTA
            title="Already applied and got turned down?"
            body="A first no can be changed. Check the deadline and see the free steps to ask for a review."
            href="/benefit-or-crisis-grant-rejected-scotland"
            cta="Challenge a refusal"
            secondaryHref="/sight-loss-scotland"
            secondaryCta="Open Sight Loss hub"
          />
        </ContentFrame>
      </Page>
    </>
  );
}
