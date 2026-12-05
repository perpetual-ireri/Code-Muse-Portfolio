"use client";

import { useState } from "react";
import { Loader2, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PROJECT_TYPES, BUDGET_RANGES, contactSchema } from "@/lib/validation";
import { cn } from "@/lib/utils";

type Status = "idle" | "loading" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState<string>("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerError("");
    setFieldErrors({});

    const form = new FormData(e.currentTarget);
    const payload = {
      name: String(form.get("name") ?? ""),
      email: String(form.get("email") ?? ""),
      company: String(form.get("company") ?? ""),
      projectType: String(form.get("projectType") ?? ""),
      budget: String(form.get("budget") ?? ""),
      message: String(form.get("message") ?? ""),
      website: String(form.get("website") ?? ""), // honeypot
    };

    const parsed = contactSchema.safeParse(payload);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        errs[String(issue.path[0])] = issue.message;
      }
      setFieldErrors(errs);
      setStatus("error");
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setServerError(data.error ?? "Could not send your message. Please try again.");
        setStatus("error");
        return;
      }
      setStatus("success");
      (e.target as HTMLFormElement).reset();
    } catch {
      setServerError("Network error. Please try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-primary/30 bg-primary/[0.06] p-8 text-center">
        <CheckCircle2 className="mx-auto text-primary" size={28} />
        <h3 className="mt-4 text-lg font-semibold text-fg">Message sent</h3>
        <p className="mt-2 text-sm text-fg-muted">
          Thanks — I&apos;ll get back to you within 1–2 business days.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-6 text-xs font-medium text-primary hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  const errCls = "border-red-500/50";

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      {/* Honeypot — hidden from real users, filled only by bots */}
      <div className="hidden" aria-hidden>
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name" required error={fieldErrors.name}>
          <input
            name="name"
            type="text"
            required
            autoComplete="name"
            className={cn("input", fieldErrors.name && errCls)}
            placeholder="Jane Doe"
          />
        </Field>
        <Field label="Email address" required error={fieldErrors.email}>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className={cn("input", fieldErrors.email && errCls)}
            placeholder="jane@company.com"
          />
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Company" hint="Optional" error={fieldErrors.company}>
          <input
            name="company"
            type="text"
            autoComplete="organization"
            className="input"
            placeholder="Acme Ltd"
          />
        </Field>
        <Field label="Project type" required error={fieldErrors.projectType}>
          <select
            name="projectType"
            required
            defaultValue=""
            className={cn("input", fieldErrors.projectType && errCls)}
          >
            <option value="" disabled>Select a category</option>
            {PROJECT_TYPES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Budget range" hint="Optional" error={fieldErrors.budget}>
        <select name="budget" defaultValue="" className="input">
          <option value="">Prefer not to say</option>
          {BUDGET_RANGES.map((b) => (
            <option key={b} value={b}>{b}</option>
          ))}
        </select>
      </Field>

      <Field label="Project description" required error={fieldErrors.message}>
        <textarea
          name="message"
          required
          rows={6}
          className={cn("input resize-y", fieldErrors.message && errCls)}
          placeholder="What are you building, who is it for, and what does success look like?"
        />
      </Field>

      {serverError && (
        <div className="flex items-start gap-2 rounded-lg border border-red-500/30 bg-red-500/[0.06] px-4 py-3 text-sm text-red-200">
          <AlertCircle size={14} className="mt-0.5 flex-shrink-0" />
          {serverError}
        </div>
      )}

      <Button
        type="submit" size="lg" className="w-full" disabled={status === "loading"}
        // button variant handles hover; loading blocks clicks
      >
        <span className="inline-flex items-center gap-2">
          {status === "loading" ? (
            <>
              <Loader2 size={16} className="animate-spin" /> Sending…
            </>
          ) : (
            <>
              Send Inquiry <Send size={14} />
            </>
          )}
        </span>
      </Button>

      <style jsx>{`
        .input {
          display: block;
          width: 100%;
          height: 42px;
          padding: 0 14px;
          border-radius: 10px;
          border: 1px solid var(--border);
          background: rgba(255, 255, 255, 0.02);
          color: var(--fg);
          font-size: 14px;
          outline: none;
          transition: border-color 0.15s;
        }
        textarea.input {
          height: auto;
          padding: 12px 14px;
          line-height: 1.5;
        }
        .input:focus {
          border-color: var(--primary);
        }
      `}</style>
    </form>
  );
}

function Field({
  label,
  children,
  required,
  hint,
  error,
}: {
  label: string;
  children: React.ReactNode;
  required?: boolean;
  hint?: string;
  error?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-baseline gap-1 text-xs font-medium text-fg-muted">
        {label}
        {required && <span className="text-primary">*</span>}
        {hint && <span className="ml-1 text-[10px] uppercase tracking-wider opacity-60">{hint}</span>}
      </span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-300">{error}</span>}
    </label>
  );
}

