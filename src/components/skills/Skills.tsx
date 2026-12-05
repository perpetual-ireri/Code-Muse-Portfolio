"use client";

import { useState } from "react";
import { skillCategories } from "@/data/skills";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Layout, Server, Database, Smartphone, Gamepad2, Sparkles, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const icons: Record<string, LucideIcon> = {
  layout: Layout,
  server: Server,
  database: Database,
  smartphone: Smartphone,
  "gamepad-2": Gamepad2,
  sparkles: Sparkles,
  wrench: Wrench,
};

const all = "All";

export function Skills() {
  const [filter, setFilter] = useState<string>(all);
  const cats = skillCategories.map((c) => c.category);
  const visible = filter === all
    ? skillCategories
    : skillCategories.filter((c) => c.category === filter);

  return (
    <section id="skills" className="relative py-24 md:py-32">
      <div className="container mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Skills"
            title="Technical Expertise."
            description="The stack I use to design, build and ship production software — organized by domain."
          />
        </Reveal>

        <Reveal delay={0.1} className="mt-10 flex flex-wrap gap-2">
          <FilterPill label={all} active={filter === all} onClick={() => setFilter(all)} />
          {cats.map((c) => (
            <FilterPill key={c} label={c} active={filter === c} onClick={() => setFilter(c)} />
          ))}
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((cat, i) => {
            const Icon = icons[cat.icon] ?? Server;
            return (
              <Reveal key={cat.category} delay={i * 0.04}>
                <div className="group h-full rounded-2xl border border-border bg-card/40 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-card/80">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="grid h-9 w-9 place-items-center rounded-lg border border-border bg-white/[0.02] text-primary transition-colors group-hover:border-primary/40">
                      <Icon size={16} />
                    </span>
                    <h3 className="text-sm font-semibold text-fg">{cat.category}</h3>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.skills.map((s) => (
                      <span
                        key={s}
                        className="rounded-md border border-border/60 bg-white/[0.02] px-2 py-1 text-[11px] text-fg-muted transition-colors group-hover:border-primary/20 group-hover:text-fg"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FilterPill({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
        active
          ? "border-primary/50 bg-primary/10 text-primary"
          : "border-border bg-transparent text-fg-muted hover:border-primary/30 hover:text-fg"
      )}
    >
      {label}
    </button>
  );
}
