import { GraduationCap, Briefcase, Award } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { experience, education, certifications, personal } from "@/data/content";

export default function About() {
  return (
    <Section id="about">
      <SectionHeading
        eyebrow="About Me"
        title="A full-stack developer who ships end to end"
        subtitle={personal.summary}
      />

      <div className="grid gap-10 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-blue/15 text-brand-blue-bright">
              <Briefcase size={18} />
            </span>
            <h3 className="font-display text-xl font-semibold text-brand-white">Experience</h3>
          </div>

          <ol className="flex flex-col gap-6 border-l border-border pl-6">
            {experience.map((item) => (
              <li key={`${item.company}-${item.role}`} className="relative">
                <span className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full border-2 border-background bg-brand-blue" />
                <p className="text-xs uppercase tracking-wide text-brand-green">{item.period}</p>
                <p className="mt-1 font-display text-lg font-semibold text-brand-white">{item.role}</p>
                <p className="text-sm text-brand-blue-bright">{item.company}</p>
                <ul className="mt-2 flex flex-col gap-1.5">
                  {item.points.map((point) => (
                    <li key={point} className="text-sm text-muted">
                      &bull; {point}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>

        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-green/15 text-brand-green">
                <GraduationCap size={18} />
              </span>
              <h3 className="font-display text-xl font-semibold text-brand-white">Education</h3>
            </div>
            {education.map((item) => (
              <div
                key={item.degree}
                className="rounded-2xl border border-border bg-background-elevated p-6"
              >
                <p className="text-xs uppercase tracking-wide text-brand-green">{item.period}</p>
                <p className="mt-1 font-display text-lg font-semibold text-brand-white">{item.degree}</p>
                <p className="text-sm text-brand-blue-bright">{item.school}</p>
                <p className="mt-1 text-sm text-muted">{item.detail}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-blue/15 text-brand-blue-bright">
                <Award size={18} />
              </span>
              <h3 className="font-display text-xl font-semibold text-brand-white">Certifications</h3>
            </div>
            <div className="flex flex-col gap-3">
              {certifications.map((cert) => (
                <div
                  key={cert.name}
                  className="flex items-center justify-between rounded-xl border border-border bg-background-elevated px-5 py-4"
                >
                  <span className="text-sm font-medium text-foreground">{cert.name}</span>
                  <span className="text-xs text-muted">{cert.issuer}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
