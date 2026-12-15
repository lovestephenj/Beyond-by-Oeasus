import type { Incident, PlatformAction } from "@/lib/types";

export const platformActions: PlatformAction[] = [
  { id: "a-patch-vpn", label: "Emergency patch EDGE-VPN-01", lane: "prevent", description: "Apply n-day patch and restrict WAN management.", targetIds: ["d-srv-edge"], effect: { riskDelta: -8, resolveFindingIds: ["f-001", "f-012"], vectorExposureDelta: { "v-nday-edge": -35, "v-ai-artex": -12 }, complianceNote: "Edge vuln control moved toward pass." } },
  { id: "a-quarantine-phish", label: "Quarantine AI phishing campaign", lane: "defend", description: "Block lookalike invoices and enable impersonation guards.", targetIds: ["c-m365"], effect: { riskDelta: -4, resolveFindingIds: ["f-002"], vectorExposureDelta: { "v-ai-phish": -20 } } },
  { id: "a-freeze-wires", label: "Freeze vendor wire changes", lane: "defend", description: "Require dual-channel verification for bank updates.", targetIds: ["u-cfo"], effect: { riskDelta: -6, resolveFindingIds: ["f-003"], vectorExposureDelta: { "v-ai-voice": -25 }, complianceNote: "BEC financial control strengthened." } },
  { id: "a-block-lures", label: "Block recruitment lure domains", lane: "prevent", description: "DNS/URL blocks + passkeys for HR.", targetIds: ["u-hr"], effect: { riskDelta: -3, resolveFindingIds: ["f-004"], vectorExposureDelta: { "v-recruit": -18 } } },
  { id: "a-mail-rules", label: "Hardening mail transport rules", lane: "prevent", description: "Strip callback phishing patterns.", targetIds: ["c-m365"], effect: { riskDelta: -2, resolveFindingIds: ["f-005"], vectorExposureDelta: { "v-callback": -15 } } },
  { id: "a-harden-mfa", label: "Enforce FIDO2 for admins", lane: "prevent", description: "Disable push for privileged Okta admins.", targetIds: ["c-okta", "u-it"], effect: { riskDelta: -5, resolveFindingIds: ["f-006"], vectorExposureDelta: { "v-mfa-fatigue": -30 }, complianceNote: "MFA control improved." } },
  { id: "a-isolate-endpoint", label: "Isolate LAP-FIN-12", lane: "defend", description: "Contain endpoint and revoke sessions.", targetIds: ["d-lap-12"], effect: { riskDelta: -7, resolveFindingIds: ["f-007", "f-017"], vectorExposureDelta: { "v-token-theft": -22, "v-ransom": -15, "v-lolbin": -10 } } },
  { id: "a-revoke-oauth", label: "Revoke GrowthSync AI OAuth", lane: "defend", description: "Remove malicious consent and lock user consent.", targetIds: ["c-m365"], effect: { riskDelta: -5, resolveFindingIds: ["f-008"], vectorExposureDelta: { "v-oauth": -28, "v-exfil-saas": -18 } } },
  { id: "a-rotate-pay", label: "Rotate APEXX integration keys", lane: "minimize", description: "Rotate tokens and dual-control payout changes.", targetIds: ["v-pay"], effect: { riskDelta: -9, resolveFindingIds: ["f-009"], vectorExposureDelta: { "v-supply-pay": -30 } } },
  { id: "a-remove-tag", label: "Remove compromised Optimyze tag", lane: "defend", description: "Pull third-party script and enforce SRI.", targetIds: ["v-web"], effect: { riskDelta: -8, resolveFindingIds: ["f-010"], vectorExposureDelta: { "v-supply-web": -32 } } },
  { id: "a-msp-jit", label: "MSP just-in-time access", lane: "prevent", description: "Eliminate standing RMM access.", targetIds: ["v-msp"], effect: { riskDelta: -4, resolveFindingIds: ["f-011"], vectorExposureDelta: { "v-supply-msp": -20 } } },
  { id: "a-lock-s3", label: "Lock invoice bucket", lane: "prevent", description: "Block public S3 listing.", targetIds: ["c-aws"], effect: { riskDelta: -4, resolveFindingIds: ["f-013"], vectorExposureDelta: { "v-misconfig-s3": -25 } } },
  { id: "a-segment-finance", label: "Segment finance VLAN", lane: "defend", description: "Slow lateral movement from finance foothold.", targetIds: ["n-corp"], effect: { riskDelta: -5, resolveFindingIds: ["f-014"], vectorExposureDelta: { "v-lolbin": -18, "v-ai-artex": -10 } } },
  { id: "a-clear-rules", label: "Clear malicious mailbox rules", lane: "minimize", description: "Remove CFO forwarding rule and audit peers.", targetIds: ["u-cfo"], effect: { riskDelta: -3, resolveFindingIds: ["f-015"], vectorExposureDelta: { "v-email-rules": -22 } } },
  { id: "a-rotate-webhook", label: "Rotate Slack webhook", lane: "prevent", description: "Invalidate leaked webhook secret.", targetIds: ["a-slack"], effect: { riskDelta: -1, resolveFindingIds: ["f-016"], vectorExposureDelta: { "v-teams": -12 } } },
  { id: "a-disable-stale-vpn", label: "Disable stale VPN users", lane: "prevent", description: "Remove contractor local VPN accounts.", targetIds: ["d-srv-edge"], effect: { riskDelta: -2, resolveFindingIds: ["f-018"], vectorExposureDelta: { "v-rdp": -20 } } },
  { id: "a-pause-exports", label: "Pause CRM bulk exports", lane: "defend", description: "Stop unusual sales exports.", targetIds: ["u-sales"], effect: { riskDelta: -2, resolveFindingIds: ["f-019"], vectorExposureDelta: { "v-insider": -15 } } },
  { id: "a-vault-breakglass", label: "Vault break-glass admin", lane: "prevent", description: "Rotate and monitor dormant global admin.", targetIds: ["c-okta"], effect: { riskDelta: -3, resolveFindingIds: ["f-020"], vectorExposureDelta: { "v-priv-creep": -18 } } },
  { id: "a-pq-vpn", label: "Pilot PQ-hybrid VPN", lane: "prevent", description: "Enable hybrid KEM for sensitive tunnels.", targetIds: ["d-srv-edge"], effect: { riskDelta: -2, quantumDelta: 8, resolveFindingIds: ["f-021"], vectorExposureDelta: { "v-hndl": -20 }, complianceNote: "Encryption control improved for transit." } },
  { id: "a-reencrypt-archives", label: "Re-encrypt long-lived archives", lane: "prevent", description: "PQ-ready wrap for invoice archives.", targetIds: ["c-aws"], effect: { riskDelta: -3, quantumDelta: 10, resolveFindingIds: ["f-022"], vectorExposureDelta: { "v-rsa-debt": -25 } } },
  { id: "a-vendor-pq", label: "Demand vendor PQ attestation", lane: "prevent", description: "Contractual PQ roadmap for APEXX.", targetIds: ["v-pay"], effect: { riskDelta: -1, quantumDelta: 6, resolveFindingIds: ["f-023"], vectorExposureDelta: { "v-vendor-pq": -15 } } },
  { id: "a-harden-tls", label: "Harden edge TLS", lane: "prevent", description: "Disable legacy protocols/ciphers.", targetIds: ["d-srv-edge"], effect: { riskDelta: -2, quantumDelta: 3, resolveFindingIds: ["f-024"], vectorExposureDelta: { "v-cert-weak": -22 } } },
  { id: "a-revoke-sessions", label: "Revoke compromised sessions", lane: "defend", description: "Kill device-code sessions for sales user.", targetIds: ["u-sales"], effect: { riskDelta: -3, resolveFindingIds: ["f-025"], vectorExposureDelta: { "v-device-code": -20 } } },
  { id: "a-rotate-pat", label: "Rotate GitHub PAT / OIDC", lane: "prevent", description: "Eliminate long-lived deploy PAT.", targetIds: ["a-github"], effect: { riskDelta: -3, resolveFindingIds: ["f-026"], vectorExposureDelta: { "v-github-pat": -24 } } },
  { id: "a-hris-sso", label: "Force HRIS SSO-only", lane: "prevent", description: "Disable local password spray surface.", targetIds: ["a-hris"], effect: { riskDelta: -2, resolveFindingIds: ["f-027"], vectorExposureDelta: { "v-password-spray": -20 } } },
  { id: "a-lock-sharing", label: "Lock finance sharing links", lane: "minimize", description: "Remove anonymous SharePoint links.", targetIds: ["c-m365"], effect: { riskDelta: -2, resolveFindingIds: ["f-028"], vectorExposureDelta: { "v-sharepoint": -18 } } },
  { id: "a-vault-api", label: "Vault logistics API secrets", lane: "prevent", description: "Rotate and store CevaTrack key safely.", targetIds: ["v-logistics"], effect: { riskDelta: -2, resolveFindingIds: ["f-029"], vectorExposureDelta: { "v-api-key": -16 } } },
  { id: "a-immutable-backups", label: "Enable immutable backups", lane: "minimize", description: "Object lock + separate backup admin.", targetIds: ["c-aws"], effect: { riskDelta: -6, resolveFindingIds: ["f-030"], vectorExposureDelta: { "v-backup": -28, "v-ransom": -12 }, complianceNote: "Recovery control improved." } },
  { id: "a-revoke-key", label: "Revoke leaked private key", lane: "defend", description: "Replace PEM found on executive laptop.", targetIds: ["d-lap-04"], effect: { riskDelta: -4, quantumDelta: 5, resolveFindingIds: ["f-031"], vectorExposureDelta: { "v-keystore": -26 } } },
  { id: "a-remove-shadow", label: "Remove shadow AI note-taker", lane: "prevent", description: "Revoke unsanctioned meeting bot.", targetIds: ["u-sales"], effect: { riskDelta: -1, resolveFindingIds: ["f-032"], vectorExposureDelta: { "v-shadow-it": -14 } } },
  { id: "a-vpn-posture", label: "Require EDR for VPN", lane: "prevent", description: "Posture check for contractor devices.", targetIds: ["d-srv-edge"], effect: { riskDelta: -3, resolveFindingIds: ["f-033"], vectorExposureDelta: { "v-contract": -18 } } },
  { id: "a-helpdesk-sop", label: "Harden helpdesk reset SOP", lane: "prevent", description: "Dual-channel verification for exec resets.", targetIds: ["u-ceo"], effect: { riskDelta: -3, resolveFindingIds: ["f-034"], vectorExposureDelta: { "v-helpdesk": -22 }, complianceNote: "Identity verification hygiene improved." } },
];

