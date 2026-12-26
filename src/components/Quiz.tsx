"use client";

import { useEffect, useRef, useState } from "react";
import Link from "@/components/IntentLink";
import { quiz } from "@/lib/data/quiz";
import { trackEvent } from "@/lib/analytics";
import { BinShare } from "./bins/BinShare";
import styles from "./quiz.module.css";

export default function Quiz() {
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
    if (answered && reveal.current && reveal.current.getBoundingClientRect().bottom > window.innerHeight) {
      reveal.current.scrollIntoView({block:"nearest"});
    }
  }, [answered]);

  function advance() {
    change.current = true;
    if (step === total - 1) trackEvent("poverty_quiz_complete");
    if (done) setAnswers([]);
    setStep(done ? 0 : step+1);
  }

  return <section className={styles.card} aria-label="Poverty quiz">
    <div className={styles.bar}>
      <span>{done ? "Your results" : "Question "+(step+1)+" of "+total}</span>
      <div className={styles.progress} aria-hidden="true">{quiz.map((item,i) =>
        <i key={item.id} data-state={i<answers.length ? answers[i]===item.answer ? "right" : "wrong" : i===step ? "now" : "next"}/>)}</div>
      <span>{done ? "Finished" : q.tag}</span>
    </div>
    <div className={styles.body}>
      {done ? <>
        <h2 tabIndex={-1} ref={heading}>You got {score} out of {total} right</h2>
        <BinShare path="/poverty-in-scotland-quiz" title={"I got "+score+" out of "+total+" on the Scotland Counted quiz. How many can you get?"} heading="Challenge a friend" />
        <div className={styles.recap}>
          {quiz.map((item,i) => <details key={item.id}>
            <summary><span data-right={answers[i]===item.answer}>{answers[i]===item.answer ? "✓" : "×"}</span>
              <span>{item.tag} · {item.headline}</span></summary>
            <p>{item.question}</p>
            <p>You chose “{item.options[answers[i]]}”. {item.reveal}</p>
            <Link href={item.href}>{item.hrefLabel} →</Link>
          </details>)}
        </div>
        <div className={styles.actions}>
          <button onClick={advance} type="button">Play again</button>
          <Link href="/email-your-mp-and-msp">Email my MP and MSP →</Link>
        </div>
      </> : <>
        <h2 tabIndex={-1} ref={heading}>{q.question}</h2>
        <div className={styles.options}>
          {q.options.map((option,i) => {
            const right = answered && i===q.answer;
            const chosen = picked===i;
            return <button key={option} type="button" disabled={answered} aria-pressed={chosen}
              data-state={!answered ? "idle" : right ? "right" : chosen ? "wrong" : "other"}
              onClick={() => {
                if (answered) return;
                if (step===0) trackEvent("poverty_quiz_start");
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
            <p>{picked===q.answer ? "You got it right" : "The answer"}</p>
            <strong>{q.headline}</strong>
            <p>{q.reveal}</p>
            <div className={styles.actions}>
              <button onClick={advance} type="button">{step===total-1 ? "See my score" : "Next question"} →</button>
              <Link href={q.href} target="_blank" rel="noreferrer">{q.hrefLabel} ↗</Link>
            </div>
          </div>}
        </div>
      </>}
    </div>
  </section>;
}
