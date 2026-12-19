import Image from "next/image";
import Link from "@/components/IntentLink";
import { featuredInvestigation, getPost } from "@/lib/data/posts";
import { postPath } from "@/lib/routeMap";

export default function InvestigationFeature({ compact = false }: { compact?: boolean }) {
  const post = getPost(featuredInvestigation);
  if (!post?.image) return null;
  return (
    <aside aria-label="Featured investigation" className={compact ? "" : "mt-8 sm:mt-12"}>
      <Link
        href={postPath(post.slug)}
        data-nudge="featured_investigation"
        className="group grid overflow-hidden rounded-[var(--r-m)] bg-[var(--deep)] text-white no-underline md:grid-cols-[2fr_3fr]"
      >
        <div className="relative aspect-[2/1] md:aspect-auto">
          <Image src={post.image.src} alt={post.image.alt} fill sizes="(min-width: 1280px) 500px, (min-width: 768px) 40vw, 100vw" className="object-cover" style={{ objectPosition: post.image.objectPosition }} />
        </div>
        <div className="self-center p-6 sm:p-8 lg:p-10">
          <p className="text-base font-bold text-[#9dc7ff]">Scotland Counted investigates</p>
          <h2 className="mt-3 max-w-[31ch] text-balance text-2xl font-bold leading-tight tracking-tight text-white group-hover:underline group-hover:underline-offset-4 sm:text-3xl lg:text-4xl">{post.title}</h2>
          <p className="mt-4 max-w-[56ch] text-lg leading-relaxed text-[#e0eaff]">{post.description}</p>
          <p className="mt-5 text-base font-bold text-white">Read the investigation <span aria-hidden="true">→</span></p>
        </div>
      </Link>
    </aside>
  );
}