export const seedIncident: Incident = {
  id: "inc-1001",
  title: "Multi-vector intrusion: deepfake BEC + supply-chain + lateral movement",
  severity: "critical",
  status: "investigating",
  vectorIds: ["v-ai-voice", "v-supply-web", "v-supply-pay", "v-ai-artex", "v-lolbin"],
  findingIds: ["f-003", "f-010", "f-009", "f-007", "f-014"],
  agentIds: ["ag-iden", "ag-supply", "ag-assess", "ag-respond", "ag-vuln"],
  summary:
    "Synthetic CEO voice attempted to authorize a vendor bank change while Optimyze checkout script integrity drifted and APEXX privileges remain excessive. Parallel LOLBin activity on LAP-FIN-12 suggests an agentic attacker compressing the kill chain.",
  timeline: [
    { id: "te-1", at: "09:12", agentId: "ag-scout", title: "Script integrity drift", detail: "Optimyze tag hash diverged from known-good baseline." },
    { id: "te-2", at: "09:18", agentId: "ag-iden", title: "Deepfake voice markers", detail: "CFO callback matched synthetic voice confidence 0.91." },
    { id: "te-3", at: "09:21", agentId: "ag-assess", title: "Imminent use spike", detail: "Supply-chain and social-engineering vectors crossed 80 imminent." },
    { id: "te-4", at: "09:27", agentId: "ag-vuln", title: "Edge n-day weaponization", detail: "Exploit chatter intensifies against EDGE-VPN CVE." },
    { id: "te-5", at: "09:33", agentId: "ag-supply", title: "Payment API blast radius", detail: "APEXX token can mutate payout destinations without step-up." },
    { id: "te-6", at: "09:40", agentId: "ag-respond", title: "Playbooks ready", detail: "Prevent/defend/minimize actions staged for operator approval." },
  ],
  recommendedActions: [],
};

export function actionsForIncident(): PlatformAction[] {
  return platformActions.filter((a) =>
    ["a-freeze-wires", "a-remove-tag", "a-rotate-pay", "a-isolate-endpoint", "a-segment-finance", "a-patch-vpn"].includes(a.id),
  );
}
