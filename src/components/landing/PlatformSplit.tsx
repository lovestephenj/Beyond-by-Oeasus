const panels = [
  { title: "Command", body: "Org risk, imminent vectors, and agent activity in one posture view." },
  { title: "Scans", body: "Human, agentic, and pen-test perspectives that surface weak spots fast." },
  { title: "TDIR", body: "Collaborative agents that prevent, defend, and minimize damage in-session." },
];

export function PlatformSplit() {
  return (
    <section id="platform" className="bg-bg-elevated py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">Platform</p>
          <h2 className="section-title font-display mt-3 text-3xl font-semibold tracking-tight text-brand md:text-4xl">
            One OS for vectors, exposure, response, and crypto readiness.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted md:text-lg">
            Beyond simulates a living security workforce: it watches emerging attack vectors, runs multi-perspective
            exposure scans, executes autonomous TDIR, and delivers CBOM plus quantum readiness reports—wired into a
            single operator console.
          </p>
        </div>
        <div className="grid gap-3">
          {panels.map((panel, i) => (
            <div
              key={panel.title}
              className="panel shine animate-rise p-5"
              style={{ animationDelay: `${0.08 * (i + 1)}s` }}
            >
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-sm font-medium text-signal">{panel.title}</h3>
                <span className="font-mono text-[10px] uppercase tracking-wide text-muted">Live module</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted">{panel.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
