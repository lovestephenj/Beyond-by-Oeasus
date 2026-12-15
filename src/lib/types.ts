export type Severity = "critical" | "high" | "medium" | "low" | "info";
export type VectorStatus = "active" | "emerging" | "newly_discovered" | "quantum_relevant";
export type PostureLane = "prevent" | "defend" | "minimize";
export type ScanPerspective = "human" | "agentic" | "pentest";
export type AgentRole =
  | "discovery"
  | "assessment"
  | "identity"
  | "supply_chain"
  | "vuln_watch"
  | "quantum_watch"
  | "responder"
  | "compliance";

export type VectorCategory =
  | "ai_offense"
  | "social_engineering"
  | "identity"
  | "supply_chain"
  | "vuln_exploitation"
  | "cloud_saas"
  | "email_collab"
  | "ransomware_extortion"
  | "lateral_movement"
  | "insider"
  | "exfiltration"
  | "quantum_crypto";

export interface AttackVector {
  id: string;
  name: string;
  category: VectorCategory;
  status: VectorStatus;
  description: string;
  exposure: number;
  imminentUse: number;
  smbRelevance: number;
  blastRadius: number;
  affectedEntityIds: string[];
  findingIds: string[];
  tags: string[];
}

export interface Entity {
  id: string;
  name: string;
  type: "user" | "device" | "network" | "cloud" | "vendor" | "app";
  risk: number;
  department?: string;
  details: string;
}

export interface Finding {
  id: string;
  title: string;
  severity: Severity;
  exploitability: number;
  assetId: string;
  vectorIds: string[];
  perspectives: ScanPerspective[];
  description: string;
  attackerPath: string;
  blastRadius: string;
  remediation: RemediationItem;
  status: "open" | "in_progress" | "resolved";
}

export interface RemediationItem {
  id: string;
  summary: string;
  owner: string;
  effort: "low" | "medium" | "high";
  lane: PostureLane;
  steps: string[];
  actionId?: string;
}

export interface Agent {
  id: string;
  name: string;
  role: AgentRole;
  status: "idle" | "working" | "escalating" | "complete";
  autonomy: "supervised" | "semi" | "full";
  focus: string;
  lastAction: string;
  workload: number;
}

export interface TimelineEvent {
  id: string;
  at: string;
  agentId: string;
  title: string;
  detail: string;
  lane?: PostureLane;
}

export interface Incident {
  id: string;
  title: string;
  severity: Severity;
  status: "open" | "investigating" | "contained" | "resolved";
  vectorIds: string[];
  findingIds: string[];
  agentIds: string[];
  summary: string;
  timeline: TimelineEvent[];
  recommendedActions: PlatformAction[];
}

export interface PlatformAction {
  id: string;
  label: string;
  lane: PostureLane;
  description: string;
  targetIds: string[];
  effect: {
    riskDelta?: number;
    quantumDelta?: number;
    resolveFindingIds?: string[];
    vectorExposureDelta?: Record<string, number>;
    complianceNote?: string;
  };
  executed?: boolean;
}

export interface CryptoAsset {
  id: string;
  name: string;
  kind: "tls" | "cert" | "library" | "keystore" | "data_at_rest" | "saas_dependency" | "protocol";
  algorithm: string;
  keyLength?: number;
  protocol?: string;
  location: string;
  owner: string;
  quantumVulnerable: boolean;
  pqReady: boolean;
  notes: string;
}

export interface QuantumBreakdown {
  cryptoAgility: number;
  hndlExposure: number;
  dataLongevity: number;
  vendorPqPosture: number;
  keyManagement: number;
  migrationProgress: number;
}

export interface ReportDoc {
  id: string;
  type: "vuln_remediation" | "cbom" | "quantum_readiness";
  title: string;
  generatedAt: string;
  summary: string;
  sections: { heading: string; body: string; bullets?: string[] }[];
  score?: number;
  relatedIds: string[];
}

export interface ScanJob {
  id: string;
  status: "idle" | "running" | "complete";
  progress: number;
  perspectives: ScanPerspective[];
  startedAt?: string;
  completedAt?: string;
  findingIds: string[];
}

export interface ComplianceControl {
  id: string;
  framework: string;
  name: string;
  status: "pass" | "partial" | "fail";
  evidence: string;
  hygiene: string;
}

export interface DemoEvent {
  id: string;
  label: string;
  done: boolean;
}

export interface PlatformState {
  demoUnlocked: boolean;
  orgName: string;
  clockMs: number;
  vectors: AttackVector[];
  entities: Entity[];
  findings: Finding[];
  agents: Agent[];
  incidents: Incident[];
  cryptoAssets: CryptoAsset[];
  quantumScore: number;
  quantumBreakdown: QuantumBreakdown;
  reports: ReportDoc[];
  scan: ScanJob;
  compliance: ComplianceControl[];
  actionsLog: { id: string; at: string; label: string; lane: PostureLane }[];
  agentFeed: { id: string; at: string; text: string }[];
  discoveryQueue: AttackVector[];
  demoEvents: DemoEvent[];
  autoPlay: boolean;
}
