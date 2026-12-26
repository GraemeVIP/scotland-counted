import Link from "@/components/IntentLink";
import { meta } from "@/lib/seo";
import { getSources } from "@/lib/data/sources";
import { quiz } from "@/lib/data/quiz";
import Quiz from "@/components/Quiz";
import Breadcrumbs from "@/components/Breadcrumbs";
import styles from "@/components/quiz.module.css";

const path = "/poverty-in-scotland-quiz";
export const metadata = meta({
  title: "Poverty in Scotland quiz | Six questions",
  description: "How much do you know about poverty in Scotland? Try six quick questions on wages, bills and child poverty. See the figures behind each answer.",
  path,
});

export default function QuizPage() {
  return <>
    <Breadcrumbs crumbs={[{name:"Home",path:"/"},{name:"Quiz",path}]}/>
    <div className={styles.page}>
      <header>
        <p>{quiz.length} questions · About 90 seconds</p>
        <h1>Poverty in Scotland quiz</h1>
      </header>
      <Quiz />
      <details className={styles.sources}>
        <summary>Where the figures come from</summary>
        {getSources(["ecp","sg-poverty-2026","targets","minimum-wage-2026","scottish-tax-2026","scottish-water-2026"]).map(s =>
          <a key={s.id} href={s.url} target="_blank" rel="noopener noreferrer">{s.title} ↗<span>{s.publisher}</span></a>)}
        <Link href="/corrections">Tell us about a mistake →</Link>
      </details>
    </div>
  </>;
}
