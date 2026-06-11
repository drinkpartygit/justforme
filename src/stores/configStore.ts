import { create } from "zustand";

export interface Config {
  showBackground: boolean;
}

type ConfigStore = {
  config: Config;
  setDefaultConfig: () => void;
  setConfig: (config: Partial<Config>) => void;
};

export const defaultConfig: Config = {
  showBackground: true,
};

const useConfigStore = create<ConfigStore>((set) => ({
  config: defaultConfig,
  setDefaultConfig: () => set({ config: defaultConfig }),
  setConfig: (config: Partial<Config>) =>
    set(() => ({
      config: {
        ...defaultConfig,
        ...config,
      },
    })),
}));

export default useConfigStore;
