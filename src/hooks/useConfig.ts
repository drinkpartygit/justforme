"use client";

import { useEffect } from "react";

import useConfigStore, { Config } from "@/stores/configStore";

export const useConfig = (config: Partial<Config>) => {
  const setConfig = useConfigStore((state) => state.setConfig);

  useEffect(() => {
    setConfig(config);
  }, [config, setConfig]);
};
