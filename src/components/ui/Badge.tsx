import { cn } from "@/lib/utils";

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: React.ReactNode;
  tone?: "neutral" | "signal" | "amber" | "danger" | "ok";
  className?: string;
}) {
  const tones = {
    neutral: "border-border text-muted bg-white/5",
    signal: "border-signal/40 text-signal bg-signal/10",
    amber: "border-amber/40 text-amber bg-amber/10",
    danger: "border-danger/40 text-danger bg-danger/10",
    ok: "border-ok/40 text-ok bg-ok/10",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
