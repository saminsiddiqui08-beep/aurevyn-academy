"use client";

import { useEffect } from "react";
import { Moon, Sun } from "lucide-react";
import { useMode } from "@/stores/mode";
import { t } from "@/i18n/en";

export function ModeSwitch({
  className = "",
  compact = false,
}: {
  className?: string;
  compact?: boolean | "phone";
}) {
  const mode = useMode((s) => s.mode);
  const setMode = useMode((s) => s.setMode);
  const hydrate = useMode((s) => s.hydrate);
  useEffect(() => hydrate(), [hydrate]);

  return (
    <div
      role="radiogroup"
      aria-label={t.mode.label}
      className={`mode-switch relative inline-flex items-center rounded-full border border-current/25 p-0.5 text-[0.72rem] ${className}`}
      data-mode-switch
    >
      <span
        aria-hidden
        className="mode-switch-thumb absolute top-0.5 bottom-0.5 left-0.5 w-[calc(50%-2px)] rounded-full bg-current/15 transition-transform duration-500 ease-[var(--ease-out)]"
        style={{ transform: mode === "evening" ? "translateX(100%)" : "none" }}
      />
      {(["morning", "evening"] as const).map((value) => (
        <button
          key={value}
          type="button"
          role="radio"
          aria-checked={mode === value}
          onClick={() => setMode(value)}
          className="relative z-10 inline-flex min-h-9 min-w-9 items-center justify-center gap-1.5 rounded-full px-2.5 font-mono tracking-[0.08em] uppercase"
        >
          {value === "morning" ? (
            <Sun aria-hidden className="size-3.5" />
          ) : (
            <Moon aria-hidden className="size-3.5" />
          )}
          <span
            className={
              compact === true ? "sr-only" : compact === "phone" ? "sr-only sm:not-sr-only" : ""
            }
          >
            {t.mode[value]}
          </span>
        </button>
      ))}
    </div>
  );
}
