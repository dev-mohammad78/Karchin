import { create } from "zustand";
import { persist } from "zustand/middleware";

/**
 * Theme store.
 * Manages and persists the application's light/dark theme.
 */
const useThemeStore = create(
  persist(
    (set) => ({
      // Current application theme
      theme: "dark",

      // Toggle between light and dark themes
      toggleTheme: () =>
        set((state) => ({
          theme: state.theme === "dark" ? "light" : "dark",
        })),

      // Set a specific theme
      setTheme: (theme) => set({ theme }),
    }),
    {
      name: "karchin-theme",
    },
  ),
);

export default useThemeStore;
