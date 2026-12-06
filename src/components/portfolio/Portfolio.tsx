"use client";

import { useMemo, useState } from "react";
import { projects } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const ALL = "All";

export function Portfolio() {
  const [filter, setFilter] = useState<string>(ALL);

  const visibleProjects = useMemo(() => {
    return projects.filter((p) => !p.hidden);
  }, []);

  const categories = useMemo(() => {
    const set = new Set(visibleProjects.map((p) => p.category));
    return [ALL, ...Array.from(set)];
  }, [visibleProjects]);

  const visible = filter === ALL
    ? visibleProjects
    : visibleProjects.filter((p) => p.category === filter);

  return (
    <section id="portfolio" className="relative py-24 md:py-32">
      <div className="container mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Portfolio"
            title="Engineered Solutions. Real-World Applications."
            description="Selected projects across travel, hospitality, media, real estate and experimental technology — with live URLs where available."
          />
        </Reveal>

        <Reveal delay={0.1} className="mt-10 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                filter === c
                  ? "border-primary/50 bg-primary/10 text-primary"
                  : "border-border text-fg-muted hover:border-primary/30 hover:text-fg"
              )}
            >
              {c}
            </button>
          ))}
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.04}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}