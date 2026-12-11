import { describe, expect, it } from "vitest";
import { enquiryFormSchema, guardiansStepRefined, studentStepSchema } from "@/domain/schemas";

const enquiry = {
  kind: "enquiry",
  guardianName: "Nusrat Rahman",
  email: "nusrat@example.com",
  phone: "01712 345678",
  studentName: "",
  gradeId: "g7",
  academicYear: "2027-28",
  contactMethod: "email",
  visitDate: "",
  message: "Hello",
  consent: true,
};

describe("enquiry form rules", () => {
  it("accepts a complete enquiry", () => {
    expect(enquiryFormSchema.safeParse(enquiry).success).toBe(true);
  });

  it("explains a bad email in plain words", () => {
    const result = enquiryFormSchema.safeParse({ ...enquiry, email: "nusrat" });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0]?.message).toBe(
      "Please add an email we can reply to, like name@example.com",
    );
  });

  it("accepts the usual Bangladesh phone formats", () => {
    for (const phone of [
      "01712345678",
      "+8801712345678",
      "+880 1712-345678",
      "02 9876 5432",
      "+880 2 0000 0000",
    ]) {
      expect(enquiryFormSchema.safeParse({ ...enquiry, phone }).success, phone).toBe(true);
    }
  });

  it("rejects numbers that can't be Bangladeshi", () => {
    for (const phone of ["12345", "+44 20 7946 0000", "01212345678"]) {
      expect(enquiryFormSchema.safeParse({ ...enquiry, phone }).success, phone).toBe(false);
    }
  });

  it("needs the demo consent box", () => {
    expect(enquiryFormSchema.safeParse({ ...enquiry, consent: false }).success).toBe(false);
  });
});

describe("application steps", () => {
  it("needs a name, a date of birth and a grade", () => {
    const result = studentStepSchema.safeParse({
      fullName: "",
      dateOfBirth: "",
      gradeId: "",
      academicYear: "2027-28",
    });
    expect(result.success).toBe(false);
    expect(result.error?.issues.map((i) => i.path[0])).toEqual(
      expect.arrayContaining(["fullName", "dateOfBirth", "gradeId"]),
    );
  });

  it("only checks the second guardian when one is added", () => {
    const primary = {
      name: "A",
      relationship: "Mother",
      email: "a@example.com",
      phone: "01712345678",
      address: "Dhaka",
    };
    expect(
      guardiansStepRefined.safeParse({ primary, hasSecondary: false, secondary: {} }).success,
    ).toBe(true);
    const result = guardiansStepRefined.safeParse({
      primary,
      hasSecondary: true,
      secondary: { name: "" },
    });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0]?.path[0]).toBe("secondary");
  });
});

describe("second guardian left blank", () => {
  it("doesn't block the step when the blank fields are still present", () => {
    const primary = {
      name: "A",
      relationship: "Mother",
      email: "a@example.com",
      phone: "01712345678",
      address: "Dhaka",
    };
    const blank = { name: "", relationship: "", email: "", phone: "" };
    expect(
      guardiansStepRefined.safeParse({ primary, hasSecondary: false, secondary: blank }).success,
    ).toBe(true);
    expect(
      guardiansStepRefined.safeParse({ primary, hasSecondary: true, secondary: blank }).success,
    ).toBe(false);
  });
});
