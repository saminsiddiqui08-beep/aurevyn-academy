"use client";

import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { Card, Empty } from "@/components/app/bits";
import { formatDate, formatShortDate, formatTime } from "@/domain/dates";
import type { Announcement, SchoolEvent, TimetableEntry } from "@/domain/schemas";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"];

export function AnnouncementList({ items, testId }: { items: Announcement[]; testId?: string }) {
  if (!items.length)
    return <Empty>No notices right now. We&apos;ll post here when something changes.</Empty>;
  return (
    <ul className="divide-y divide-line" data-testid={testId}>
      {items.map((a) => (
        <li key={a.id} className="py-3.5 first:pt-0 last:pb-0">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-medium">{a.title}</h3>
            <span className="text-xs text-muted">
              {formatShortDate(a.date)} ·{" "}
              {a.audience === "class"
                ? `Class ${a.classId}`
                : a.audience === "public"
                  ? "Everyone"
                  : a.audience[0]!.toUpperCase() + a.audience.slice(1)}
            </span>
          </div>
          <p className="mt-1 text-sm text-muted">{a.body}</p>
        </li>
      ))}
    </ul>
  );
}

export function EventList({
  items,
  testId,
  limit = 5,
}: {
  items: SchoolEvent[];
  testId?: string;
  limit?: number;
}) {
  if (!items.length) return <Empty>Nothing on the calendar yet.</Empty>;
  return (
    <ul className="space-y-3" data-testid={testId}>
      {items.slice(0, limit).map((e) => (
        <li key={e.id} className="flex gap-3">
          <span className="flex w-12 shrink-0 flex-col items-center rounded-xl bg-ink py-1.5 text-chalk">
            <span className="tabular text-lg leading-none font-semibold">
              {new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Dhaka", day: "2-digit" }).format(
                new Date(e.start),
              )}
            </span>
            <span className="text-[0.65rem] tracking-wide uppercase">
              {new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Dhaka", month: "short" }).format(
                new Date(e.start),
              )}
            </span>
          </span>
          <span className="min-w-0">
            <span className="block font-medium">
              {e.audience === "public" ? (
                <Link href={`/events/${e.slug}`} className="hover:underline">
                  {e.title}
                </Link>
              ) : (
                e.title
              )}
            </span>
            <span className="tabular block text-sm text-muted">
              {formatTime(e.start)} to {formatTime(e.end)} · {e.location}
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}

export function WeekTimetable({ entries }: { entries: TimetableEntry[] }) {
  if (!entries.length) return <Empty>No timetable for this class yet.</Empty>;
  const slots = Array.from(new Set(entries.map((e) => `${e.start}-${e.end}`))).sort();
  return (
    <div className="overflow-x-auto" tabIndex={0} aria-label="Weekly timetable">
      <table className="w-full min-w-[40rem] border-separate border-spacing-1 text-sm">
        <thead>
          <tr>
            <th scope="col" className="w-20 text-left text-xs font-medium text-muted">
              Time
            </th>
            {DAYS.map((d) => (
              <th key={d} scope="col" className="text-left text-xs font-medium text-muted">
                {d.slice(0, 3)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {slots.map((slot) => (
            <tr key={slot}>
              <th
                scope="row"
                className="tabular pr-2 text-left font-mono text-xs font-normal text-muted"
              >
                {slot.split("-")[0]}
              </th>
              {DAYS.map((_, day) => {
                const entry = entries.find(
                  (e) => e.weekday === day && `${e.start}-${e.end}` === slot,
                );
                return (
                  <td key={day} className="rounded-lg bg-ink/[0.04] px-2.5 py-2">
                    <span className="block font-medium">{entry?.subject ?? ""}</span>
                    <span className="block text-xs text-muted">{entry?.room}</span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function CalendarCard({ events, testId }: { events: SchoolEvent[]; testId?: string }) {
  return (
    <Card
      title="Calendar"
      id="calendar"
      action={<CalendarDays aria-hidden className="size-4 text-muted" />}
    >
      <EventList items={events} testId={testId} limit={6} />
    </Card>
  );
}

export function dayName(index: number) {
  return ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][index]!;
}

export function longDate(iso: string) {
  return formatDate(iso, { weekday: "long" });
}
