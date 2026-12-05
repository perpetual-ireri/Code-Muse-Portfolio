import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label="Code Muse Technologies home">
      <span className="relative grid h-9 w-9 place-items-center rounded-lg border border-primary/30 bg-primary/5 transition-colors group-hover:border-primary/60">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M8 6L3 12L8 18M16 6L21 12L16 18M14 4L10 20"
            stroke="url(#logo-grad)"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <defs>
            <linearGradient id="logo-grad" x1="3" y1="4" x2="21" y2="20" gradientUnits="userSpaceOnUse">
              <stop stopColor="#25D9E8" />
              <stop offset="1" stopColor="#5578FF" />
            </linearGradient>
          </defs>
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-sm font-bold tracking-[0.18em] text-fg">CODE MUSE</span>
        <span className="mt-1 text-[9px] font-medium tracking-[0.32em] text-fg-muted">TECHNOLOGIES</span>
      </span>
    </Link>
  );
}