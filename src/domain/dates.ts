export const SCHOOL_TZ = "Asia/Dhaka";
const DAY = 86_400_000;

export function addDays(date: Date, days: number): Date {
  return new Date(date.getTime() + days * DAY);
}

export function dhakaParts(date: Date) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: SCHOOL_TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    weekday: "short",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return {
    year: Number(get("year")),
    month: Number(get("month")),
    day: Number(get("day")),
    hour: Number(get("hour")),
    minute: Number(get("minute")),
    weekday: get("weekday"),
  };
}

export function dhakaDateKey(date: Date): string {
  const { year, month, day } = dhakaParts(date);
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

export function dhakaTimeAt(dateKey: string, time: string): Date {
  return new Date(`${dateKey}T${time}:00+06:00`);
}

export type DayMode = "morning" | "evening";

export function modeForDhakaTime(date: Date): DayMode {
  const { hour } = dhakaParts(date);
  return hour >= 6 && hour < 18 ? "morning" : "evening";
}

export function isUpcoming(event: { end: string }, now: Date = new Date()): boolean {
  return new Date(event.end).getTime() >= now.getTime();
}

export function splitByTime<T extends { start: string; end: string }>(
  items: T[],
  now = new Date(),
) {
  const upcoming = items
    .filter((item) => isUpcoming(item, now))
    .sort((a, b) => a.start.localeCompare(b.start));
  const past = items
    .filter((item) => !isUpcoming(item, now))
    .sort((a, b) => b.start.localeCompare(a.start));
  return { upcoming, past };
}

export function formatDate(iso: string, options: Intl.DateTimeFormatOptions = {}): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: SCHOOL_TZ,
    day: "numeric",
    month: "long",
    year: "numeric",
    ...options,
  }).format(new Date(iso));
}

export function formatShortDate(iso: string): string {
  return formatDate(iso, { day: "numeric", month: "short", year: undefined });
}

export function formatTime(iso: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: SCHOOL_TZ,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(new Date(iso));
}

export function formatClock(date: Date): string {
  const { hour, minute } = dhakaParts(date);
  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
}

export function relativeDays(iso: string, now = new Date()): number {
  const a = dhakaTimeAt(dhakaDateKey(new Date(iso)), "00:00").getTime();
  const b = dhakaTimeAt(dhakaDateKey(now), "00:00").getTime();
  return Math.round((a - b) / DAY);
}

export function dueLabel(iso: string, now = new Date()): string {
  const days = relativeDays(iso, now);
  if (days < 0) return days === -1 ? "Was due yesterday" : `Was due ${-days} days ago`;
  if (days === 0) return "Due today";
  if (days === 1) return "Due tomorrow";
  return `Due in ${days} days`;
}
