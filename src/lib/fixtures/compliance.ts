import type { ComplianceControl } from "@/lib/types";

export const complianceControls: ComplianceControl[] = [
  { id: "cc-01", framework: "CIS IG1", name: "Inventory of enterprise assets", status: "partial", evidence: "Beyond estate graph covers devices/cloud/vendors; IoT incomplete.", hygiene: "Complete meeting-room device inventory this sprint." },
  { id: "cc-02", framework: "CIS IG1", name: "Account management / MFA", status: "fail", evidence: "Admin push MFA still enabled; device-code abuse observed.", hygiene: "Enforce FIDO2 for privileged roles." },
  { id: "cc-03", framework: "CIS IG1", name: "Secure configuration of enterprise assets", status: "partial", evidence: "Edge TLS legacy ciphers; S3 public list.", hygiene: "Close critical misconfigs from latest exposure scan." },
  { id: "cc-04", framework: "SOC 2 CC6", name: "Logical access controls", status: "partial", evidence: "OAuth user consent still allowed.", hygiene: "Admin-consent only for enterprise apps." },
  { id: "cc-05", framework: "SOC 2 CC7", name: "System monitoring", status: "pass", evidence: "Agent feed + TDIR timeline active in Beyond.", hygiene: "Keep auto-response supervised for financial actions." },
  { id: "cc-06", framework: "NIST CSF", name: "Supply chain risk", status: "fail", evidence: "APEXX and Optimyze elevated; MSP standing access.", hygiene: "JIT vendor access + integrity monitoring for scripts." },
  { id: "cc-07", framework: "NIST CSF", name: "Recovery planning", status: "fail", evidence: "Backups not immutable.", hygiene: "Enable object lock and test restore." },
  { id: "cc-08", framework: "FTC Safeguards", name: "Encryption of customer information", status: "partial", evidence: "AES at rest; classical enveloping keys; HNDL risk.", hygiene: "Prioritize PQ-ready wrap for long-lived archives." },
  { id: "cc-09", framework: "ISO 27001", name: "Vendor security reviews", status: "partial", evidence: "PQ questionnaire outstanding for payment vendor.", hygiene: "Require PQ attestation in renewals." },
  { id: "cc-10", framework: "SMB Hygiene", name: "Helpdesk identity verification", status: "fail", evidence: "Spoofable reset path for executives.", hygiene: "Dual-channel verification SOP." },
];
