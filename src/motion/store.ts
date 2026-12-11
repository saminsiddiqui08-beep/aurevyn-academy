"use client";

import { create } from "zustand";
import type { MotionTier } from "./tier";

type MotionState = {
  tier: MotionTier | null;
  settled: boolean;
  setTier: (tier: MotionTier) => void;
  settle: () => void;
};

export const useMotion = create<MotionState>((set) => ({
  tier: null,
  settled: false,
  setTier: (tier) => set({ tier }),
  settle: () => set({ settled: true }),
}));

export function isTouch() {
  return (
    typeof window !== "undefined" && window.matchMedia("(hover: none), (pointer: coarse)").matches
  );
}
