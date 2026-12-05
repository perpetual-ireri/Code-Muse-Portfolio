import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  { n: "01", title: "Discovery", desc: "Understand the business requirements, challenges and objectives." },
  { n: "02", title: "Architecture", desc: "Design the technical structure, technology stack and development roadmap." },
  { n: "03", title: "Development", desc: "Build the application, implement features and integrate systems." },
  { n: "04", title: "Testing", desc: "Test functionality, optimize performance and address technical issues." },
  { n: "05", title: "Deployment", desc: "Deploy the solution, monitor its operation and support future improvements." },
];

export function Process() {
  return (
    <section id="process" className="relative py-24 md:py-32">
      <div className="container mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Development Process"
            title="From Idea to Deployment."
            description="A repeatable, transparent process — so you always know what stage the work is in and what comes next."
          />
        </Reveal>

        <div className="relative mt-16">
          {/* Horizontal connector (desktop) */}
          <div
            aria-hidden
            className="absolute left-0 right-0 top-[44px] hidden h-px bg-gradient-to-r from-transparent via-border to-transparent lg:block"
          />

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5 lg:gap-4">
            {steps.map((step, i) => (
              <Reveal key={step.n} delay={i * 0.06}>
                <div className="relative">
                  <div className="relative z-10 mx-auto grid h-[88px] w-[88px] place-items-center rounded-2xl border border-border bg-card/60 backdrop-blur-sm lg:mx-0">
                    <div className="text-center">
                      <p className="text-[10px] font-mono uppercase tracking-widest text-primary">
                        Step
                      </p>
                      <p className="text-xl font-bold text-fg">{step.n}</p>
                    </div>
                  </div>
                  <div className="mt-5 text-center lg:text-left">
                    <h3 className="text-sm font-semibold text-fg">{step.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-fg-muted">{step.desc}</p>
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
