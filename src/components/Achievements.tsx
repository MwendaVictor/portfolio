import { Trophy, Rocket, Target, GraduationCap } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { achievements } from "@/data/content";

const icons = [Rocket, Target, Trophy, GraduationCap];

export default function Achievements() {
  return (
    <Section id="achievements" className="bg-background-elevated/40">
      <SectionHeading
        eyebrow="Achievements"
        title="Milestones along the way"
        subtitle="From founding Favio Sorts to shipping models and automations that hit real numbers."
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {achievements.map((item, i) => {
          const Icon = icons[i % icons.length];
          return (
            <div
              key={item.title}
              className="flex flex-col gap-4 rounded-2xl border border-border bg-background p-6"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-blue/15 text-brand-blue-bright">
                  <Icon size={18} />
                </span>
                <span className="text-xs font-medium text-brand-green">{item.year}</span>
              </div>
              <h3 className="font-display text-base font-semibold text-brand-white">{item.title}</h3>
              <p className="text-sm text-muted">{item.description}</p>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
