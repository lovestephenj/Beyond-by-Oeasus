"use client";

import { useEffect } from "react";
import { usePlatformStore } from "@/lib/store";

export function DemoClock() {
  const tick = usePlatformStore((s) => s.tick);
  const autoPlay = usePlatformStore((s) => s.autoPlay);

  useEffect(() => {
    const id = window.setInterval(() => tick(), autoPlay ? 900 : 1200);
    return () => window.clearInterval(id);
  }, [tick, autoPlay]);

  return null;
}
