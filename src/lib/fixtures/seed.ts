import { agents } from "@/lib/fixtures/agents";
import { complianceControls } from "@/lib/fixtures/compliance";
import { cryptoAssets, initialQuantumBreakdown, scoreFromBreakdown } from "@/lib/fixtures/crypto";
import { entities } from "@/lib/fixtures/entities";
import { findings } from "@/lib/fixtures/findings";
import { actionsForIncident, seedIncident } from "@/lib/fixtures/incidents";
import { discoveryVectors, vectors } from "@/lib/fixtures/vectors";
import type { PlatformState } from "@/lib/types";

export function createInitialState(): PlatformState {
  const incident = {
    ...seedIncident,
    recommendedActions: actionsForIncident(),
  };

  return {
    demoUnlocked: false,
    orgName: "Northstar Commerce",
    clockMs: Date.now(),
    vectors: vectors.map((v) => ({ ...v })),
    entities: entities.map((e) => ({ ...e })),
    findings: findings.map((f) => ({ ...f, remediation: { ...f.remediation, steps: [...f.remediation.steps] } })),
    agents: agents.map((a) => ({ ...a })),
    incidents: [incident],
    cryptoAssets: cryptoAssets.map((c) => ({ ...c })),
    quantumBreakdown: { ...initialQuantumBreakdown },
    quantumScore: scoreFromBreakdown(initialQuantumBreakdown),
    reports: [],
    scan: {
      id: "scan-ready",
      status: "idle",
      progress: 0,
      perspectives: ["human", "agentic", "pentest"],
      findingIds: findings.map((f) => f.id),
    },
    compliance: complianceControls.map((c) => ({ ...c })),
    actionsLog: [],
    agentFeed: [
      { id: "af-1", at: "09:05", text: "Vector Scout watching supply-chain intel for Optimyze / APEXX." },
      { id: "af-2", at: "09:08", text: "Phish Sentinel elevated deepfake BEC confidence on CFO callback." },
      { id: "af-3", at: "09:11", text: "Zero-Day Watch: EDGE-VPN n-day weaponization window open." },
    ],
    discoveryQueue: discoveryVectors.map((v) => ({ ...v })),
    demoEvents: [
      { id: "de-landing", label: "Entered live demo", done: false },
      { id: "de-scan", label: "Ran exposure scan", done: false },
      { id: "de-vuln-report", label: "Generated remediation report", done: false },
      { id: "de-cbom", label: "Generated CBOM", done: false },
      { id: "de-quantum", label: "Completed quantum readiness assessment", done: false },
      { id: "de-discover", label: "Observed newly discovered vector", done: false },
      { id: "de-tdir", label: "Executed TDIR response actions", done: false },
    ],
    autoPlay: false,
  };
}
