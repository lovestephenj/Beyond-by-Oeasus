const pillars = [
  {
    title: "Human in the loop",
    body: "Autonomous actions are recommended, staged, and operator-visible before irreversible impact.",
  },
  {
    title: "Full audit trail",
    body: "Every agent decision, scan, and response step is logged for review, export, and investor diligence.",
  },
  {
    title: "Rollback posture",
    body: "Containment and remediation paths are designed to minimize blast radius and reverse when safe.",
  },
];

export function Trust() {
  return (
    <section className="bg-bg py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">Trust</p>
        <h2 className="section-title font-display mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-brand md:text-4xl">
          Autonomy with guardrails investors can diligence.
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {pillars.map((p) => (
            <div key={p.title} className="border-t border-border pt-5">
              <h3 className="text-lg font-medium text-text">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
