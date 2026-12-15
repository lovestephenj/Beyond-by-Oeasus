"use client";

import { Button } from "@/components/ui/Button";
import type { ReportDoc } from "@/lib/types";
import { cbomToJson, reportToMarkdown } from "@/lib/reports";
import { downloadText } from "@/lib/utils";
import { usePlatformStore } from "@/lib/store";

export function ReportView({ report }: { report: ReportDoc }) {
  const cryptoAssets = usePlatformStore((s) => s.cryptoAssets);

  return (
    <div className="panel-strong p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="font-display text-2xl font-semibold">{report.title}</div>
          <div className="mt-1 text-xs text-muted">Generated {new Date(report.generatedAt).toLocaleString()}</div>
          {report.score !== undefined ? (
            <div className="mt-2 text-sm text-signal">Score: {report.score}/100</div>
          ) : null}
        </div>
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="secondary"
            onClick={() => downloadText(`${report.id}.md`, reportToMarkdown(report), "text/markdown")}
          >
            Export Markdown
          </Button>
          {report.type === "cbom" ? (
            <Button
              size="sm"
              variant="secondary"
              onClick={() => downloadText(`${report.id}.json`, cbomToJson(cryptoAssets), "application/json")}
            >
              Export CBOM JSON
            </Button>
          ) : null}
        </div>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-muted">{report.summary}</p>
      <div className="mt-6 space-y-6">
        {report.sections.map((section) => (
          <section key={section.heading}>
            <h3 className="font-display text-lg font-semibold">{section.heading}</h3>
            <p className="mt-2 text-sm text-muted">{section.body}</p>
            {section.bullets?.length ? (
              <ul className="mt-3 space-y-1.5 text-sm text-text">
                {section.bullets.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-signal" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
      </div>
    </div>
  );
}
