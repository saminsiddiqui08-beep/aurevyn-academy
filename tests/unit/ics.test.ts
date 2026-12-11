import { describe, expect, it } from "vitest";
import { eventToIcs } from "@/domain/ics";
import { buildEvents } from "@/data/seed/events";

describe("calendar files", () => {
  const event = {
    ...buildEvents(new Date("2026-12-12T09:00:00+06:00"))[0]!,
    title: "Open morning, with tea; bring friends",
  };
  const ics = eventToIcs(event, new Date("2026-12-12T00:00:00Z"));

  it("produces a valid calendar wrapper with CRLF line endings", () => {
    expect(ics.startsWith("BEGIN:VCALENDAR\r\n")).toBe(true);
    expect(ics.trimEnd().endsWith("END:VCALENDAR")).toBe(true);
    expect(ics).toContain("BEGIN:VEVENT");
  });

  it("writes times in UTC", () => {
    expect(ics).toMatch(/DTSTART:\d{8}T\d{6}Z/);
    expect(ics).toContain("DTSTART:20261221T030000Z");
  });

  it("escapes commas and semicolons", () => {
    expect(ics).toContain("SUMMARY:Open morning\\, with tea\; bring friends");
  });

  it("keeps lines short", () => {
    for (const line of ics.split("\r\n")) expect(line.length).toBeLessThanOrEqual(75);
  });
});
