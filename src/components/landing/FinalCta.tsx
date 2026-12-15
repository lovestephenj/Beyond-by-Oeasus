"use client";

import { useLandingCta } from "@/components/landing/LandingCtaContext";
import { Button } from "@/components/ui/Button";

export function FinalCta() {
  const { openSchedule } = useLandingCta();

  return (
    <section className="relative overflow-hidden border-y border-border">
      <div className="absolute inset-0 bg-[radial-gradient(900px_420px_at_20%_20%,rgba(61,184,168,0.22),transparent_55%),radial-gradient(700px_380px_at_85%_70%,rgba(224,160,69,0.16),transparent_50%),var(--bg-elevated)]" />
      <div className="relative mx-auto flex max-w-6xl flex-col items-start gap-6 px-6 py-24 md:flex-row md:items-end md:justify-between md:py-28">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-signal">Next step</p>
          <h2 className="font-display mt-4 text-3xl font-semibold tracking-tight text-brand md:text-5xl">
            Put security on autopilot.
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted md:text-lg">
            Schedule a guided demo of Beyond for your team—or step into the live Northstar Commerce investor simulation.
          </p>
        </div>
        <Button size="lg" onClick={openSchedule}>
          Schedule demo
        </Button>
      </div>
    </section>
  );
}
