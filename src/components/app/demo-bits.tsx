"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { repos } from "@/data/repos";
import { useUi } from "@/stores/ui";
import { ConfirmDialog } from "./drawer";

export function DemoBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full bg-marigold px-2.5 py-1 text-xs font-semibold text-ink ${className}`}
      data-testid="demo-badge"
    >
      <span aria-hidden className="size-1.5 rounded-full bg-ink" /> Demo mode
    </span>
  );
}

export function ResetDemoButton({
  className = "app-btn app-btn-quiet",
  label = "Reset demo data",
}: {
  className?: string;
  label?: string;
}) {
  const [open, setOpen] = useState(false);
  const toast = useUi((s) => s.toast);
  return (
    <>
      <button
        type="button"
        className={className}
        onClick={() => setOpen(true)}
        data-testid="reset-demo"
      >
        <RotateCcw aria-hidden className="size-4" /> {label}
      </button>
      <ConfirmDialog
        open={open}
        title="Reset the demo data?"
        text="Every change made in this browser goes back to the original sample data. Applications you made here will be removed."
        confirmLabel="Reset data"
        onCancel={() => setOpen(false)}
        onConfirm={async () => {
          setOpen(false);
          await repos().db.reset();
          toast("Demo data reset to the original sample");
        }}
      />
    </>
  );
}
