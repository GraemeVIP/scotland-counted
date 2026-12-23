import Image from "next/image";
import Link from "@/components/IntentLink";
import { postCategories, posts as allPosts, type Post, type PostCategorySlug } from "@/lib/data/posts";
import { articleTopic, groupByTopic, topicColor, topicColorOnDark, type Topic } from "@/lib/data/topics";
import { postPath } from "@/lib/routeMap";

function fmtDate(iso: string, month: "long" | "short" = "short") {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month, year: "numeric" });
}

/**
 * Articles sorted by subject. A picker at the top jumps to a topic, the
 * newest story gets the big slot, then each topic has its own shelf: the
 * newest three as cards and the rest as a short list that opens on request.
 *
 * Pass posts newest first. There is deliberately no manual featured flag that
 * can leave an older article pinned above a newer one.
 */
export default function BlogList({ posts, activeCategory }: { posts: Post[]; activeCategory?: PostCategorySlug }) {
  const shelves = groupByTopic(posts);
  // A short section shows every article straight away, so a big slot would only repeat one of them.
  const latest = posts.length > 8 ? posts.find((post) => post.image) : undefined;

  return (
    <>
      <nav aria-labelledby="topic-picker">
        <h2 id="topic-picker" className="ui mb-3 text-[17px] font-[640] text-[var(--ink)]">
          Pick a topic
        </h2>
        <ul className="grid grid-cols-2 gap-2 sm:gap-2.5 md:grid-cols-3 xl:grid-cols-4">
          {shelves.map(({ topic, items }) => (
            <li key={topic.id}>
              <a
                href={`#${topic.id}`}
                className="ui flex h-full min-h-[52px] items-center gap-2.5 rounded-[var(--r-s)] border border-[var(--rule-strong)] bg-[var(--surface)] px-3 py-2 text-[15.5px] font-[580] leading-[1.25] text-[var(--ink)] no-underline transition-colors hover:border-[var(--pick)] sm:px-4"
                style={{ ["--pick" as string]: topicColor(topic) }}
              >
                <span aria-hidden="true" className="h-6 w-1 shrink-0 rounded-full" style={{ background: topicColor(topic) }} />
                <span className="min-w-0 flex-1">{topic.name}</span>
                <span className="tnum text-[15px] font-[500] text-[var(--muted)]">
                  {items.length}
                  <span className="sr-only"> {items.length === 1 ? "article" : "articles"}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {latest && <Latest post={latest} />}

      {shelves.map(({ topic, items }) => (
        <Shelf key={topic.id} topic={topic} posts={items} />
      ))}

      <nav aria-label="Article sections" className="mt-14 border-t border-[var(--rule)] pt-5">
        <ul className="ui flex flex-wrap items-center gap-x-6 gap-y-1 text-[16px]">
          {activeCategory && (
            <li>
              <Link href="/blog" className="inline-flex min-h-11 items-center font-[620]">
                All {allPosts.length} articles
              </Link>
            </li>
          )}
          {postCategories
            .filter((category) => category.slug !== activeCategory)
            .map((category) => (
              <li key={category.slug}>
                <Link href={`/blog/category/${category.slug}`} className="inline-flex min-h-11 items-center">
                  {category.name}
                </Link>
              </li>
            ))}
        </ul>
      </nav>
    </>
  );
}

function Latest({ post }: { post: Post }) {
  const topic = articleTopic(post.slug);
  return (
    <section className="mt-6" aria-labelledby="featured-story">
      <article className="group overflow-hidden rounded-[var(--r-l)] bg-[var(--deep)] text-[var(--deep-ink)]">
        <Link
          href={postPath(post.slug)}
          className="grid no-underline lg:h-[clamp(320px,27vw,400px)] lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)]"
        >
          <div className="relative aspect-[16/9] overflow-hidden lg:aspect-auto lg:h-full">
            {post.image && (
              <Image
                src={post.image.cardSrc ?? post.image.src}
                alt={post.image.alt}
                fill
                priority
                sizes="(min-width: 1024px) 640px, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                style={{ objectPosition: post.image.objectPosition ?? "center" }}
              />
            )}
            <span className="ui absolute left-4 top-4 rounded-[var(--r-pill)] bg-[var(--deep)]/85 px-3 py-1 text-[14px] font-[640] text-white backdrop-blur">
              Latest
            </span>
          </div>
          <div className="flex min-w-0 flex-col justify-center p-6 sm:p-8 lg:p-10">
            {topic && (
              <p className="ui text-[15px] font-[620]" style={{ color: topicColorOnDark(topic) }}>
                {topic.name}
              </p>
            )}
            <h2
              id="featured-story"
              className="mt-2 text-[clamp(22px,1.85vw,30px)] font-[650] leading-[1.14] tracking-[-0.02em] group-hover:underline decoration-white/40 underline-offset-4"
            >
              {post.title}
            </h2>
            <p className="mt-3 line-clamp-2 text-[16px] leading-[1.55] opacity-80">{post.standfirst}</p>
            <p className="ui mt-4 text-[15px] opacity-85">
              {fmtDate(post.date, "long")} · {post.readingMinutes} min read
            </p>
          </div>
        </Link>
      </article>
    </section>
  );
}

const COLUMNS = ["", "", "md:grid-cols-2", "md:grid-cols-3"];

function Shelf({ topic, posts }: { topic: Topic; posts: Post[] }) {
  const cards = posts.slice(0, 3);
  const rest = posts.slice(3);
  const headingId = `${topic.id}-heading`;

  return (
    <section id={topic.id} aria-labelledby={headingId} className="pt-12 sm:pt-14">
      <div className="mb-5 border-t-[3px] pt-4" style={{ borderColor: topicColor(topic) }}>
        <h2 id={headingId} className="h2">
          {topic.name}
        </h2>
        {/* The line describes the whole topic, so leave it off when a section page shows only part of it. */}
        {posts.length === topic.slugs.length && (
          <p className="mt-1.5 text-[16.5px] leading-[1.5] text-[var(--ink-2)]">{topic.line}</p>
        )}
      </div>

      <div className={`grid gap-3 md:gap-5 ${COLUMNS[cards.length]}`}>
        {cards.map((post, index) => (
          <ShelfCard key={post.slug} post={post} lead={index === 0} wide={cards.length === 1} />
        ))}
      </div>

      {/* One or two left over are simply shown. A button that reveals one link wastes a tap. */}
      {rest.length > 0 && rest.length < 3 && <Rows posts={rest} className="mt-3" />}
      {rest.length >= 3 && (
        <details className="group/more mt-4">
          <summary className="ui flex min-h-12 w-full cursor-pointer list-none items-center justify-center gap-2 rounded-[var(--r-s)] border border-[var(--rule-strong)] bg-[var(--surface)] px-5 text-[16px] font-[620] text-[var(--action-text)] transition-colors hover:border-[var(--action-text)] md:w-fit [&::-webkit-details-marker]:hidden">
            <span className="group-open/more:hidden">
              Show {rest.length} more<span className="sr-only"> on {topic.name}</span>
            </span>
            <span className="hidden group-open/more:inline">
              Show fewer<span className="sr-only"> on {topic.name}</span>
            </span>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5 fill-none stroke-current stroke-2 transition-transform group-open/more:rotate-180 motion-reduce:transition-none"
            >
              <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </summary>
          <Rows posts={rest} className="mt-3" />
        </details>
      )}
    </section>
  );
}

/** On a phone only the first card keeps a full width photo. The next two sit in rows so a shelf fits on a screen. */
function ShelfCard({ post, lead, wide }: { post: Post; lead: boolean; wide: boolean }) {
  const row = !lead;
  return (
    <article className="tile group min-w-0 overflow-hidden">
      <Link
        href={postPath(post.slug)}
        className={`h-full no-underline ${wide ? "grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:items-center" : row ? "flex items-stretch md:block" : "block"}`}
      >
        <div
          className={`relative overflow-hidden bg-[var(--paper-3)] ${row ? "w-[112px] shrink-0 md:aspect-[3/2] md:w-full" : "aspect-[16/9] md:aspect-[3/2]"}`}
        >
          {post.image && (
            <Image
              src={post.image.cardSrc ?? post.image.src}
              alt={post.image.alt}
              fill
              sizes={row ? "(min-width: 768px) 33vw, 112px" : "(min-width: 768px) 33vw, 100vw"}
              className="object-cover transition-transform duration-500 group-hover:scale-[1.025]"
              style={{ objectPosition: post.image.objectPosition ?? "center" }}
            />
          )}
        </div>
        <div className={`min-w-0 ${row ? "flex-1 p-4 md:p-5" : "p-4 sm:p-5"} ${wide ? "md:p-8" : ""}`}>
          <h3
            className={`font-[620] leading-[1.25] text-[var(--ink)] transition-colors group-hover:text-[var(--action-text)] ${row ? "text-[17px] md:text-[20px]" : "text-[20px]"}`}
          >
            {post.title}
          </h3>
          {(lead || wide) && (
            <p className={`mt-2 line-clamp-2 text-[16px] leading-[1.5] text-[var(--ink-2)] ${wide ? "" : "md:hidden"}`}>{post.standfirst}</p>
          )}
          <Meta post={post} />
        </div>
      </Link>
    </article>
  );
}

function Rows({ posts, className }: { posts: Post[]; className: string }) {
  return (
    <ul className={`grid gap-x-8 ${posts.length > 1 ? "md:grid-cols-2" : ""} ${className}`}>
      {posts.map((post) => (
        <li key={post.slug} className="border-b border-[var(--rule)]">
          <Link href={postPath(post.slug)} className="group block py-3.5 no-underline">
            <span className="block text-[17px] font-[580] leading-[1.35] text-[var(--ink)] transition-colors group-hover:text-[var(--action-text)] group-hover:underline">
              {post.title}
            </span>
            <Meta post={post} />
          </Link>
        </li>
      ))}
    </ul>
  );
}

function Meta({ post }: { post: Post }) {
  return (
    <span className="ui mt-1.5 block text-[15px] text-[var(--muted)]">
      {fmtDate(post.date)} · {post.readingMinutes} min read
    </span>
  );
}
