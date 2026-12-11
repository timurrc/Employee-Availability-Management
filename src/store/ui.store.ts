import { create } from "zustand";
import { persist } from "zustand/middleware";
import { clampSidebarWidth, SIDEBAR_WIDTH } from "@/constants/sidebar";

export type Theme = "system" | "light" | "dark";

interface UiState {
  theme: Theme;
  sidebarWidth: number;
  setTheme: (theme: Theme) => void;
  setSidebarWidth: (width: number) => void;
}

export const useUiStore = create<UiState>()(
  persist(
    (set) => ({
      theme: "system",
      sidebarWidth: SIDEBAR_WIDTH.initial,
      setTheme: (theme) => set({ theme }),
      setSidebarWidth: (width) => set({ sidebarWidth: clampSidebarWidth(width) }),
    }),
    {
      name: "eam:ui",
      version: 1,
      partialize: ({ theme, sidebarWidth }) => ({ theme, sidebarWidth }),
      migrate: (persisted) => {
        const { theme } = (persisted ?? {}) as Partial<UiState>;
        return { theme: theme ?? "system", sidebarWidth: SIDEBAR_WIDTH.initial };
      },
    },
  ),
);

export const applyTheme = (theme: Theme) => {
  const root = document.documentElement;
  if (theme === "system") delete root.dataset.theme;
  else root.dataset.theme = theme;
};
