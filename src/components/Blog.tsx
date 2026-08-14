import Link from "next/link";
import { ArrowUpRight, CalendarDays, Clock } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { blogPosts } from "@/data/content";

export default function Blog() {
  return (
    <Section id="blog" className="bg-background-elevated/40">
      <SectionHeading
        eyebrow="Blog"
        title="Notes &amp; write-ups"
        subtitle="Short technical notes on what I've been building — from ML pipelines to leading a platform build."
      />

      <div className="grid gap-6 sm:grid-cols-2">
        {blogPosts.map((post) => (
          <article
            key={post.slug}
            className="flex flex-col gap-4 rounded-2xl border border-border bg-background p-6 transition-colors hover:border-brand-blue/60"
          >
            <div className="flex items-center gap-4 text-xs text-muted">
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays size={13} />
                {new Date(post.date).toLocaleDateString("en-US", { month: "short", year: "numeric" })}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock size={13} />
                {post.readTime}
              </span>
            </div>
            <h3 className="font-display text-lg font-semibold text-brand-white">{post.title}</h3>
            <p className="text-sm text-muted">{post.excerpt}</p>
            <Link
              href={`/notes/${post.slug}`}
              className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-brand-blue-bright transition-opacity hover:opacity-80"
            >
              Read more
              <ArrowUpRight size={14} />
            </Link>
          </article>
        ))}
      </div>
    </Section>
  );
}
