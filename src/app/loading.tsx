export default function Loading() {
  return (
    <div className="flex min-h-[100svh] items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary/30 border-t-primary" />
        <p className="text-xs font-mono uppercase tracking-widest text-fg-muted">Loading</p>
      </div>
    </div>
  );
}
