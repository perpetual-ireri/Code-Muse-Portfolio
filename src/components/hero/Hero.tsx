"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Mail, ChevronDown } from "lucide-react";
import { profile } from "@/data/profile";
import { Button } from "@/components/ui/Button";
import { StatusPill } from "./StatusPill";
import { ExpertiseCards } from "./ExpertiseCards";

const headlineParts = [
  { text: "Engineering", className: "text-fg" },
  { text: "Intelligence", className: "text-gradient-cyan italic" },
  { text: "& Scalable", className: "text-fg" },
  { text: "Systems", className: "text-gradient-blue" },
];

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section
      id="hero"
      className="hero-glow relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 pt-32 pb-20"
    >
      <div className="container relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <StatusPill />
        </motion.div>

        <motion.h1
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="mt-8 text-balance text-[clamp(2.5rem,7vw,5.5rem)] font-bold leading-[1.02] tracking-[-0.03em]"
        >
          {headlineParts[0].text}{" "}
          <span className={headlineParts[1].className}>{headlineParts[1].text}</span>
          <br />
          {headlineParts[2].text}{" "}
          <span className={headlineParts[3].className}>{headlineParts[3].text}</span>
        </motion.h1>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-8 max-w-2xl text-balance text-base leading-relaxed text-fg-muted sm:text-lg"
        >
          {profile.intro}
        </motion.p>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-10 flex flex-col items-center gap-3 sm:flex-row"
        >
          <Button href="#portfolio" size="lg">
            View Projects
            <ArrowRight size={16} />
          </Button>
          <Button href="#contact" variant="ghost" size="lg">
            <Mail size={16} />
            Contact Me
          </Button>
        </motion.div>

        <div className="mt-16 w-full">
          <ExpertiseCards />
        </div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        initial={reduce ? false : { opacity: 0 }}
        animate={reduce ? undefined : { opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-fg-muted transition-colors hover:text-primary"
      >
        <ChevronDown size={22} className="animate-bounce" />
      </motion.a>
    </section>
  );
}