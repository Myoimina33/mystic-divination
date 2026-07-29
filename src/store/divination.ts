"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface DivinationState {
  theme: "light" | "dark";
  toggleTheme: () => void;
}

export const useDivinationStore = create<DivinationState>()(
  persist(
    (set) => ({
      theme: "light",
      toggleTheme: () =>
        set((state) => ({
          theme: state.theme === "light" ? "dark" : "light",
        })),
    }),
    {
      name: "mystic-divination-store",
    }
  )
);
