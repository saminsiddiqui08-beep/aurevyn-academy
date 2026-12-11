"use client";

import { Download } from "lucide-react";
import { PageTitle } from "./admin-shell";
import { Card } from "@/components/app/bits";
import { ResetDemoButton } from "@/components/app/demo-bits";
import { repos } from "@/data/repos";

export function SettingsAdmin() {
  async function exportJson() {
    const data = await repos().db.exportAll();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `aurevyn-demo-data-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return (
    <>
      <PageTitle title="Settings" />
      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="About this demo">
          <p className="text-sm">
            AUREVYN Academy is a concept school designed by DeltaX Technologies. The people, places,
            records and photographs are illustrative.
          </p>
          <p className="mt-3 text-sm text-muted">
            There&apos;s no server. Every record lives in IndexedDB in this browser, and open tabs
            keep each other in sync.
          </p>
        </Card>
        <Card title="Your data">
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              className="app-btn app-btn-quiet"
              onClick={exportJson}
              data-testid="export-json"
            >
              <Download aria-hidden className="size-4" /> Export as JSON
            </button>
            <ResetDemoButton className="app-btn app-btn-danger" />
          </div>
          <p className="mt-3 text-sm text-muted">
            Resetting brings back the original sample data and removes anything created here.
          </p>
        </Card>
      </div>
    </>
  );
}
