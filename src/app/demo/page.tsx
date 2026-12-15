import { Suspense } from "react";
import { DemoGate } from "@/components/demo/DemoGate";

export default function DemoPage() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center bg-bg text-muted">Loading…</div>}>
      <DemoGate />
    </Suspense>
  );
}
