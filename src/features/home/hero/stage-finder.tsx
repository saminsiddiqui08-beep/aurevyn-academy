"use client";

import Link from "next/link";
import { useId, useRef, useState, useCallback } from "react";
import { ArrowRight, CalendarSearch, X } from "lucide-react";
import { gradeForDateOfBirth } from "@/domain/stages";
import { useFocusTrap } from "@/components/ui/use-focus-trap";
import { t } from "@/i18n/en";

function FinderForm({ idPrefix }: { idPrefix: string }) {
  const [dob, setDob] = useState("");
  const match = dob ? gradeForDateOfBirth(dob) : null;
  const s = t.stageFinder;
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-6">
      <div className="flex flex-col gap-1.5 lg:w-60">
        <label htmlFor={`${idPrefix}-dob`} className="eyebrow text-chalk/75">
          {s.label}
        </label>
        <input
          id={`${idPrefix}-dob`}
          type="date"
          min="2008-01-01"
          max="2026-12-31"
          value={dob}
          onChange={(e) => setDob(e.target.value)}
          aria-describedby={`${idPrefix}-result`}
          className="finder-input min-h-12 w-full rounded-xl border border-chalk/30 bg-chalk/10 px-3 text-chalk [color-scheme:dark] focus-visible:border-chalk focus-visible:outline-none"
          data-testid="stage-finder-dob"
        />
      </div>
      <div
        id={`${idPrefix}-result`}
        aria-live="polite"
        className="min-h-[3.25rem] flex-1"
        data-testid="stage-finder-result"
      >
        {!match && <p className="text-sm text-chalk/75">{dob ? s.empty : s.help}</p>}
        {match?.kind === "grade" && (
          <div>
            <p className="display text-[1.9rem] leading-none">
              {s.result(match.grade.label, match.stage.name)}
            </p>
            <p className="eyebrow mt-1.5 text-chalk/75">
              {s.age(match.age)} · {match.stage.ages}
            </p>
          </div>
        )}
        {match?.kind === "too-young" && (
          <p className="text-[0.95rem] text-chalk/90">{s.tooYoung(match.eligibleYear)}</p>
        )}
        {match?.kind === "too-old" && <p className="text-[0.95rem] text-chalk/90">{s.tooOld}</p>}
      </div>
      {match?.kind === "grade" && (
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <Link href={`/learning/${match.stage.id}`} className="btn btn-secondary text-chalk">
            <span className="btn-label">{s.seeStage}</span>
          </Link>
          <Link
            href={`/admissions?grade=${match.grade.id}#enquire`}
            className="btn btn-primary btn-light bg-chalk text-ink"
            data-testid="stage-finder-enquire"
          >
            <span className="btn-label">{s.enquire}</span>
            <ArrowRight aria-hidden className="btn-arrow size-4" />
          </Link>
        </div>
      )}
    </div>
  );
}

export function StageFinder() {
  const id = useId();
  const [open, setOpen] = useState(false);
  const sheetRef = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useFocusTrap(sheetRef, open, close);
  const s = t.stageFinder;

  return (
    <div className="hero-finder relative z-10 mb-4">
      <div className="finder-bar hidden rounded-[22px] border border-chalk/20 bg-ink/35 p-5 shadow-[0_30px_80px_-40px_rgb(0_0_0/0.7)] backdrop-blur-xl backdrop-saturate-150 md:block lg:px-7">
        <div className="flex items-center gap-6">
          <h2 className="display hidden w-44 shrink-0 text-[1.65rem] leading-none xl:block">
            {s.title}
          </h2>
          <div className="min-w-0 flex-1">
            <h2 className="display mb-3 text-[1.5rem] leading-none xl:hidden">{s.title}</h2>
            <FinderForm idPrefix={`${id}-bar`} />
          </div>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex min-h-12 w-full items-center justify-between gap-3 rounded-2xl border border-chalk/25 bg-ink/35 px-4 text-left backdrop-blur-xl md:hidden"
        aria-haspopup="dialog"
        data-testid="stage-finder-open"
      >
        <span className="flex items-center gap-3">
          <CalendarSearch aria-hidden className="size-5 text-[#f0b252]" />
          <span className="font-medium">{s.open}</span>
        </span>
        <ArrowRight aria-hidden className="size-4" />
      </button>
      {open && (
        <div className="fixed inset-0 z-[70] md:hidden" role="presentation">
          <button
            type="button"
            aria-label={s.close}
            className="sheet-backdrop absolute inset-0 bg-ink/55"
            onClick={close}
            tabIndex={-1}
          />
          <div
            ref={sheetRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`${id}-sheet-title`}
            className="bottom-sheet absolute inset-x-0 bottom-0 rounded-t-[28px] border-t border-chalk/15 bg-[#0c1626] px-5 pt-3 pb-[calc(1.5rem+var(--safe-bottom))] text-chalk"
          >
            <div aria-hidden className="mx-auto mb-4 h-1 w-10 rounded-full bg-chalk/25" />
            <div className="mb-4 flex items-center justify-between">
              <h2 id={`${id}-sheet-title`} className="display text-[1.9rem] leading-none">
                {s.title}
              </h2>
              <button
                type="button"
                onClick={close}
                className="inline-flex size-11 items-center justify-center rounded-full border border-chalk/20"
              >
                <X aria-hidden className="size-4" />
                <span className="sr-only">{s.close}</span>
              </button>
            </div>
            <FinderForm idPrefix={`${id}-sheet`} />
          </div>
        </div>
      )}
    </div>
  );
}
