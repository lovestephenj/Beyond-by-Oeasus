"use client";

export function HeroConsoleVisual() {
  return (
    <div className="panel-strong relative overflow-hidden p-4 shadow-xl md:p-5">
      <div className="scan-beam opacity-70" />
      <div className="relative flex items-center justify-between gap-3 border-b border-border pb-3">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Command center</p>
          <p className="mt-1 text-sm font-medium text-text">Northstar Commerce</p>
        </div>
        <span className="rounded-md border border-amber/40 bg-amber/15 px-2 py-1 font-mono text-[10px] uppercase tracking-wide text-amber">
          Org risk 68
        </span>
      </div>

      <div className="relative mt-4 grid grid-cols-3 gap-2">
        {[
          { label: "Vectors watched", value: "42" },
          { label: "Open findings", value: "11" },
          { label: "Quantum", value: "61" },
        ].map((stat) => (
          <div key={stat.label} className="rounded-lg border border-border bg-bg/50 px-2.5 py-2">
            <div className="font-mono text-[9px] uppercase tracking-wide text-muted">{stat.label}</div>
            <div className="mt-1 font-display text-lg font-semibold text-brand">{stat.value}</div>
          </div>
        ))}
      </div>

      <div className="relative mt-4 space-y-2">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">Agent feed</p>
        {[
          { t: "09:11", text: "Zero-Day Watch: EDGE-VPN weaponization window open." },
          { t: "09:08", text: "Phish Sentinel elevated deepfake BEC confidence." },
          { t: "09:05", text: "Vector Scout watching supply-chain intel." },
        ].map((row) => (
          <div key={row.t} className="flex gap-3 rounded-lg border border-border/80 bg-surface/40 px-3 py-2 text-xs">
            <span className="font-mono text-signal">{row.t}</span>
            <span className="text-muted">{row.text}</span>
          </div>
        ))}
      </div>

      <div className="relative mt-4 flex items-center gap-2">
        <span className="h-2 w-2 animate-pulse-soft rounded-full bg-signal" />
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-signal">4 agents working</span>
      </div>
    </div>
  );
}
