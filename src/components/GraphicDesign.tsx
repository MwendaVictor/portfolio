"use client";

import { useState } from "react";
import Image from "next/image";
import { X, ZoomIn } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { graphicDesignWork, graphicDesignCategories, GraphicDesignWork } from "@/data/content";

export default function GraphicDesign() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selected, setSelected] = useState<GraphicDesignWork | null>(null);

  const filtered =
    activeCategory === "All" ? graphicDesignWork : graphicDesignWork.filter((w) => w.category === activeCategory);

  return (
    <Section id="graphic-design">
      <SectionHeading
        eyebrow="Graphic Design"
        title="Brand & campaign design work"
        subtitle="Marketing materials, recruitment campaigns, and brand collateral I've designed — mostly for Somo Serve's outreach and hiring drives."
      />

      <div className="mb-10 flex flex-wrap justify-center gap-3">
        {["All", ...graphicDesignCategories].map((cat) => {
          const isActive = cat === activeCategory;
          return (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors sm:text-sm ${
                isActive
                  ? "border-brand-blue bg-brand-blue/15 text-brand-blue-bright"
                  : "border-border text-muted hover:border-brand-blue-bright hover:text-brand-blue-bright"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((work) => (
          <button
            key={work.slug}
            onClick={() => setSelected(work)}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-background-elevated text-left transition-colors hover:border-brand-blue/60"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-background">
              <Image
                src={work.image}
                alt={work.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-background/0 opacity-0 transition-all duration-200 group-hover:bg-background/40 group-hover:opacity-100">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-background/80 text-brand-blue-bright">
                  <ZoomIn size={18} />
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-1.5 p-5">
              <span className="text-[11px] font-medium uppercase tracking-wide text-brand-green">
                {work.category}
              </span>
              <h3 className="font-display text-sm font-semibold text-brand-white">{work.title}</h3>
            </div>
          </button>
        ))}
      </div>

      {selected ? (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background/90 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative flex max-h-full w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-border bg-background-elevated"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelected(null)}
              aria-label="Close"
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-background/80 text-foreground hover:text-brand-blue-bright"
            >
              <X size={18} />
            </button>
            <div className="relative max-h-[70vh] w-full overflow-auto">
              <Image
                src={selected.image}
                alt={selected.title}
                width={960}
                height={1280}
                className="h-auto w-full"
              />
            </div>
            <div className="flex flex-col gap-1.5 p-5">
              <span className="text-[11px] font-medium uppercase tracking-wide text-brand-green">
                {selected.category}
              </span>
              <h3 className="font-display text-base font-semibold text-brand-white">{selected.title}</h3>
              <p className="text-sm text-muted">{selected.description}</p>
            </div>
          </div>
        </div>
      ) : null}
    </Section>
  );
}
