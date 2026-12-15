"use client";

import { Badge } from "@/components/ui/Badge";
import { Stat } from "@/components/ui/Stat";
import { usePlatformStore } from "@/lib/store";

export default function CompliancePage() {
  const compliance = usePlatformStore((s) => s.compliance);
  const actionsLog = usePlatformStore((s) => s.actionsLog);
  const findings = usePlatformStore((s) => s.findings);
  const openFindings = findings.filter((f) => f.status !== "resolved");

  const pass = compliance.filter((c) => c.status === "pass").length;
  const partial = compliance.filter((c) => c.status === "partial").length;
  const fail = compliance.filter((c) => c.status === "fail").length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-semibold">Compliance & hygiene</h1>
        <p className="mt-1 text-sm text-muted">
          SMB-oriented controls, evidence, and recommendations driven by live scan and response state.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Stat label="Passing" value={pass} />
        <Stat label="Partial" value={partial} score={50} />
        <Stat label="Failing" value={fail} score={fail ? 80 : 10} />
        <Stat label="Open findings feeding evidence" value={openFindings.length} />
      </div>

      <div className="grid gap-3 lg:grid-cols-2">
        {compliance.map((c) => (
          <div key={c.id} className="panel p-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-xs text-muted">{c.framework}</div>
                <div className="font-medium">{c.name}</div>
              </div>
              <Badge tone={c.status === "pass" ? "ok" : c.status === "partial" ? "amber" : "danger"}>{c.status}</Badge>
            </div>
            <p className="mt-3 text-xs text-muted">
              <span className="text-text">Evidence:</span> {c.evidence}
            </p>
            <p className="mt-2 text-xs text-signal">Hygiene: {c.hygiene}</p>
          </div>
        ))}
      </div>

      <div className="panel p-5">
        <h2 className="font-display text-xl font-semibold">Recent control-affecting actions</h2>
        <div className="mt-4 space-y-2">
          {actionsLog.length ? (
            actionsLog.slice(0, 12).map((a) => (
              <div key={a.id} className="flex items-center justify-between border-b border-border/60 py-2 text-sm last:border-0">
                <span>{a.label}</span>
                <span className="text-xs text-muted">
                  {a.at} · {a.lane}
                </span>
              </div>
            ))
          ) : (
            <p className="text-sm text-muted">Execute remediations in Scans, TDIR, or Quantum to update evidence.</p>
          )}
        </div>
      </div>
    </div>
  );
}
