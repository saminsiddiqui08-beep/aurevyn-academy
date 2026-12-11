"use client";

import { create } from "zustand";

export type Toast = { id: number; text: string; tone?: "success" | "info" | "danger" };

type UiState = {
  toasts: Toast[];
  toast: (text: string, tone?: Toast["tone"]) => void;
  dismiss: (id: number) => void;
};

let counter = 0;

export const useUi = create<UiState>((set) => ({
  toasts: [],
  toast: (text, tone = "success") => {
    const id = ++counter;
    set((s) => ({ toasts: [...s.toasts, { id, text, tone }] }));
    setTimeout(() => set((s) => ({ toasts: s.toasts.filter((x) => x.id !== id) })), 4200);
  },
  dismiss: (id) => set((s) => ({ toasts: s.toasts.filter((x) => x.id !== id) })),
}));
