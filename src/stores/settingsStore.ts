import { create } from "zustand";

type SettingsStore = {
  theme: "light" | "dark";
  toggleTheme: () => void;
  setTheme: (theme: "light" | "dark") => void;
};

const useSettingsStore = create<SettingsStore>((set) => ({
  theme: "dark",
  toggleTheme: () =>
    set((state) => ({
      theme: state.theme === "light" ? "dark" : "light",
    })),
  setTheme: (theme: "light" | "dark") => set({ theme }),
}));

export default useSettingsStore;
