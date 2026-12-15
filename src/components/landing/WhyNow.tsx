const points = [
  {
    title: "AI-paced attacks",
    body: "Offense now moves at machine speed. Human-only response windows are already too slow.",
  },
  {
    title: "No SOC required",
    body: "Most SMBs cannot staff a 24/7 security team. Beyond acts as a digital workforce instead.",
  },
  {
    title: "Quantum debt rising",
    body: "Crypto inventory and post-quantum readiness are becoming board-level exposure—not a future footnote.",
  },
];

export function WhyNow() {
  return (
    <section className="bg-bg py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">Why now</p>
        <h2 className="section-title font-display mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-brand md:text-4xl">
          SMBs are targeted like enterprises—without enterprise defenses.
        </h2>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
          Attackers automate reconnaissance, social engineering, and exploitation. Beyond is built so smaller companies
          can run continuous detection, response, and crypto readiness without building a SOC from scratch.
        </p>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {points.map((p, i) => (
            <div key={p.title} className="animate-rise" style={{ animationDelay: `${0.06 * (i + 1)}s` }}>
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-signal">0{i + 1}</div>
              <h3 className="mt-3 text-lg font-medium text-text">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
