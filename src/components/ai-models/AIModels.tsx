import { aiProjects, algorynth } from "@/data/aiModels";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Brain, Sparkles, LineChart, ShieldCheck, Workflow, Database, Bot, Activity } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const domains: { icon: LucideIcon; label: string; desc: string }[] = [
  { icon: Bot, label: "AI-powered applications", desc: "Software with intelligence built into the workflow." },
  { icon: Brain, label: "LLM integrations", desc: "Large language model capabilities in real products." },
  { icon: Workflow, label: "AI-assisted automation", desc: "Reduce manual work with intelligent pipelines." },
  { icon: Database, label: "Intelligent data processing", desc: "Turn unstructured inputs into structured value." },
  { icon: Sparkles, label: "API-based AI systems", desc: "Compose AI capabilities through clean service APIs." },
  { icon: ShieldCheck, label: "AI-powered business tools", desc: "Business software that reasons, not just records." },
  { icon: LineChart, label: "Machine learning applications", desc: "Models applied where they measurably help." },
  { icon: Activity, label: "AI evaluation & experimentation", desc: "Rigorous testing of what actually works." },
];

const statusColor: Record<string, string> = {
  "Concept": "bg-white/5 text-fg-muted border-border",
  "Prototype": "bg-electric/15 text-electric border-electric/30",
  "In Development": "bg-primary/15 text-primary border-primary/30",
};

export function AIModels() {
  return (
    <section id="ai-models" className="relative py-24 md:py-32">
      <div className="container mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="AI & Intelligent Systems"
            title="Building Intelligence Into Software."
            description="The intersection of software engineering and applied AI — where automation, reasoning and data processing turn into working systems."
          />
        </Reveal>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {domains.map(({ icon: Icon, label, desc }, i) => (
            <Reveal key={label} delay={i * 0.03}>
              <div className="group h-full rounded-2xl border border-border bg-card/40 p-5 transition-colors hover:border-primary/40 hover:bg-card/80">
                <Icon size={18} className="text-primary transition-colors group-hover:text-cyan" />
                <p className="mt-4 text-sm font-medium text-fg">{label}</p>
                <p className="mt-2 text-xs leading-relaxed text-fg-muted">{desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">AI Gallery</p>
              <h3 className="mt-2 text-2xl font-semibold text-fg">Experiments & intelligent systems</h3>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-fg-muted">
              Concepts, prototypes and exploratory work — labelled accurately so what is finished is never confused with what is planned.
            </p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {aiProjects.map((p) => (
              <div
                key={p.title}
                className="rounded-2xl border border-border bg-card/40 p-6 transition-colors hover:border-primary/30"
              >
                <div className="flex items-start justify-between gap-3">
                  <h4 className="text-sm font-semibold text-fg">{p.title}</h4>
                  <span className={`flex-shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider ${statusColor[p.status]}`}>
                    {p.status}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-fg-muted">{p.description}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.15} className="mt-20">
          <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/[0.06] via-transparent to-electric/[0.06] p-8 md:p-12">
            <div aria-hidden className="absolute inset-0 bg-grid opacity-30" />
            <div className="relative">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-primary">
                  Featured Initiative
                </span>
                <span className="rounded-full border border-border bg-white/[0.02] px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-fg-muted">
                  In Development
                </span>
              </div>
              <h3 className="mt-5 text-3xl font-bold text-fg md:text-4xl">{algorynth.name}</h3>
              <p className="mt-1 text-sm text-primary">{algorynth.tagline}</p>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-fg-muted">
                {algorynth.description}
              </p>
              <p className="mt-4 text-xs text-fg-muted">
                Initial broker integration target: <span className="text-primary">{algorynth.broker}</span>
              </p>

              <div className="mt-10 grid gap-4 md:grid-cols-3">
                {algorynth.phases.map((phase) => (
                  <div
                    key={phase.n}
                    className="rounded-xl border border-border bg-bg/60 p-5 backdrop-blur-sm"
                  >
                    <p className="text-[10px] font-mono tracking-widest text-primary">PHASE {phase.n}</p>
                    <p className="mt-2 text-sm font-semibold text-fg">{phase.title}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-fg-muted">{phase.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
