"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Flag } from "lucide-react";
import { PageTitle } from "./admin-shell";
import { Card, Empty, Skeleton } from "@/components/app/bits";
import { StatusBadge } from "@/components/app/status-badge";
import { useData } from "@/data/use-data";
import { repos } from "@/data/repos";
import { allowedTransitions, STATUS_LABELS, type ApplicationStatus } from "@/domain/status";
import { gradeById, stageForGrade } from "@/domain/stages";
import { formatDate, formatTime } from "@/domain/dates";
import { useUi } from "@/stores/ui";

export function ApplicationDetail({ id }: { id: string }) {
  const { data: app, loading } = useData((r) => r.applications.get(id), ["applications"], [id]);
  const toast = useUi((s) => s.toast);
  const [next, setNext] = useState<ApplicationStatus | "">("");
  const [note, setNote] = useState("");
  const [internal, setInternal] = useState("");

  if (loading) return <Skeleton lines={8} />;
  if (!app)
    return (
      <Empty>
        That application doesn&apos;t exist in this browser.{" "}
        <Link href="/admin/admissions" className="underline">
          Back to the list
        </Link>
      </Empty>
    );

  const options = allowedTransitions(app.status);
  const f = app.form;
  const grade = gradeById(f.student.gradeId ?? "");
  const sections: [string, [string, string | undefined][]][] = [
    [
      "Student",
      [
        ["Full name", f.student.fullName],
        ["Preferred name", f.student.preferredName],
        ["Date of birth", f.student.dateOfBirth],
        ["Grade", grade ? `${grade.label} · ${stageForGrade(grade.id)?.name}` : undefined],
        ["Year", f.student.academicYear],
        ["Current school", f.student.currentSchool],
      ],
    ],
    [
      "Guardians",
      [
        [
          "Main contact",
          `${f.guardians.primary?.name ?? ""} (${f.guardians.primary?.relationship ?? ""})`,
        ],
        ["Email", f.guardians.primary?.email],
        ["Phone", f.guardians.primary?.phone],
        ["Address", f.guardians.primary?.address],
        ...(f.guardians.hasSecondary
          ? ([
              [
                "Second guardian",
                `${f.guardians.secondary?.name ?? ""} (${f.guardians.secondary?.relationship ?? ""})`,
              ],
            ] as [string, string][])
          : []),
      ],
    ],
    [
      "Previous education",
      [
        ["School", f.education.school],
        ["Current grade", f.education.currentGrade],
        ["Notes", f.education.notes],
        ["Transfer", f.education.transfer],
      ],
    ],
    [
      "Additional",
      [
        ["Interests", f.additional.interests?.join(", ")],
        ["Notes", f.additional.notes],
        ["Documents to bring", f.additional.documents?.join(", ")],
      ],
    ],
  ];

  async function apply() {
    if (!next || !app) return;
    await repos().applications.changeStatus(
      app.id,
      next,
      "Admissions office",
      note.trim() || undefined,
    );
    toast(`Status changed to ${STATUS_LABELS[next]}`);
    setNext("");
    setNote("");
  }

  return (
    <>
      <Link
        href="/admin/admissions"
        className="mb-4 inline-flex min-h-10 items-center gap-2 text-sm font-medium"
      >
        <ArrowLeft aria-hidden className="size-4" /> All applications
      </Link>
      <PageTitle
        title={f.student.fullName ?? app.reference}
        intro={`${app.reference} · ${grade?.label ?? ""} · ${f.student.academicYear ?? ""}`}
        action={<StatusBadge status={app.status} />}
      />
      <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          {sections.map(([title, rows]) => (
            <Card key={title} title={title}>
              <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {rows.map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-xs text-muted">{label}</dt>
                    <dd className="break-words">{value || "Not given"}</dd>
                  </div>
                ))}
              </dl>
            </Card>
          ))}
        </div>
        <div className="space-y-6">
          <Card title="Change status">
            {options.length ? (
              <div className="space-y-3">
                <label className="block">
                  <span className="app-label">Move to</span>
                  <select
                    className="app-input"
                    value={next}
                    onChange={(e) => setNext(e.target.value as ApplicationStatus)}
                    data-testid="status-select"
                  >
                    <option value="">Choose the next status</option>
                    {options.map((s) => (
                      <option key={s} value={s}>
                        {STATUS_LABELS[s]}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="app-label">Note for the history (optional)</span>
                  <input
                    className="app-input"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                  />
                </label>
                <button
                  type="button"
                  className="app-btn app-btn-primary w-full"
                  disabled={!next}
                  onClick={apply}
                  data-testid="apply-status"
                >
                  Update status
                </button>
                <p className="text-xs text-muted">
                  Only the moves the admissions process allows are offered. The family&apos;s status
                  page updates straight away.
                </p>
              </div>
            ) : (
              <Empty>This application is closed. No further status changes.</Empty>
            )}
          </Card>
          <Card title="Follow-up">
            <button
              type="button"
              className={`app-btn w-full ${app.followUp ? "app-btn-danger" : "app-btn-quiet"}`}
              aria-pressed={app.followUp}
              onClick={async () => {
                await repos().applications.setFollowUp(app.id, !app.followUp);
                toast(app.followUp ? "Follow-up flag removed" : "Flagged for follow-up");
              }}
            >
              <Flag aria-hidden className="size-4" />{" "}
              {app.followUp ? "Flagged for follow-up" : "Flag for follow-up"}
            </button>
          </Card>
          <Card title="Internal notes">
            {app.notes.length ? (
              <ul className="mb-4 space-y-3">
                {app.notes.map((n) => (
                  <li key={n.id} className="rounded-xl bg-ink/[0.04] p-3 text-sm">
                    <p>{n.text}</p>
                    <p className="mt-1 text-xs text-muted">
                      {n.author} · {formatDate(n.at)} {formatTime(n.at)}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mb-3 text-sm text-muted">
                No notes yet. Notes are never shown to the family.
              </p>
            )}
            <label className="block">
              <span className="sr-only">New note</span>
              <textarea
                className="app-input"
                rows={3}
                value={internal}
                onChange={(e) => setInternal(e.target.value)}
                placeholder="Add a note for the team"
              />
            </label>
            <button
              type="button"
              className="app-btn app-btn-quiet mt-2"
              disabled={!internal.trim()}
              onClick={async () => {
                await repos().applications.addNote(app.id, "Admissions office", internal.trim());
                setInternal("");
                toast("Note added");
              }}
            >
              Add note
            </button>
          </Card>
          <Card title="History">
            <ol className="relative" data-testid="admin-history">
              <span
                aria-hidden
                className="absolute top-2 bottom-2 left-[5px] w-px bg-[var(--living-teal)]/40"
              />
              {[...app.history].reverse().map((h) => (
                <li key={h.id} className="relative pb-4 pl-7 last:pb-0">
                  <span
                    aria-hidden
                    className="absolute top-1.5 left-0 size-[11px] rounded-full bg-[var(--living-teal)]"
                  />
                  <p className="text-sm font-medium">
                    {h.from ? `${STATUS_LABELS[h.from]} → ` : ""}
                    {STATUS_LABELS[h.to]}
                  </p>
                  <p className="text-xs text-muted">
                    {h.actor} · {formatDate(h.at)} {formatTime(h.at)}
                  </p>
                  {h.note && <p className="mt-1 text-sm">{h.note}</p>}
                </li>
              ))}
            </ol>
          </Card>
        </div>
      </div>
    </>
  );
}
