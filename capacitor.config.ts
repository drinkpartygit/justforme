import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.example.apptemplate",
  appName: "App Template",
  webDir: "out",
  plugins: {
    SafeArea: {
      offsetForKeyboardInsetBug: true,
    },
  },
};

export default config;
