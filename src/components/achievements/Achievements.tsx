import { metrics } from "@/data/metrics";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Achievements() {
  const verified = metrics.filter((m) => m.verified);
  if (verified.length === 0) return null;

  return (
    <section id="achievements" className="relative py-24 md:py-32">
      <div className="container mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Achievements"
            title="Measuring Engineering Impact."
            description="Only verified numbers are shown here."
          />
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {verified.map((m, i) => (
            <Reveal key={m.label} delay={i * 0.05}>
              <div className="rounded-2xl border border-border bg-card/40 p-6 text-center transition-colors hover:border-primary/30">
                <p className="text-3xl font-bold text-fg md:text-4xl">{m.value}</p>
                <p className="mt-2 text-xs font-mono uppercase tracking-wider text-fg-muted">
                  {m.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
