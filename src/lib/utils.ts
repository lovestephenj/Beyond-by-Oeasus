import { clsx } from "clsx";
import type { Severity, VectorCategory } from "@/lib/types";

export function cn(...inputs: Array<string | false | null | undefined>) {
  return clsx(inputs);
}

export function clamp(n: number, min = 0, max = 100) {
  return Math.max(min, Math.min(max, n));
}

export function severityColor(severity: Severity) {
  switch (severity) {
    case "critical":
      return "text-danger bg-danger/15 border-danger/40";
    case "high":
      return "text-amber bg-amber/15 border-amber/40";
    case "medium":
      return "text-signal bg-signal/10 border-signal/30";
    case "low":
      return "text-muted bg-white/5 border-white/10";
    default:
      return "text-muted bg-white/5 border-white/10";
  }
}

export function scoreTone(score: number) {
  if (score >= 75) return "text-danger";
  if (score >= 55) return "text-amber";
  if (score >= 35) return "text-signal";
  return "text-ok";
}

export const categoryLabels: Record<VectorCategory, string> = {
  ai_offense: "AI-augmented offense",
  social_engineering: "Social engineering",
  identity: "Identity & credentials",
  supply_chain: "Supply chain",
  vuln_exploitation: "Vuln exploitation",
  cloud_saas: "Cloud & SaaS",
  email_collab: "Email & collaboration",
  ransomware_extortion: "Ransomware & extortion",
  lateral_movement: "Lateral movement",
  insider: "Insider & privilege",
  exfiltration: "Exfiltration",
  quantum_crypto: "Quantum & crypto",
};

export function downloadText(filename: string, content: string, mime = "text/plain") {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function nowLabel(clockMs: number) {
  const d = new Date(clockMs);
  return d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
}

let idSeq = 0;
/** Monotonic unique ids — Date.now() alone collides when many events fire in one ms. */
export function uniqueId(prefix: string) {
  idSeq += 1;
  return `${prefix}-${Date.now()}-${idSeq}`;
}
