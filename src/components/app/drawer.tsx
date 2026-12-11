"use client";

import { useRef } from "react";
import { X } from "lucide-react";
import { useFocusTrap } from "@/components/ui/use-focus-trap";

export function Drawer({
  open,
  title,
  onClose,
  children,
  footer,
  wide = false,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  footer?: React.ReactNode;
  wide?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useFocusTrap(ref, open, onClose);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[80]" role="presentation">
      <div aria-hidden className="app-fade absolute inset-0 bg-ink/45" onClick={onClose} />
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`app-drawer absolute inset-y-0 right-0 flex w-full flex-col bg-chalk text-ink shadow-[-24px_0_60px_-30px_rgb(15_27_45/0.5)] ${wide ? "max-w-2xl" : "max-w-lg"}`}
      >
        <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4 pt-[calc(1rem+var(--safe-top))]">
          <h2 className="text-lg font-semibold">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex size-10 items-center justify-center rounded-full hover:bg-ink/5"
            data-autofocus
          >
            <X aria-hidden className="size-5" />
            <span className="sr-only">Close</span>
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-5">{children}</div>
        {footer && (
          <div className="flex flex-wrap justify-end gap-2 border-t border-line px-5 py-4 pb-[calc(1rem+var(--safe-bottom))]">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

export function ConfirmDialog({
  open,
  title,
  text,
  confirmLabel = "Delete",
  onConfirm,
  onCancel,
  danger = true,
}: {
  open: boolean;
  title: string;
  text: string;
  confirmLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
  danger?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useFocusTrap(ref, open, onCancel);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[90] grid place-items-center p-4" role="presentation">
      <div aria-hidden className="app-fade absolute inset-0 bg-ink/45" onClick={onCancel} />
      <div
        ref={ref}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        aria-describedby="confirm-text"
        className="app-pop relative w-full max-w-sm rounded-2xl bg-chalk p-6 text-ink shadow-2xl"
      >
        <h2 id="confirm-title" className="text-lg font-semibold">
          {title}
        </h2>
        <p id="confirm-text" className="mt-2 text-sm text-[#4c566b]">
          {text}
        </p>
        <div className="mt-6 flex justify-end gap-2">
          <button type="button" className="app-btn app-btn-quiet" onClick={onCancel} data-autofocus>
            Cancel
          </button>
          <button
            type="button"
            className={`app-btn ${danger ? "app-btn-danger" : "app-btn-primary"}`}
            onClick={onConfirm}
            data-testid="confirm-action"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
