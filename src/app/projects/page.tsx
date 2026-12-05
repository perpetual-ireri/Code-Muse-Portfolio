import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/data/projects";
import { Navbar } from "@/components/navbar/Navbar";
import { ProjectCard } from "@/components/portfolio/ProjectCard";

export default function ProjectsIndex() {
  return (
    <>
      <Navbar />
      <main className="relative pt-24">
        <div className="container mx-auto max-w-7xl px-6 py-16">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-fg-muted transition-colors hover:text-primary"
          >
            <ArrowLeft size={14} /> Back to home
          </Link>
          <h1 className="mt-6 text-4xl font-bold leading-[1.05] tracking-tight text-fg md:text-5xl">
            All Projects
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-fg-muted">
            {projects.length} projects across travel, hospitality, media, real estate and experimental technology.
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
