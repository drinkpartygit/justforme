"use client";

import clsx from "clsx";
import { usePathname } from "next/navigation";
import { FunctionComponent, useEffect, useState } from "react";

import useLoadingStore from "@/stores/loadingStore";

export const FADE_DURATION = 300;
const MIN_LOADING_DURATION = 500;

const LoadingScreen: FunctionComponent = () => {
  const isLoading = useLoadingStore((state) => state.isLoading);
  const loadingStartTime = useLoadingStore((state) => state.loadingStartTime);
  const setLoading = useLoadingStore((state) => state.setLoading);
  const pathname = usePathname();

  const [showLoading, setShowLoading] = useState(true);
  const [initialLoad, setInitialLoad] = useState(true);

  const loadingClasses = clsx("loading-screen bg-background", {
    "loading-screen--in": isLoading,
    "loading-screen--out": !isLoading,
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
    if (initialLoad) {
      return;
    }

    const startTime = loadingStartTime ?? 0;
    const elapsed = Date.now() - startTime;

    if (elapsed < MIN_LOADING_DURATION) {
      const remaining = MIN_LOADING_DURATION - elapsed;
      const timeout = setTimeout(() => {
        setLoading(false);
      }, remaining);
      return () => clearTimeout(timeout);
    }

    setLoading(false);
  }, [initialLoad, loadingStartTime, pathname, setLoading]);

  useEffect(() => {
    setInitialLoad(false);
  }, []);

  if (!showLoading) {
    return null;
  }

  return (
    <div className={loadingClasses}>
      <div className="loader" />
    </div>
  );
};

export default LoadingScreen;
