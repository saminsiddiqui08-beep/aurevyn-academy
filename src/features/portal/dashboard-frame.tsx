"use client";

import { useEffect, useState } from "react";
import type { LucideIcon } from "lucide-react";

export type Section = { id: string; label: string; icon: LucideIcon };

export function DashboardFrame({
  eyebrow,
  title,
  intro,
  sections,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: React.ReactNode;
  sections: Section[];
  children: React.ReactNode;
}) {
  const [active, setActive] = useState(sections[0]?.id ?? "");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [sections]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:grid lg:grid-cols-[12rem_1fr] lg:gap-10 lg:py-10">
      <nav aria-label="Dashboard sections" className="hidden lg:block">
        <ul className="sticky top-24 space-y-1">
          {sections.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-current={active === s.id ? "location" : undefined}
                className={`flex min-h-10 items-center gap-2.5 rounded-xl px-3 text-sm transition-colors ${active === s.id ? "bg-ink text-chalk" : "hover:bg-ink/5"}`}
              >
                <s.icon aria-hidden className="size-4" /> {s.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="min-w-0">
        <p className="text-sm font-medium tracking-[0.14em] text-teal-text uppercase">{eyebrow}</p>
        <h1 className="mt-2 font-display text-[clamp(2.2rem,5vw,3.4rem)] leading-none">{title}</h1>
        {intro && <div className="mt-3 text-muted">{intro}</div>}
        <div className="mt-8 space-y-6">{children}</div>
      </div>
      <nav
        aria-label="Dashboard sections"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-chalk/95 pb-[var(--safe-bottom)] backdrop-blur lg:hidden"
        data-testid="bottom-tabs"
      >
        <ul
          className="grid"
          style={{ gridTemplateColumns: `repeat(${sections.length}, minmax(0, 1fr))` }}
        >
          {sections.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-current={active === s.id ? "location" : undefined}
                className={`flex min-h-14 flex-col items-center justify-center gap-1 text-[0.7rem] font-medium ${active === s.id ? "text-[var(--academic-blue)]" : "text-muted"}`}
              >
                <s.icon aria-hidden className="size-5" />
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
