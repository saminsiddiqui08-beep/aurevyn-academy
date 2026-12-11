"use client";

import Link from "next/link";
import { Eyebrow } from "@/components/ui/eyebrow";
import { StatusBadge } from "@/components/app/status-badge";
import { useData } from "@/data/use-data";
import { formatDate, formatTime } from "@/domain/dates";
import { STATUS_LABELS, STATUS_NEXT_STEP } from "@/domain/status";
import { gradeById, stageForGrade } from "@/domain/stages";
import { normaliseReference } from "@/domain/reference";
import { t } from "@/i18n/en";

export function ApplicationStatusView({ reference }: { reference: string }) {
  const s = t.pages.status;
  const ref = normaliseReference(reference);
  const { data: app, loading } = useData(
    (r) => r.applications.findByReference(ref),
    ["applications"],
    [ref],
  );
  const first = app
    ? ((app.form.student.preferredName || app.form.student.fullName || "").split(" ")[0] ?? "")
    : "";
  const grade = app ? gradeById(app.form.student.gradeId ?? "") : undefined;

  return (
    <section
      data-section-tone="chalk"
      className="relative isolate bg-surface pt-[calc(var(--header-h)+var(--safe-top)+3rem)] pb-28"
      aria-live="polite"
    >
      <div className="wrap max-w-4xl">
        <Eyebrow tone="teal">{`${s.eyebrow} · ${ref}`}</Eyebrow>
        {loading ? (
          <p className="mt-8 text-muted">{t.common.loading}</p>
        ) : !app ? (
          <div className="mt-6">
            <h1 className="display text-display-md">{s.notFound}</h1>
            <Link href="/admissions/status" className="btn btn-secondary mt-6">
              <span className="btn-label">{s.title}</span>
            </Link>
          </div>
        ) : (
          <>
            <h1 className="display mt-5 text-display-lg" data-testid="status-title">
              {s.pageTitle(first)}
            </h1>
            <p className="mt-3 font-mono text-sm text-muted">
              {grade?.label} · {stageForGrade(grade?.id ?? "")?.name} ·{" "}
              {app.form.student.academicYear}
            </p>
            <div className="mt-10 grid gap-6 md:grid-cols-[1.1fr_1fr]">
              <div className="rounded-[24px] border border-line bg-raised p-6 sm:p-8">
                <p className="eyebrow text-muted">{s.current}</p>
                <div className="mt-4" data-testid="current-status" data-status={app.status}>
                  <StatusBadge status={app.status} />
                </div>
                <h2 className="mt-6 font-medium">{s.next}</h2>
                <p className="mt-2 text-muted" data-testid="status-next">
                  {STATUS_NEXT_STEP[app.status]}
                </p>
                <p className="mt-6 text-xs text-muted">{s.live}</p>
              </div>
              <div className="rounded-[24px] border border-line bg-raised p-6 sm:p-8">
                <h2 className="eyebrow text-muted">{s.timeline}</h2>
                <ol className="relative mt-5" data-testid="status-timeline">
                  <span
                    aria-hidden
                    className="absolute top-2 bottom-2 left-[5px] w-px bg-teal/40"
                  />
                  {[...app.history].reverse().map((entry, index) => (
                    <li key={entry.id} className="relative pb-5 pl-7 last:pb-0">
                      <span
                        aria-hidden
                        className={`absolute top-1.5 left-0 size-[11px] rounded-full border-2 border-teal ${index === 0 ? "bg-teal" : "bg-surface"}`}
                      />
                      <p className="font-medium">{STATUS_LABELS[entry.to]}</p>
                      <p className="text-sm text-muted">
                        {formatDate(entry.at)} ·{" "}
                        <span className="tabular">{formatTime(entry.at)}</span>
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
            <p className="mt-6 text-sm text-muted">{s.privacy}</p>
          </>
        )}
      </div>
    </section>
  );
}
