import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-bg py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 md:flex-row md:items-start md:justify-between">
        <div>
          <div className="font-display text-xl font-semibold tracking-tight text-brand">Beyond</div>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
            Beyond Platform prototype — investor demo for Northstar Commerce.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted">
          <a href="#platform" className="transition hover:text-text">
            Platform
          </a>
          <a href="#capabilities" className="transition hover:text-text">
            Capabilities
          </a>
          <a href="#how-it-works" className="transition hover:text-text">
            How it works
          </a>
          <Link href="/demo" className="transition hover:text-text">
            Live demo
          </Link>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-6xl border-t border-border px-6 pt-6 text-xs text-muted">
        © {new Date().getFullYear()} Beyond by Oeasus. Simulated estate and telemetry — not live SIEM connectors.
      </div>
    </footer>
  );
}
