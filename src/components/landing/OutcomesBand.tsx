"use client";

import Link from "next/link";
import { useLandingCta } from "@/components/landing/LandingCtaContext";
import { Button } from "@/components/ui/Button";

export function OutcomesBand() {
  const { openSchedule } = useLandingCta();

  return (
    <section className="relative overflow-hidden bg-aurora py-20 md:py-28">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-30" />
      <div className="relative mx-auto max-w-6xl px-6 text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-signal">Outcomes</p>
        <h2 className="font-display mx-auto mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-brand md:text-5xl">
          Continuous posture. Faster response. Quantum clarity.
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
          Beyond keeps vectors, exposures, incidents, and crypto readiness in one loop—so leadership sees risk move as
          the system works.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button size="lg" onClick={openSchedule}>
            Schedule demo
          </Button>
          <Link href="/demo">
            <Button size="lg" variant="outline">
              Enter live demo
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
