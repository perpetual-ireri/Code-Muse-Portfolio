import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/navbar/Navbar";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="relative grid min-h-[calc(100svh-64px)] place-items-center px-6 pt-24">
        <div className="text-center">
          <p className="text-xs font-mono uppercase tracking-widest text-primary">404 — Not Found</p>
          <h1 className="mt-4 text-5xl font-bold tracking-tight text-fg md:text-6xl">
            That page doesn&apos;t exist.
          </h1>
          <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-fg-muted">
            It may have been moved, renamed, or never existed. Let&apos;s get you back to something useful.
          </p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-bg transition-colors hover:bg-cyan"
            >
              <ArrowLeft size={14} /> Back home
            </Link>
            <Link
              href="/#portfolio"
              className="inline-flex h-11 items-center rounded-lg border border-border px-5 text-sm font-medium text-fg transition-colors hover:border-white/20"
            >
              View projects
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
