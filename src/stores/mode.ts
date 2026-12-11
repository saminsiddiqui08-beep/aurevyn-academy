"use client";

import { create } from "zustand";
import type { DayMode } from "@/domain/dates";

import { MODE_KEY } from "@/motion/boot-scripts";

type ModeState = {
  mode: DayMode;
  switching: boolean;
  hydrate: () => void;
  setMode: (mode: DayMode) => void;
};

let switchTimer: ReturnType<typeof setTimeout> | undefined;

export const useMode = create<ModeState>((set, get) => ({
  mode: "morning",
  switching: false,
  hydrate: () => {
    const current = document.documentElement.dataset.mode === "evening" ? "evening" : "morning";
    if (current !== get().mode) set({ mode: current });
  },
  setMode: (mode) => {
    if (mode === get().mode) return;
    const root = document.documentElement;
    try {
      localStorage.setItem(MODE_KEY, mode);
    } catch {}
    root.classList.add("mode-switching");
    root.dataset.mode = mode;
    set({ mode, switching: true });
    clearTimeout(switchTimer);
    switchTimer = setTimeout(() => {
      root.classList.remove("mode-switching");
      set({ switching: false });
    }, 1200);
  },
}));
