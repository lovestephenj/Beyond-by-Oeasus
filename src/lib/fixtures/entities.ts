import type { Entity } from "@/lib/types";

export const entities: Entity[] = [
  { id: "u-ceo", name: "Maya Chen", type: "user", risk: 72, department: "Executive", details: "High-value BEC/deepfake target; finance approval authority." },
  { id: "u-cfo", name: "Jordan Hale", type: "user", risk: 81, department: "Finance", details: "Wire approval rights; recent spoofed voice callback attempt." },
  { id: "u-hr", name: "Priya Nair", type: "user", risk: 54, department: "People", details: "Recruiting inbox exposed to fake-candidate lures." },
  { id: "u-it", name: "Sam Ortiz", type: "user", risk: 48, department: "IT", details: "Privileged admin; MFA fatigue events last 7 days." },
  { id: "u-sales", name: "Alex Kim", type: "user", risk: 39, department: "Revenue", details: "Heavy SaaS OAuth consent activity." },
  { id: "d-lap-12", name: "LAP-FIN-12", type: "device", risk: 63, department: "Finance", details: "Endpoint with unsigned PowerShell activity after phishing click." },
  { id: "d-lap-04", name: "LAP-EXE-04", type: "device", risk: 44, department: "Executive", details: "Mobile MDM gap; session tokens synced to browser." },
  { id: "d-srv-edge", name: "EDGE-VPN-01", type: "device", risk: 77, details: "Internet-facing VPN appliance; n-day patch lag 36h." },
  { id: "n-corp", name: "Corp LAN", type: "network", risk: 58, details: "Flat finance VLAN adjacency enables rapid lateral movement." },
  { id: "n-guest", name: "Guest Wi-Fi bridge", type: "network", risk: 41, details: "Misconfigured ACL allows limited internal DNS queries." },
  { id: "c-m365", name: "Microsoft 365 Tenant", type: "cloud", risk: 69, details: "OAuth apps with broad Mail.ReadWrite; no continuous access eval." },
  { id: "c-aws", name: "AWS Production", type: "cloud", risk: 55, details: "S3 bucket with customer invoices; SSE-S3 only." },
  { id: "c-okta", name: "Okta Workforce", type: "cloud", risk: 61, details: "Push MFA; fatigue patterns on admin accounts." },
  { id: "v-pay", name: "APEXX Payments", type: "vendor", risk: 86, details: "Payment processor with elevated API access to billing." },
  { id: "v-web", name: "Optimyze Experiments", type: "vendor", risk: 74, details: "Marketing web tool injected on checkout origin." },
  { id: "v-logistics", name: "CevaTrack Logistics", type: "vendor", risk: 52, details: "Shipment API with shared service account." },
  { id: "v-msp", name: "Northwind MSP", type: "vendor", risk: 67, details: "RMM access to endpoints; incomplete session logging." },
  { id: "a-slack", name: "Slack Workspace", type: "app", risk: 46, details: "External guest channels; webhook secrets in history." },
  { id: "a-hris", name: "Lattice HRIS", type: "app", risk: 43, details: "SSO with lingering SCIM tokens." },
  { id: "a-github", name: "GitHub Org", type: "app", risk: 50, details: "Fine-grained PATs; Actions secrets with long TTL." },
];
