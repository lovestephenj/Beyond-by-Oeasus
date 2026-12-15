"use client";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { usePlatformStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export default function TdirPage() {
  const incidents = usePlatformStore((s) => s.incidents);
  const agents = usePlatformStore((s) => s.agents);
  const executeAction = usePlatformStore((s) => s.executeAction);
  const executeIncidentActions = usePlatformStore((s) => s.executeIncidentActions);
  const vectors = usePlatformStore((s) => s.vectors);

  const incident = incidents[0];
  if (!incident) return null;

  const laneTone = {
    prevent: "signal" as const,
    defend: "amber" as const,
    minimize: "danger" as const,
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-semibold">TDIR war room</h1>
          <p className="mt-1 text-sm text-muted">Autonomous threat detection, investigation, and response.</p>
        </div>
        <div className="flex gap-2">
          <Badge tone="danger">{incident.severity}</Badge>
          <Badge tone={incident.status === "contained" ? "ok" : "amber"}>{incident.status}</Badge>
        </div>
      </div>

      <div className="panel-strong p-5">
        <h2 className="font-display text-2xl font-semibold">{incident.title}</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">{incident.summary}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {incident.vectorIds.map((id) => {
            const v = vectors.find((x) => x.id === id);
            return (
              <Badge key={id} tone={v?.status === "newly_discovered" ? "amber" : "neutral"}>
                {v?.name || id}
              </Badge>
            );
          })}
        </div>
        <div className="mt-5">
          <Button onClick={() => executeIncidentActions(incident.id)}>Execute all recommended actions</Button>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <div className="panel p-5">
          <h3 className="font-display text-xl font-semibold">Multi-agent timeline</h3>
          <div className="mt-4 space-y-4">
            {incident.timeline.map((ev) => {
              const agent = agents.find((a) => a.id === ev.agentId);
              return (
                <div key={ev.id} className="relative border-l border-border pl-4">
                  <div className="absolute -left-1 top-1.5 h-2 w-2 rounded-full bg-signal" />
                  <div className="font-mono text-[10px] text-muted">{ev.at}</div>
                  <div className="text-sm font-medium">
                    {ev.title}
                    {ev.lane ? (
                      <span className="ml-2 text-xs text-signal">[{ev.lane}]</span>
                    ) : null}
                  </div>
                  <div className="text-xs text-muted">
                    {agent?.name || ev.agentId}: {ev.detail}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-4">
          <div className="panel p-5">
            <h3 className="font-display text-xl font-semibold">Prevent · Defend · Minimize</h3>
            <div className="mt-4 space-y-3">
              {incident.recommendedActions.map((action) => (
                <div
                  key={action.id}
                  className={cn(
                    "rounded-lg border border-border p-3",
                    action.executed && "border-ok/40 bg-ok/5",
                  )}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-sm font-medium">{action.label}</div>
                    <Badge tone={laneTone[action.lane]}>{action.lane}</Badge>
                  </div>
                  <p className="mt-1 text-xs text-muted">{action.description}</p>
                  <Button
                    className="mt-3"
                    size="sm"
                    variant={action.executed ? "ghost" : "primary"}
                    disabled={!!action.executed}
                    onClick={() => executeAction(action.id)}
                  >
                    {action.executed ? "Executed" : `Run ${action.lane}`}
                  </Button>
                </div>
              ))}
            </div>
          </div>

          <div className="panel p-5">
            <h3 className="font-display text-xl font-semibold">Assigned agents</h3>
            <div className="mt-3 space-y-2">
              {incident.agentIds.map((id) => {
                const a = agents.find((x) => x.id === id);
                if (!a) return null;
                return (
                  <div key={id} className="flex items-center justify-between rounded-lg border border-border px-3 py-2 text-sm">
                    <span>{a.name}</span>
                    <Badge tone={a.status === "escalating" ? "danger" : a.status === "working" ? "amber" : "neutral"}>
                      {a.status}
                    </Badge>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
