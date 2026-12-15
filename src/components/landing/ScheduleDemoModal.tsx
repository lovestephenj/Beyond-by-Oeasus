"use client";

import { useEffect, useId, useState } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export const SCHEDULE_DEMO_EMAIL = "demos@beyond.oeasus";

type Props = {
  open: boolean;
  onClose: () => void;
};

type FormState = {
  name: string;
  email: string;
  company: string;
  window: string;
  note: string;
};

const initial: FormState = {
  name: "",
  email: "",
  company: "",
  window: "This week",
  note: "",
};

export function ScheduleDemoModal({ open, onClose }: Props) {
  if (!open) return null;
  return <ScheduleDemoModalInner key="schedule-demo" onClose={onClose} />;
}

function ScheduleDemoModalInner({ onClose }: { onClose: () => void }) {
  const titleId = useId();
  const [form, setForm] = useState<FormState>(initial);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`Beyond demo request — ${form.company || form.name}`);
    const body = encodeURIComponent(
      [
        `Name: ${form.name}`,
        `Email: ${form.email}`,
        `Company: ${form.company}`,
        `Preferred window: ${form.window}`,
        "",
        form.note || "(no additional note)",
      ].join("\n"),
    );
    window.location.href = `mailto:${SCHEDULE_DEMO_EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center" role="presentation">
      <button type="button" className="absolute inset-0 bg-black/55 backdrop-blur-sm" aria-label="Close dialog" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="panel-strong relative z-10 w-full max-w-lg animate-rise p-6 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">Schedule demo</p>
            <h2 id={titleId} className="font-display mt-1 text-2xl font-semibold tracking-tight text-brand">
              {sent ? "Request ready" : "Book a walkthrough"}
            </h2>
          </div>
          <button type="button" onClick={onClose} className="text-muted transition hover:text-text" aria-label="Close">
            ✕
          </button>
        </div>

        {sent ? (
          <div className="mt-6 space-y-4">
            <p className="text-sm leading-relaxed text-muted">
              Your mail client should open with a prefilled message to{" "}
              <span className="font-mono text-signal">{SCHEDULE_DEMO_EMAIL}</span>. Send it and we will confirm a time.
            </p>
            <Button onClick={onClose}>Done</Button>
          </div>
        ) : (
          <form className="mt-6 space-y-4" onSubmit={submit}>
            <Field label="Name" required>
              <input
                required
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                className={fieldClass}
                autoComplete="name"
              />
            </Field>
            <Field label="Work email" required>
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                className={fieldClass}
                autoComplete="email"
              />
            </Field>
            <Field label="Company" required>
              <input
                required
                value={form.company}
                onChange={(e) => update("company", e.target.value)}
                className={fieldClass}
                autoComplete="organization"
              />
            </Field>
            <Field label="Preferred window">
              <select value={form.window} onChange={(e) => update("window", e.target.value)} className={fieldClass}>
                <option>This week</option>
                <option>Next week</option>
                <option>This month</option>
                <option>Flexible</option>
              </select>
            </Field>
            <Field label="Note">
              <textarea
                rows={3}
                value={form.note}
                onChange={(e) => update("note", e.target.value)}
                className={cn(fieldClass, "resize-y")}
                placeholder="Investor briefing, product deep-dive, etc."
              />
            </Field>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button type="submit" size="lg">
                Schedule demo
              </Button>
              <Button type="button" variant="outline" size="lg" onClick={onClose}>
                Cancel
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

const fieldClass =
  "mt-1.5 w-full rounded-lg border border-border bg-bg px-3 py-2.5 text-sm text-text outline-none transition focus:border-signal";

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block text-sm text-muted">
      {label}
      {required ? <span className="text-signal"> *</span> : null}
      {children}
    </label>
  );
}
