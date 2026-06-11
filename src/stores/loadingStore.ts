import { create } from "zustand";

import { FADE_DURATION } from "@/components/LoadingScreen";

type LoadingStore = {
  isLoading: boolean;
  isLoadingBlank: boolean;
  loadingStartTime: number | null;
  setLoading: (state: boolean, callback?: () => void) => void;
  setLoadingBlank: (state: boolean) => void;
};

const useLoadingStore = create<LoadingStore>((set) => ({
  isLoading: true,
  isLoadingBlank: false,
  loadingStartTime: null,
  setLoading: (state: boolean, callback?: () => void) => {
    set({
      isLoading: state,
      loadingStartTime: state ? Date.now() : null,
    });

    if (callback) {
      setTimeout(() => {
        callback();
      }, FADE_DURATION);
    }
  },
  setLoadingBlank: (state: boolean) => {
    set({
      isLoadingBlank: state,
    });
  },
}));

export default useLoadingStore;
