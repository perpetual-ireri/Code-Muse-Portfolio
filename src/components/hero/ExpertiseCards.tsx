"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Code2, Sparkles, Database } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Expertise {
  icon: LucideIcon;
  label: string;
}

const items: Expertise[] = [
  { icon: Code2, label: "Full-Stack Developer" },
  { icon: Sparkles, label: "AI & Automation" },
  { icon: Database, label: "Backend Engineering" },
];

export function ExpertiseCards() {
  const reduce = useReducedMotion();

  return (
    <div className="grid w-full max-w-3xl grid-cols-1 gap-3 sm:grid-cols-3">
      {items.map(({ icon: Icon, label }, i) => (
        <motion.div
          key={label}
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 + i * 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="group flex items-center justify-center gap-2.5 rounded-xl border border-border bg-card/60 px-4 py-3.5 backdrop-blur-sm transition-all duration-300 hover:border-primary/40 hover:bg-card/90"
        >
          <Icon
            size={16}
            className="text-primary transition-colors group-hover:text-cyan"
            aria-hidden
          />
          <span className="text-xs font-medium uppercase tracking-[0.14em] text-fg">
            {label}
          </span>
        </motion.div>
      ))}
    </div>
  );
}