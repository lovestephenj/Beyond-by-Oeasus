"use client";

import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Progress } from "@/components/ui/Progress";
import { Stat } from "@/components/ui/Stat";
import { usePlatformStore } from "@/lib/store";
import type { Entity } from "@/lib/types";
import { scoreTone } from "@/lib/utils";

const types: Array<Entity["type"] | "all"> = ["all", "user", "device", "network", "cloud", "vendor", "app"];

export default function RiskPage() {
  const entities = usePlatformStore((s) => s.entities);
  const findings = usePlatformStore((s) => s.findings);
  const computeOrgRisk = usePlatformStore((s) => s.orgRisk);
  const orgRisk = computeOrgRisk();
  const executeAction = usePlatformStore((s) => s.executeAction);
  const [type, setType] = useState<(typeof types)[number]>("all");

  const filtered = useMemo(
    () =>
      entities
        .filter((e) => (type === "all" ? true : e.type === type))
        .slice()
        .sort((a, b) => b.risk - a.risk),
    [entities, type],
  );

  const byType = types
    .filter((t) => t !== "all")
    .map((t) => {
      const subset = entities.filter((e) => e.type === t);
      const avg = Math.round(subset.reduce((a, e) => a + e.risk, 0) / Math.max(subset.length, 1));
      return { t, avg, count: subset.length };
    });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-semibold">Continuous risk</h1>
        <p className="mt-1 text-sm text-muted">
          Risk across users, devices, networks, cloud, and third-party vendors—updated by scans and TDIR actions.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Stat label="Org risk" value={orgRisk} score={orgRisk} />
        {byType.slice(0, 3).map((b) => (
          <Stat key={b.t} label={`${b.t} risk`} value={b.avg} score={b.avg} hint={`${b.count} assets`} />
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        {types.map((t) => (
          <button
            key={t}
            onClick={() => setType(t)}
            className={`rounded-lg border px-3 py-1.5 text-xs capitalize ${type === t ? "border-signal text-signal" : "border-border text-muted"}`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid gap-3 lg:grid-cols-2">
        {filtered.map((e) => {
          const related = findings.filter((f) => f.assetId === e.id && f.status !== "resolved");
          return (
            <div key={e.id} className="panel p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="font-medium">{e.name}</div>
                  <div className="text-xs capitalize text-muted">
                    {e.type}
                    {e.department ? ` · ${e.department}` : ""}
                  </div>
                </div>
                <div className={`font-display text-2xl ${scoreTone(e.risk)}`}>{e.risk}</div>
              </div>
              <p className="mt-2 text-sm text-muted">{e.details}</p>
              <Progress className="mt-3" value={e.risk} />
              {related.length ? (
                <div className="mt-3 space-y-2">
                  {related.slice(0, 2).map((f) => (
                    <div key={f.id} className="flex items-center justify-between gap-2 rounded-lg border border-border bg-bg/40 px-3 py-2 text-xs">
                      <span>{f.title}</span>
                      {f.remediation.actionId ? (
                        <Button size="sm" variant="secondary" onClick={() => executeAction(f.remediation.actionId!)}>
                          Remediate
                        </Button>
                      ) : null}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mt-3">
                  <Badge tone="ok">No open findings</Badge>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
