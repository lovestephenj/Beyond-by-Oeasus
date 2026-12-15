"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Progress } from "@/components/ui/Progress";
import { Stat } from "@/components/ui/Stat";
import { usePlatformStore } from "@/lib/store";
import { scoreTone } from "@/lib/utils";

export default function QuantumPage() {
  const cryptoAssets = usePlatformStore((s) => s.cryptoAssets);
  const quantumScore = usePlatformStore((s) => s.quantumScore);
  const quantumBreakdown = usePlatformStore((s) => s.quantumBreakdown);
  const generateCbomReport = usePlatformStore((s) => s.generateCbomReport);
  const runQuantumAssessment = usePlatformStore((s) => s.runQuantumAssessment);
  const executeAction = usePlatformStore((s) => s.executeAction);
  const findings = usePlatformStore((s) => s.findings);
  const reports = usePlatformStore((s) => s.reports);

  const vulnerable = cryptoAssets.filter((a) => a.quantumVulnerable);
  const pqReady = cryptoAssets.filter((a) => a.pqReady);
  const quantumFindings = findings.filter(
    (f) =>
      f.status !== "resolved" &&
      ["f-021", "f-022", "f-023", "f-024", "f-031"].includes(f.id),
  );

  const remediations = [
    "a-revoke-key",
    "a-pq-vpn",
    "a-reencrypt-archives",
    "a-vendor-pq",
    "a-harden-tls",
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-semibold">Quantum & CBOM</h1>
          <p className="mt-1 max-w-2xl text-sm text-muted">
            Full cryptographic bill of materials, quantum readiness score, assessment report, and remediation actions.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            onClick={() => {
              generateCbomReport();
            }}
          >
            Generate CBOM
          </Button>
          <Button
            variant="secondary"
            onClick={() => {
              runQuantumAssessment();
            }}
          >
            Run quantum assessment
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Stat label="Quantum readiness" value={`${quantumScore}/100`} score={100 - quantumScore} hint="Higher is better" />
        <Stat label="Crypto assets" value={cryptoAssets.length} hint="CBOM inventory" />
        <Stat label="Quantum-vulnerable" value={vulnerable.length} score={Math.min(100, vulnerable.length * 4)} />
        <Stat label="PQ-ready" value={pqReady.length} hint="Symmetric or hybrid-ready" />
      </div>

      <div className="panel p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-xl font-semibold">Readiness breakdown</h2>
          {reports.some((r) => r.type === "quantum_readiness") ? (
            <Link href="/console/reports" className="text-xs text-signal hover:underline">
              Open quantum report
            </Link>
          ) : null}
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Object.entries(quantumBreakdown).map(([key, value]) => (
            <div key={key}>
              <div className="mb-1 flex justify-between text-xs">
                <span className="capitalize text-muted">{key.replace(/([A-Z])/g, " $1")}</span>
                <span className={scoreTone(100 - value)}>{value}</span>
              </div>
              <Progress value={value} />
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <div className="panel p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-semibold">CBOM explorer</h2>
            {reports.some((r) => r.type === "cbom") ? (
              <Link href="/console/reports" className="text-xs text-signal hover:underline">
                Open CBOM report
              </Link>
            ) : null}
          </div>
          <div className="mt-4 max-h-[28rem] space-y-2 overflow-auto">
            {cryptoAssets.map((a) => (
              <div key={a.id} className="rounded-lg border border-border bg-bg/30 p-3 text-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="font-medium">{a.name}</div>
                  <div className="flex gap-1">
                    {a.quantumVulnerable ? <Badge tone="danger">QV</Badge> : <Badge tone="ok">QV no</Badge>}
                    {a.pqReady ? <Badge tone="signal">PQ ready</Badge> : <Badge>classical</Badge>}
                  </div>
                </div>
                <div className="mt-1 text-xs text-muted">
                  {a.kind} · {a.algorithm}
                  {a.keyLength ? `/${a.keyLength}` : ""} · {a.location}
                </div>
                <p className="mt-2 text-xs text-muted">{a.notes}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="panel p-5">
          <h2 className="font-display text-xl font-semibold">Remediation actions</h2>
          <p className="mt-1 text-xs text-muted">Executable fixes that lift quantum readiness and update CBOM posture.</p>
          <div className="mt-4 space-y-3">
            {quantumFindings.map((f) => (
              <div key={f.id} className="rounded-lg border border-border p-3">
                <div className="text-sm font-medium">{f.title}</div>
                <p className="mt-1 text-xs text-muted">{f.remediation.summary}</p>
                {f.remediation.actionId ? (
                  <Button className="mt-2" size="sm" onClick={() => executeAction(f.remediation.actionId!)}>
                    Apply remediation
                  </Button>
                ) : null}
              </div>
            ))}
            {!quantumFindings.length ? (
              <div className="text-sm text-ok">Quantum-related findings resolved. Re-run assessment to refresh score.</div>
            ) : null}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {remediations.map((id) => (
              <Button key={id} size="sm" variant="secondary" onClick={() => executeAction(id)}>
                {id.replace("a-", "").replaceAll("-", " ")}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
