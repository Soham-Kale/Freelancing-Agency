import { notFound } from "next/navigation";
import { getAllSlugs, getPost } from "@/lib/blog/posts";
import { articleBannerSize, renderArticleBanner } from "@/lib/blog/og";

export const size = articleBannerSize;
export const contentType = "image/png";
export const alt = "Article from the Freelancing Agency blog";

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  return renderArticleBanner(post);
}
