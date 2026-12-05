"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { NAV_LINKS, RESUME_HREF } from "@/lib/constants";
import { Button } from "@/components/ui/Button";

interface MobileMenuProps {
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
  active: string;
}

export function MobileMenu({ open, onToggle, onClose, active }: MobileMenuProps) {
  useLockBodyScroll(open);

  return (
    <>
      <button
        onClick={onToggle}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        className="grid h-10 w-10 place-items-center rounded-lg border border-border text-fg md:hidden"
      >
        {open ? <X size={18} /> : <Menu size={18} />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-[64px] z-40 bg-bg/95 backdrop-blur-xl md:hidden"
          >
            <nav className="container flex flex-col gap-1 px-6 pt-6">
              {NAV_LINKS.map((link) => {
                const id = link.href.replace("#", "");
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={onClose}
                    className={`rounded-lg px-4 py-3 text-base font-medium transition-colors ${
                      active === id
                        ? "bg-primary/10 text-primary"
                        : "text-fg-muted hover:bg-white/5 hover:text-fg"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
              <Button href={RESUME_HREF} variant="outline" size="md" external className="mt-4">
                Resume
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}