import ReviewStamp from "@/components/ReviewStamp";
import Image from "next/image";
import type { ReactNode } from "react";
import { ExplainText } from "@/components/ExplainServer";
import Link from "@/components/IntentLink";
import type { Post } from "@/lib/data/posts";
import styles from "./Investigation.module.css";

export default function InvestigationHeader({ post, date, share }: {
  post: Post;
  date: string;
  share: ReactNode;
}) {
  const photo = post.image;
  return (
    <>
      <header className={styles.cover}>
        {photo && (
          <figure className={styles.scene}>
            <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 900px) 72vw, 100vw" loading="eager" fetchPriority="high" />
            <figcaption>
              <span className={styles.location}>St Andrew’s House, Edinburgh · </span>
              <a href="https://commons.wikimedia.org/wiki/File:Edinburgh_St_Andrew%27s_House_(8595567296).jpg">ozz13x</a>
              {" / "}<a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>
            </figcaption>
          </figure>
        )}
        <div className={styles.intro}>
          <div className={styles.kicker}>
            <span className={styles.bars} aria-hidden="true" />
            <Link href={`/blog/category/${post.category}`}>Exclusive investigation</Link>
          </div>
          <h1>
            {post.title.split(/(\btwice\b)/).map((word) =>
              word === "twice" ? <mark key={word}>{word}</mark> : word
            )}
          </h1>
          <p>{post.standfirst}</p>
          <ReviewStamp updated={post.updated ?? post.date} review={post.checked ? { date: post.checked, subject: post.checkedScope } : undefined} />
          <div className={styles.byline}>
            <strong>Scotland Counted</strong>
            <time dateTime={post.date}>{date}</time>
            <span>
              <svg aria-hidden="true" viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.6">
                <circle cx="10" cy="10" r="8" /><path d="M10 5v5l3 2" strokeLinecap="round" />
              </svg>
              {post.readingMinutes} min read
            </span>
          </div>
        </div>
      </header>
      <div className={styles.tools}>
        <details className={styles.digest}>
          <summary>
            <svg aria-hidden="true" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M3 5h18M3 12h18M3 19h11" />
            </svg>
            The 30 second version
            <svg aria-hidden="true" width="18" height="18" fill="none" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="2">
              <path d="m5 8 5 5 5-5" />
            </svg>
          </summary>
          <ul>
            {post.quickTake?.map(({ lead, detail, section }) => (
              <li key={section}><a href={`#${section}`}>{lead}</a>{" "}<ExplainText>{detail}</ExplainText></li>
            ))}
          </ul>
        </details>
        <div className={styles.share}>{share}</div>
      </div>
    </>
  );
}
