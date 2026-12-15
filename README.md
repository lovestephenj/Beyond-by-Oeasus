# Beyond-by-Oeasus

Autonomous cybersecurity OS prototype for SMBs — investor-ready product demo with a full branded marketing landing (dark/light themes, Schedule demo) and a fully interactive console.

Beyond simulates a digital security workforce that monitors **current/emerging attack vectors**, runs **multi-perspective exposure scans**, executes **autonomous TDIR**, and delivers **CBOM** plus **quantum readiness** reports.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Investor demo walkthrough (~3–4 minutes)

1. **Landing (`/`)** — Full marketing entry; toggle dark/light, **Schedule demo**, or **Enter live demo**.
2. **Demo gate (`/demo`)** — Unlock the Northstar Commerce simulation.
3. **Command center** — Review org risk, imminent vectors, quantum score, agent feed.
4. **Scans** — Run a full exposure scan (human / agentic / pen-test). Generate the **vulnerability remediation report**.
5. **Quantum** — Generate **CBOM**, run **quantum readiness assessment** (score + remediation report).
6. **Vectors** — Browse the living catalog; click **Ingest discovery** for a newly discovered vector.
7. **TDIR** — Open the war room; execute prevent / defend / minimize actions (or run all).
8. **Risk / Identity / Compliance / Reports** — Confirm shared state updated; export Markdown/JSON deliverables.

Tip: use **Auto-play** in the console header to choreograph the path automatically.

## Modules

| Route | Capability |
|-------|------------|
| `/` | Full marketing landing (theme switch + schedule demo) |
| `/demo` | Demo unlock |
| `/console` | Command center |
| `/console/vectors` | Attack Vector Intelligence |
| `/console/scans` | Exposure scans + remediations |
| `/console/tdir` | TDIR war room |
| `/console/agents` | Agent workforce |
| `/console/risk` | Continuous estate risk |
| `/console/identity` | Identity & human risk |
| `/console/quantum` | CBOM + quantum readiness |
| `/console/compliance` | Controls & hygiene |
| `/console/reports` | Deliverable report center |

## Architecture notes

- **Stack:** Next.js 16 (App Router), TypeScript, Tailwind CSS 4, Zustand
- **Simulation engine:** shared client store drives scoring, discovery, scans, incidents, and cross-module updates
- **Boundary:** high-fidelity product prototype with simulated estate/telemetry — not live SIEM/EDR connectors or real exploit payloads

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run start` — serve production build
- `npm run lint` — ESLint
