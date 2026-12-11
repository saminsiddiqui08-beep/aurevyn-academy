import { describe, expect, it } from "vitest";
import { dhakaDateKey, dueLabel, isUpcoming, modeForDhakaTime, splitByTime } from "@/domain/dates";

describe("dates in Dhaka", () => {
  it("treats an event as upcoming until it ends", () => {
    const now = new Date("2026-12-12T10:00:00+06:00");
    expect(isUpcoming({ end: "2026-12-12T10:30:00+06:00" }, now)).toBe(true);
    expect(isUpcoming({ end: "2026-12-12T09:59:00+06:00" }, now)).toBe(false);
  });

  it("uses the Dhaka calendar day, not UTC", () => {
    expect(dhakaDateKey(new Date("2026-12-11T19:30:00Z"))).toBe("2026-12-12");
  });

  it("switches to evening at 18:00 and back at 06:00", () => {
    expect(modeForDhakaTime(new Date("2026-12-12T17:59:00+06:00"))).toBe("morning");
    expect(modeForDhakaTime(new Date("2026-12-12T18:00:00+06:00"))).toBe("evening");
    expect(modeForDhakaTime(new Date("2026-12-12T05:59:00+06:00"))).toBe("evening");
    expect(modeForDhakaTime(new Date("2026-12-12T06:00:00+06:00"))).toBe("morning");
  });

  it("splits events into upcoming and past in the right order", () => {
    const now = new Date("2026-12-12T12:00:00+06:00");
    const items = [
      { id: "a", start: "2026-12-10T09:00:00+06:00", end: "2026-12-10T10:00:00+06:00" },
      { id: "b", start: "2026-12-20T09:00:00+06:00", end: "2026-12-20T10:00:00+06:00" },
      { id: "c", start: "2026-12-14T09:00:00+06:00", end: "2026-12-14T10:00:00+06:00" },
    ];
    const { upcoming, past } = splitByTime(items, now);
    expect(upcoming.map((i) => i.id)).toEqual(["c", "b"]);
    expect(past.map((i) => i.id)).toEqual(["a"]);
  });

  it("describes due dates in plain words", () => {
    const now = new Date("2026-12-12T09:00:00+06:00");
    expect(dueLabel("2026-12-12T20:00:00+06:00", now)).toBe("Due today");
    expect(dueLabel("2026-12-13T20:00:00+06:00", now)).toBe("Due tomorrow");
    expect(dueLabel("2026-12-10T20:00:00+06:00", now)).toBe("Was due 2 days ago");
  });
});
