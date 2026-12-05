import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SystemDiagram } from "./SystemDiagram";

const pillars = [
  {
    n: "01",
    title: "Frontend Architecture",
    points: [
      "Component-based architecture",
      "Reusable UI components",
      "State management",
      "Responsive interfaces",
      "Performance optimization",
    ],
  },
  {
    n: "02",
    title: "Backend Architecture",
    points: [
      "API design",
      "Server-side processing",
      "Authentication",
      "Business logic",
      "Scalable backend systems",
    ],
  },
  {
    n: "03",
    title: "Database Architecture",
    points: [
      "Data modeling",
      "Relational databases",
      "Database optimization",
      "Data relationships",
      "Secure data handling",
    ],
  },
  {
    n: "04",
    title: "API Integration",
    points: [
      "REST APIs",
      "Third-party integrations",
      "Webhooks",
      "Payment integrations",
      "External service communication",
    ],
  },
  {
    n: "05",
    title: "Cloud & Deployment",
    points: [
      "Git workflows",
      "Deployment pipelines",
      "Vercel",
      "Environment configuration",
      "Production readiness",
    ],
  },
  {
    n: "06",
    title: "Security & Reliability",
    points: [
      "Authentication",
      "Authorization",
      "Input validation",
      "Secure API communication",
      "Error handling",
    ],
  },
];

export function Architecture() {
  return (
    <section id="architecture" className="relative py-24 md:py-32">
      <div className="container mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Architecture"
            title="Designing Systems That Scale."
            description="How I think about the layers behind a working product — frontend, backend, data, integrations, cloud and reliability."
          />
        </Reveal>

        <Reveal delay={0.1} className="mt-14">
          <SystemDiagram />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {pillars.map((pillar, i) => (
            <Reveal key={pillar.n} delay={i * 0.04}>
              <div className="h-full rounded-2xl border border-border bg-card/40 p-6 transition-colors hover:border-primary/30">
                <p className="text-[10px] font-mono tracking-widest text-primary">{pillar.n}</p>
                <h3 className="mt-3 text-base font-semibold text-fg">{pillar.title}</h3>
                <ul className="mt-4 space-y-1.5">
                  {pillar.points.map((p) => (
                    <li key={p} className="flex gap-2 text-xs leading-relaxed text-fg-muted">
                      <span aria-hidden className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-primary/60" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
