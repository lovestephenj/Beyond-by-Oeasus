"use client";

import { Badge } from "@/components/ui/Badge";
import { Progress } from "@/components/ui/Progress";
import { usePlatformStore } from "@/lib/store";

export default function AgentsPage() {
  const agents = usePlatformStore((s) => s.agents);
  const agentFeed = usePlatformStore((s) => s.agentFeed);
  const setAutoPlay = usePlatformStore((s) => s.setAutoPlay);
  const autoPlay = usePlatformStore((s) => s.autoPlay);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-semibold">Agent workforce</h1>
          <p className="mt-1 text-sm text-muted">Collaborative AI agents across discovery, assessment, response, and compliance.</p>
        </div>
        <button
          onClick={() => setAutoPlay(!autoPlay)}
          className="rounded-lg border border-border px-3 py-2 text-sm text-muted hover:text-text"
        >
          Autonomy demo: {autoPlay ? "auto-play on" : "manual"}
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {agents.map((a) => (
          <div key={a.id} className="panel p-5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="font-display text-lg font-semibold">{a.name}</div>
                <div className="text-xs capitalize text-muted">{a.role.replace("_", " ")}</div>
              </div>
              <Badge tone={a.status === "escalating" ? "danger" : a.status === "working" ? "amber" : a.status === "complete" ? "ok" : "neutral"}>
                {a.status}
              </Badge>
            </div>
            <div className="mt-4 text-sm text-muted">{a.focus}</div>
            <div className="mt-3 text-xs">
              Last action: <span className="text-text">{a.lastAction}</span>
            </div>
            <div className="mt-4">
              <div className="mb-1 flex justify-between text-xs text-muted">
                <span>Workload</span>
                <span>{a.workload}%</span>
              </div>
              <Progress value={a.workload} />
            </div>
            <div className="mt-3 text-[11px] uppercase tracking-wide text-muted">Autonomy: {a.autonomy}</div>
          </div>
        ))}
      </div>

      <div className="panel p-5">
        <h2 className="font-display text-xl font-semibold">Live activity</h2>
        <div className="mt-4 max-h-80 space-y-3 overflow-auto">
          {agentFeed.map((f) => (
            <div key={f.id} className="flex gap-3 border-b border-border/70 pb-3 text-sm last:border-0">
              <div className="font-mono text-[10px] text-muted">{f.at}</div>
              <div className="text-muted">{f.text}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
