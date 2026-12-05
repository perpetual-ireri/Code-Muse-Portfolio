import { profile } from "@/data/profile";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Code2, Server, Sparkles, Layers, Database, Workflow, Smartphone, Gamepad2, Lightbulb, Search } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const areas: { icon: LucideIcon; label: string }[] = [
  { icon: Code2, label: "Software Engineering" },
  { icon: Layers, label: "Full-Stack Development" },
  { icon: Server, label: "Backend Architecture" },
  { icon: Layers, label: "Frontend Engineering" },
  { icon: Workflow, label: "API Development & Integration" },
  { icon: Database, label: "Database Engineering" },
  { icon: Sparkles, label: "AI Application Integration" },
  { icon: Workflow, label: "Business Automation" },
  { icon: Smartphone, label: "Mobile Application Development" },
  { icon: Gamepad2, label: "Game Development" },
  { icon: Lightbulb, label: "Technical Problem-Solving" },
];

const steps = [
  { n: "01", title: "Understanding the Problem", desc: "Start with the real business challenge, not the technology." },
  { n: "02", title: "Designing an Effective Solution", desc: "Shape a technical answer that fits the problem." },
  { n: "03", title: "Choosing Suitable Technologies", desc: "Pick the stack that serves the solution, not the other way around." },
  { n: "04", title: "Building Maintainable Systems", desc: "Write code that a future team can still work with." },
  { n: "05", title: "Testing & Optimizing", desc: "Measure, iterate, harden." },
  { n: "06", title: "Deploying Reliable Solutions", desc: "Ship it and keep it running." },
];

export function About() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="container mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="About"
            title="Engineering Beyond the Code."
            description="I build across the full software stack — from interface design to backend systems, databases, APIs and intelligent automation — with a focus on solutions that hold up in production."
          />
        </Reveal>

        <div className="mt-16 grid gap-12 md:grid-cols-5">
          <Reveal delay={0.1} className="md:col-span-3 space-y-6">
            <p className="text-base leading-relaxed text-fg-muted sm:text-lg">
              {profile.introSecondary}
            </p>
            <p className="text-base leading-relaxed text-fg-muted sm:text-lg">
              My work spans modern software engineering, digital product development, backend systems,
              frontend experiences, and intelligent technology solutions. I bring together software
              engineering, modern web technologies, backend architecture, AI integrations and creative
              problem-solving to build meaningful digital products.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {areas.map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/60 px-3 py-1.5 text-xs text-fg-muted"
                >
                  <Icon size={12} className="text-primary" />
                  {label}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.2} className="md:col-span-2">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-border bg-card">
              <div className="grid h-full w-full place-items-center bg-gradient-to-br from-primary/10 via-transparent to-electric/10 text-center">
                <div className="p-8">
                  <Search size={32} className="mx-auto mb-3 text-primary/60" />
                  <p className="text-sm font-medium text-fg">Profile photograph</p>
                  <p className="mt-2 text-xs text-fg-muted">
                    Replace public/images/profile/profile.jpg
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="mt-20">
          <div className="rounded-2xl border border-border bg-card/40 p-8 md:p-10">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">Approach</p>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {steps.map((s) => (
                <div key={s.n} className="space-y-2">
                  <p className="text-[10px] font-mono tracking-widest text-fg-muted">{s.n}</p>
                  <p className="text-sm font-semibold text-fg">{s.title}</p>
                  <p className="text-xs leading-relaxed text-fg-muted">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.2} className="mt-16">
          <blockquote className="border-l-2 border-primary pl-6 text-balance text-lg italic leading-relaxed text-fg-muted sm:text-xl">
            &ldquo;{profile.philosophy}&rdquo;
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
}
