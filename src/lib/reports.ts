import type { CryptoAsset, Finding, QuantumBreakdown, ReportDoc } from "@/lib/types";
import { categoryLabels } from "@/lib/utils";
import type { AttackVector } from "@/lib/types";

export function buildVulnReport(findings: Finding[], vectors: AttackVector[]): ReportDoc {
  const open = findings.filter((f) => f.status !== "resolved");
  const critical = open.filter((f) => f.severity === "critical").length;
  const high = open.filter((f) => f.severity === "high").length;
  return {
    id: `rpt-vuln-${Date.now()}`,
    type: "vuln_remediation",
    title: "Exposure Scan — Vulnerability & Weak-Spot Remediation Report",
    generatedAt: new Date().toISOString(),
    summary: `Identified ${open.length} open weak spots (${critical} critical, ${high} high) across human, agentic, and pen-test perspectives. Prioritized remediations map to prevent, defend, and minimize lanes.`,
    relatedIds: open.map((f) => f.id),
    sections: [
      {
        heading: "Executive summary",
        body: "Beyond assessed Northstar Commerce against current attacker tradecraft including agentic automation and modern offensive tooling patterns. Highest urgency clusters around edge n-day exposure, deepfake BEC, and third-party checkout/payment pivots.",
        bullets: [
          `${critical} critical findings require immediate containment or patching`,
          "Agentic perspectives elevate chaining risk where single footholds become estate-wide in hours",
          "Each finding includes owner, effort, and executable platform actions",
        ],
      },
      {
        heading: "Perspective coverage",
        body: "Scans were evaluated through three lenses to avoid single-methodology blind spots.",
        bullets: [
          "Human attacker: targeted social engineering, helpdesk abuse, opportunistic misconfigs",
          "Agentic AI attacker: automated recon, rapid lateral chaining, mutable skimmers",
          "Pen-testing tooling: recon → vuln → path mapping without exploit payload generation",
        ],
      },
      {
        heading: "Prioritized remediations",
        body: "Fix order balances exploitability, blast radius, and SMB operational effort.",
        bullets: open
          .slice()
          .sort((a, b) => b.exploitability - a.exploitability)
          .slice(0, 12)
          .map(
            (f) =>
              `[${f.severity.toUpperCase()}] ${f.remediation.summary} — owner: ${f.remediation.owner} (${f.remediation.effort} effort, ${f.remediation.lane})`,
          ),
      },
      {
        heading: "Mapped attack vectors",
        body: "Findings connect into the living attack-vector catalog for continuous imminent-use tracking.",
        bullets: Array.from(new Set(open.flatMap((f) => f.vectorIds)))
          .map((id) => vectors.find((v) => v.id === id))
          .filter(Boolean)
          .slice(0, 15)
          .map((v) => `${v!.name} (${categoryLabels[v!.category]}) — imminent ${v!.imminentUse}`),
      },
    ],
  };
}

export function buildCbomReport(assets: CryptoAsset[]): ReportDoc {
  const vulnerable = assets.filter((a) => a.quantumVulnerable);
  const pqReady = assets.filter((a) => a.pqReady);
  return {
    id: `rpt-cbom-${Date.now()}`,
    type: "cbom",
    title: "Cryptographic Bill of Materials (CBOM)",
    generatedAt: new Date().toISOString(),
    summary: `Inventoried ${assets.length} cryptographic assets. ${vulnerable.length} are quantum-vulnerable; ${pqReady.length} are PQ-ready. This CBOM is the system of record for migration planning.`,
    relatedIds: assets.map((a) => a.id),
    sections: [
      {
        heading: "CBOM overview",
        body: "Complete inventory of protocols, algorithms, certificates, libraries, keystores, data-at-rest encryption, and SaaS cryptographic dependencies for Northstar Commerce.",
        bullets: [
          `${assets.length} assets catalogued`,
          `${vulnerable.length} marked quantum-vulnerable`,
          `${pqReady.length} marked PQ-ready or symmetric-acceptable`,
        ],
      },
      {
        heading: "Asset inventory",
        body: "Each entry includes algorithm, key length, location, owner, and PQ posture.",
        bullets: assets.map(
          (a) =>
            `${a.name} — ${a.kind} | ${a.algorithm}${a.keyLength ? `/${a.keyLength}` : ""} | ${a.location} | QV:${a.quantumVulnerable ? "yes" : "no"} PQ:${a.pqReady ? "yes" : "no"}`,
        ),
      },
      {
        heading: "Priority migration candidates",
        body: "Focus first on long-lived confidentiality and perimeter trust anchors.",
        bullets: vulnerable
          .filter((a) => ["tls", "cert", "protocol", "keystore", "data_at_rest"].includes(a.kind))
          .slice(0, 10)
          .map((a) => `${a.name}: ${a.notes}`),
      },
    ],
  };
}

