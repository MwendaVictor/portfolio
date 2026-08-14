import { ExternalLink, Sparkles } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { projects } from "@/data/content";
import { GithubIcon } from "@/components/icons/BrandIcons";

export default function Projects() {
  return (
    <Section id="projects">
      <SectionHeading
        eyebrow="Projects"
        title="Selected work"
        subtitle="A mix of production apps, ML experiments, and automation systems — each with the stack used and a way to see it live or read the source."
      />

      <div className="grid gap-8 sm:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.slug}
            className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-background-elevated transition-colors hover:border-brand-blue/60"
          >
            <div className="relative h-52 w-full overflow-hidden border-b border-border bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.18),transparent_65%)]">
              {project.liveUrl ? (
                <div className="absolute inset-0">
                  <div
                    className="h-[400%] w-[400%] origin-top-left"
                    style={{ transform: "scale(0.25)" }}
                  >
                    <iframe
                      src={project.liveUrl}
                      title={`${project.title} live preview`}
                      loading="lazy"
                      className="h-full w-full border-0 bg-white"
                      sandbox="allow-scripts allow-same-origin"
                    />
                  </div>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background-elevated via-transparent to-transparent" />
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-background/80 px-3 py-1 text-[11px] font-medium text-brand-green backdrop-blur">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-green" />
                    Live preview
                  </span>
                </div>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-muted">
                  <Sparkles size={26} className="text-brand-blue-bright" />
                  <span className="text-xs">Source available &mdash; no public live demo</span>
                </div>
              )}
            </div>

            <div className="flex flex-1 flex-col gap-4 p-6">
              <div>
                <h3 className="font-display text-lg font-semibold text-brand-white">{project.title}</h3>
                {project.highlight ? (
                  <p className="mt-1 text-xs font-medium uppercase tracking-wide text-brand-green">
                    {project.highlight}
                  </p>
                ) : null}
              </div>

              <p className="text-sm text-muted">{project.description}</p>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-border px-3 py-1 text-xs text-brand-blue-bright"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex items-center gap-3 pt-2">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-brand-blue px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-blue-dim"
                  >
                    <ExternalLink size={13} />
                    Live
                  </a>
                ) : null}
                {project.sourceUrl ? (
                  <a
                    href={project.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-brand-blue-bright hover:text-brand-blue-bright"
                  >
                    <GithubIcon size={13} />
                    Source
                  </a>
                ) : null}
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
