"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Progress } from "@/components/ui/Progress";
import { Stat } from "@/components/ui/Stat";
import { usePlatformStore } from "@/lib/store";
import { categoryLabels, cn, scoreTone } from "@/lib/utils";

export default function CommandPage() {
  const vectors = usePlatformStore((s) => s.vectors);
  const incidents = usePlatformStore((s) => s.incidents);
  const agentFeed = usePlatformStore((s) => s.agentFeed);
  const scan = usePlatformStore((s) => s.scan);
  const quantumScore = usePlatformStore((s) => s.quantumScore);
  const computeOrgRisk = usePlatformStore((s) => s.orgRisk);
  const orgRisk = computeOrgRisk();
  const findings = usePlatformStore((s) => s.findings);
  const openFindings = findings.filter((f) => f.status !== "resolved");
  const startExposureScan = usePlatformStore((s) => s.startExposureScan);
  const discoverNextVector = usePlatformStore((s) => s.discoverNextVector);
  const discoveryQueue = usePlatformStore((s) => s.discoveryQueue);

  const hot = [...vectors].sort((a, b) => b.imminentUse - a.imminentUse).slice(0, 6);
  const categories = Object.entries(
    vectors.reduce<Record<string, number>>((acc, v) => {
      acc[v.category] = (acc[v.category] || 0) + v.imminentUse;
      return acc;
    }, {}),
  )
    .map(([k, v]) => ({ k, v: Math.round(v / vectors.filter((x) => x.category === k).length) }))
    .sort((a, b) => b.v - a.v)
    .slice(0, 6);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-semibold">Command center</h1>
          <p className="mt-1 text-sm text-muted">Live posture across vectors, scans, agents, and quantum readiness.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button onClick={() => startExposureScan()} disabled={scan.status === "running"}>
            {scan.status === "running" ? `Scanning ${scan.progress}%` : "Run exposure scan"}
          </Button>
          <Button variant="secondary" onClick={() => discoverNextVector()} disabled={!discoveryQueue.length}>
            Discover new vector
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Stat label="Org risk" value={orgRisk} score={orgRisk} hint="Composite estate pressure" />
        <Stat label="Open findings" value={openFindings.length} hint={`${openFindings.filter((f) => f.severity === "critical").length} critical`} />
        <Stat label="Quantum readiness" value={`${quantumScore}/100`} score={100 - quantumScore} hint="Higher is better" />
        <Stat label="Active incidents" value={incidents.filter((i) => i.status !== "resolved").length} hint={incidents[0]?.title.slice(0, 42) + "…"} />
      </div>

      {scan.status === "running" ? (
        <div className="panel relative overflow-hidden p-4">
          <div className="scan-beam" />
          <div className="relative text-sm">Multi-perspective exposure scan in progress…</div>
          <Progress className="relative mt-3" value={scan.progress} />
        </div>
      ) : null}

      <div className="grid gap-4 xl:grid-cols-3">
        <div className="panel p-5 xl:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-semibold">Imminent vector pressure</h2>
            <Link href="/console/vectors" className="text-xs text-signal hover:underline">
              Open catalog
            </Link>
          </div>
          <div className="mt-4 space-y-3">
            {hot.map((v) => (
              <div key={v.id} className="flex items-center gap-3 rounded-lg border border-border bg-bg/40 p-3">
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium">{v.name}</div>
                  <div className="text-xs text-muted">{categoryLabels[v.category]} · {v.status.replace("_", " ")}</div>
                </div>
                <div className="text-right">
                  <div className={cn("font-mono text-sm", scoreTone(v.imminentUse))}>{v.imminentUse}</div>
                  <div className="text-[10px] uppercase text-muted">imminent</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="panel p-5">
            <h2 className="font-display text-xl font-semibold">Category heat</h2>
            <div className="mt-4 space-y-3">
              {categories.map((c) => (
                <div key={c.k}>
                  <div className="mb-1 flex justify-between text-xs">
                    <span>{categoryLabels[c.k as keyof typeof categoryLabels]}</span>
                    <span className={scoreTone(c.v)}>{c.v}</span>
                  </div>
                  <Progress value={c.v} />
                </div>
              ))}
            </div>
          </div>
          <div className="panel p-5">
            <h2 className="font-display text-xl font-semibold">Agent feed</h2>
            <div className="mt-3 max-h-64 space-y-3 overflow-auto">
              {agentFeed.slice(0, 8).map((f) => (
                <div key={f.id} className="border-l-2 border-signal/40 pl-3 text-sm">
                  <div className="font-mono text-[10px] text-muted">{f.at}</div>
                  <div className="text-muted">{f.text}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="panel p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-xl font-semibold">Open TDIR case</h2>
          <Badge tone="danger">{incidents[0]?.severity}</Badge>
        </div>
        <p className="mt-2 text-sm text-muted">{incidents[0]?.summary}</p>
        <div className="mt-4 flex gap-2">
          <Link href="/console/tdir">
            <Button>Open war room</Button>
          </Link>
          <Link href="/console/scans">
            <Button variant="secondary">Review scan findings</Button>
          </Link>
          <Link href="/console/quantum">
            <Button variant="secondary">Quantum / CBOM</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
