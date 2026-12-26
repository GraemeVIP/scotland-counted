import { meta } from "@/lib/seo";
import { topics } from "@/lib/data/scotlandQuizzes";
import Quiz from "@/components/Quiz";

export const metadata = meta({
  title: "Poverty in Scotland quiz | Six questions",
  description: "How much do you know about poverty in Scotland? Try six quick questions on wages, bills and child poverty. See the figures behind each answer.",
  path: "/poverty-in-scotland-quiz",
});

export default function PovertyQuizPage() {
  return <Quiz topic={topics.find(t=>t.id==="poverty")!}/>;
}
