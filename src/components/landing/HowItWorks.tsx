const steps = [
  {
    title: "Monitor vectors",
    body: "Track current and emerging attack paths with imminent-use scoring across the estate.",
  },
  {
    title: "Scan exposure",
    body: "Run multi-perspective exposure scans and generate remediation-ready vulnerability reports.",
  },
  {
    title: "Autonomous TDIR",
    body: "Agents collaborate to prevent, defend, and minimize impact while operators stay in the loop.",
  },
  {
    title: "Harden crypto posture",
    body: "Produce CBOM inventories and quantum readiness assessments with prioritized remediations.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-bg-elevated py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">How it works</p>
        <h2 className="section-title font-display mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-brand md:text-4xl">
          From discovery to remediation in one operator path.
        </h2>
        <ol className="relative mt-14 space-y-0">
          <div className="absolute top-2 bottom-2 left-[15px] w-px bg-border md:left-[19px]" aria-hidden />
          {steps.map((step, i) => (
            <li key={step.title} className="relative flex gap-5 pb-10 last:pb-0 md:gap-8">
              <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-signal bg-bg font-mono text-xs text-signal md:h-10 md:w-10">
                {i + 1}
              </div>
              <div className="pt-1">
                <h3 className="text-lg font-medium text-text">{step.title}</h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
