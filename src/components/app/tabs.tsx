"use client";

import { useLayoutEffect, useRef, useState } from "react";

export function Tabs<T extends string>({
  value,
  options,
  onChange,
  label,
}: {
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
  label: string;
}) {
  const listRef = useRef<HTMLDivElement>(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });
  useLayoutEffect(() => {
    const el = listRef.current?.querySelector<HTMLElement>(`[data-value="${value}"]`);
    if (el) setIndicator({ left: el.offsetLeft, width: el.offsetWidth });
  }, [value, options.length]);
  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label={label}
      className="relative inline-flex max-w-full overflow-x-auto rounded-full border border-line bg-white/60 p-1"
      onKeyDown={(e) => {
        const index = options.findIndex((o) => o.value === value);
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          const next =
            options[(index + (e.key === "ArrowRight" ? 1 : options.length - 1)) % options.length]!;
          onChange(next.value);
          listRef.current?.querySelector<HTMLElement>(`[data-value="${next.value}"]`)?.focus();
        }
      }}
    >
      <span
        aria-hidden
        className="absolute top-1 bottom-1 rounded-full bg-ink transition-[left,width] duration-200 ease-[var(--ease-out)]"
        style={{ left: indicator.left, width: indicator.width }}
      />
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          role="tab"
          data-value={option.value}
          aria-selected={value === option.value}
          tabIndex={value === option.value ? 0 : -1}
          onClick={() => onChange(option.value)}
          className={`relative z-10 min-h-10 rounded-full px-4 text-sm font-medium whitespace-nowrap transition-colors duration-200 ${value === option.value ? "text-chalk" : "text-ink"}`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
