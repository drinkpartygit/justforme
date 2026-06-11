$ErrorActionPreference = "Stop"

if (!(Test-Path "package.json") -or !(Test-Path "capacitor.config.ts") -or !(Test-Path "src/app")) {
    Write-Host "Run dit script vanuit de root van de app_template repo." -ForegroundColor Red
    exit 1
}

Write-Host "1/10 Updating package metadata..."

# Gebruik tekstvervanging in plaats van ConvertFrom-Json.
# Windows PowerShell kan package-lock.json soms niet parsen door de lege package-key "".
$packageText = Get-Content "package.json" -Raw
$packageText = [regex]::Replace(
    $packageText,
    '"name"\s*:\s*"[^"]+"',
    '"name": "app-template"',
    1
)
Set-Content "package.json" -Value $packageText -Encoding UTF8

if (Test-Path "package-lock.json") {
    $lockText = Get-Content "package-lock.json" -Raw
    $lockText = $lockText -replace '"name"\s*:\s*"bondito-mostlikelyto"', '"name": "app-template"'
    Set-Content "package-lock.json" -Value $lockText -Encoding UTF8
}

Write-Host "2/10 Updating Capacitor config..."

@'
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
'@ | Set-Content "capacitor.config.ts" -Encoding UTF8

Write-Host "3/10 Updating app layout and metadata..."

@'
import "./globals.css";
import "@/styles/styles.scss";
import "@fontsource-variable/nunito";

import type { Metadata, Viewport } from "next";
import { Noto_Color_Emoji } from "next/font/google";
import { ReactNode } from "react";

import ClientApplication from "./ClientApplication";

const notoEmoji = Noto_Color_Emoji({
  subsets: ["emoji"],
  weight: "400",
  fallback: ["Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji"],
  variable: "--font-noto-emoji",
  display: "swap",
});

export const metadata: Metadata = {
  title: "App Template",
  description: "A reusable Next.js and Capacitor template for mobile-first apps.",
};

type LayoutProps = {
  children: ReactNode;
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

const Layout = ({ children }: LayoutProps) => {
  return (
    <html lang="en" className={`${notoEmoji.variable} dark`}>
      <head>
        <link
          rel="icon"
          type="image/png"
          href="/favicon/favicon-96x96.png"
          sizes="96x96"
        />
        <link rel="icon" type="image/svg+xml" href="/favicon/favicon.svg" />
        <link rel="shortcut icon" href="/favicon/favicon.ico" />
        <link rel="apple-touch-icon" href="/favicon/apple-touch-icon.png" />

        <meta name="mobile-web-app-capable" content="yes" />
        <meta
          name="apple-mobile-web-app-status-bar-style"
          content="black-translucent"
        />
        <meta name="apple-mobile-web-app-title" content="App Template" />
        <meta name="viewport" content="viewport-fit=cover" />
      </head>
      <ClientApplication>{children}</ClientApplication>
    </html>
  );
};

export default Layout;
'@ | Set-Content "src/app/layout.tsx" -Encoding UTF8

Write-Host "4/10 Updating PWA manifest..."

@'
{
  "short_name": "AppTemplate",
  "name": "App Template",
  "start_url": "/",
  "display": "standalone",
  "orientation": "portrait",
  "theme_color": "#111827",
  "background_color": "#111827",
  "icons": [
    {
      "src": "/favicon/android-chrome-192x192.png",
      "type": "image/png",
      "sizes": "192x192"
    },
    {
      "src": "/favicon/android-chrome-512x512.png",
      "type": "image/png",
      "sizes": "512x512"
    },
    {
      "src": "/favicon/android-chrome-512x512.png",
      "type": "image/png",
      "sizes": "512x512",
      "purpose": "maskable"
    }
  ]
}
'@ | Set-Content "src/app/manifest.json" -Encoding UTF8

Write-Host "5/10 Updating app shell..."

@'
"use client";

import clsx from "clsx";
import { PropsWithChildren, useEffect, useState } from "react";

import ThemeProvider from "@/providers/ThemeProvider";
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

  const initializeApplication = async () => {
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
  };

  useEffect(() => {
    void initializeApplication();
  }, []);

  return (
    <body className={bodyClasses}>
      <div className="w-full h-full relative">
        <LoadingScreen />
        <BlankScreen />
        <ThemeProvider>{initialized && children}</ThemeProvider>
      </div>
    </body>
  );
}
'@ | Set-Content "src/app/ClientApplication.tsx" -Encoding UTF8

Write-Host "6/10 Replacing old app homepage with template homepage..."

