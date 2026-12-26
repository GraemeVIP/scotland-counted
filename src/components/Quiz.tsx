"use client";

import { useEffect, useRef, useState } from "react";
import Link from "@/components/IntentLink";
import { topicPath, type Topic } from "@/lib/data/scotlandQuizzes";
import { trackEvent } from "@/lib/analytics";
import Scorecard from "./Scorecard";
import { BinShare } from "./bins/BinShare";
import { CountAfterResult } from "@/components/NewsletterSignup";
import styles from "./quiz.module.css";

export default function Quiz({topic,round=0}:{topic:Topic;round?:number}) {
  const quiz = topic.questions;
  const path = topicPath(topic.id,round);
  const nextRound = topicPath("mixed",(round+1)%9);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const heading = useRef<HTMLHeadingElement>(null);
  const change = useRef(false);
  const reveal = useRef<HTMLDivElement>(null);
  const total = quiz.length;
  const score = answers.filter((answer,i) => answer === quiz[i].answer).length;
  const q = quiz[step];
  const picked = answers[step];
  const answered = picked !== undefined;
  const done = step === total;

  useEffect(() => {
    if (!change.current) return;
    change.current = false;
    heading.current?.focus({preventScroll:true});
    const card = heading.current?.closest("section");
    if (card && (card.getBoundingClientRect().top < 100 || card.getBoundingClientRect().bottom > window.innerHeight)) card.scrollIntoView({block:"start"});
  },[step]);

  useEffect(() => {
    if (!answered || !reveal.current) return;
    const next = reveal.current.querySelector("button");
    next?.focus({preventScroll:true});
    if (next && next.getBoundingClientRect().bottom > window.innerHeight-16) {
      next.scrollIntoView({block:"nearest"});
    }
  }, [answered]);

  function advance() {
    change.current = true;
    if (step === total - 1) trackEvent(topic.id==="poverty" ? "poverty_quiz_complete" : "quiz_complete", {topic:topic.id});
    if (done) setAnswers([]);
    setStep(done ? 0 : step+1);
  }

  return <div className={styles.page}>
    <header className={styles.intro}>
      <Link href="/quiz" className={styles.back}>← All quizzes</Link>
      <h1>{topic.title}</h1>
    </header>
    <section className={styles.card} aria-label={topic.title}>
    <div className={styles.bar}>
      <span>{done ? "Your results" : "Question "+(step+1)+" of "+total}</span>
      <div className={styles.progress} aria-hidden="true">{quiz.map((item,i) =>
        <i key={item.id} data-state={i<answers.length ? answers[i]===item.answer ? "right" : "wrong" : i===step ? "now" : "next"}/>)}</div>
      <span>{done ? "Finished" : score+" right"}</span>
    </div>
    <div className={styles.body}>
      {done ? <>
        <div className={styles.finish}>
          <div className={styles.score} aria-hidden="true">{score}<span>/{total}</span></div>
          <div>
            <h2 tabIndex={-1} ref={heading}><span className="sr-only">You got {score} out of {total}. </span>{score===total ? "Full marks!" : "Your score"}</h2>
            <p>{topic.title}</p>
          </div>
        </div>
        <div className={styles.actions}>
          <Link className={styles.nextRound} href={topic.id==="mixed" ? nextRound : "/quiz"}>{topic.id==="mixed" ? "Play six more" : "Pick another topic"} →</Link>
          <button className={styles.replay} onClick={advance} type="button">Play again</button>
        </div>
        <Scorecard title={topic.title} score={score} path={path} answers={answers.map((answer,i)=>answer===quiz[i].answer)}/>
        <BinShare path={path} title={"I got "+score+" out of "+total+" on the Scotland Counted quiz (“"+topic.title+"”). Can you beat that?"} heading="Challenge a friend" />
        <h3 className={styles.review}>Check your answers</h3>
        <div className={styles.recap}>
          {quiz.map((item,i) => <details key={item.id}>
            <summary><span data-right={answers[i]===item.answer}>{answers[i]===item.answer ? "✓" : "×"}</span>
              <span><span className="sr-only">{answers[i]===item.answer ? "Correct" : "Incorrect"}. </span>{item.question}</span></summary>
            <p><strong>{item.options[item.answer]}</strong></p>
            <p>You chose “{item.options[answers[i]]}”. {item.reveal}</p>
            <a href={item.href} target="_blank" rel="noreferrer">{item.hrefLabel} ↗</a>
          </details>)}
        </div>
        {topic.id==="poverty" && <Link className="cta-link mt-5" href="/email-your-mp-and-msp">Email my MP and MSP →</Link>}
        <CountAfterResult />
      </> : <>
        {topic.id==="mixed" && <p className={styles.roundTag}>{q.tag}</p>}
        <h2 tabIndex={-1} ref={heading}>{q.question}</h2>
        <div className={styles.options} data-answered={answered}>
          {q.options.map((option,i) => {
            const right = answered && i===q.answer;
            const chosen = picked===i;
            return <button key={option} type="button" disabled={answered} aria-pressed={chosen}
              data-state={!answered ? "idle" : right ? "right" : chosen ? "wrong" : "other"}
              onClick={() => {
                if (answered) return;
                if (step===0) trackEvent(topic.id==="poverty" ? "poverty_quiz_start" : "quiz_start", {topic:topic.id});
                setAnswers([...answers,i]);
              }}>
              <span aria-hidden="true">{right ? "✓" : chosen ? "×" : "ABC"[i]}</span>
              {option}
              {answered && <span className="sr-only">{right ? "Correct answer" : chosen ? "Your answer" : ""}</span>}
            </button>;
          })}
        </div>
        <div aria-live="polite">
          {answered && <div ref={reveal} className={styles.answer}>
            <p className={styles.verdict}>{picked===q.answer ? "Correct" : "You chose “"+q.options[picked]+"”. The answer is"}</p>
            <strong>{q.headline}</strong>
            <p className={styles.explanation}>{q.reveal}</p>
            <div className={styles.actions}>
              <button onClick={advance} type="button">{step===total-1 ? "See my score" : "Next question"} →</button>
              <a href={q.href} target="_blank" rel="noreferrer">{q.hrefLabel} ↗</a>
            </div>
          </div>}
        </div>
      </>}
    </div>
    </section>
    <details className={styles.sources}>
      <summary>Sources for this round</summary>
      {Array.from(new Map(quiz.map(item=>[item.href,item.hrefLabel]))).map(([href,label])=>
        <a key={href} href={href} target="_blank" rel="noreferrer">{label} ↗</a>)}
      <Link href="/corrections" className="cta-link mt-3">Tell us about a mistake →</Link>
    </details>
  </div>;
}
