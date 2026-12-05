import { profile } from "@/data/profile";

export function StatusPill() {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-border bg-white/[0.02] px-4 py-1.5 backdrop-blur-sm">
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-pulse-dot rounded-full bg-cyan opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
      </span>
      <span className="text-xs font-medium uppercase tracking-[0.18em] text-fg-muted">
        {profile.availability}
      </span>
    </div>
  );
}