@'
export default function Page() {
  return (
    <main className="flex h-full flex-col items-center justify-center gap-6 px-6 text-center">
      <section className="flex max-w-md flex-col items-center gap-4 rounded-3xl bg-background-secondary/80 p-8 shadow-xl">
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary text-3xl font-black text-white shadow-lg">
          A
        </div>

        <div className="space-y-2">
          <h1 className="text-4xl font-black tracking-tight text-text">
            App Template
          </h1>
          <p className="text-base text-text/80">
            A clean mobile-first starter for your next Next.js, Android and iOS app.
          </p>
        </div>

        <div className="grid w-full gap-3 text-left text-sm text-text/80">
          <div className="rounded-2xl bg-background/70 p-4">
            Replace this page with your app home screen.
          </div>
          <div className="rounded-2xl bg-background/70 p-4">
            Update branding in layout, manifest and Capacitor config.
          </div>
          <div className="rounded-2xl bg-background/70 p-4">
            Remove optional modules you do not need.
          </div>
        </div>
      </section>
    </main>
  );
}
'@ | Set-Content "src/app/page.tsx" -Encoding UTF8

Write-Host "7/10 Making loading and blank screens generic..."

New-Item -ItemType Directory -Force -Path "src/components/LoadingScreen" | Out-Null
New-Item -ItemType Directory -Force -Path "src/components/BlankScreen" | Out-Null

@'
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
'@ | Set-Content "src/components/LoadingScreen/index.tsx" -Encoding UTF8

@'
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
'@ | Set-Content "src/components/BlankScreen/index.tsx" -Encoding UTF8

Write-Host "8/10 Updating generic styles..."

@'
@import "tailwindcss";

@theme {
  --color-primary: #2563eb;
  --color-primary-shadow: #1d4ed8;

  --color-background: #111827;
  --color-background-secondary: #1f2937;
  --color-text: #f9fafb;

  /* Legacy aliases kept temporarily so older components keep compiling while you remove them. */
  --color-red-custom: #ef4444;
  --color-purple-light-custom: #a78bfa;
  --color-purple-dark-custom: #6d28d9;
  --color-yellow-light-custom: #fde68a;
  --color-brown-custom: #92400e;
}

html.light {
  --color-primary: #2563eb;
  --color-primary-shadow: #1d4ed8;
  --color-background: #f9fafb;
  --color-background-secondary: #ffffff;
  --color-text: var(--color-gray-900);
}

html.dark {
  --color-primary: #60a5fa;
  --color-primary-shadow: #2563eb;
  --color-background: var(--color-gray-900);
  --color-background-secondary: var(--color-gray-800);
  --color-text: var(--color-gray-100);
}

@keyframes move-left-out {
  from {
    transform: translateX(0%);
  }

  to {
    transform: translateX(-50%);
  }
}

@keyframes move-left-in {
  from {
    transform: translateX(100%);
  }

  to {
    transform: translateX(0%);
  }
}

@keyframes move-right-out {
  from {
    transform: translateX(0%);
  }

  to {
    transform: translateX(50%);
  }
}

@keyframes move-right-in {
  from {
    transform: translateX(-100%);
  }

  to {
    transform: translateX(0%);
  }
}

::view-transition-old(slide-left) {
  animation: 0.4s ease both move-left-out;
}

::view-transition-new(slide-left) {
  animation: 0.4s ease both move-left-in;
  box-shadow: 5px 0 20px 10px rgba(0, 0, 0, 0.1);
}

::view-transition-old(slide-right) {
  animation: 0.4s ease both move-right-out;
}

::view-transition-new(slide-right) {
  animation: 0.4s ease both move-right-in;
  box-shadow: 5px 0 20px 10px rgba(0, 0, 0, 0.1);
}

::view-transition-old(no-animation),
::view-transition-new(no-animation) {
  animation: none;
}

.arrow-back {
  position: relative;
  display: block;
  width: 25px;
  height: 25px;
}

.arrow-back::before,
.arrow-back::after {
  content: "";
  position: absolute;
  left: 0;
  width: 20px;
  height: 5px;
  background-color: currentColor;
  border-radius: 2px;
}

.arrow-back::before {
  top: 5px;
  transform: rotate(-40deg);
}

.arrow-back::after {
  bottom: 5px;
  transform: rotate(40deg);
}
'@ | Set-Content "src/app/globals.css" -Encoding UTF8

@'
@reference "tailwindcss";

.h-screen {
  height: 100vh;
}

html,
body {
  overscroll-behavior: none;
  overflow: hidden;
  user-select: none;
  -webkit-user-select: none;
}

body {
  font-family: "Nunito Variable", var(--font-noto-emoji), sans-serif;
  -webkit-tap-highlight-color: transparent;
  color: var(--color-text);
  font-weight: 600;
}

img {
  -webkit-user-drag: none;
}

::-webkit-scrollbar {
  display: none;
}

textarea:focus,
input:focus {
  outline: none;
}

