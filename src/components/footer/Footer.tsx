"use client";

import Link from "next/link";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { NAV_LINKS } from "@/lib/constants";
import { useEffect, useState } from "react";

export function Footer() {
  const year = new Date().getFullYear();
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <footer className="relative mt-24 border-t border-border">
      <div className="container mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="inline-flex flex-col">
              <span className="text-sm font-bold tracking-[0.18em] text-fg">CODE MUSE</span>
              <span className="mt-1 text-[9px] font-medium tracking-[0.32em] text-fg-muted">
                TECHNOLOGIES
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-fg-muted">
              Engineering Intelligence. Building Scalable Systems.
            </p>
            <div className="mt-6 flex gap-2">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="grid h-9 w-9 place-items-center rounded-lg border border-border text-fg-muted transition-colors hover:border-primary/40 hover:text-primary"
              >
                <Github size={14} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="grid h-9 w-9 place-items-center rounded-lg border border-border text-fg-muted transition-colors hover:border-primary/40 hover:text-primary"
              >
                <Linkedin size={14} />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="grid h-9 w-9 place-items-center rounded-lg border border-border text-fg-muted transition-colors hover:border-primary/40 hover:text-primary"
              >
                <Mail size={14} />
              </a>
            </div>
          </div>

          <div>
            <p className="text-[10px] font-mono uppercase tracking-widest text-fg-muted">Explore</p>
            <ul className="mt-3 space-y-2">
              {NAV_LINKS.slice(0, 4).map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-fg-muted transition-colors hover:text-fg">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[10px] font-mono uppercase tracking-widest text-fg-muted">More</p>
            <ul className="mt-3 space-y-2">
              {NAV_LINKS.slice(4).map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-fg-muted transition-colors hover:text-fg">
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <Link href="/resume" className="text-sm text-fg-muted transition-colors hover:text-fg">
                  Resume
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-fg-muted">
            © {year} Code Muse Technologies. All rights reserved.
          </p>
          <p className="text-xs text-fg-muted">
            Built with Next.js · Tailwind CSS · Framer Motion
          </p>
        </div>
      </div>

      {showBackToTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 grid h-10 w-10 place-items-center rounded-full border border-border bg-card/90 text-fg-muted backdrop-blur-md transition-all hover:border-primary/40 hover:text-primary"
        >
          <ArrowUp size={16} />
        </button>
      )}
    </footer>
  );
}
