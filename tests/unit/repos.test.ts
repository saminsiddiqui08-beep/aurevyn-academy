import { beforeEach, describe, expect, it } from "vitest";
import { createRepos, DemoDatabase } from "@/data/repos";
import { IndexedDbAdapter } from "@/data/storage";

let clock = new Date("2026-12-12T09:00:00+06:00");
let r: ReturnType<typeof createRepos>;
let name = 0;

beforeEach(() => {
  name += 1;
  clock = new Date("2026-12-12T09:00:00+06:00");
  r = createRepos(
    new DemoDatabase(new IndexedDbAdapter(`test-${name}`, "records"), () => clock, false),
  );
});

describe("demo data in IndexedDB", () => {
  it("seeds on first read", async () => {
    expect((await r.applications.all()).length).toBe(7);
    expect((await r.content.stages()).length).toBe(4);
  });

  it("saves an enquiry and reads it back", async () => {
    const created = await r.enquiries.create({
      kind: "enquiry",
      guardianName: "Test Parent",
      email: "t@example.com",
      phone: "01712345678",
      studentName: "",
      gradeId: "g3",
      academicYear: "2027-28",
      contactMethod: "email",
      visitDate: "",
      message: "",
      consent: true,
    });
    const all = await r.enquiries.all();
    expect(all.find((e) => e.id === created.id)?.reference).toMatch(/^ENQ-/);
  });

  it("keeps a half-finished draft, refuses to submit it, then submits once complete", async () => {
    const draft = await r.applications.startDraft();
    await r.applications.saveDraft(
      draft.id,
      {
        ...draft.form,
        student: { fullName: "Test Child" },
        guardians: { primary: { name: "", email: "not yet" } },
      },
      1,
    );
    expect((await r.applications.latestDraft())?.form.student.fullName).toBe("Test Child");
    await expect(r.applications.submit(draft.id)).rejects.toThrow();
    await r.applications.saveDraft(
      draft.id,
      {
        student: {
          fullName: "Test Child",
          dateOfBirth: "2016-03-14",
          gradeId: "g7",
          academicYear: "2027-28",
        },
        guardians: {
          primary: {
            name: "A Parent",
            relationship: "Father",
            email: "a@example.com",
            phone: "01712345678",
            address: "Dhaka",
          },
          hasSecondary: false,
        },
        education: {},
        additional: { interests: [], documents: [] },
        review: { confirmAccuracy: true },
      },
      4,
    );
    clock = new Date("2026-12-12T10:00:00+06:00");
    const submitted = await r.applications.submit(draft.id);
    expect(submitted.status).toBe("submitted");
    expect(submitted.history).toHaveLength(1);
    expect(await r.applications.findByReference(submitted.reference.toLowerCase())).toBeTruthy();
  });

  it("records a status change and an internal note", async () => {
    await r.applications.changeStatus("app-3", "under-review", "Admissions office", "Reading now");
    await r.applications.addNote("app-3", "Admissions office", "Call on Sunday");
    const app = await r.applications.get("app-3");
    expect(app?.status).toBe("under-review");
    expect(app?.history.at(-1)).toMatchObject({
      from: "submitted",
      to: "under-review",
      note: "Reading now",
    });
    expect(app?.notes[0]?.text).toBe("Call on Sunday");
  });

  it("refuses an invalid announcement", async () => {
    await expect(
      r.announcements.save({
        title: "",
        body: "x",
        audience: "public",
        published: true,
        date: clock.toISOString(),
        author: "x",
      }),
    ).rejects.toThrow();
  });

  it("gives new events unique slugs", async () => {
    const base = {
      title: "Winter concert",
      summary: "Again",
      body: "",
      category: "Arts" as const,
      start: clock.toISOString(),
      end: clock.toISOString(),
      location: "Hall",
      audience: "public" as const,
      published: true,
    };
    const a = await r.events.save(base);
    expect(a.slug).toBe("winter-concert-2");
  });

  it("marks an assignment done for one student only", async () => {
    await r.assignments.setDone("asg-letter", "student-ayaan", true);
    const a = (await r.assignments.all()).find((x) => x.id === "asg-letter");
    expect(a?.completions["student-ayaan"]).toBe(true);
    expect(a?.completions["student-7b-23"]).toBe(false);
  });

  it("joins and leaves a club", async () => {
    await r.school.setClub("student-ayaan", "club-debate", true);
    expect((await r.db.get("students", "student-ayaan"))?.clubIds).toContain("club-debate");
    await r.school.setClub("student-ayaan", "club-debate", false);
    expect((await r.db.get("students", "student-ayaan"))?.clubIds).not.toContain("club-debate");
  });

  it("brings back the seed on reset", async () => {
    await r.announcements.remove("ann-concert");
    await r.db.reset();
    expect((await r.announcements.all()).some((a) => a.id === "ann-concert")).toBe(true);
  });
});
