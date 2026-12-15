"use client";

import Link from "next/link";
import { HeroConsoleVisual } from "@/components/landing/HeroConsoleVisual";
import { useLandingCta } from "@/components/landing/LandingCtaContext";
import { Button } from "@/components/ui/Button";

export function Hero() {
  const { openSchedule } = useLandingCta();

  return (
    <section className="relative overflow-hidden pt-28 pb-16 md:pt-32 md:pb-24">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
        <div className="animate-rise max-w-xl">
          <p className="font-display text-5xl font-semibold leading-[1.02] tracking-tight text-brand md:text-7xl">Beyond</p>
          <h1 className="mt-6 text-2xl font-medium leading-snug text-text md:text-3xl">
            The autonomous cybersecurity OS for SMBs facing AI-driven attacks.
          </h1>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-muted md:text-lg">
            A digital security workforce that monitors attack vectors, scans for weak spots, responds with AI agents, and
            hardens quantum readiness—before damage lands.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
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

        <div className="animate-rise relative" style={{ animationDelay: "0.12s" }}>
          <div className="pointer-events-none absolute -inset-6 rounded-[28px] bg-[radial-gradient(circle_at_50%_40%,var(--glow),transparent_65%)]" />
          <HeroConsoleVisual />
        </div>
      </div>

      <div className="relative mx-auto mt-14 flex max-w-6xl items-center gap-4 px-6">
        <div className="h-px flex-1 bg-border" />
        <a
          href="#capabilities-ticker"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted transition hover:border-border-strong hover:text-text"
          aria-label="Scroll to content"
        >
          <span className="text-lg leading-none">↓</span>
        </a>
      </div>
    </section>
  );
}
