"use client";

import { create } from "zustand";
import type { Role } from "@/domain/schemas";

const KEY = "aurevyn-role";

type SessionState = {
  role: Role | null;
  ready: boolean;
  load: () => void;
  choose: (role: Role) => void;
  clear: () => void;
};

export const useSession = create<SessionState>((set) => ({
  role: null,
  ready: false,
  load: () => {
    let role: Role | null = null;
    try {
      const saved = localStorage.getItem(KEY);
      if (saved === "parent" || saved === "student" || saved === "staff" || saved === "admin")
        role = saved;
    } catch {}
    set({ role, ready: true });
  },
  choose: (role) => {
    try {
      localStorage.setItem(KEY, role);
    } catch {}
    set({ role, ready: true });
  },
  clear: () => {
    try {
      localStorage.removeItem(KEY);
    } catch {}
    set({ role: null, ready: true });
  },
}));
