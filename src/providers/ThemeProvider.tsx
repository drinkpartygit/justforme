"use client";

import { ReactNode, useEffect } from "react";
import useSettingsStore from "@/stores/settingsStore";

export default function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useSettingsStore((state) => state.theme);

  useEffect(() => {
    // class op <html> aanpassen wanneer theme verandert
    document.documentElement.classList.remove("light", "dark", "between");
    document.documentElement.classList.add(theme);
  }, [theme]);

  return <>{children}</>;
}
