import Link from "next/link";

const capabilities = [
  {
    title: "Attack Vector Intelligence",
    body: "Living catalog of current and emerging vectors with imminent-use prediction.",
    href: "/demo",
  },
  {
    title: "Exposure Scans",
    body: "Find weak spots against human, agentic, and pen-test attacker perspectives.",
    href: "/demo?beat=scans",
  },
  {
    title: "Autonomous TDIR",
    body: "Collaborative agents prevent, defend, and minimize damage in real time.",
    href: "/demo",
  },
  {
    title: "CBOM & Quantum Readiness",
    body: "Full cryptographic inventory plus scored readiness with remediations.",
    href: "/demo",
  },
];

export function Capabilities() {
  return (
    <section id="capabilities" className="bg-bg py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">Capabilities</p>
        <h2 className="section-title font-display mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-brand md:text-4xl">
          Four modules. One continuous security loop.
        </h2>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {capabilities.map((cap, i) => (
            <div
              key={cap.title}
              className="panel shine animate-rise flex flex-col p-6"
              style={{ animationDelay: `${0.06 * (i + 1)}s` }}
            >
              <h3 className="text-lg font-medium text-text">{cap.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{cap.body}</p>
              <Link
                href={cap.href}
                className="mt-5 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-signal transition hover:text-brand"
              >
                Explore in demo <span aria-hidden>→</span>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
