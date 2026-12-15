const pillars = [
  "Attack Vector Intelligence",
  "Exposure Scans",
  "Autonomous TDIR",
  "CBOM & Quantum Readiness",
];

export function CapabilityTicker() {
  return (
    <section id="capabilities-ticker" className="border-y border-border bg-bg-elevated">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-6 py-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-signal">Platform</span>
        <span className="hidden h-3 w-px bg-border sm:block" />
        {pillars.map((item, i) => (
          <span key={item} className="flex items-center gap-6">
            {i > 0 ? <span className="hidden text-border sm:inline">·</span> : null}
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">{item}</span>
          </span>
        ))}
      </div>
    </section>
  );
}
