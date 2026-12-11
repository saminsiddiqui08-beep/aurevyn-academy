"use client";

import Link from "next/link";
import { useState } from "react";
import { BellRing, CalendarDays, ClipboardCheck, Home, LineChart } from "lucide-react";
import { DashboardFrame } from "./dashboard-frame";
import { AnnouncementList, EventList, WeekTimetable } from "./shared";
import { Card, Empty, Skeleton } from "@/components/app/bits";
import { Tabs } from "@/components/app/tabs";
import { StatusBadge } from "@/components/app/status-badge";
import { useData } from "@/data/use-data";
import type { Repos } from "@/data/repos";
import { visibleAnnouncements, visibleEvents } from "@/domain/visibility";
import { upcomingEvents } from "@/domain/metrics";
import { dueLabel, relativeDays } from "@/domain/dates";
import { gradeById } from "@/domain/stages";

const SECTIONS = [
  { id: "overview", label: "Overview", icon: Home },
  { id: "notices", label: "Notices", icon: BellRing },
  { id: "week", label: "Week", icon: CalendarDays },
  { id: "work", label: "Work", icon: ClipboardCheck },
  { id: "progress", label: "Progress", icon: LineChart },
];

async function loadParent(r: Repos) {
  return {
    students: await r.school.students(),
    announcements: await r.announcements.all(),
    events: await r.events.all(),
    assignments: await r.assignments.all(),
    timetable: await r.school.timetable(),
    attendance: await r.school.attendance(),
    progress: await r.school.progress(),
    applications: await r.applications.mine(),
  };
}

export function ParentDashboard() {
  const { data, loading } = useData(loadParent, [
    "students",
    "announcements",
    "events",
    "assignments",
    "timetable",
    "attendance",
    "progress",
    "applications",
  ]);
  const [childId, setChildId] = useState("student-ayaan");

  const children = (data?.students ?? []).filter((s) => s.guardianIds.includes("guardian-nusrat"));
  const child = children.find((c) => c.id === childId) ?? children[0];

  return (
    <DashboardFrame
      eyebrow="Parent portal"
      title="Good to see you, Nusrat"
      intro="Here's what's happening for Ayaan and Mehrin this week."
      sections={SECTIONS}
    >
      {loading || !data || !child ? (
        <Card>
          <Skeleton lines={5} />
        </Card>
      ) : (
        <ParentBody
          data={data}
          child={child}
          kids={children}
          childId={child.id}
          setChildId={setChildId}
        />
      )}
    </DashboardFrame>
  );
}

type Data = Awaited<ReturnType<typeof loadParent>>;

