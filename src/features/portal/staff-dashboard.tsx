"use client";

import { useState } from "react";
import { BellRing, CalendarDays, ClipboardList, Pencil, Plus, Trash2, Users } from "lucide-react";
import { DashboardFrame } from "./dashboard-frame";
import { EventList } from "./shared";
import { Card, Empty, Skeleton } from "@/components/app/bits";
import { ConfirmDialog, Drawer } from "@/components/app/drawer";
import { AppField, fromLocalInput, toLocalInput, validate } from "@/components/app/form-bits";
import { useData } from "@/data/use-data";
import { repos, type Repos } from "@/data/repos";
import {
  announcementSchema,
  assignmentSchema,
  type Announcement,
  type Assignment,
} from "@/domain/schemas";
import { classCompletionRate, completionFor, upcomingEvents } from "@/domain/metrics";
import { visibleEvents } from "@/domain/visibility";
import { addDays, dueLabel, formatShortDate } from "@/domain/dates";
import { useUi } from "@/stores/ui";

const SECTIONS = [
  { id: "class", label: "Class", icon: Users },
  { id: "assignments", label: "Work", icon: ClipboardList },
  { id: "announcements", label: "Notices", icon: BellRing },
  { id: "events", label: "Events", icon: CalendarDays },
];

async function loadStaff(r: Repos) {
  return {
    students: (await r.school.students()).filter((s) => s.classId === "7B"),
    assignments: await r.assignments.forClass("7B"),
    announcements: (await r.announcements.all())
      .filter((a) => a.audience === "class" && a.classId === "7B")
      .sort((a, b) => b.date.localeCompare(a.date)),
    events: await r.events.all(),
  };
}

type AssignmentDraft = {
  id?: string;
  title: string;
  subject: string;
  description: string;
  due: string;
};
type NoticeDraft = { id?: string; title: string; body: string; published: boolean; date?: string };

