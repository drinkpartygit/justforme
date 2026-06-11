"use client";

import clsx from "clsx";
import { usePathname } from "next/navigation";
import { FunctionComponent, useEffect, useState } from "react";

import useConfigStore from "@/stores/configStore";
import useLoadingStore from "@/stores/loadingStore";

export const FADE_DURATION = 300;

const BlankScreen: FunctionComponent = () => {
  const isLoading = useLoadingStore((state) => state.isLoadingBlank);
  const setLoading = useLoadingStore((state) => state.setLoadingBlank);
  const pathname = usePathname();
  const config = useConfigStore((state) => state.config);

  const [showLoading, setShowLoading] = useState(true);

  const loadingClasses = clsx("loading-screen blank-screen bg-background", {
    "loading-screen--out": !isLoading,
    "app-background-hidden": !config.showBackground,
  });

  useEffect(() => {
    if (isLoading) {
      setShowLoading(true);
    } else {
      const timer = setTimeout(() => {
        setShowLoading(false);
      }, FADE_DURATION);

      return () => clearTimeout(timer);
    }
  }, [isLoading]);

  useEffect(() => {
    setLoading(false);
  }, [pathname, setLoading]);

  if (!showLoading) {
    return null;
  }

  return <div className={loadingClasses} />;
};

export default BlankScreen;
