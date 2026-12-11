import { describe, expect, it } from "vitest";
import { pickTier } from "@/motion/tier";

const strong = {
  reducedMotion: false,
  webgl: true,
  deviceMemory: 8,
  hardwareConcurrency: 8,
  frameMs: 16,
};

describe("device tiers", () => {
  it("gives a capable device the full experience", () => {
    expect(pickTier(strong)).toBe("full");
  });
  it("goes static when someone asks for reduced motion", () => {
    expect(pickTier({ ...strong, reducedMotion: true })).toBe("static");
  });
  it("drops to lite for data saver, low memory, few cores, no WebGL or slow frames", () => {
    expect(pickTier({ ...strong, saveData: true })).toBe("lite");
    expect(pickTier({ ...strong, deviceMemory: 4 })).toBe("lite");
    expect(pickTier({ ...strong, hardwareConcurrency: 4 })).toBe("lite");
    expect(pickTier({ ...strong, webgl: false })).toBe("lite");
    expect(pickTier({ ...strong, frameMs: 30 })).toBe("lite");
  });
  it("doesn't punish browsers that hide memory or core counts", () => {
    expect(pickTier({ reducedMotion: false, webgl: true })).toBe("full");
  });
});
