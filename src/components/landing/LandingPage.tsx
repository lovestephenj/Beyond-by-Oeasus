"use client";

import { Capabilities } from "@/components/landing/Capabilities";
import { CapabilityTicker } from "@/components/landing/CapabilityTicker";
import { FinalCta } from "@/components/landing/FinalCta";
import { Footer } from "@/components/landing/Footer";
import { Hero } from "@/components/landing/Hero";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { LandingCtaProvider } from "@/components/landing/LandingCtaContext";
import { OutcomesBand } from "@/components/landing/OutcomesBand";
import { PlatformSplit } from "@/components/landing/PlatformSplit";
import { StickyHeader } from "@/components/landing/StickyHeader";
import { Trust } from "@/components/landing/Trust";
import { WhyNow } from "@/components/landing/WhyNow";

export function LandingPage() {
  return (
    <LandingCtaProvider>
      <div className="min-h-screen bg-aurora text-text">
        <StickyHeader />
        <main>
          <Hero />
          <CapabilityTicker />
          <WhyNow />
          <PlatformSplit />
          <Capabilities />
          <HowItWorks />
          <OutcomesBand />
          <Trust />
          <FinalCta />
        </main>
        <Footer />
      </div>
    </LandingCtaProvider>
  );
}
