import Link from "@/components/IntentLink";
import { BrandLogo } from "@/components/BrandLogo";
import { TEACHING_RESOURCES_PATH } from "@/lib/data/classroom";
import styles from "./classroom.module.css";

export default function ClassroomLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.shell}>
      <a className="skip-link" href="#classroom-main">
        Skip to lesson
      </a>
      <header className={`${styles.header} no-print`}>
        <div className={styles.headerInner}>
          <Link href={TEACHING_RESOURCES_PATH} className={styles.brandLink}>
            <BrandLogo tone="adaptive" height={26} />
            <span className={styles.classroomPill}>Classroom</span>
            <span className={styles.brandUrl}>scotlandcounted.org.uk</span>
          </Link>
          <nav className={styles.headerNav} aria-label="Classroom navigation">
            <Link href="/the-count" className={styles.navPill}>
              Free weekly email
            </Link>
            <Link href={`${TEACHING_RESOURCES_PATH}#lesson-packs`} className={styles.navPill}>
              All 8 lessons
            </Link>
            <Link href="/" className={styles.navPill}>
              Main site
            </Link>
          </nav>
        </div>
      </header>
      <main id="classroom-main" className={styles.main}>
        {children}
      </main>
    </div>
  );
}
