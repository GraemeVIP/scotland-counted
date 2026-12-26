import Image from "next/image";
import Link from "@/components/IntentLink";
import { meta } from "@/lib/seo";
import { mixed, mixedQuestions, topics, topicPath } from "@/lib/data/scotlandQuizzes";
import Quiz from "@/components/Quiz";
import s from "./hub.module.css";

type Props = {searchParams:Promise<{topic?:string;round?:string}>};

export async function generateMetadata({ searchParams }: Props) {
  const { topic } = await searchParams;
  const picked = topic === "mixed" ? mixed : topics.find(t => t.id === topic);
  if (picked) {
    return meta({
      title: `${picked.title} | The Scotland quiz`,
      description: `Test yourself with six sourced questions on ${picked.title.toLowerCase()}. ${picked.intro}. Get your score and check every official source.`,
      path: topicPath(picked.id),
    });
  }
  return meta({
    title: "The Scotland quiz | Nine topics and a mixed round",
    description: "Pick a six-question quiz about Scotland. Try NHS Scotland, housing, wages, expenses, poverty or politics. Get your score and see the source for each answer.",
    path: "/quiz",
  });
}

function Arrow() {
  return <svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>;
}

export default async function QuizHub({searchParams}:Props) {
  const {topic,round}=await searchParams;
  const number = typeof round==="string" && /^[0-8]$/.test(round) ? Number(round) : 0;
  const picked = topic==="mixed" ? {...mixed,questions:mixedQuestions(number)} : topics.find(t=>t.id===topic);
  if (picked) return <Quiz key={picked.id+"-"+number} topic={picked} round={number}/>;

  return <div className={s.page}>
    <section className={s.hero} aria-labelledby="quiz-title">
      <Image src={"/images/editorial/"+mixed.image+".webp"} alt="" fill priority sizes="(max-width: 1200px) 100vw, 1152px" className={s.photo}/>
      <div className={s.invite}>
        <p className={s.kicker}>The Scotland quiz</p>
        <h1 id="quiz-title">How well do you <span>know Scotland?</span></h1>
        <p className={s.lede}>Six questions from six different topics.</p>
        <Link href={topicPath("mixed")} className={s.start}>Play the mixed round <Arrow/></Link>
      </div>
    </section>
    <section className={s.choose} aria-labelledby="choose">
      <div className={s.head}><h2 id="choose">Pick a topic</h2><p>6 questions each</p></div>
      <div className={s.grid}>
        {topics.map(t=><Link key={t.id} href={topicPath(t.id)} className={s.topic}>
          <div className={s.image}><Image src={"/images/editorial/"+t.image+".webp"} alt="" fill sizes="(max-width: 760px) 46vw, (max-width: 1200px) 31vw, 376px"/></div>
          <div className={s.caption}>
            <div><h3>{t.title}</h3><p>{t.intro}</p></div>
            <span className={s.go}><Arrow/></span>
          </div>
        </Link>)}
      </div>
    </section>
  </div>;
}
