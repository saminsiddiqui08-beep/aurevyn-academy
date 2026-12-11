"use client";

import { Check } from "lucide-react";

export function Field({
  id,
  label,
  help,
  error,
  valid,
  optional,
  children,
  className = "",
}: {
  id: string;
  label: string;
  help?: string;
  error?: string;
  valid?: boolean;
  optional?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`field ${className}`}>
      <label htmlFor={id} className="mb-2 flex items-center gap-2 text-[0.95rem] font-medium">
        {label}
        {optional && <span className="text-sm font-normal text-muted">(optional)</span>}
        <span
          aria-hidden
          className={`field-tick ml-auto inline-flex size-5 items-center justify-center rounded-full bg-teal text-surface ${valid && !error ? "is-valid" : ""}`}
        >
          <Check className="size-3" strokeWidth={3} />
        </span>
      </label>
      {children}
      {help && !error && (
        <p id={`${id}-help`} className="mt-1.5 text-sm text-muted">
          {help}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="field-error mt-1.5 text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

export function describedBy(id: string, error?: string, help?: string) {
  if (error) return `${id}-error`;
  if (help) return `${id}-help`;
  return undefined;
}

export function ErrorSummary({
  errors,
  title = "Please check these fields",
}: {
  errors: { id: string; message: string }[];
  title?: string;
}) {
  if (!errors.length) return null;
  return (
    <div
      role="alert"
      tabIndex={-1}
      data-error-summary
      className="field-error rounded-2xl border border-danger/40 bg-danger/5 p-5"
    >
      <p className="font-medium text-danger">{title}</p>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
        {errors.map((error) => (
          <li key={error.id}>
            <a
              href={`#${error.id}`}
              className="text-link"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(error.id)?.focus();
              }}
            >
              {error.message}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function flattenErrors(
  errors: Record<string, unknown>,
  prefix = "",
): { path: string; message: string }[] {
  const out: { path: string; message: string }[] = [];
  for (const [key, value] of Object.entries(errors)) {
    if (!value || typeof value !== "object") continue;
    const path = prefix ? `${prefix}.${key}` : key;
    const message = (value as { message?: unknown }).message;
    if (typeof message === "string") out.push({ path, message });
    else out.push(...flattenErrors(value as Record<string, unknown>, path));
  }
  return out;
}