.loading-screen {
  position: fixed;
  top: 0;
  left: 0;
  height: 100dvh;
  width: 100vw;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: var(--z-index-loading-screen);
  overflow: hidden;

  &.blank-screen {
    z-index: var(--z-index-blank-screen);
  }

  &.loading-screen--in {
    animation: fadeIn 200ms forwards;
  }

  &.loading-screen--out {
    animation: fadeOut 200ms forwards;
  }
}

.loader {
  border: 3.5px solid white;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border-top-color: transparent;
  animation: rotate 1s linear infinite;
}

.safe-area-padding {
  padding-top: env(safe-area-inset-top);
  padding-bottom: env(safe-area-inset-bottom);
}

.strikethrough {
  position: relative;
}

.strikethrough::before {
  content: "";
  position: absolute;
  left: 0;
  top: 50%;
  right: 0;
  border-top: 2px solid;
  border-color: inherit;
  transform: rotate(-15deg);
}

.app-background {
  position: relative;
  overflow: clip;
  background-color: var(--color-background);

  & > * {
    position: relative;
    z-index: 1;
  }
}

.safe-area-bottom-fill::after {
  content: "";
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  height: env(safe-area-inset-bottom);
  background-color: var(--color-background);
}

.safe-area-top-fill::before {
  content: "";
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: env(safe-area-inset-top);
}
'@ | Set-Content "src/styles/others/_global.scss" -Encoding UTF8

Write-Host "9/10 Adding template docs..."

@'
NEXT_PUBLIC_APP_NAME="App Template"
NEXT_PUBLIC_APP_ID="com.example.apptemplate"

# Add app-specific environment variables here.
# Never commit real secrets.
'@ | Set-Content ".env.example" -Encoding UTF8

@'
# App template setup checklist

Use this checklist after creating a new app from this template.

## Required

- [ ] Rename the package in `package.json`.
- [ ] Update `appId` and `appName` in `capacitor.config.ts`.
- [ ] Update metadata in `src/app/layout.tsx`.
- [ ] Update PWA metadata in `src/app/manifest.json`.
- [ ] Replace favicon and app icons.
- [ ] Replace placeholder assets.
- [ ] Create `.env` from `.env.example`.

## Optional cleanup

- [ ] Remove in-app purchase code if the app does not use purchases.
- [ ] Remove old feature routes that are not needed.
- [ ] Remove unused images and components.
- [ ] Remove unused dependencies from `package.json`.

## Recommended file structure

```txt
src/
  app/
    page.tsx
    layout.tsx
    manifest.json
  components/
  hooks/
  providers/
  stores/
  styles/
```

## Android and iOS setup

When starting a real app, update:

- `capacitor.config.ts`
- Android package name
- iOS bundle identifier
- app icons
- splash screens
- store product identifiers, if using in-app purchases

## Validation

Run these commands before starting real app work:

```bash
npm install
npm run lint
npm run build
```
'@ | Set-Content "TEMPLATE_SETUP.md" -Encoding UTF8

@'
# App Template

Reusable Next.js + Capacitor starter for mobile-first apps that can be packaged for Android and iOS.

## Stack

- Next.js
- React
- TypeScript
- Capacitor Android/iOS
- Tailwind CSS
- SCSS
- Zustand
- Framer Motion

## Getting started

```bash
npm install
npm run dev
```

## Build for mobile

```bash
npm run build-android
npm run build-ios
```

## When creating a new app from this template

Update these files first:

- `package.json`
- `capacitor.config.ts`
- `src/app/layout.tsx`
- `src/app/manifest.json`
- `public/favicon/*`
- `public/assets/*`
- `.env.example`

Then remove any optional modules you do not need, such as:

- in-app purchases
- old feature routes
- old images
- old app-specific components

See `TEMPLATE_SETUP.md` for the full checklist.
'@ | Set-Content "README.md" -Encoding UTF8

Write-Host "10/10 Removing known old app-specific routes/assets if they exist..."

$pathsToRemove = @(
    "src/app/settings",
    "src/app/store",
    "src/app/punishments",
    "src/app/players",
    "src/app/rules",
    "src/components/Drink",
    "public/assets/bondito.png",
    "public/assets/background.png"
)

foreach ($path in $pathsToRemove) {
    if (Test-Path $path) {
        Remove-Item $path -Recurse -Force
    }
}

Write-Host ""
Write-Host "Template cleanup applied." -ForegroundColor Green
Write-Host "Next steps:"
Write-Host "  npm install"
Write-Host "  npm run lint"
Write-Host "  npm run build"
Write-Host ""
Write-Host "Check remaining old references with:"
Write-Host '  Select-String -Path "src\**\*","public\**\*","package.json","capacitor.config.ts" -Pattern "Bondito","bondito","Most Likely","mostlikelyto","DrinkParty","drinkparty" -CaseSensitive:$false'
