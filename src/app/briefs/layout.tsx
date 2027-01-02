import Link from "@/components/IntentLink";
import { BrandLogo } from "@/components/BrandLogo";
import styles from "./briefs.module.css";

export default function BriefsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.shell}>
      <a className="skip-link" href="#brief-main">
        Skip to evidence brief
      </a>
      <header className={`${styles.header} no-print`}>
        <div className={styles.headerInner}>
          <Link href="/for-organisations" className={styles.brandLink}>
            <BrandLogo tone="adaptive" height={24} />
            <span className={styles.briefPill}>Local Evidence Brief</span>
            <span className={styles.brandUrl}>scotlandcounted.org.uk</span>
          </Link>
          <nav className={styles.headerNav} aria-label="Evidence brief navigation">
            <Link href="/the-count" className={styles.navPill}>
              Free weekly email
            </Link>
            <Link href="/for-organisations#evidence-briefs" className={styles.navPill}>
              All 32 councils
            </Link>
            <Link href="/" className={styles.navPill}>
              Main site
            </Link>
          </nav>
        </div>
      </header>
      <main id="brief-main" className={styles.main}>
        {children}
      </main>
    </div>
  );
}
