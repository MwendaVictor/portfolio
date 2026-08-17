import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, Clock } from "lucide-react";
import { Container } from "@/components/ui/Section";
import { blogPosts } from "@/data/content";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function NotePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <article className="py-20 sm:py-28">
      <Container className="max-w-3xl">
        <Link
          href="/about#blog"
          className="mb-10 inline-flex items-center gap-1.5 text-sm font-medium text-brand-blue-bright transition-opacity hover:opacity-80"
        >
          <ArrowLeft size={14} />
          Back to Notes &amp; write-ups
        </Link>

        <div className="mb-6 flex items-center gap-4 text-xs text-muted">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays size={13} />
            {new Date(post.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock size={13} />
            {post.readTime}
          </span>
        </div>

        <h1 className="font-display text-3xl font-semibold text-brand-white sm:text-4xl">{post.title}</h1>

        <div className="mt-10 flex flex-col gap-5 text-base leading-relaxed text-muted">
          {post.content.split("\n\n").map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </Container>
    </article>
  );
}
