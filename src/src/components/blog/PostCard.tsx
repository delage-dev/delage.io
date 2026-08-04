import Image from "next/image";
import Link from "next/link";
import { formatPostDate, type PostMeta } from "@/lib/blog";

export function PostCard({ post }: { post: PostMeta }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="block border-2 border-[--border-color] hover:border-[--text-ghost] transition-all group"
      style={{ background: "var(--bg-card)", boxShadow: "4px 4px 0px #8e7dbe30" }}
    >
      <div className="md:grid md:grid-cols-[38%_1fr]">
        <div className="relative overflow-hidden border-b-2 md:border-b-0 md:border-r-2 border-[--border-color] bg-[--bg-primary]">
          <Image
            src={post.hero}
            alt={post.title}
            width={640}
            height={480}
            className="w-full h-48 md:h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            sizes="(max-width: 768px) 100vw, 38vw"
          />
        </div>
        <div className="p-5 md:p-6">
          <p className="font-retro text-[1rem] text-[--text-faint] mb-2">{formatPostDate(post.date)}</p>
          <h2 className="font-pixel text-[0.6rem] text-[--text-primary] mb-3" style={{ lineHeight: 1.8 }}>
            {post.title}
          </h2>
          <p className="font-retro text-[1.1rem] text-[--text-muted]" style={{ lineHeight: 1.5 }}>
            {post.summary}
          </p>
          <p className="font-pixel text-[0.45rem] text-[--soft-periwinkle] mt-4">READ POST →</p>
        </div>
      </div>
    </Link>
  );
}
