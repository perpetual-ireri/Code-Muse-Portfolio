"use client";

import { useState } from "react";
import { Monitor, Server, Database, Cloud, Shield, Workflow } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface Node {
  id: string;
  label: string;
  icon: LucideIcon;
  detail: string;
  layer: "client" | "app" | "data" | "external";
}

const nodes: Node[] = [
  { id: "client", label: "Client", icon: Monitor, layer: "client", detail: "Browser, mobile app or external consumer of the system." },
  { id: "frontend", label: "Frontend", icon: Workflow, layer: "client", detail: "React/Next.js application — components, state, routing, forms." },
  { id: "api", label: "API Layer", icon: Server, layer: "app", detail: "REST endpoints, server actions, validation and auth at the boundary." },
  { id: "logic", label: "Business Logic", icon: Server, layer: "app", detail: "Domain rules, orchestration, background jobs." },
  { id: "db", label: "Database", icon: Database, layer: "data", detail: "Relational or document store — schemas, migrations, indexes." },
  { id: "external", label: "External Services", icon: Cloud, layer: "external", detail: "Payments, email, AI providers and third-party APIs." },
  { id: "security", label: "Security", icon: Shield, layer: "external", detail: "AuthN/AuthZ, input validation, secrets, HTTPS everywhere." },
];

const layerLabel: Record<Node["layer"], string> = {
  client: "Client",
  app: "Application",
  data: "Data",
  external: "External",
};

const layerColor: Record<Node["layer"], string> = {
  client: "border-primary/40 bg-primary/10 text-primary",
  app: "border-cyan/40 bg-cyan/10 text-cyan",
  data: "border-electric/40 bg-electric/10 text-electric",
  external: "border-white/20 bg-white/[0.04] text-fg",
};

export function SystemDiagram() {
  const [active, setActive] = useState<string>("frontend");
  const activeNode = nodes.find((n) => n.id === active) ?? nodes[0];

  return (
    <div className="rounded-2xl border border-border bg-card/40 p-6 md:p-8">
      <div className="flex flex-wrap gap-2">
        {nodes.map((n) => (
          <button
            key={n.id}
            onClick={() => setActive(n.id)}
            className={cn(
              "inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition-all",
              active === n.id
                ? layerColor[n.layer]
                : "border-border bg-white/[0.02] text-fg-muted hover:border-white/20 hover:text-fg",
            )}
          >
            <n.icon size={13} />
            {n.label}
          </button>
        ))}
      </div>

      <div className="mt-6 rounded-xl border border-border bg-bg/60 p-6">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono uppercase tracking-widest text-fg-muted">
            {layerLabel[activeNode.layer]} layer
          </span>
          <span className="text-fg-muted">/</span>
          <span className="text-[10px] font-mono uppercase tracking-widest text-primary">
            {activeNode.label}
          </span>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-fg-muted">{activeNode.detail}</p>
      </div>

      <div className="mt-6 grid gap-2 sm:grid-cols-7">
        {nodes.map((n) => (
          <div
            key={n.id}
            className={cn(
              "flex flex-col items-center gap-1.5 rounded-lg border py-3 transition-colors",
              active === n.id ? layerColor[n.layer] : "border-border/50 bg-white/[0.01] text-fg-muted",
            )}
          >
            <n.icon size={14} />
            <span className="text-[9px] font-mono uppercase tracking-wider">{n.label}</span>
          </div>
        ))}
      </div>

      <p className="mt-4 text-center text-[10px] font-mono uppercase tracking-widest text-fg-muted">
        Client → Frontend → API → Logic → Database · External services at the edges
      </p>
    </div>
  );
}
