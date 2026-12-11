import { describe, expect, it } from "vitest";
import { ageOnDate, GRADES, gradeForDateOfBirth, STAGES } from "@/domain/stages";

describe("grade from date of birth", () => {
  it("places a child who is 3 on 1 September 2027 in EY1", () => {
    const match = gradeForDateOfBirth("2024-09-01");
    expect(match).toMatchObject({
      kind: "grade",
      grade: { id: "ey1" },
      stage: { id: "early-years" },
    });
  });

  it("treats a birthday on 2 September as still the younger year", () => {
    expect(gradeForDateOfBirth("2024-09-02")).toMatchObject({
      kind: "too-young",
      eligibleYear: 2028,
    });
  });

  it("moves from EY2 to Grade 1 across the cut-off", () => {
    expect(gradeForDateOfBirth("2022-09-02")).toMatchObject({ grade: { id: "ey2" } });
    expect(gradeForDateOfBirth("2022-09-01")).toMatchObject({
      grade: { id: "g1" },
      stage: { id: "primary" },
    });
  });

  it("finds Grade 7 for a child who is 11 at the start of the year", () => {
    expect(gradeForDateOfBirth("2016-03-14")).toMatchObject({
      grade: { id: "g7" },
      stage: { id: "middle-school" },
    });
  });

  it("puts Grade 9 in Senior School and stops after Grade 12", () => {
    expect(gradeForDateOfBirth("2014-08-31")).toMatchObject({
      grade: { id: "g9" },
      stage: { id: "senior-school" },
    });
    expect(gradeForDateOfBirth("2011-09-01")).toMatchObject({ grade: { id: "g12" } });
    expect(gradeForDateOfBirth("2010-09-01")).toMatchObject({ kind: "too-old" });
  });

  it("rejects text that is not a date", () => {
    expect(gradeForDateOfBirth("next tuesday")).toBeNull();
  });

  it("counts birthdays correctly", () => {
    expect(ageOnDate("2016-09-01", "2027-09-01")).toBe(11);
    expect(ageOnDate("2016-09-02", "2027-09-01")).toBe(10);
  });

  it("uses the agreed grade ranges", () => {
    expect(GRADES).toHaveLength(14);
    expect(STAGES.map((s) => s.gradeIds.length)).toEqual([2, 5, 3, 4]);
  });
});
