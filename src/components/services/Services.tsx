import { services } from "@/data/services";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

export function Services() {
  return (
    <section id="services" className="relative py-24 md:py-32">
      <div className="container mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Services"
            title="Turning Ideas Into Digital Products."
            description="Whether you need a new product built or an existing one improved, these are the ways I help businesses ship reliable software."
          />
        </Reveal>

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.03}>
              <div className="group flex h-full flex-col rounded-2xl border border-border bg-card/40 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-card/80">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-mono uppercase tracking-widest text-fg-muted">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <ArrowRight size={14} className="text-fg-muted opacity-0 transition-all group-hover:translate-x-0.5 group-hover:text-primary group-hover:opacity-100" />
                </div>
                <h3 className="mt-3 text-base font-semibold text-fg">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{s.description}</p>
                <p className="mt-4 text-xs leading-relaxed text-fg-muted/70">
                  <span className="text-primary/80">Solves:</span> {s.problemSolved}
                </p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {s.deliverables.map((d) => (
                    <span
                      key={d}
                      className="rounded-md border border-border/60 bg-white/[0.02] px-2 py-1 text-[10px] font-mono uppercase tracking-wider text-fg-muted"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15} className="mt-14">
          <div className="rounded-2xl border border-border bg-card/40 p-8 text-center md:p-10">
            <h3 className="text-xl font-semibold text-fg">Have a project in mind?</h3>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-fg-muted">
              Tell me about the problem. I&apos;ll tell you honestly whether I can help — and what it would take.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button href="#contact" size="md">
                Start a conversation <ArrowRight size={14} />
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
