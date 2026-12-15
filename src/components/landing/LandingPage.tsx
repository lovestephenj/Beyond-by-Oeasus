"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";

const capabilities = [
  {
    title: "Attack Vector Intelligence",
    body: "Living catalog of current and emerging vectors with imminent-use prediction.",
  },
  {
    title: "Exposure Scans",
    body: "Find weak spots against human, agentic, and pen-test attacker perspectives.",
  },
  {
    title: "Autonomous TDIR",
    body: "Collaborative agents prevent, defend, and minimize damage in real time.",
  },
  {
    title: "CBOM & Quantum Readiness",
    body: "Full cryptographic inventory plus scored readiness with remediations.",
  },
];

export function LandingPage() {
  return (
    <div className="min-h-screen bg-aurora text-text">
      <div className="bg-grid absolute inset-0 opacity-40" />
      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col px-6 py-8">
        <header className="flex items-center justify-between">
          <div className="font-display text-2xl font-semibold tracking-tight">Beyond</div>
          <Link href="/demo" className="text-sm text-muted hover:text-text">
            Enter demo
          </Link>
        </header>

        <section className="animate-rise flex flex-1 flex-col justify-center py-16 md:py-24">
          <div className="max-w-3xl">
            <p className="font-display text-5xl font-semibold leading-[1.05] tracking-tight text-brand md:text-7xl">
              Beyond
            </p>
            <h1 className="mt-6 max-w-2xl text-2xl font-medium leading-snug text-text md:text-3xl">
              The autonomous cybersecurity OS for SMBs facing AI-driven attacks.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted md:text-lg">
              A digital security workforce that monitors attack vectors, scans for weak spots, responds with AI agents,
              and hardens quantum readiness—before damage lands.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/demo">
                <Button size="lg">Enter live demo</Button>
              </Link>
              <Link href="/demo?beat=scans">
                <Button size="lg" variant="secondary">
                  Jump to exposure scan
                </Button>
              </Link>
            </div>
          </div>

          <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((cap, i) => (
              <div
                key={cap.title}
                className="panel shine animate-rise p-5"
                style={{ animationDelay: `${0.08 * (i + 1)}s` }}
              >
                <div className="text-sm font-medium text-signal">{cap.title}</div>
                <p className="mt-2 text-sm leading-relaxed text-muted">{cap.body}</p>
              </div>
            ))}
          </div>
        </section>

        <footer className="border-t border-border py-6 text-xs text-muted">
          Beyond Platform prototype — investor demo for Northstar Commerce.
        </footer>
      </div>
    </div>
  );
}
