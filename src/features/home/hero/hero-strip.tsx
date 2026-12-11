"use client";

import { useEffect, useState } from "react";
import { ModeSwitch } from "@/components/layout/mode-switch";
import { formatClock } from "@/domain/dates";
import { useMode } from "@/stores/mode";
import { t } from "@/i18n/en";

export function HeroStrip() {
  const [clock, setClock] = useState<string | null>(null);
  const mode = useMode((s) => s.mode);

  useEffect(() => {
    const tick = () => setClock(formatClock(new Date()));
    tick();
    const id = window.setInterval(tick, 15_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="hero-strip relative z-10 flex items-center gap-4 border-t border-chalk/20 pt-3 font-mono text-[0.7rem] tracking-[0.12em] text-chalk/80 uppercase">
      <p className="tabular whitespace-nowrap" data-testid="dhaka-clock">
        {t.hero.clock} <span className="text-chalk">{clock ?? "--:--"}</span>
        <span className="hidden sm:inline"> · {t.mode[mode]}</span>
      </p>
      <a
        href="#philosophy"
        className="mx-auto hidden items-center gap-3 rounded-md sm:flex"
        aria-label="Scroll to the next section"
      >
        <span>{t.hero.scroll}</span>
        <svg
          width="64"
          height="14"
          viewBox="0 0 64 14"
          fill="none"
          aria-hidden
          className="scroll-cue"
        >
          <path d="M1 7 C12 1 20 13 32 7 S52 1 63 7" stroke="currentColor" strokeWidth="1" />
        </svg>
      </a>
      <ModeSwitch className="ml-auto text-chalk" compact="phone" />
    </div>
  );
}
