import { create } from "zustand";

type AppFlowStore = {
  hasSeenPunishments: boolean;
  setHasSeenPunishments: (value: boolean) => void;
};

const useAppFlowStore = create<AppFlowStore>((set) => ({
  hasSeenPunishments: false,
  setHasSeenPunishments: (value: boolean) => set({ hasSeenPunishments: value }),
}));

export default useAppFlowStore;
