import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { Project } from "@/types";

interface Props { project: Project; }

const statusLabel: Record<Project["status"], { text: string; cls: string }> = {
  live: { text: "Live", cls: "bg-primary/15 text-primary border-primary/30" },
  development: { text: "In development", cls: "bg-electric/15 text-electric border-electric/30" },
  concept: { text: "Concept", cls: "bg-white/5 text-fg-muted border-border" },
};

export function ProjectCard({ project }: Props) {
  const s = statusLabel[project.status];
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-border bg-card/40 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-card/80">
      <Link href={`/projects/${project.slug}`} className="block">
        <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-gradient-to-br from-primary/10 via-transparent to-electric/10">
          <div className="absolute inset-0 bg-grid opacity-40" />
          <div className="absolute left-4 top-4 z-10 flex items-center gap-2">
            <span className={`rounded-full border px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider ${s.cls}`}>
              {s.text}
            </span>
          </div>
          <div className="absolute inset-0 grid place-items-center">
            <div className="text-center">
              <p className="text-xs font-mono uppercase tracking-widest text-fg-muted">{project.category}</p>
              <p className="mt-1 text-sm font-semibold text-fg">{project.title}</p>
            </div>
          </div>
        </div>
      </Link>

      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[10px] font-mono uppercase tracking-widest text-fg-muted">{project.year}</p>
            <h3 className="mt-1 truncate text-lg font-semibold text-fg">
              <Link href={`/projects/${project.slug}`} className="transition-colors hover:text-primary">
                {project.title}
              </Link>
            </h3>
          </div>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title} live`}
              className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-lg border border-border text-fg-muted transition-colors hover:border-primary/40 hover:text-primary"
            >
              <ExternalLink size={14} />
            </a>
          )}
        </div>

        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-fg-muted">
          {project.shortDescription}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((t) => (
            <span
              key={t}
              className="rounded-md border border-border/60 bg-white/[0.02] px-2 py-1 text-[10px] font-mono uppercase tracking-wider text-fg-muted"
            >
              {t}
            </span>
          ))}
        </div>

        <Link
          href={`/projects/${project.slug}`}
          className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-primary transition-opacity hover:opacity-80"
        >
          View case study <ArrowUpRight size={12} />
        </Link>
      </div>
    </article>
  );
}
