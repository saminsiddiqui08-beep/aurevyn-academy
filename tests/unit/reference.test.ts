import { describe, expect, it } from "vitest";
import {
  APPLICATION_REFERENCE,
  ENQUIRY_REFERENCE,
  makeApplicationReference,
  makeEnquiryReference,
  normaliseReference,
  REFERENCE_ALPHABET,
} from "@/domain/reference";

describe("references", () => {
  it("uses the entry year and four safe characters", () => {
    const ref = makeApplicationReference(2027, []);
    expect(ref).toMatch(APPLICATION_REFERENCE);
    expect(ref.startsWith("AUR-27-")).toBe(true);
  });

  it("avoids characters that look alike", () => {
    for (const ch of "0O1IL5S8B2Z") expect(REFERENCE_ALPHABET).not.toContain(ch);
  });

  it("never repeats a reference already in the store", () => {
    let calls = 0;
    const sequence = [0, 0, 0, 0, 0, 0, 0, 0.99];
    const random = () => sequence[Math.min(calls++, sequence.length - 1)]!;
    const first = makeApplicationReference(2027, [], () => 0);
    const second = makeApplicationReference(2027, [first], random);
    expect(second).not.toBe(first);
  });

  it("makes a thousand unique references", () => {
    const taken: string[] = [];
    for (let i = 0; i < 1000; i += 1) taken.push(makeApplicationReference(2027, taken));
    expect(new Set(taken).size).toBe(1000);
  });

  it("holds no personal data", () => {
    const ref = makeApplicationReference(2027, []);
    expect(ref.slice(7)).toMatch(/^[ACDEFHJKMNPQRTUVWXY3479]{4}$/);
  });

  it("makes enquiry references and cleans typed input", () => {
    expect(makeEnquiryReference([])).toMatch(ENQUIRY_REFERENCE);
    expect(normaliseReference(" aur-27-k4qx ")).toBe("AUR-27-K4QX");
  });
});
