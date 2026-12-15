"use client";

import { create } from "zustand";
import { scoreFromBreakdown } from "@/lib/fixtures/crypto";
import { createInitialState } from "@/lib/fixtures/seed";
import { buildCbomReport, buildQuantumReport, buildVulnReport } from "@/lib/reports";
import type {
  PlatformAction,
  PlatformState,
  ScanPerspective,
} from "@/lib/types";
import { clamp, nowLabel } from "@/lib/utils";

type Store = PlatformState & {
  unlockDemo: () => void;
  setAutoPlay: (v: boolean) => void;
  tick: () => void;
  startExposureScan: () => void;
  generateVulnReport: () => string;
  generateCbomReport: () => string;
  runQuantumAssessment: () => string;
  discoverNextVector: () => void;
  executeAction: (actionId: string) => void;
  executeIncidentActions: (incidentId: string) => void;
  markDemo: (id: string) => void;
  orgRisk: () => number;
  openFindings: () => PlatformState["findings"];
};

function applyActionToState(state: PlatformState, action: PlatformAction): Partial<PlatformState> {
  if (action.executed) return {};

  const findings = state.findings.map((f) =>
    action.effect.resolveFindingIds?.includes(f.id) ? { ...f, status: "resolved" as const } : f,
  );

  const vectors = state.vectors.map((v) => {
    const delta = action.effect.vectorExposureDelta?.[v.id];
    if (!delta) return v;
    return {
      ...v,
      exposure: clamp(v.exposure + delta),
      imminentUse: clamp(v.imminentUse + Math.round(delta * 0.8)),
    };
  });

  const entities = state.entities.map((e) =>
    action.targetIds.includes(e.id)
      ? { ...e, risk: clamp(e.risk + (action.effect.riskDelta ?? -3)) }
      : e,
  );

  let quantumBreakdown = state.quantumBreakdown;
  let quantumScore = state.quantumScore;
  if (action.effect.quantumDelta) {
    const lift = Math.round(action.effect.quantumDelta / 3);
    quantumBreakdown = {
      cryptoAgility: clamp(quantumBreakdown.cryptoAgility + lift),
      hndlExposure: clamp(quantumBreakdown.hndlExposure + lift),
      dataLongevity: clamp(quantumBreakdown.dataLongevity + lift),
      vendorPqPosture: clamp(quantumBreakdown.vendorPqPosture + (action.id.includes("vendor") ? action.effect.quantumDelta : lift)),
      keyManagement: clamp(quantumBreakdown.keyManagement + (action.id.includes("key") || action.id.includes("revoke") ? action.effect.quantumDelta : lift)),
      migrationProgress: clamp(quantumBreakdown.migrationProgress + lift),
    };
    quantumScore = scoreFromBreakdown(quantumBreakdown);
  }

  const compliance = state.compliance.map((c) => {
    if (!action.effect.complianceNote) return c;
    if (c.status === "fail" && (action.lane === "prevent" || action.lane === "minimize")) {
      return { ...c, status: "partial" as const, evidence: `${c.evidence} Remediaton: ${action.effect.complianceNote}` };
    }
    if (c.status === "partial" && action.lane === "prevent") {
      return { ...c, status: "pass" as const, evidence: `${c.evidence} ${action.effect.complianceNote}` };
    }
    return c;
  });

  const agents = state.agents.map((a) =>
    a.role === "responder" || a.role === "assessment"
      ? { ...a, status: "working" as const, lastAction: action.label, workload: clamp(a.workload + 5) }
      : a,
  );

  const incidents = state.incidents.map((inc) => ({
    ...inc,
    recommendedActions: inc.recommendedActions.map((ra) =>
      ra.id === action.id ? { ...ra, executed: true } : ra,
    ),
    timeline: [
      ...inc.timeline,
      {
        id: `te-${action.id}-${Date.now()}`,
        at: nowLabel(state.clockMs),
        agentId: "ag-respond",
        title: action.label,
        detail: action.description,
        lane: action.lane,
      },
    ],
    status:
      inc.recommendedActions.filter((ra) => ra.id === action.id || ra.executed).length >=
      Math.min(3, inc.recommendedActions.length)
        ? ("contained" as const)
        : inc.status,
  }));

  const actionsLog = [
    { id: `log-${action.id}-${Date.now()}`, at: nowLabel(state.clockMs), label: action.label, lane: action.lane },
    ...state.actionsLog,
  ].slice(0, 40);

  const agentFeed = [
    { id: `feed-${Date.now()}`, at: nowLabel(state.clockMs), text: `Responder executed: ${action.label}` },
    ...state.agentFeed,
  ].slice(0, 40);

  return {
    findings,
    vectors,
    entities,
    quantumBreakdown,
    quantumScore,
    compliance,
    agents,
    incidents,
    actionsLog,
    agentFeed,
  };
}