export function buildQuantumReport(
  score: number,
  breakdown: QuantumBreakdown,
  assets: CryptoAsset[],
): ReportDoc {
  return {
    id: `rpt-quantum-${Date.now()}`,
    type: "quantum_readiness",
    title: "Quantum Readiness Assessment Report",
    generatedAt: new Date().toISOString(),
    score,
    summary: `Northstar Commerce quantum readiness score is ${score}/100. Primary gaps: vendor PQ posture and migration progress. HNDL exposure remains material for VPN and long-retention archives.`,
    relatedIds: assets.filter((a) => a.quantumVulnerable).map((a) => a.id),
    sections: [
      {
        heading: "Score breakdown",
        body: "Composite score averages crypto agility, HNDL exposure (inverted risk), data longevity posture, vendor PQ posture, key management, and migration progress.",
        bullets: [
          `Crypto agility: ${breakdown.cryptoAgility}`,
          `HNDL exposure posture: ${breakdown.hndlExposure}`,
          `Critical-data longevity readiness: ${breakdown.dataLongevity}`,
          `Vendor PQ posture: ${breakdown.vendorPqPosture}`,
          `Key management: ${breakdown.keyManagement}`,
          `Migration progress: ${breakdown.migrationProgress}`,
        ],
      },
      {
        heading: "Key findings",
        body: "Assessment combines CBOM evidence with estate telemetry and vendor questionnaires.",
        bullets: [
          "Classical RSA/ECC still terminates sensitive customer traffic",
          "Invoice archives use classical enveloping keys despite long retention",
          "Payment and identity SaaS vendors lack PQ attestations",
          "Staging liboqs pilot proves engineering capability but is not production-connected",
          "Unauthorized production PEM on an executive laptop increases key-management risk",
        ],
      },
      {
        heading: "Remediation recommendations",
        body: "Execute in order for maximum readiness lift with SMB-realistic effort.",
        bullets: [
          "Revoke leaked private keys and move trust material into KMS/HSM",
          "Pilot PQ-hybrid VPN for high-sensitivity tunnels (reduce HNDL)",
          "Re-encrypt longevity-critical archives with PQ-ready key wrap",
          "Disable legacy TLS and document crypto-agility runbooks",
          "Require PQ roadmaps in APEXX and other critical vendor contracts",
          "Expand liboqs pilot to a production canary service",
        ],
      },
    ],
  };
}

export function reportToMarkdown(report: ReportDoc): string {
  const lines = [
    `# ${report.title}`,
    "",
    `Generated: ${report.generatedAt}`,
    report.score !== undefined ? `Score: ${report.score}/100` : "",
    "",
    report.summary,
    "",
  ].filter(Boolean);

  for (const section of report.sections) {
    lines.push(`## ${section.heading}`, "", section.body, "");
    if (section.bullets?.length) {
      for (const b of section.bullets) lines.push(`- ${b}`);
      lines.push("");
    }
  }
  return lines.join("\n");
}

export function cbomToJson(assets: CryptoAsset[]) {
  return JSON.stringify(
    {
      cbomVersion: "1.0",
      org: "Northstar Commerce",
      generatedAt: new Date().toISOString(),
      assets,
    },
    null,
    2,
  );
}