function ParentBody({
  data,
  child,
  kids,
  childId,
  setChildId,
}: {
  data: Data;
  child: Data["students"][number];
  kids: Data["students"];
  childId: string;
  setChildId: (id: string) => void;
}) {
  const viewer = { kind: "parent" as const, classIds: [child.classId] };
  const notices = visibleAnnouncements(data.announcements, viewer);
  const events = upcomingEvents(
    visibleEvents(data.events, { kind: "parent", classIds: kids.map((k) => k.classId) }),
    new Date(),
    6,
  );
  const work = data.assignments
    .filter((a) => a.classId === child.classId)
    .sort((a, b) => a.due.localeCompare(b.due));
  const attendance = data.attendance.find((a) => a.studentId === child.id);
  const progress = data.progress.find((p) => p.studentId === child.id);
  const soon = [
    ...work
      .filter((a) => !a.completions[child.id] && relativeDays(a.due) <= 2)
      .map((a) => `${child.firstName}: ${a.title} (${dueLabel(a.due).toLowerCase()})`),
    ...events
      .filter((e) => relativeDays(e.start) <= 3)
      .map(
        (e) =>
          `${e.title} ${relativeDays(e.start) === 0 ? "today" : relativeDays(e.start) === 1 ? "tomorrow" : `in ${relativeDays(e.start)} days`}`,
      ),
  ];

  return (
    <>
      <div id="overview" className="scroll-mt-24 space-y-4">
        <Tabs
          label="Choose a child"
          value={childId}
          onChange={setChildId}
          options={kids.map((k) => ({
            value: k.id,
            label: `${k.firstName} · ${gradeById(k.gradeId)?.label}`,
          }))}
        />
        <div className="grid gap-4 sm:grid-cols-2" data-testid="child-summaries">
          {kids.map((k) => {
            const kw = data.assignments.filter((a) => a.classId === k.classId);
            const open = kw.filter((a) => !a.completions[k.id]).length;
            const att = data.attendance.find((a) => a.studentId === k.id);
            return (
              <button
                key={k.id}
                type="button"
                onClick={() => setChildId(k.id)}
                className={`rounded-2xl border p-5 text-left transition-colors ${k.id === childId ? "border-ink bg-white" : "border-line bg-white/60 hover:bg-white"}`}
              >
                <span className="text-sm text-muted">
                  {gradeById(k.gradeId)?.label} · Class {k.classId}
                </span>
                <span className="mt-1 block text-xl font-semibold">
                  {k.firstName} {k.lastName}
                </span>
                <span className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">
                  <span>
                    <strong className="tabular">{open}</strong> open assignment
                    {open === 1 ? "" : "s"}
                  </span>
                  {att && (
                    <span>
                      <strong className="tabular">
                        {Math.round((att.present / att.possible) * 100)}%
                      </strong>{" "}
                      attendance
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </div>
        <Card title="Important notices">
          {soon.length ? (
            <ul className="space-y-2 text-sm" data-testid="parent-important">
              {soon.map((s) => (
                <li key={s} className="flex gap-2">
                  <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-marigold" />
                  {s}
                </li>
              ))}
            </ul>
          ) : (
            <Empty>Nothing urgent this week. Enjoy the breathing room.</Empty>
          )}
        </Card>
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <Card title={`Notices for ${child.firstName}'s family`} id="notices">
          <AnnouncementList items={notices} testId="parent-announcements" />
        </Card>
        <Card title="Coming up" id="calendar">
          <EventList items={events} testId="parent-events" />
        </Card>
      </div>
      <Card title={`${child.firstName}'s week`} id="week">
        <WeekTimetable entries={data.timetable.filter((t) => t.classId === child.classId)} />
      </Card>
      <Card title="Assignments" id="work">
        {work.length ? (
          <ul className="divide-y divide-line" data-testid="parent-assignments">
            {work.map((a) => (
              <li
                key={a.id}
                className="flex flex-wrap items-center justify-between gap-2 py-3 first:pt-0 last:pb-0"
              >
                <span>
                  <span className="font-medium">{a.title}</span>
                  <span className="block text-sm text-muted">
                    {a.subject} · {dueLabel(a.due)}
                  </span>
                </span>
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-medium ${a.completions[child.id] ? "bg-[#0b6660]/10 text-[#0b6660]" : relativeDays(a.due) < 0 ? "bg-[#9a3b2e]/10 text-[#9a3b2e]" : "bg-ink/5"}`}
                >
                  {a.completions[child.id] ? "Done" : relativeDays(a.due) < 0 ? "Overdue" : "To do"}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <Empty>No assignments set for {child.firstName}&apos;s class right now.</Empty>
        )}
      </Card>
      <div id="progress" className="grid scroll-mt-24 gap-6 xl:grid-cols-[1fr_1.4fr]">
        <Card title="Attendance (illustrative)">
          {attendance ? (
            <div>
              <p className="tabular text-4xl font-semibold">
                {Math.round((attendance.present / attendance.possible) * 100)}%
              </p>
              <p className="mt-1 text-sm text-muted">
                {attendance.present} of {attendance.possible} days this term · {attendance.late}{" "}
                late arrival{attendance.late === 1 ? "" : "s"}
              </p>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-ink/10">
                <div
                  className="h-full rounded-full bg-[var(--living-teal)]"
                  style={{ width: `${(attendance.present / attendance.possible) * 100}%` }}
                />
              </div>
            </div>
          ) : (
            <Empty>No attendance recorded yet.</Empty>
          )}
        </Card>
        <Card title="Progress snapshot (illustrative)">
          {progress ? (
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <h3 className="text-sm font-semibold">Strengths</h3>
                <ul className="mt-2 space-y-1.5 text-sm">
                  {progress.strengths.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold">Next steps</h3>
                <ul className="mt-2 space-y-1.5 text-sm">
                  {progress.nextSteps.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
              <p className="text-xs text-muted sm:col-span-2">
                Written by teachers in plain language. These are illustrative notes, not real
                grades.
              </p>
            </div>
          ) : (
            <Empty>No progress notes yet.</Empty>
          )}
        </Card>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <Card title="Your applications">
          {data.applications.length ? (
            <ul className="space-y-3" data-testid="parent-applications">
              {data.applications.map((a) => (
                <li key={a.id} className="flex flex-wrap items-center justify-between gap-2">
                  <Link
                    href={`/admissions/application/${a.reference}`}
                    className="font-mono text-sm underline-offset-4 hover:underline"
                  >
                    {a.reference}
                  </Link>
                  <StatusBadge status={a.status} size="sm" />
                </li>
              ))}
            </ul>
          ) : (
            <Empty>Applications you submit in this browser will show here.</Empty>
          )}
        </Card>
        <Card title="Contact">
          <ul className="space-y-2 text-sm">
            <li>
              Class teacher, 7B: Farhan Chowdhury ·{" "}
              <a className="underline" href="mailto:farhan.chowdhury@aurevyn.example">
                farhan.chowdhury@aurevyn.example
              </a>
            </li>
            <li>
              Class teacher, 3A: Laila Ahmed ·{" "}
              <a className="underline" href="mailto:laila.ahmed@aurevyn.example">
                laila.ahmed@aurevyn.example
              </a>
            </li>
            <li>
              School office ·{" "}
              <a className="underline" href="mailto:hello@aurevyn.example">
                hello@aurevyn.example
              </a>{" "}
              · +880 2 0000 0000
            </li>
          </ul>
          <p className="mt-3 text-xs text-muted">Illustrative contacts for this concept.</p>
        </Card>
      </div>
    </>
  );
}