export function StaffDashboard() {
  const { data, loading } = useData(loadStaff, [
    "students",
    "assignments",
    "announcements",
    "events",
  ]);
  const toast = useUi((s) => s.toast);
  const [assignment, setAssignment] = useState<AssignmentDraft | null>(null);
  const [notice, setNotice] = useState<NoticeDraft | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [deleting, setDeleting] = useState<{
    kind: "assignment" | "notice";
    id: string;
    title: string;
  } | null>(null);

  if (loading || !data) {
    return (
      <DashboardFrame eyebrow="Teacher portal · 7B" title="Morning, Farhan" sections={SECTIONS}>
        <Card>
          <Skeleton lines={6} />
        </Card>
      </DashboardFrame>
    );
  }

  const ids = data.students.map((s) => s.id);
  const rate = classCompletionRate(data.assignments, ids);

  async function saveAssignment() {
    if (!assignment) return;
    const candidate: Assignment = {
      id: assignment.id ?? "new",
      classId: "7B",
      subject: assignment.subject,
      title: assignment.title,
      description: assignment.description,
      due: assignment.due ? fromLocalInput(assignment.due) : "",
      createdAt: new Date().toISOString(),
      createdBy: "staff-farhan",
      completions: {},
    };
    const result = validate(assignmentSchema, candidate);
    if (!result.ok) {
      setErrors(result.errors);
      return;
    }
    await repos().assignments.save({
      ...(assignment.id ? { id: assignment.id } : {}),
      classId: "7B",
      subject: candidate.subject,
      title: candidate.title,
      description: candidate.description,
      due: candidate.due,
      createdBy: "staff-farhan",
    });
    toast(assignment.id ? "Assignment updated" : "Assignment set for 7B");
    setAssignment(null);
    setErrors({});
  }

  async function saveNotice() {
    if (!notice) return;
    const candidate: Announcement = {
      id: notice.id ?? "new",
      title: notice.title,
      body: notice.body,
      audience: "class",
      classId: "7B",
      published: notice.published,
      date: notice.date ?? new Date().toISOString(),
      author: "Farhan Chowdhury",
    };
    const result = validate(announcementSchema, candidate);
    if (!result.ok) {
      setErrors(result.errors);
      return;
    }
    await repos().announcements.save(notice.id ? candidate : { ...candidate, id: undefined });
    toast(notice.id ? "Announcement updated" : "Announcement posted to 7B");
    setNotice(null);
    setErrors({});
  }

  return (
    <DashboardFrame
      eyebrow="Teacher portal · Grade 7 Science"
      title="Morning, Farhan"
      intro="Class teacher of 7B. Everything you post here reaches the class and their families straight away."
      sections={SECTIONS}
    >
      <Card title="Class 7B" id="class">
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <p className="text-sm text-muted">Students</p>
            <p className="tabular text-3xl font-semibold">{data.students.length}</p>
          </div>
          <div>
            <p className="text-sm text-muted">Assignments set</p>
            <p className="tabular text-3xl font-semibold">{data.assignments.length}</p>
          </div>
          <div>
            <p className="text-sm text-muted">Completion rate</p>
            <p className="tabular text-3xl font-semibold" data-testid="class-rate">
              {Math.round(rate * 100)}%
            </p>
          </div>
        </div>
        <details className="mt-5 rounded-xl border border-line bg-white/60">
          <summary className="cursor-pointer px-4 py-3 text-sm font-medium">
            Students and completed work
          </summary>
          <ul className="grid gap-x-6 gap-y-1.5 px-4 pb-4 text-sm sm:grid-cols-2 lg:grid-cols-3">
            {data.students.map((s) => {
              const doneCount = data.assignments.filter((a) => a.completions[s.id]).length;
              return (
                <li key={s.id} className="flex justify-between gap-3">
                  <span>
                    {s.firstName} {s.lastName}
                  </span>
                  <span className="tabular text-muted">
                    {doneCount}/{data.assignments.length}
                  </span>
                </li>
              );
            })}
          </ul>
        </details>
      </Card>

      <Card
        title="Assignments"
        id="assignments"
        action={
          <button
            type="button"
            className="app-btn app-btn-primary"
            onClick={() => {
              setErrors({});
              setAssignment({
                title: "",
                subject: "Science",
                description: "",
                due: toLocalInput(addDays(new Date(), 3).toISOString()),
              });
            }}
            data-testid="new-assignment"
          >
            <Plus aria-hidden className="size-4" /> New assignment
          </button>
        }
      >
        {data.assignments.length ? (
          <ul className="divide-y divide-line" data-testid="staff-assignments">
            {data.assignments.map((a) => {
              const c = completionFor(a, ids);
              return (
                <li
                  key={a.id}
                  className="grid gap-3 py-4 first:pt-0 last:pb-0 md:grid-cols-[1fr_14rem_auto] md:items-center"
                  data-assignment={a.title}
                >
                  <span>
                    <span className="block font-medium">{a.title}</span>
                    <span className="block text-sm text-muted">
                      {a.subject} · {dueLabel(a.due)}
                    </span>
                  </span>
                  <span>
                    <span className="flex justify-between text-xs text-muted">
                      <span data-testid="done-summary">
                        <span className="tabular">{c.done}</span> done
                      </span>
                      <span className="tabular">{c.notDone} not done</span>
                    </span>
                    <span className="mt-1 block h-2 overflow-hidden rounded-full bg-ink/10">
                      <span
                        className="block h-full rounded-full bg-[var(--living-teal)] transition-[width] duration-300"
                        style={{ width: `${c.rate * 100}%` }}
                      />
                    </span>
                  </span>
                  <span className="flex gap-1.5">
                    <button
                      type="button"
                      className="app-btn app-btn-quiet px-3"
                      aria-label={`Edit ${a.title}`}
                      onClick={() => {
                        setErrors({});
                        setAssignment({
                          id: a.id,
                          title: a.title,
                          subject: a.subject,
                          description: a.description,
                          due: toLocalInput(a.due),
                        });
                      }}
                    >
                      <Pencil aria-hidden className="size-4" />
                    </button>
                    <button
                      type="button"
                      className="app-btn app-btn-quiet px-3"
                      aria-label={`Delete ${a.title}`}
                      onClick={() => setDeleting({ kind: "assignment", id: a.id, title: a.title })}
                    >
                      <Trash2 aria-hidden className="size-4" />
                    </button>
                  </span>
                </li>
              );
            })}
          </ul>
        ) : (
          <Empty>No assignments set. The class will thank you.</Empty>
        )}
      </Card>

      <Card
        title="Class announcements"
        id="announcements"
        action={
          <button
            type="button"
            className="app-btn app-btn-primary"
            onClick={() => {
              setErrors({});
              setNotice({ title: "", body: "", published: true });
            }}
            data-testid="new-notice"
          >
            <Plus aria-hidden className="size-4" /> New announcement
          </button>
        }
      >
        {data.announcements.length ? (
          <ul className="divide-y divide-line">
            {data.announcements.map((a) => (
              <li
                key={a.id}
                className="flex flex-wrap items-start justify-between gap-3 py-3.5 first:pt-0 last:pb-0"
              >
                <span className="min-w-0 flex-1">
                  <span className="block font-medium">
                    {a.title}{" "}
                    {!a.published && (
                      <span className="ml-1 rounded-full bg-ink/10 px-2 py-0.5 text-xs">Draft</span>
                    )}
                  </span>
                  <span className="block text-sm text-muted">{a.body}</span>
                  <span className="block text-xs text-muted">{formatShortDate(a.date)}</span>
                </span>
                <span className="flex gap-1.5">
                  <button
                    type="button"
                    className="app-btn app-btn-quiet px-3"
                    aria-label={`Edit ${a.title}`}
                    onClick={() => {
                      setErrors({});
                      setNotice({
                        id: a.id,
                        title: a.title,
                        body: a.body,
                        published: a.published,
                        date: a.date,
                      });
                    }}
                  >
                    <Pencil aria-hidden className="size-4" />
                  </button>
                  <button
                    type="button"
                    className="app-btn app-btn-quiet px-3"
                    aria-label={`Delete ${a.title}`}
                    onClick={() => setDeleting({ kind: "notice", id: a.id, title: a.title })}
                  >
                    <Trash2 aria-hidden className="size-4" />
                  </button>
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <Empty>No class announcements yet.</Empty>
        )}
      </Card>

      <Card title="Events" id="events">
        <EventList
          items={upcomingEvents(
            visibleEvents(data.events, { kind: "staff", classIds: ["7B"] }),
            new Date(),
            6,
          )}
          testId="staff-events"
        />
      </Card>

      <Drawer
        open={!!assignment}
        title={assignment?.id ? "Edit assignment" : "New assignment for 7B"}
        onClose={() => setAssignment(null)}
        footer={
          <>
            <button
              type="button"
              className="app-btn app-btn-quiet"
              onClick={() => setAssignment(null)}
            >
              Cancel
            </button>
            <button
              type="button"
              className="app-btn app-btn-primary"
              onClick={saveAssignment}
              data-testid="save-assignment"
            >
              Save assignment
            </button>
          </>
        }
      >
        {assignment && (
          <div className="space-y-4">
            <AppField id="asg-title" label="Title" error={errors.title}>
              <input
                id="asg-title"
                className="app-input"
                value={assignment.title}
                onChange={(e) => setAssignment({ ...assignment, title: e.target.value })}
                aria-invalid={!!errors.title}
              />
            </AppField>
            <AppField id="asg-subject" label="Subject" error={errors.subject}>
              <input
                id="asg-subject"
                className="app-input"
                value={assignment.subject}
                onChange={(e) => setAssignment({ ...assignment, subject: e.target.value })}
              />
            </AppField>
            <AppField id="asg-class" label="Class">
              <input id="asg-class" className="app-input bg-ink/5" value="7B" readOnly />
            </AppField>
            <AppField id="asg-due" label="Due date and time (Dhaka)" error={errors.due}>
              <input
                id="asg-due"
                type="datetime-local"
                className="app-input"
                value={assignment.due}
                onChange={(e) => setAssignment({ ...assignment, due: e.target.value })}
              />
            </AppField>
            <AppField id="asg-desc" label="What should students do?" error={errors.description}>
              <textarea
                id="asg-desc"
                rows={5}
                className="app-input"
                value={assignment.description}
                onChange={(e) => setAssignment({ ...assignment, description: e.target.value })}
                aria-invalid={!!errors.description}
              />
            </AppField>
          </div>
        )}
      </Drawer>

      <Drawer
        open={!!notice}
        title={notice?.id ? "Edit announcement" : "New announcement for 7B"}
        onClose={() => setNotice(null)}
        footer={
          <>
            <button type="button" className="app-btn app-btn-quiet" onClick={() => setNotice(null)}>
              Cancel
            </button>
            <button
              type="button"
              className="app-btn app-btn-primary"
              onClick={saveNotice}
              data-testid="save-notice"
            >
              Save
            </button>
          </>
        }
      >
        {notice && (
          <div className="space-y-4">
            <AppField id="ntc-title" label="Title" error={errors.title}>
              <input
                id="ntc-title"
                className="app-input"
                value={notice.title}
                onChange={(e) => setNotice({ ...notice, title: e.target.value })}
              />
            </AppField>
            <AppField id="ntc-body" label="Message" error={errors.body}>
              <textarea
                id="ntc-body"
                rows={5}
                className="app-input"
                value={notice.body}
                onChange={(e) => setNotice({ ...notice, body: e.target.value })}
              />
            </AppField>
            <label className="flex items-center gap-3 text-sm">
              <input
                type="checkbox"
                className="size-5 accent-[var(--academic-blue)]"
                checked={notice.published}
                onChange={(e) => setNotice({ ...notice, published: e.target.checked })}
              />{" "}
              Publish now (class and families see it straight away)
            </label>
          </div>
        )}
      </Drawer>

      <ConfirmDialog
        open={!!deleting}
        title={
          deleting?.kind === "assignment" ? "Delete this assignment?" : "Delete this announcement?"
        }
        text={`"${deleting?.title ?? ""}" will be removed for everyone. This can't be undone, though resetting the demo data brings back the originals.`}
        onCancel={() => setDeleting(null)}
        onConfirm={async () => {
          if (!deleting) return;
          if (deleting.kind === "assignment") await repos().assignments.remove(deleting.id);
          else await repos().announcements.remove(deleting.id);
          toast("Deleted");
          setDeleting(null);
        }}
      />
    </DashboardFrame>
  );
}