export const usePlatformStore = create<Store>((set, get) => ({
  ...createInitialState(),

  unlockDemo: () =>
    set((s) => ({
      demoUnlocked: true,
      demoEvents: s.demoEvents.map((e) => (e.id === "de-landing" ? { ...e, done: true } : e)),
      agentFeed: [
        { id: `feed-unlock-${Date.now()}`, at: nowLabel(s.clockMs), text: "Demo unlocked — Beyond agents online for Northstar Commerce." },
        ...s.agentFeed,
      ],
    })),

  setAutoPlay: (v) => set({ autoPlay: v }),

  tick: () => {
    const s = get();
    set({ clockMs: s.clockMs + 1000 });

    if (s.scan.status === "running") {
      const next = clamp(s.scan.progress + 12 + Math.floor(Math.random() * 10));
      if (next >= 100) {
        set((state) => ({
          scan: {
            ...state.scan,
            status: "complete",
            progress: 100,
            completedAt: new Date(state.clockMs).toISOString(),
          },
          agents: state.agents.map((a) =>
            a.role === "assessment" || a.role === "vuln_watch"
              ? { ...a, status: "complete" as const, lastAction: "Exposure scan complete", workload: clamp(a.workload - 10) }
              : a,
          ),
          agentFeed: [
            { id: `feed-scan-${Date.now()}`, at: nowLabel(state.clockMs), text: "Exposure Analyst: scan complete across human, agentic, and pen-test perspectives." },
            ...state.agentFeed,
          ],
          demoEvents: state.demoEvents.map((e) => (e.id === "de-scan" ? { ...e, done: true } : e)),
        }));
      } else {
        set((state) => ({ scan: { ...state.scan, progress: next } }));
      }
    }

    if (s.autoPlay) {
      const events = s.demoEvents;
      if (!events.find((e) => e.id === "de-scan")?.done && s.scan.status === "idle") {
        get().startExposureScan();
      } else if (events.find((e) => e.id === "de-scan")?.done && !events.find((e) => e.id === "de-vuln-report")?.done && s.scan.status === "complete") {
        get().generateVulnReport();
      } else if (events.find((e) => e.id === "de-vuln-report")?.done && !events.find((e) => e.id === "de-cbom")?.done) {
        get().generateCbomReport();
      } else if (events.find((e) => e.id === "de-cbom")?.done && !events.find((e) => e.id === "de-quantum")?.done) {
        get().runQuantumAssessment();
      } else if (events.find((e) => e.id === "de-quantum")?.done && !events.find((e) => e.id === "de-discover")?.done) {
        get().discoverNextVector();
      } else if (events.find((e) => e.id === "de-discover")?.done && !events.find((e) => e.id === "de-tdir")?.done) {
        get().executeIncidentActions("inc-1001");
      }
    }
  },

  startExposureScan: () => {
    const perspectives: ScanPerspective[] = ["human", "agentic", "pentest"];
    set((s) => ({
      scan: {
        id: `scan-${Date.now()}`,
        status: "running",
        progress: 5,
        perspectives,
        startedAt: new Date(s.clockMs).toISOString(),
        findingIds: s.findings.map((f) => f.id),
      },
      agents: s.agents.map((a) =>
        ["assessment", "vuln_watch", "supply_chain", "identity"].includes(a.role)
          ? { ...a, status: "working" as const, lastAction: "Running multi-perspective exposure scan", workload: clamp(a.workload + 15) }
          : a,
      ),
      agentFeed: [
        { id: `feed-start-scan-${Date.now()}`, at: nowLabel(s.clockMs), text: "Exposure scan started — human, agentic, and pen-test lenses engaged." },
        ...s.agentFeed,
      ],
    }));
  },

  generateVulnReport: () => {
    const s = get();
    const report = buildVulnReport(s.findings, s.vectors);
    set({
      reports: [report, ...s.reports.filter((r) => r.type !== "vuln_remediation")],
      demoEvents: s.demoEvents.map((e) => (e.id === "de-vuln-report" ? { ...e, done: true } : e)),
      agentFeed: [
        { id: `feed-vuln-${Date.now()}`, at: nowLabel(s.clockMs), text: "Compliance Copilot published vulnerability remediation report." },
        ...s.agentFeed,
      ],
    });
    return report.id;
  },

  generateCbomReport: () => {
    const s = get();
    const report = buildCbomReport(s.cryptoAssets);
    set({
      reports: [report, ...s.reports.filter((r) => r.type !== "cbom")],
      demoEvents: s.demoEvents.map((e) => (e.id === "de-cbom" ? { ...e, done: true } : e)),
      agents: s.agents.map((a) =>
        a.role === "quantum_watch" ? { ...a, status: "working" as const, lastAction: "Published CBOM deliverable" } : a,
      ),
      agentFeed: [
        { id: `feed-cbom-${Date.now()}`, at: nowLabel(s.clockMs), text: "Quantum Watch delivered full Cryptographic Bill of Materials." },
        ...s.agentFeed,
      ],
    });
    return report.id;
  },

  runQuantumAssessment: () => {
    const s = get();
    // Assessment refines baseline visibility for operators
    const quantumBreakdown = {
      cryptoAgility: clamp(s.quantumBreakdown.cryptoAgility + 2),
      hndlExposure: clamp(s.quantumBreakdown.hndlExposure + 1),
      dataLongevity: clamp(s.quantumBreakdown.dataLongevity + 2),
      vendorPqPosture: clamp(s.quantumBreakdown.vendorPqPosture + 1),
      keyManagement: clamp(s.quantumBreakdown.keyManagement + 2),
      migrationProgress: clamp(s.quantumBreakdown.migrationProgress + 2),
    };
    const quantumScore = scoreFromBreakdown(quantumBreakdown);
    const report = buildQuantumReport(quantumScore, quantumBreakdown, s.cryptoAssets);
    set({
      quantumBreakdown,
      quantumScore,
      reports: [report, ...s.reports.filter((r) => r.type !== "quantum_readiness")],
      demoEvents: s.demoEvents.map((e) => (e.id === "de-quantum" ? { ...e, done: true } : e)),
      agents: s.agents.map((a) =>
        a.role === "quantum_watch"
          ? { ...a, status: "complete" as const, lastAction: `Quantum readiness scored ${quantumScore}` }
          : a,
      ),
      agentFeed: [
        { id: `feed-q-${Date.now()}`, at: nowLabel(s.clockMs), text: `Quantum readiness assessment complete — score ${quantumScore}/100.` },
        ...s.agentFeed,
      ],
    });
    return report.id;
  },

  discoverNextVector: () => {
    const s = get();
    const next = s.discoveryQueue[0];
    if (!next) return;
    const enriched = {
      ...next,
      exposure: clamp(40 + Math.floor(Math.random() * 20)),
      findingIds: [],
    };
    set({
      vectors: [enriched, ...s.vectors],
      discoveryQueue: s.discoveryQueue.slice(1),
      demoEvents: s.demoEvents.map((e) => (e.id === "de-discover" ? { ...e, done: true } : e)),
      agents: s.agents.map((a) =>
        a.role === "discovery"
          ? { ...a, status: "escalating" as const, lastAction: `Discovered ${enriched.name}`, workload: clamp(a.workload + 10) }
          : a.role === "assessment"
            ? { ...a, status: "working" as const, lastAction: `Assessing exposure to ${enriched.name}` }
            : a,
      ),
      agentFeed: [
        { id: `feed-disc-${Date.now()}`, at: nowLabel(s.clockMs), text: `NEW VECTOR: ${enriched.name} — auto-assessing Northstar exposure.` },
        ...s.agentFeed,
      ],
      incidents: s.incidents.map((inc) =>
        inc.id === "inc-1001"
          ? {
              ...inc,
              vectorIds: [enriched.id, ...inc.vectorIds],
              timeline: [
                ...inc.timeline,
                {
                  id: `te-disc-${Date.now()}`,
                  at: nowLabel(s.clockMs),
                  agentId: "ag-scout",
                  title: "Newly discovered vector linked",
                  detail: `${enriched.name} correlated into active case.`,
                },
              ],
            }
          : inc,
      ),
    });
  },

  executeAction: (actionId) => {
    const s = get();
    const fromIncident = s.incidents.flatMap((i) => i.recommendedActions).find((a) => a.id === actionId);
    const fromFindings = s.findings.map((f) => ({
      id: f.remediation.actionId || f.remediation.id,
      label: f.remediation.summary,
      lane: f.remediation.lane,
      description: f.remediation.steps.join(" "),
      targetIds: [f.assetId],
      effect: {
        resolveFindingIds: [f.id],
        riskDelta: f.severity === "critical" ? -6 : f.severity === "high" ? -4 : -2,
        vectorExposureDelta: Object.fromEntries(f.vectorIds.map((id) => [id, -15])),
      },
      executed: f.status === "resolved",
    })) as PlatformAction[];

    const action = fromIncident || fromFindings.find((a) => a.id === actionId);
    if (!action || action.executed) return;
    const patch = applyActionToState(s, action);
    set({
      ...patch,
      demoEvents: s.demoEvents.map((e) => (e.id === "de-tdir" ? { ...e, done: true } : e)),
    });
  },

  executeIncidentActions: (incidentId) => {
    const s = get();
    const inc = s.incidents.find((i) => i.id === incidentId);
    if (!inc) return;
    let snapshot: PlatformState = {
      demoUnlocked: s.demoUnlocked,
      orgName: s.orgName,
      clockMs: s.clockMs,
      vectors: s.vectors,
      entities: s.entities,
      findings: s.findings,
      agents: s.agents,
      incidents: s.incidents,
      cryptoAssets: s.cryptoAssets,
      quantumScore: s.quantumScore,
      quantumBreakdown: s.quantumBreakdown,
      reports: s.reports,
      scan: s.scan,
      compliance: s.compliance,
      actionsLog: s.actionsLog,
      agentFeed: s.agentFeed,
      discoveryQueue: s.discoveryQueue,
      demoEvents: s.demoEvents,
      autoPlay: s.autoPlay,
    };
    for (const action of inc.recommendedActions.filter((a) => !a.executed)) {
      const patch = applyActionToState(snapshot, action);
      snapshot = { ...snapshot, ...patch };
    }
    set({
      findings: snapshot.findings,
      vectors: snapshot.vectors,
      entities: snapshot.entities,
      quantumBreakdown: snapshot.quantumBreakdown,
      quantumScore: snapshot.quantumScore,
      compliance: snapshot.compliance,
      agents: snapshot.agents,
      actionsLog: snapshot.actionsLog,
      incidents: snapshot.incidents.map((i) =>
        i.id === incidentId
          ? {
              ...i,
              status: "contained",
              recommendedActions: i.recommendedActions.map((a) => ({ ...a, executed: true })),
            }
          : i,
      ),
      demoEvents: s.demoEvents.map((e) => (e.id === "de-tdir" ? { ...e, done: true } : e)),
      agentFeed: [
        { id: `feed-tdir-${Date.now()}`, at: nowLabel(s.clockMs), text: "TDIR case contained — prevent/defend/minimize playbooks executed." },
        ...snapshot.agentFeed,
      ],
    });
  },

  markDemo: (id) =>
    set((s) => ({
      demoEvents: s.demoEvents.map((e) => (e.id === id ? { ...e, done: true } : e)),
    })),

  orgRisk: () => {
    const s = get();
    const entityAvg = s.entities.reduce((a, e) => a + e.risk, 0) / s.entities.length;
    const open = s.findings.filter((f) => f.status !== "resolved");
    const findingPressure = open.reduce((a, f) => a + f.exploitability, 0) / Math.max(open.length, 1);
    const vectorPressure =
      s.vectors.reduce((a, v) => a + (v.exposure + v.imminentUse) / 2, 0) / Math.max(s.vectors.length, 1);
    return Math.round(entityAvg * 0.35 + findingPressure * 0.35 + vectorPressure * 0.3);
  },

  openFindings: () => get().findings.filter((f) => f.status !== "resolved"),
}));
