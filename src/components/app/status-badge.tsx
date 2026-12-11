"use client";

import { useEffect, useRef, useState } from "react";
import { STATUS_LABELS, type ApplicationStatus } from "@/domain/status";

export function StatusBadge({
  status,
  size = "md",
}: {
  status: ApplicationStatus;
  size?: "sm" | "md";
}) {
  const previous = useRef(status);
  const [pulse, setPulse] = useState(false);
  useEffect(() => {
    if (previous.current !== status) {
      previous.current = status;
      setPulse(true);
      const id = window.setTimeout(() => setPulse(false), 900);
      return () => window.clearTimeout(id);
    }
  }, [status]);
  return (
    <span
      data-status={status}
      data-testid="status-badge"
      className={`status-badge inline-flex items-center gap-1.5 rounded-full font-medium whitespace-nowrap ${size === "sm" ? "px-2.5 py-1 text-xs" : "px-3 py-1.5 text-sm"} ${pulse ? "is-pulsing" : ""}`}
      style={{ ["--status" as string]: `var(--status-${status})` }}
    >
      <span aria-hidden className="size-1.5 rounded-full bg-[var(--status)]" />
      {STATUS_LABELS[status]}
    </span>
  );
}
