"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";

export function Accordion({
  items,
  className = "",
}: {
  items: { q: string; a: string }[];
  className?: string;
}) {
  const [open, setOpen] = useState<number | null>(0);
  const id = useId();
  return (
    <div className={`divide-y divide-line border-y border-line ${className}`}>
      {items.map((item, index) => {
        const expanded = open === index;
        return (
          <div key={item.q}>
            <h3>
              <button
                type="button"
                id={`${id}-q${index}`}
                aria-expanded={expanded}
                aria-controls={`${id}-a${index}`}
                onClick={() => setOpen(expanded ? null : index)}
                className="flex min-h-14 w-full items-center gap-4 py-4 text-left text-[1.06rem] font-medium"
              >
                <span className="eyebrow w-7 shrink-0 text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="flex-1">{item.q}</span>
                <Plus
                  aria-hidden
                  className={`size-5 shrink-0 transition-transform duration-300 ${expanded ? "rotate-45" : ""}`}
                />
              </button>
            </h3>
            <div
              id={`${id}-a${index}`}
              role="region"
              aria-labelledby={`${id}-q${index}`}
              className={`grid transition-[grid-template-rows] duration-[420ms] ease-[var(--ease-out)] ${expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="min-h-0 overflow-hidden" inert={!expanded}>
                <p className="max-w-2xl pb-6 pl-11 text-muted">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
