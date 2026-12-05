import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download, ExternalLink } from "lucide-react";
import { profile } from "@/data/profile";
import { experience } from "@/data/experience";
import { skillCategories } from "@/data/skills";
import { Navbar } from "@/components/navbar/Navbar";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume of ${profile.name} — ${profile.role}.`,
};

export default function ResumePage() {
  return (
    <>
      <Navbar />
      <main className="relative pt-24">
        <div className="container mx-auto max-w-4xl px-6 py-16">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-fg-muted transition-colors hover:text-primary"
          >
            <ArrowLeft size={14} /> Back to home
          </Link>

          <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-fg md:text-5xl">{profile.name}</h1>
              <p className="mt-2 text-lg text-primary">{profile.role}</p>
              <p className="mt-1 text-sm text-fg-muted">
                {profile.location} · {profile.email}
              </p>
            </div>
            <div className="flex gap-2">
              <Button href="/documents/resume.pdf" external size="md">
                <Download size={14} /> Download PDF
              </Button>
              <Button href="/documents/resume.pdf" variant="ghost" external size="md">
                Open in new tab <ExternalLink size={12} />
              </Button>
            </div>
          </div>

          <Section title="Summary">
            <p className="text-sm leading-relaxed text-fg-muted">{profile.intro}</p>
            <p className="mt-3 text-sm leading-relaxed text-fg-muted">{profile.introSecondary}</p>
          </Section>

          <Section title="Experience">
            <div className="space-y-5">
              {experience.map((e) => (
                <div key={e.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-fg">{e.role}</p>
                      <p className="text-xs text-primary">{e.company}</p>
                    </div>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-fg-muted">
                      {e.startDate} — {e.endDate}
                    </p>
                  </div>
                  <ul className="mt-2 space-y-1">
                    {e.responsibilities.map((r, i) => (
                      <li key={i} className="flex gap-2 text-xs leading-relaxed text-fg-muted">
                        <span aria-hidden className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-primary/60" />
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Section>

          <Section title="Technical Competencies">
            <div className="grid gap-3 sm:grid-cols-2">
              {skillCategories.map((cat) => (
                <div key={cat.category} className="rounded-lg border border-border bg-card/40 p-4">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-primary">{cat.category}</p>
                  <p className="mt-2 text-xs leading-relaxed text-fg-muted">{cat.skills.join(" · ")}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section title="Education">
            <p className="text-sm text-fg-muted">
              Education details are available in the downloadable PDF. Replace{" "}
              <code className="text-primary">public/documents/resume.pdf</code> with your current CV.
            </p>
          </Section>
        </div>
      </main>
    </>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="text-xs font-mono uppercase tracking-widest text-primary">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}
