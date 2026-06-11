"use client";

import clsx from "clsx";
import { PropsWithChildren, useCallback, useEffect, useState } from "react";

import ThemeProvider from "@/providers/ThemeProvider";
import { IAPProvider } from "@/providers/IAPProvider";
import LoadingScreen from "@/components/LoadingScreen";
import BlankScreen from "@/components/BlankScreen";
import useLoadingStore from "@/stores/loadingStore";

import { ScreenOrientation } from "@capacitor/screen-orientation";
import { Capacitor } from "@capacitor/core";

export default function ClientApplication({ children }: PropsWithChildren) {
  const [initialized, setInitialized] = useState(false);
  const setLoading = useLoadingStore((state) => state.setLoading);

  const bodyClasses = clsx(
    "antialiased safe-area-padding h-screen w-screen flex flex-col overflow-clip app-background"
  );

  const initializeApplication = useCallback(async () => {
    try {
      if (Capacitor.isNativePlatform()) {
        await ScreenOrientation.lock({ orientation: "portrait" });
      }
    } catch (err) {
      console.warn("ScreenOrientation is not available, continuing without lock:", err);
    } finally {
      setLoading(false);
      setInitialized(true);
    }
  }, [setLoading]);

  useEffect(() => {
    void initializeApplication();
  }, [initializeApplication]);

  return (
    <body className={bodyClasses}>
      <div className="relative h-full w-full">
        <LoadingScreen />
        <BlankScreen />
        <IAPProvider>
          <ThemeProvider>{initialized && children}</ThemeProvider>
        </IAPProvider>
      </div>
    </body>
  );
}
