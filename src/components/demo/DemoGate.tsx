"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { usePlatformStore } from "@/lib/store";

export function DemoGate() {
  const unlockDemo = usePlatformStore((s) => s.unlockDemo);
  const demoUnlocked = usePlatformStore((s) => s.demoUnlocked);
  const router = useRouter();
  const params = useSearchParams();
  const beat = params.get("beat");

  useEffect(() => {
    if (demoUnlocked) {
      router.replace(beat === "scans" ? "/console/scans" : beat === "quantum" ? "/console/quantum" : "/console");
    }
  }, [demoUnlocked, router, beat]);

  const enter = () => {
    unlockDemo();
    router.push(beat === "scans" ? "/console/scans" : beat === "quantum" ? "/console/quantum" : "/console");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-aurora px-6">
      <div className="panel-strong shine w-full max-w-lg p-8 animate-rise">
        <div className="font-display text-3xl font-semibold">Unlock Beyond</div>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Load the live simulation for <span className="text-text">Northstar Commerce</span>—an SMB under pressure from
          AI phishing, supply-chain pivots, n-day exploitation, and quantum crypto debt.
        </p>
        <ul className="mt-5 space-y-2 text-sm text-muted">
          <li>• Shared live state across every console module</li>
          <li>• Exposure scans, CBOM, and quantum readiness reports</li>
          <li>• Autonomous TDIR with prevent / defend / minimize actions</li>
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button size="lg" onClick={enter}>
            Start live demo
          </Button>
          <Button size="lg" variant="ghost" onClick={() => router.push("/")}>
            Back
          </Button>
        </div>
      </div>
    </div>
  );
}
