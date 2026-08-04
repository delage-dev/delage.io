import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { ComponentType } from "react";
import { getAllPosts, getPostMeta } from "@/lib/blog";
import { PostLayout } from "@/components/blog/PostLayout";
import Rndv from "@/content/blog/rndv.mdx";

// Explicit slug → component registry. Static imports keep this compatible with
// both Turbopack and webpack. Adding a post = one MDX file + one line here.
const registry: Record<string, ComponentType> = {
  rndv: Rndv,
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const meta = getPostMeta(slug);
  if (!meta) return {};
  return {
    title: `${meta.title} | Matt Delage`,
    description: meta.summary,
    openGraph: {
      title: meta.title,
      description: meta.summary,
      images: [meta.hero],
      type: "article",
      siteName: "Matt Delage",
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const meta = getPostMeta(slug);
  const Post = registry[slug];
  if (!meta || !Post) notFound();

  return (
    <PostLayout meta={meta}>
      <Post />
    </PostLayout>
  );
}
