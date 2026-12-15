"use client";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Stat } from "@/components/ui/Stat";
import { usePlatformStore } from "@/lib/store";

export default function IdentityPage() {
  const entities = usePlatformStore((s) => s.entities);
  const findings = usePlatformStore((s) => s.findings);
  const vectors = usePlatformStore((s) => s.vectors);
  const executeAction = usePlatformStore((s) => s.executeAction);

  const users = entities.filter((e) => e.type === "user").sort((a, b) => b.risk - a.risk);
  const identityVectors = vectors
    .filter((v) => v.category === "identity" || v.category === "social_engineering")
    .sort((a, b) => b.imminentUse - a.imminentUse);
  const identityFindings = findings.filter(
    (f) =>
      f.status !== "resolved" &&
      f.vectorIds.some((id) => {
        const v = vectors.find((x) => x.id === id);
        return v && (v.category === "identity" || v.category === "social_engineering");
      }),
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-semibold">Identity & human risk</h1>
        <p className="mt-1 text-sm text-muted">
          Behavior analytics and cognitive risk for deepfake BEC, MFA abuse, session theft, and helpdesk manipulation.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Stat label="High-risk users" value={users.filter((u) => u.risk >= 60).length} />
        <Stat label="Identity findings" value={identityFindings.length} />
        <Stat
          label="Top imminent vector"
          value={identityVectors[0]?.imminentUse ?? 0}
          score={identityVectors[0]?.imminentUse}
          hint={identityVectors[0]?.name}
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <div className="panel p-5">
          <h2 className="font-display text-xl font-semibold">People risk board</h2>
          <div className="mt-4 space-y-3">
            {users.map((u) => (
              <div key={u.id} className="rounded-lg border border-border p-3">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">{u.name}</div>
                    <div className="text-xs text-muted">{u.department}</div>
                  </div>
                  <Badge tone={u.risk >= 70 ? "danger" : u.risk >= 50 ? "amber" : "neutral"}>risk {u.risk}</Badge>
                </div>
                <p className="mt-2 text-xs text-muted">{u.details}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="panel p-5">
          <h2 className="font-display text-xl font-semibold">Active identity threats</h2>
          <div className="mt-4 space-y-3">
            {identityFindings.map((f) => (
              <div key={f.id} className="rounded-lg border border-border bg-bg/40 p-3">
                <div className="text-sm font-medium">{f.title}</div>
                <p className="mt-1 text-xs text-muted">{f.description}</p>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <Badge>{f.remediation.lane}</Badge>
                  {f.remediation.actionId ? (
                    <Button size="sm" onClick={() => executeAction(f.remediation.actionId!)}>
                      Respond
                    </Button>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
