import { describe, expect, it } from "vitest";
import { areaForPath, canOpen, homeFor } from "@/domain/access";

describe("portal access", () => {
  it("keeps a student out of the staff area", () => {
    expect(canOpen("student", "staff")).toBe(false);
    expect(canOpen("student", "student")).toBe(true);
  });

  it("keeps a parent out of admin", () => {
    expect(canOpen("parent", "admin")).toBe(false);
  });

  it("lets nobody in without a role", () => {
    expect(canOpen(null, "parent")).toBe(false);
  });

  it("sends each role to its own home", () => {
    expect(homeFor("admin")).toBe("/admin");
    expect(homeFor("staff")).toBe("/portal/staff");
  });

  it("works out the area from a path", () => {
    expect(areaForPath("/admin/admissions/app-1")).toBe("admin");
    expect(areaForPath("/portal/student")).toBe("student");
    expect(areaForPath("/portal")).toBeNull();
  });
});
