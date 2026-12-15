"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { ReportView } from "@/components/reports/ReportView";
import { Button } from "@/components/ui/Button";
import { usePlatformStore } from "@/lib/store";

function ReportsInner() {
  const reports = usePlatformStore((s) => s.reports);
  const generateVulnReport = usePlatformStore((s) => s.generateVulnReport);
  const generateCbomReport = usePlatformStore((s) => s.generateCbomReport);
  const runQuantumAssessment = usePlatformStore((s) => s.runQuantumAssessment);
  const params = useSearchParams();
  const focus = params.get("focus");

  const ordered = useMemo(() => {
    if (!focus) return reports;
    return [...reports].sort((a, b) => (a.id === focus ? -1 : b.id === focus ? 1 : 0));
  }, [reports, focus]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-semibold">Report center</h1>
          <p className="mt-1 text-sm text-muted">
            Deliverable reports: vulnerability remediation, CBOM, and quantum readiness.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button size="sm" variant="secondary" onClick={() => generateVulnReport()}>
            Vuln report
          </Button>
          <Button size="sm" variant="secondary" onClick={() => generateCbomReport()}>
            CBOM
          </Button>
          <Button size="sm" variant="secondary" onClick={() => runQuantumAssessment()}>
            Quantum report
          </Button>
        </div>
      </div>

      {!ordered.length ? (
        <div className="panel p-8 text-center text-sm text-muted">
          No reports yet. Run an exposure scan, generate a CBOM, or complete a quantum readiness assessment.
        </div>
      ) : (
        <div className="space-y-6">
          {ordered.map((report) => (
            <ReportView key={report.id} report={report} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ReportsPage() {
  return (
    <Suspense fallback={<div className="text-muted">Loading reports…</div>}>
      <ReportsInner />
    </Suspense>
  );
}
