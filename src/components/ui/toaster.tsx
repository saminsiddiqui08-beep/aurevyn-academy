"use client";

import { X } from "lucide-react";
import { useUi } from "@/stores/ui";

export function Toaster() {
  const toasts = useUi((s) => s.toasts);
  const dismiss = useUi((s) => s.dismiss);
  return (
    <div
      aria-live="polite"
      role="status"
      className="pointer-events-none fixed inset-x-0 bottom-[calc(1rem+var(--safe-bottom))] z-[80] flex flex-col items-center gap-2 px-4 md:inset-x-auto md:top-[calc(1rem+var(--safe-top))] md:right-4 md:bottom-auto md:items-end"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="toast pointer-events-auto flex max-w-sm items-center gap-3 rounded-2xl bg-ink px-4 py-3 text-sm text-chalk shadow-[0_18px_40px_-18px_rgb(15_27_45/0.6)]"
        >
          <span
            aria-hidden
            className={`size-2 shrink-0 rounded-full ${toast.tone === "danger" ? "bg-[#f09a8a]" : toast.tone === "info" ? "bg-[#8ea2ff]" : "bg-[#4fc2b7]"}`}
          />
          <p className="flex-1">{toast.text}</p>
          <button
            type="button"
            onClick={() => dismiss(toast.id)}
            className="inline-flex size-8 items-center justify-center rounded-full hover:bg-chalk/10"
          >
            <X aria-hidden className="size-4" />
            <span className="sr-only">Dismiss</span>
          </button>
        </div>
      ))}
    </div>
  );
}
