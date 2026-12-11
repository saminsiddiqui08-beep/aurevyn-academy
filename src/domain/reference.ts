export const REFERENCE_ALPHABET = "ACDEFHJKMNPQRTUVWXY3479";

export type RandomSource = () => number;

function randomChars(length: number, random: RandomSource): string {
  let out = "";
  for (let i = 0; i < length; i += 1) {
    out += REFERENCE_ALPHABET[Math.floor(random() * REFERENCE_ALPHABET.length)];
  }
  return out;
}

export const APPLICATION_REFERENCE = /^AUR-\d{2}-[ACDEFHJKMNPQRTUVWXY3479]{4}$/;
export const ENQUIRY_REFERENCE = /^ENQ-[ACDEFHJKMNPQRTUVWXY3479]{5}$/;

export function makeApplicationReference(
  entryYear: number,
  taken: Iterable<string>,
  random: RandomSource = Math.random,
): string {
  const used = new Set(taken);
  const year = String(entryYear % 100).padStart(2, "0");
  for (let attempt = 0; attempt < 500; attempt += 1) {
    const reference = `AUR-${year}-${randomChars(4, random)}`;
    if (!used.has(reference)) return reference;
  }
  throw new Error("Ran out of reference codes for this year");
}

export function makeEnquiryReference(
  taken: Iterable<string>,
  random: RandomSource = Math.random,
): string {
  const used = new Set(taken);
  for (let attempt = 0; attempt < 500; attempt += 1) {
    const reference = `ENQ-${randomChars(5, random)}`;
    if (!used.has(reference)) return reference;
  }
  throw new Error("Ran out of enquiry codes");
}

export function normaliseReference(input: string): string {
  return input.trim().toUpperCase().replace(/\s+/g, "");
}
