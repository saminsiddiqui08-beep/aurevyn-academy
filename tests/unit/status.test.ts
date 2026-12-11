import { describe, expect, it } from "vitest";
import {
  allowedTransitions,
  APPLICATION_STATUSES,
  canTransition,
  changeStatus,
  TransitionError,
} from "@/domain/status";

const record = { status: "submitted" as const, updatedAt: "2026-01-01T00:00:00.000Z", history: [] };

describe("application status changes", () => {
  it("only lets a draft be submitted", () => {
    expect(allowedTransitions("draft")).toEqual(["submitted"]);
  });

  it("closes the door after enrolment or not proceeding", () => {
    expect(allowedTransitions("enrolled")).toEqual([]);
    expect(allowedTransitions("not-proceeding")).toEqual([]);
  });

  it("never allows moving to the same status", () => {
    for (const status of APPLICATION_STATUSES) expect(canTransition(status, status)).toBe(false);
  });

  it("writes a history entry with time, actor and note", () => {
    const at = new Date("2026-02-01T10:00:00Z");
    const next = changeStatus(record, "under-review", {
      actor: "Admissions office",
      note: "Reading now",
      at,
    });
    expect(next.status).toBe("under-review");
    expect(next.updatedAt).toBe(at.toISOString());
    expect(next.history).toEqual([
      expect.objectContaining({
        from: "submitted",
        to: "under-review",
        actor: "Admissions office",
        note: "Reading now",
        at: at.toISOString(),
      }),
    ]);
  });

  it("refuses a jump the school doesn't allow", () => {
    expect(() => changeStatus(record, "enrolled", { actor: "x" })).toThrow(TransitionError);
  });

  it("allows a waitlisted family to receive an offer", () => {
    expect(canTransition("waitlisted", "offer-made")).toBe(true);
  });
});
