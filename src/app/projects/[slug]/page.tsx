import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ExternalLink, CheckCircle2, Target } from "lucide-react";
import { projects } from "@/data/projects";
import { Navbar } from "@/components/navbar/Navbar";
import { Button } from "@/components/ui/Button";

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) return {};
  return { title: project.title, description: project.shortDescription };
}

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) notFound();

  return (
    <>
      <Navbar />
      <main className="relative pt-24">
        <div className="container mx-auto max-w-4xl px-6 py-16">
          <Link
            href="/#portfolio"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-fg-muted transition-colors hover:text-primary"
          >
            <ArrowLeft size={14} /> Back to portfolio
          </Link>

          <div className="mt-6 flex flex-col gap-4">
            <p className="text-xs font-mono uppercase tracking-widest text-primary">
              {project.category} · {project.year}
            </p>
            <h1 className="text-balance text-4xl font-bold leading-[1.05] tracking-tight text-fg md:text-5xl">
              {project.title}
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-fg-muted">
              {project.shortDescription}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {project.liveUrl && (
                <Button href={project.liveUrl} external size="md">
                  Visit live site <ExternalLink size={14} />
                </Button>
              )}
              {project.repoUrl && (
                <Button href={project.repoUrl} variant="ghost" external size="md">
                  View repository
                </Button>
              )}
              {project.role && (
                <span className="rounded-full border border-border px-3 py-1.5 text-xs text-fg-muted">
                  Role: {project.role}
                </span>
              )}
            </div>
          </div>

          <div className="mt-12 aspect-[16/9] overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-primary/10 via-transparent to-electric/10">
            <div className="grid h-full w-full place-items-center bg-grid opacity-60">
              <p className="text-sm text-fg-muted">Project preview</p>
            </div>
          </div>

          <section className="mt-16 space-y-4">
            <h2 className="text-xl font-semibold text-fg">Overview</h2>
            <p className="leading-relaxed text-fg-muted">{project.overview}</p>
          </section>

          <div className="mt-12 grid gap-10 md:grid-cols-2">
            <section>
              <h2 className="text-xl font-semibold text-fg">The Problem</h2>
              <p className="mt-3 leading-relaxed text-fg-muted">{project.problem}</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-fg">The Solution</h2>
              <p className="mt-3 leading-relaxed text-fg-muted">{project.solution}</p>
            </section>
          </div>

          <section className="mt-12">
            <h2 className="text-xl font-semibold text-fg">Objectives</h2>
            <ul className="mt-4 space-y-2.5">
              {project.objectives.map((o) => (
                <li key={o} className="flex gap-2 text-sm text-fg-muted">
                  <Target size={14} className="mt-0.5 flex-shrink-0 text-primary" />
                  {o}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-12">
            <h2 className="text-xl font-semibold text-fg">Technical Approach</h2>
            <ul className="mt-4 space-y-2.5">
              {project.technicalApproach.map((t) => (
                <li key={t} className="flex gap-2 text-sm text-fg-muted">
                  <span aria-hidden className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-primary" />
                  {t}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-12">
            <h2 className="text-xl font-semibold text-fg">Features</h2>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {project.features.map((f) => (
                <li key={f} className="flex gap-2 text-sm text-fg-muted">
                  <CheckCircle2 size={14} className="mt-0.5 flex-shrink-0 text-primary" />
                  {f}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-12">
            <h2 className="text-xl font-semibold text-fg">Technologies</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-border/60 bg-white/[0.02] px-3 py-1.5 text-xs font-mono text-fg-muted"
                >
                  {t}
                </span>
              ))}
            </div>
          </section>

          <div className="mt-20 border-t border-border pt-10">
            <Link
              href="/#portfolio"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-opacity hover:opacity-80"
            >
              <ArrowLeft size={14} /> Back to all projects
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}