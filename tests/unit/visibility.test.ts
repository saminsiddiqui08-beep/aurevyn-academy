import { describe, expect, it } from "vitest";
import { visibleAnnouncements, visibleEvents } from "@/domain/visibility";
import { buildAnnouncements } from "@/data/seed/school";
import { buildEvents } from "@/data/seed/events";

const now = new Date("2026-12-12T09:00:00+06:00");
const announcements = buildAnnouncements(now);
const ids = (list: { id: string }[]) => list.map((a) => a.id).sort();

describe("who sees which announcement", () => {
  it("shows only published public notices on the website", () => {
    const seen = visibleAnnouncements(announcements, { kind: "public" }, now);
    expect(ids(seen)).toEqual(["ann-concert", "ann-open-morning"]);
  });

  it("gives a parent the parent notices and their children's class notices", () => {
    const seen = visibleAnnouncements(
      announcements,
      { kind: "parent", classIds: ["7B", "3A"] },
      now,
    );
    expect(ids(seen)).toContain("ann-7b-trip");
    expect(ids(seen)).toContain("ann-3a-garden");
    expect(ids(seen)).toContain("ann-parents-conversations");
    expect(ids(seen)).not.toContain("ann-staff-moderation");
  });

  it("keeps another class's notices away from a student", () => {
    const seen = visibleAnnouncements(announcements, { kind: "student", classId: "7B" }, now);
    expect(ids(seen)).toContain("ann-7b-trip");
    expect(ids(seen)).not.toContain("ann-3a-garden");
    expect(ids(seen)).not.toContain("ann-draft-sports");
  });

  it("hides an unpublished notice from everyone", () => {
    for (const viewer of [
      { kind: "public" as const },
      { kind: "student" as const, classId: "7B" },
      { kind: "staff" as const, classIds: ["7B"] },
    ]) {
      expect(ids(visibleAnnouncements(announcements, viewer, now))).not.toContain(
        "ann-draft-sports",
      );
    }
  });

  it("holds back a notice dated in the future", () => {
    const future = { ...announcements[0]!, id: "later", date: "2027-01-01T00:00:00.000Z" };
    expect(ids(visibleAnnouncements([future], { kind: "public" }, now))).toEqual([]);
  });

  it("filters events the same way", () => {
    const events = buildEvents(now);
    expect(ids(visibleEvents(events, { kind: "public" }))).not.toContain("event-7b-trip");
    expect(ids(visibleEvents(events, { kind: "student", classId: "7B" }))).toContain(
      "event-7b-trip",
    );
    expect(ids(visibleEvents(events, { kind: "parent", classIds: ["3A"] }))).not.toContain(
      "event-7b-trip",
    );
  });
});
