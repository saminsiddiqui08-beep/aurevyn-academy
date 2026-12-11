"use client";

import { useEffect, useState } from "react";
import { Award, BellRing, BookMarked, ClipboardCheck, Clock, Users } from "lucide-react";
import { DashboardFrame } from "./dashboard-frame";
import { AnnouncementList, EventList, dayName } from "./shared";
import { Card, Empty, Skeleton } from "@/components/app/bits";
import { useData } from "@/data/use-data";
import { repos, type Repos } from "@/data/repos";
import { visibleAnnouncements, visibleEvents } from "@/domain/visibility";
import { upcomingEvents } from "@/domain/metrics";
import { dhakaParts, dueLabel, relativeDays } from "@/domain/dates";
import { useUi } from "@/stores/ui";

const ME = "student-ayaan";
const SECTIONS = [
  { id: "today", label: "Today", icon: Clock },
  { id: "work", label: "Work", icon: ClipboardCheck },
  { id: "notices", label: "Notices", icon: BellRing },
  { id: "clubs", label: "Clubs", icon: Users },
  { id: "progress", label: "Badges", icon: Award },
];

async function loadStudent(r: Repos) {
  const students = await r.school.students();
  return {
    me: students.find((s) => s.id === ME)!,
    assignments: await r.assignments.forClass("7B"),
    timetable: (await r.school.timetable()).filter((t) => t.classId === "7B"),
    resources: (await r.school.resources()).filter((x) => x.classId === "7B"),
    announcements: await r.announcements.all(),
    events: await r.events.all(),
    clubs: await r.school.clubs(),
  };
}

function useNow() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(id);
  }, []);
  return now;
}

