import { Quote } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { testimonials } from "@/data/content";

export default function Testimonials() {
  return (
    <Section id="testimonials">
      <SectionHeading
        eyebrow="Testimonials"
        title="What people say"
        subtitle="A few words from clients and collaborators I've worked with."
      />

      <div className="grid gap-6 sm:grid-cols-2">
        {testimonials.map((t) => (
          <figure
            key={t.name + t.quote.slice(0, 10)}
            className={`relative flex flex-col gap-4 rounded-2xl border p-8 ${
              t.isPlaceholder ? "border-dashed border-border/80 bg-transparent" : "border-border bg-background-elevated"
            }`}
          >
            <Quote className="text-brand-blue-bright/50" size={28} />
            <blockquote className="text-sm leading-relaxed text-muted">&ldquo;{t.quote}&rdquo;</blockquote>
            <figcaption className="mt-auto">
              <p className="text-sm font-semibold text-brand-white">{t.name}</p>
              <p className="text-xs text-muted">{t.role}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
