"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { DemoClock } from "@/components/console/DemoClock";
import { ThemeSwitch } from "@/components/theme/ThemeSwitch";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { usePlatformStore } from "@/lib/store";
import { cn, scoreTone } from "@/lib/utils";

const nav = [
  { href: "/console", label: "Command" },
  { href: "/console/vectors", label: "Vectors" },
  { href: "/console/scans", label: "Scans" },
  { href: "/console/tdir", label: "TDIR" },
  { href: "/console/agents", label: "Agents" },
  { href: "/console/risk", label: "Risk" },
  { href: "/console/identity", label: "Identity" },
  { href: "/console/quantum", label: "Quantum" },
  { href: "/console/compliance", label: "Compliance" },
  { href: "/console/reports", label: "Reports" },
];

export function ConsoleShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const demoUnlocked = usePlatformStore((s) => s.demoUnlocked);
  const orgName = usePlatformStore((s) => s.orgName);
  const quantumScore = usePlatformStore((s) => s.quantumScore);
  const computeOrgRisk = usePlatformStore((s) => s.orgRisk);
  const orgRisk = computeOrgRisk();
  const agents = usePlatformStore((s) => s.agents);
  const agentsWorking = agents.filter((a) => a.status === "working" || a.status === "escalating").length;
  const autoPlay = usePlatformStore((s) => s.autoPlay);
  const setAutoPlay = usePlatformStore((s) => s.setAutoPlay);
  const demoEvents = usePlatformStore((s) => s.demoEvents);

  useEffect(() => {
    if (!demoUnlocked) router.replace("/demo");
  }, [demoUnlocked, router]);

  if (!demoUnlocked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-aurora text-muted">
        Unlocking demo…
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-aurora text-text">
      <DemoClock />
      <div className="flex min-h-screen">
        <aside className="hidden w-60 shrink-0 border-r border-border bg-bg-elevated/80 p-4 md:flex md:flex-col">
          <Link href="/" className="font-display text-xl font-semibold tracking-tight text-brand">
            Beyond
          </Link>
          <p className="mt-1 text-xs text-muted">Autonomous security OS</p>
          <nav className="mt-8 flex flex-1 flex-col gap-1">
            {nav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-lg px-3 py-2 text-sm transition",
                    active ? "bg-signal/15 text-signal" : "text-muted hover:bg-white/5 hover:text-text",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 space-y-2 rounded-xl border border-border bg-surface/60 p-3 text-xs">
            <div className="text-muted">Investor path</div>
            {demoEvents.map((e) => (
              <div key={e.id} className="flex items-center gap-2">
                <span className={cn("h-1.5 w-1.5 rounded-full", e.done ? "bg-ok" : "bg-border-strong")} />
                <span className={e.done ? "text-text" : "text-muted"}>{e.label}</span>
              </div>
            ))}
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-20 flex flex-wrap items-center gap-3 border-b border-border bg-bg/80 px-4 py-3 backdrop-blur md:px-6">
            <div className="min-w-0 flex-1">
              <div className="truncate font-medium">{orgName}</div>
              <div className="text-xs text-muted md:hidden">Beyond console</div>
            </div>
            <Badge tone="amber">Org risk {orgRisk}</Badge>
            <Badge tone="signal">{agentsWorking} agents active</Badge>
            <div className={cn("rounded-md border border-border px-2 py-1 text-xs", scoreTone(100 - quantumScore))}>
              Quantum readiness {quantumScore}
            </div>
            <ThemeSwitch />
            <Button size="sm" variant={autoPlay ? "primary" : "secondary"} onClick={() => setAutoPlay(!autoPlay)}>
              {autoPlay ? "Auto-play on" : "Auto-play"}
            </Button>
            <Link href="/" className="text-xs text-muted hover:text-text">
              Exit
            </Link>
          </header>

          <div className="flex gap-2 overflow-x-auto border-b border-border px-4 py-2 md:hidden">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "whitespace-nowrap rounded-full border px-3 py-1 text-xs",
                  pathname === item.href ? "border-signal text-signal" : "border-border text-muted",
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <main className="flex-1 p-4 md:p-6">{children}</main>
        </div>
      </div>
    </div>
  );
}
