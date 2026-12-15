"use client";

import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Progress } from "@/components/ui/Progress";
import { usePlatformStore } from "@/lib/store";
import type { VectorCategory, VectorStatus } from "@/lib/types";
import { categoryLabels, cn, scoreTone } from "@/lib/utils";

export default function VectorsPage() {
  const vectors = usePlatformStore((s) => s.vectors);
  const entities = usePlatformStore((s) => s.entities);
  const discoverNextVector = usePlatformStore((s) => s.discoverNextVector);
  const discoveryQueue = usePlatformStore((s) => s.discoveryQueue);
  const executeAction = usePlatformStore((s) => s.executeAction);
  const findings = usePlatformStore((s) => s.findings);

  const [q, setQ] = useState("");
  const [category, setCategory] = useState<VectorCategory | "all">("all");
  const [status, setStatus] = useState<VectorStatus | "all" | "imminent">("all");
  const [selectedId, setSelectedId] = useState(vectors[0]?.id);

  const filtered = useMemo(() => {
    return vectors
      .filter((v) => (category === "all" ? true : v.category === category))
      .filter((v) => {
        if (status === "all") return true;
        if (status === "imminent") return v.imminentUse >= 65;
        return v.status === status;
      })
      .filter((v) => {
        const hay = `${v.name} ${v.description} ${v.tags.join(" ")}`.toLowerCase();
        return hay.includes(q.toLowerCase());
      })
      .sort((a, b) => b.imminentUse - a.imminentUse);
  }, [vectors, category, status, q]);

  const selected = vectors.find((v) => v.id === selectedId) || filtered[0];
  const relatedFindings = findings.filter((f) => selected && f.vectorIds.includes(selected.id));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-semibold">Attack Vector Intelligence</h1>
          <p className="mt-1 text-sm text-muted">
            Living catalog of current and emerging vectors — including newly discovered threats.
          </p>
        </div>
        <Button onClick={() => discoverNextVector()} disabled={!discoveryQueue.length}>
          {discoveryQueue.length ? `Ingest discovery (${discoveryQueue.length})` : "Discovery queue empty"}
        </Button>
      </div>

      <div className="flex flex-wrap gap-2">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search vectors…"
          className="h-10 min-w-[220px] flex-1 rounded-lg border border-border bg-surface px-3 text-sm outline-none focus:border-signal"
        />
        <select
          className="h-10 rounded-lg border border-border bg-surface px-3 text-sm"
          value={category}
          onChange={(e) => setCategory(e.target.value as VectorCategory | "all")}
        >
          <option value="all">All categories</option>
          {Object.entries(categoryLabels).map(([k, label]) => (
            <option key={k} value={k}>
              {label}
            </option>
          ))}
        </select>
        <select
          className="h-10 rounded-lg border border-border bg-surface px-3 text-sm"
          value={status}
          onChange={(e) => setStatus(e.target.value as typeof status)}
        >
          <option value="all">All statuses</option>
          <option value="imminent">Imminent ≥ 65</option>
          <option value="active">Active</option>
          <option value="emerging">Emerging</option>
          <option value="newly_discovered">Newly discovered</option>
          <option value="quantum_relevant">Quantum relevant</option>
        </select>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="panel max-h-[70vh] overflow-auto p-2">
          {filtered.map((v) => (
            <button
              key={v.id}
              onClick={() => setSelectedId(v.id)}
              className={cn(
                "w-full rounded-lg border border-transparent p-3 text-left transition hover:bg-white/5",
                selected?.id === v.id && "border-signal/40 bg-signal/10",
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-sm font-medium">{v.name}</div>
                  <div className="text-xs text-muted">{categoryLabels[v.category]}</div>
                </div>
                <Badge
                  tone={
                    v.status === "newly_discovered"
                      ? "amber"
                      : v.status === "quantum_relevant"
                        ? "signal"
                        : v.imminentUse >= 75
                          ? "danger"
                          : "neutral"
                  }
                >
                  {v.status.replace("_", " ")}
                </Badge>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                <div>
                  <div className="text-muted">Exposure</div>
                  <div className={scoreTone(v.exposure)}>{v.exposure}</div>
                </div>
                <div>
                  <div className="text-muted">Imminent</div>
                  <div className={scoreTone(v.imminentUse)}>{v.imminentUse}</div>
                </div>
              </div>
              <Progress className="mt-2" value={v.imminentUse} />
            </button>
          ))}
        </div>

        {selected ? (
          <div className="panel space-y-4 p-5">
            <div>
              <h2 className="font-display text-2xl font-semibold">{selected.name}</h2>
              <p className="mt-2 text-sm text-muted">{selected.description}</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-border p-3">
                <div className="text-xs text-muted">SMB relevance</div>
                <div className="font-display text-2xl">{selected.smbRelevance}</div>
              </div>
              <div className="rounded-lg border border-border p-3">
                <div className="text-xs text-muted">Blast radius</div>
                <div className="font-display text-2xl">{selected.blastRadius}</div>
              </div>
            </div>
            <div>
              <div className="text-xs uppercase tracking-wide text-muted">Affected entities</div>
              <div className="mt-2 flex flex-wrap gap-2">
                {selected.affectedEntityIds.map((id) => {
                  const e = entities.find((x) => x.id === id);
                  return (
                    <Badge key={id} tone="neutral">
                      {e?.name || id}
                    </Badge>
                  );
                })}
              </div>
            </div>
            <div>
              <div className="text-xs uppercase tracking-wide text-muted">Agent assessments / findings</div>
              <div className="mt-2 space-y-2">
                {relatedFindings.length ? (
                  relatedFindings.map((f) => (
                    <div key={f.id} className="rounded-lg border border-border bg-bg/40 p-3 text-sm">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-medium">{f.title}</span>
                        <Badge tone={f.severity === "critical" || f.severity === "high" ? "danger" : "amber"}>
                          {f.severity}
                        </Badge>
                      </div>
                      <p className="mt-1 text-xs text-muted">{f.remediation.summary}</p>
                      {f.remediation.actionId && f.status !== "resolved" ? (
                        <Button className="mt-2" size="sm" onClick={() => executeAction(f.remediation.actionId!)}>
                          Execute {f.remediation.lane}
                        </Button>
                      ) : (
                        <div className="mt-2 text-xs text-ok">Resolved</div>
                      )}
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-muted">No open findings mapped yet — agents continue reassessment.</p>
                )}
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {selected.tags.map((t) => (
                <Badge key={t}>{t}</Badge>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
