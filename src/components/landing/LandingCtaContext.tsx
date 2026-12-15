"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { ScheduleDemoModal } from "@/components/landing/ScheduleDemoModal";

type LandingCtaContextValue = {
  openSchedule: () => void;
};

const LandingCtaContext = createContext<LandingCtaContextValue | null>(null);

export function LandingCtaProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const value = useMemo(() => ({ openSchedule: () => setOpen(true) }), []);

  return (
    <LandingCtaContext.Provider value={value}>
      {children}
      <ScheduleDemoModal open={open} onClose={() => setOpen(false)} />
    </LandingCtaContext.Provider>
  );
}

export function useLandingCta() {
  const ctx = useContext(LandingCtaContext);
  if (!ctx) throw new Error("useLandingCta must be used within LandingCtaProvider");
  return ctx;
}
