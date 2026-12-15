import type { CryptoAsset, QuantumBreakdown } from "@/lib/types";

export const cryptoAssets: CryptoAsset[] = [
  { id: "cbo-001", name: "api.northstar.example TLS", kind: "tls", algorithm: "RSA", keyLength: 2048, protocol: "TLS 1.2", location: "EDGE-VPN / public API", owner: "Network", quantumVulnerable: true, pqReady: false, notes: "Customer API termination; classical only." },
  { id: "cbo-002", name: "www.northstar.example cert", kind: "cert", algorithm: "ECDSA", keyLength: 256, protocol: "TLS 1.3", location: "CDN edge", owner: "Web", quantumVulnerable: true, pqReady: false, notes: "P-256 leaf; no hybrid PQ." },
  { id: "cbo-003", name: "VPN IKEv2 tunnels", kind: "protocol", algorithm: "RSA + AES-256-GCM", keyLength: 2048, protocol: "IKEv2", location: "EDGE-VPN-01", owner: "Network", quantumVulnerable: true, pqReady: false, notes: "HNDL risk for archived captures." },
  { id: "cbo-004", name: "Okta workforce SSO", kind: "saas_dependency", algorithm: "RSA", keyLength: 2048, protocol: "OIDC/SAML", location: "Okta tenant", owner: "Identity", quantumVulnerable: true, pqReady: false, notes: "Vendor-managed; PQ roadmap unknown." },
  { id: "cbo-005", name: "M365 token signing trust", kind: "saas_dependency", algorithm: "RSA", keyLength: 2048, protocol: "OAuth 2.0", location: "Microsoft 365", owner: "IT", quantumVulnerable: true, pqReady: false, notes: "Depends on Microsoft PQ timeline." },
  { id: "cbo-006", name: "AWS KMS customer master", kind: "keystore", algorithm: "RSA", keyLength: 2048, location: "AWS KMS us-east-1", owner: "Cloud", quantumVulnerable: true, pqReady: false, notes: "Wraps archive DEKs; migration candidate." },
  { id: "cbo-007", name: "Invoice archive DEKs", kind: "data_at_rest", algorithm: "AES-256", keyLength: 256, location: "s3://northstar-invoices", owner: "Finance Systems", quantumVulnerable: false, pqReady: false, notes: "Symmetric strong; enveloping key is classical RSA." },
  { id: "cbo-008", name: "OpenSSL 3.0.13 runtime", kind: "library", algorithm: "mixed", location: "App servers", owner: "Engineering", quantumVulnerable: true, pqReady: false, notes: "No PQ KEM providers enabled." },
  { id: "cbo-009", name: "liboqs pilot (staging)", kind: "library", algorithm: "ML-KEM-768", location: "staging-api", owner: "Engineering", quantumVulnerable: false, pqReady: true, notes: "Pilot only; not in production path." },
  { id: "cbo-010", name: "GitHub Actions OIDC to AWS", kind: "protocol", algorithm: "RSA", keyLength: 2048, protocol: "OIDC", location: "CI", owner: "Engineering", quantumVulnerable: true, pqReady: false, notes: "Short-lived tokens mitigate but still classical." },
  { id: "cbo-011", name: "APEXX payments TLS", kind: "saas_dependency", algorithm: "RSA", keyLength: 2048, protocol: "TLS 1.2", location: "Vendor API", owner: "Finance", quantumVulnerable: true, pqReady: false, notes: "No vendor PQ attestation." },
  { id: "cbo-012", name: "Internal CA root", kind: "cert", algorithm: "RSA", keyLength: 4096, location: "Offline CA", owner: "IT", quantumVulnerable: true, pqReady: false, notes: "20-year root; crypto-agility gap." },
  { id: "cbo-013", name: "Slack enterprise encryption", kind: "saas_dependency", algorithm: "AES-256", location: "Slack", owner: "IT", quantumVulnerable: false, pqReady: false, notes: "Vendor-controlled; classical transport assumed." },
  { id: "cbo-014", name: "Laptop FileVault/BitLocker", kind: "data_at_rest", algorithm: "AES-XTS-128", keyLength: 128, location: "Endpoints", owner: "IT", quantumVulnerable: false, pqReady: true, notes: "Symmetric; acceptable near-term." },
  { id: "cbo-015", name: "Developer PEM on LAP-EXE-04", kind: "keystore", algorithm: "RSA", keyLength: 2048, location: "~/keys/api.pem", owner: "Engineering", quantumVulnerable: true, pqReady: false, notes: "Unauthorized local private key copy." },
  { id: "cbo-016", name: "Customer portal session cookies", kind: "protocol", algorithm: "HMAC-SHA256", location: "Web apps", owner: "Engineering", quantumVulnerable: false, pqReady: true, notes: "Short TTL; rotate secrets quarterly." },
  { id: "cbo-017", name: "Backup vault encryption", kind: "data_at_rest", algorithm: "AES-256", keyLength: 256, location: "AWS Backup", owner: "Cloud", quantumVulnerable: false, pqReady: false, notes: "Needs immutable + separate CMK controls." },
  { id: "cbo-018", name: "Wi-Fi WPA3-Enterprise", kind: "protocol", algorithm: "AES-256", protocol: "WPA3", location: "Corp offices", owner: "Network", quantumVulnerable: false, pqReady: true, notes: "Modern; guest bridge ACL still weak." },
  { id: "cbo-019", name: "S/MIME email certificates", kind: "cert", algorithm: "RSA", keyLength: 2048, location: "Executives", owner: "IT", quantumVulnerable: true, pqReady: false, notes: "Long-term confidentiality of exec mail." },
  { id: "cbo-020", name: "Secrets Manager entries", kind: "keystore", algorithm: "AES-256", location: "AWS SM", owner: "Engineering", quantumVulnerable: false, pqReady: true, notes: "Good hygiene; audit orphaned keys." },
];

export const initialQuantumBreakdown: QuantumBreakdown = {
  cryptoAgility: 42,
  hndlExposure: 38,
  dataLongevity: 35,
  vendorPqPosture: 28,
  keyManagement: 48,
  migrationProgress: 22,
};

export function scoreFromBreakdown(b: QuantumBreakdown): number {
  const values = Object.values(b);
  return Math.round(values.reduce((a, c) => a + c, 0) / values.length);
}
