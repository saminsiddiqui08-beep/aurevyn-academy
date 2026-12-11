import { describe, expect, it } from "vitest";
import {
  applicationsByStage,
  applicationsByStatus,
  awaitingAction,
  classCompletionRate,
  completionFor,
  newEnquiriesLastDays,
  upcomingEvents,
} from "@/domain/metrics";
import { buildSeed } from "@/data/seed";

const now = new Date("2026-12-12T09:00:00+06:00");
const seed = buildSeed(now);

describe("dashboard numbers", () => {
  it("counts enquiries from the last seven days", () => {
    const expected = seed.enquiries.filter(
      (e) => now.getTime() - new Date(e.createdAt).getTime() <= 7 * 86_400_000,
    ).length;
    expect(newEnquiriesLastDays(seed.enquiries, 7, now)).toBe(expected);
    expect(expected).toBe(4);
  });

  it("counts every submitted application once by status", () => {
    const total = applicationsByStatus(seed.applications).reduce((sum, row) => sum + row.count, 0);
    expect(total).toBe(seed.applications.filter((a) => a.status !== "draft").length);
  });

  it("leaves drafts out of the stage counts", () => {
    const withDraft = [
      ...seed.applications,
      { ...seed.applications[0]!, id: "d", status: "draft" as const },
    ];
    const total = applicationsByStage(withDraft).reduce((sum, row) => sum + row.count, 0);
    expect(total).toBe(seed.applications.length);
  });

  it("lists only published events that haven't finished", () => {
    const list = upcomingEvents(seed.events, now, 50);
    expect(list.every((e) => e.published && new Date(e.end) >= now)).toBe(true);
    expect(list.map((e) => e.start)).toEqual([...list.map((e) => e.start)].sort());
  });

  it("counts applications that need someone to act", () => {
    expect(awaitingAction(seed.applications)).toBe(2);
  });

  it("works out assignment completion", () => {
    const a = { ...seed.assignments[0]!, completions: { s1: true, s2: false } };
    expect(completionFor(a, ["s1", "s2", "s3"])).toEqual({
      done: 1,
      notDone: 2,
      total: 3,
      rate: 1 / 3,
    });
    expect(
      classCompletionRate(
        [a, { ...a, completions: { s1: true, s2: true, s3: true } }],
        ["s1", "s2", "s3"],
      ),
    ).toBeCloseTo(4 / 6);
    expect(classCompletionRate([], ["s1"])).toBe(0);
  });
});
