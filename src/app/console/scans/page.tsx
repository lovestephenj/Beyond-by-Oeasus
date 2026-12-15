"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Progress } from "@/components/ui/Progress";
import { usePlatformStore } from "@/lib/store";
import type { ScanPerspective, Severity } from "@/lib/types";
import { cn, severityColor } from "@/lib/utils";

export default function ScansPage() {
  const router = useRouter();
  const scan = usePlatformStore((s) => s.scan);
  const findings = usePlatformStore((s) => s.findings);
  const entities = usePlatformStore((s) => s.entities);
  const startExposureScan = usePlatformStore((s) => s.startExposureScan);
  const generateVulnReport = usePlatformStore((s) => s.generateVulnReport);
  const executeAction = usePlatformStore((s) => s.executeAction);
  const reports = usePlatformStore((s) => s.reports);

  const [perspective, setPerspective] = useState<ScanPerspective | "all">("all");
  const [severity, setSeverity] = useState<Severity | "all">("all");

  const filtered = useMemo(
    () =>
      findings
        .filter((f) => (perspective === "all" ? true : f.perspectives.includes(perspective)))
        .filter((f) => (severity === "all" ? true : f.severity === severity))
        .sort((a, b) => b.exploitability - a.exploitability),
    [findings, perspective, severity],
  );

  const vulnReport = reports.find((r) => r.type === "vuln_remediation");

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-semibold">Exposure scans</h1>
          <p className="mt-1 max-w-2xl text-sm text-muted">
            Discover vulnerabilities and weak spots exploitable by human attackers, agentic AI adversaries, and
            pen-testing tooling—then generate a full remediation report.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button onClick={() => startExposureScan()} disabled={scan.status === "running"}>
            {scan.status === "running" ? "Scan running…" : "Run full scan"}
          </Button>
          <Button
            variant="secondary"
            disabled={scan.status === "running"}
            onClick={() => {
              const id = generateVulnReport();
              router.push(`/console/reports?focus=${id}`);
            }}
          >
            Generate remediation report
          </Button>
        </div>
      </div>

      <div className="panel relative overflow-hidden p-5">
        {scan.status === "running" ? <div className="scan-beam" /> : null}
        <div className="relative flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-sm font-medium">Scan status: {scan.status}</div>
            <div className="text-xs text-muted">
              Perspectives: {scan.perspectives.join(" · ")}
              {scan.completedAt ? ` · completed ${new Date(scan.completedAt).toLocaleTimeString()}` : null}
            </div>
          </div>
          <Badge tone={scan.status === "complete" ? "ok" : scan.status === "running" ? "amber" : "neutral"}>
            {scan.progress}%
          </Badge>
        </div>
        <Progress className="relative mt-3" value={scan.progress || (scan.status === "complete" ? 100 : 0)} />
      </div>

      <div className="flex flex-wrap gap-2">
        {(["all", "human", "agentic", "pentest"] as const).map((p) => (
          <button
            key={p}
            onClick={() => setPerspective(p)}
            className={cn(
              "rounded-lg border px-3 py-1.5 text-xs capitalize",
              perspective === p ? "border-signal text-signal" : "border-border text-muted",
            )}
          >
            {p === "all" ? "All perspectives" : p}
          </button>
        ))}
        <select
          className="h-8 rounded-lg border border-border bg-surface px-2 text-xs"
          value={severity}
          onChange={(e) => setSeverity(e.target.value as typeof severity)}
        >
          <option value="all">All severities</option>
          <option value="critical">Critical</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        {vulnReport ? (
          <Link href="/console/reports" className="ml-auto text-xs text-signal hover:underline">
            Open latest remediation report
          </Link>
        ) : null}
      </div>

      <div className="space-y-3">
        {filtered.map((f) => {
          const asset = entities.find((e) => e.id === f.assetId);
          return (
            <div key={f.id} className="panel p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={cn("rounded border px-2 py-0.5 text-[11px] uppercase", severityColor(f.severity))}>
                      {f.severity}
                    </span>
                    <span className="text-sm font-medium">{f.title}</span>
                    {f.status === "resolved" ? <Badge tone="ok">resolved</Badge> : null}
                  </div>
                  <p className="mt-2 text-sm text-muted">{f.description}</p>
                </div>
                <div className="text-right text-xs text-muted">
                  <div>Exploitability {f.exploitability}</div>
                  <div>{asset?.name}</div>
                </div>
              </div>
              <div className="mt-3 grid gap-3 md:grid-cols-3">
                <div className="rounded-lg border border-border bg-bg/30 p-3 text-xs">
                  <div className="text-muted">Attacker path</div>
                  <div className="mt-1 text-text">{f.attackerPath}</div>
                </div>
                <div className="rounded-lg border border-border bg-bg/30 p-3 text-xs">
                  <div className="text-muted">Blast radius</div>
                  <div className="mt-1 text-text">{f.blastRadius}</div>
                </div>
                <div className="rounded-lg border border-border bg-bg/30 p-3 text-xs">
                  <div className="text-muted">Perspectives</div>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {f.perspectives.map((p) => (
                      <Badge key={p}>{p}</Badge>
                    ))}
                  </div>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
                <div className="text-sm">
                  <span className="text-signal">{f.remediation.lane}</span> — {f.remediation.summary}
                  <div className="text-xs text-muted">
                    Owner {f.remediation.owner} · {f.remediation.effort} effort
                  </div>
                </div>
                {f.status !== "resolved" && f.remediation.actionId ? (
                  <Button size="sm" onClick={() => executeAction(f.remediation.actionId!)}>
                    Apply remediation
                  </Button>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