export function StudentDashboard() {
  const { data, loading } = useData(loadStudent, [
    "students",
    "assignments",
    "timetable",
    "resources",
    "announcements",
    "events",
    "clubs",
  ]);
  const now = useNow();
  const toast = useUi((s) => s.toast);
  const [justDone, setJustDone] = useState<string | null>(null);

  if (loading || !data || !now) {
    return (
      <DashboardFrame eyebrow="Student portal" title="Hi, Ayaan" sections={SECTIONS}>
        <Card>
          <Skeleton lines={5} />
        </Card>
      </DashboardFrame>
    );
  }

  const parts = dhakaParts(now);
  const weekday = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(parts.weekday);
  const weekend = weekday > 4;
  const showDay = weekend ? 0 : weekday;
  const minutes = parts.hour * 60 + parts.minute;
  const today = data.timetable
    .filter((t) => t.weekday === showDay)
    .sort((a, b) => a.start.localeCompare(b.start));
  const toMinutes = (hm: string) => Number(hm.slice(0, 2)) * 60 + Number(hm.slice(3));
  const done = data.assignments.filter((a) => a.completions[ME]).length;
  const open = data.assignments.filter((a) => !a.completions[ME]);
  const notices = visibleAnnouncements(data.announcements, { kind: "student", classId: "7B" });
  const events = upcomingEvents(
    visibleEvents(data.events, { kind: "student", classId: "7B" }),
    now,
    5,
  );
  const badges = [
    { name: "First finish", earned: done >= 1, text: "Completed your first assignment" },
    { name: "On a roll", earned: done >= 3, text: "Three assignments done" },
    { name: "Club regular", earned: data.me.clubIds.length >= 1, text: "Joined a club" },
    { name: "Clean slate", earned: open.length === 0, text: "Nothing left to do" },
  ];

  async function toggle(id: string, value: boolean) {
    await repos().assignments.setDone(id, ME, value);
    if (value) {
      setJustDone(id);
      toast("Marked as done. Nice work.");
    }
  }

  return (
    <DashboardFrame
      eyebrow="Student portal · 7B"
      title="Hi, Ayaan"
      intro={
        <span>
          <strong className="tabular" data-testid="open-count">
            {open.length}
          </strong>{" "}
          assignment{open.length === 1 ? "" : "s"} to do · <span className="tabular">{done}</span>{" "}
          done
        </span>
      }
      sections={SECTIONS}
    >
      <Card
        title={weekend ? "It's the weekend. Here's Sunday" : `Today, ${dayName(weekday)}`}
        id="today"
      >
        <ol className="relative space-y-1.5" data-testid="today-timetable">
          {today.map((slot) => {
            const live =
              !weekend && minutes >= toMinutes(slot.start) && minutes < toMinutes(slot.end);
            const past = !weekend && minutes >= toMinutes(slot.end);
            return (
              <li
                key={slot.id}
                className={`flex items-center gap-4 rounded-xl px-3 py-2.5 ${live ? "bg-ink text-chalk" : past ? "opacity-55" : "bg-ink/[0.04]"}`}
                aria-current={live ? "time" : undefined}
              >
                <span className="tabular w-24 font-mono text-xs">
                  {slot.start} to {slot.end}
                </span>
                <span className="flex-1 font-medium">{slot.subject}</span>
                <span className="text-xs opacity-75">{slot.room}</span>
                {live && (
                  <span
                    className="rounded-full bg-marigold px-2 py-0.5 text-xs font-semibold text-ink"
                    data-testid="now-marker"
                  >
                    Now
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </Card>
      <Card
        title="Upcoming assignments"
        id="work"
        action={
          <span className="tabular text-sm text-muted" data-testid="done-count">
            {done} of {data.assignments.length} done
          </span>
        }
      >
        {data.assignments.length ? (
          <ul className="divide-y divide-line" data-testid="student-assignments">
            {data.assignments.map((a) => {
              const isDone = !!a.completions[ME];
              return (
                <li
                  key={a.id}
                  className="flex items-start gap-3 py-3.5 first:pt-0 last:pb-0"
                  data-assignment={a.title}
                >
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={isDone}
                    aria-label={`Mark "${a.title}" as ${isDone ? "not done" : "done"}`}
                    onClick={() => toggle(a.id, !isDone)}
                    className={`mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-lg border-2 transition-colors ${isDone ? "border-[var(--living-teal)] bg-[var(--living-teal)] text-white" : "border-line-strong bg-white"}`}
                  >
                    {isDone && (
                      <svg
                        viewBox="0 0 24 24"
                        className={`size-4 ${justDone === a.id ? "done-tick" : ""}`}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden
                      >
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                    )}
                  </button>
                  <span className="min-w-0 flex-1">
                    <span
                      className={`block font-medium ${isDone ? "text-muted line-through decoration-1" : ""}`}
                    >
                      {a.title}
                    </span>
                    <span className="block text-sm text-muted">
                      {a.subject} ·{" "}
                      <span className={!isDone && relativeDays(a.due) < 0 ? "text-[#9a3b2e]" : ""}>
                        {dueLabel(a.due)}
                      </span>
                    </span>
                    <span className="mt-1 block text-sm">{a.description}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        ) : (
          <Empty>No assignments due this week. Enjoy the breathing room.</Empty>
        )}
      </Card>
      <Card title="Learning resources" id="resources">
        <ul className="grid gap-3 sm:grid-cols-2">
          {data.resources.map((r) => (
            <li key={r.id} className="rounded-xl border border-line bg-white/70 p-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-teal-text">
                <BookMarked aria-hidden className="size-3.5" /> {r.kind}
              </span>
              <span className="mt-1 block font-medium">{r.title}</span>
              <span className="mt-1 block text-sm text-muted">{r.description}</span>
            </li>
          ))}
        </ul>
      </Card>
      <div className="grid gap-6 xl:grid-cols-2" id="notices">
        <Card title="Announcements">
          <AnnouncementList items={notices} testId="student-announcements" />
        </Card>
        <Card title="Events">
          <EventList items={events} testId="student-events" />
        </Card>
      </div>
      <Card title="Clubs" id="clubs">
        <ul className="grid gap-3 md:grid-cols-2" data-testid="clubs">
          {data.clubs.map((club) => {
            const member = data.me.clubIds.includes(club.id);
            return (
              <li
                key={club.id}
                className="flex items-start justify-between gap-3 rounded-xl border border-line bg-white/70 p-4"
              >
                <span>
                  <span className="block font-medium">{club.name}</span>
                  <span className="block text-xs text-muted">{club.when}</span>
                  <span className="mt-1 block text-sm text-muted">{club.description}</span>
                </span>
                <button
                  type="button"
                  className={`app-btn shrink-0 ${member ? "app-btn-quiet" : "app-btn-primary"}`}
                  aria-pressed={member}
                  onClick={async () => {
                    await repos().school.setClub(ME, club.id, !member);
                    toast(member ? `You left ${club.name}` : `You joined ${club.name}`);
                  }}
                >
                  {member ? "Leave" : "Join"}
                </button>
              </li>
            );
          })}
        </ul>
      </Card>
      <Card title="Badges (illustrative)" id="progress">
        <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {badges.map((b) => (
            <li
              key={b.name}
              className={`rounded-xl border p-4 ${b.earned ? "border-[var(--living-teal)] bg-[var(--living-teal)]/5" : "border-dashed border-line-strong"}`}
            >
              <Award
                aria-hidden
                className={`size-6 ${b.earned ? "text-[var(--living-teal)]" : "text-muted"}`}
              />
              <span className="mt-2 block font-medium">{b.name}</span>
              <span className="block text-sm text-muted">
                {b.earned ? b.text : `Not yet: ${b.text.toLowerCase()}`}
              </span>
            </li>
          ))}
        </ul>
      </Card>
    </DashboardFrame>
  );
}
