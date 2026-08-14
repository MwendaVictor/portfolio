"use client";

import { useState } from "react";
import { Code2, Layers, Database, Wrench, Palette } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { skills, SkillCategory } from "@/data/content";

const categories: { key: SkillCategory; label: string; icon: typeof Code2; color: string }[] = [
  { key: "languages", label: "Languages", icon: Code2, color: "brand-blue-bright" },
  { key: "frameworks", label: "Frameworks", icon: Layers, color: "brand-green" },
  { key: "databases", label: "Databases", icon: Database, color: "brand-blue-bright" },
  { key: "tools", label: "Tools & Other", icon: Wrench, color: "brand-green" },
  { key: "design", label: "Design", icon: Palette, color: "brand-blue-bright" },
];

export default function TechStack() {
  const [active, setActive] = useState<SkillCategory>("languages");
  const activeCategory = categories.find((c) => c.key === active)!;

  return (
    <Section id="stack" className="bg-background-elevated/40">
      <SectionHeading
        eyebrow="Tech Stack"
        title="What I build with"
        subtitle="A quick breakdown of my day-to-day toolkit — languages, frameworks, databases, tooling, and design."
      />

      <div className="flex flex-wrap justify-center gap-3">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isActive = cat.key === active;
          return (
            <button
              key={cat.key}
              onClick={() => setActive(cat.key)}
              className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? "border-brand-blue bg-brand-blue/15 text-brand-blue-bright"
                  : "border-border text-muted hover:border-brand-blue-bright hover:text-brand-blue-bright"
              }`}
            >
              <Icon size={16} />
              {cat.label}
            </button>
          );
        })}
      </div>

      <div className="mx-auto mt-12 grid max-w-3xl gap-6 sm:grid-cols-2">
        {skills[activeCategory.key].map((skill) => (
          <div key={skill.name} className="rounded-2xl border border-border bg-background p-5">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm font-medium text-foreground">{skill.name}</span>
              <span className="font-display text-sm font-semibold text-brand-blue-bright">
                {skill.percentage}%
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-border">
              <div
                className="h-full rounded-full bg-gradient-to-r from-brand-blue-bright to-brand-green transition-all duration-700"
                style={{ width: `${skill.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
