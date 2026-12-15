import { cn, scoreTone } from "@/lib/utils";

export function Stat({
  label,
  value,
  hint,
  score,
}: {
  label: string;
  value: string | number;
  hint?: string;
  score?: number;
}) {
  return (
    <div className="panel p-4">
      <div className="text-xs uppercase tracking-[0.14em] text-muted">{label}</div>
      <div className={cn("mt-2 font-display text-3xl font-semibold", score !== undefined && scoreTone(score))}>
        {value}
      </div>
      {hint ? <div className="mt-1 text-xs text-muted">{hint}</div> : null}
    </div>
  );
}
