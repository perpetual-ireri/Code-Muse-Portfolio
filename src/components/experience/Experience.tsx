import { experience } from "@/data/experience";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Experience() {
  return (
    <section id="experience" className="relative py-24 md:py-32">
      <div className="container mx-auto max-w-5xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Experience"
            title="Building Experience Through Engineering."
            description="A trajectory across full-stack development, IT administration and delivery of production digital platforms."
          />
        </Reveal>

        <div className="relative mt-16">
          <div aria-hidden className="absolute left-3 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-border to-transparent md:left-4" />
          <div className="space-y-10">
            {experience.map((item, i) => (
              <Reveal key={item.id} delay={i * 0.05}>
                <div className="relative pl-10 md:pl-14">
                  <span className="absolute left-0 top-2 grid h-7 w-7 place-items-center rounded-full border border-border bg-card md:h-9 md:w-9">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  </span>
                  <div className="rounded-2xl border border-border bg-card/40 p-6 transition-colors hover:border-primary/30 md:p-8">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-fg">{item.role}</h3>
                        <p className="text-sm text-primary">{item.company}</p>
                      </div>
                      <p className="text-xs font-mono uppercase tracking-wider text-fg-muted">
                        {item.startDate} — {item.endDate}
                      </p>
                    </div>
                    <p className="mt-1 text-xs text-fg-muted">
                      {item.type} · {item.location}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {item.responsibilities.map((r, idx) => (
                        <li key={idx} className="flex gap-2 text-sm leading-relaxed text-fg-muted">
                          <span aria-hidden className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-primary/60" />
                          {r}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {item.technologies.map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-border/60 bg-white/[0.02] px-2 py-1 text-[10px] font-mono uppercase tracking-wider text-fg-muted"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
