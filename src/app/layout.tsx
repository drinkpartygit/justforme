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
  viewportFit: "cover",
  themeColor: "transparent",
};

const Layout = ({ children }: LayoutProps) => {
  return (
    <html lang="en" className={`${notoEmoji.variable} dark`}>
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon/favicon.svg" />
        <link rel="shortcut icon" href="/favicon/favicon.svg" />
        <link rel="apple-touch-icon" href="/favicon/apple-touch-icon.png" />

        <meta name="mobile-web-app-capable" content="yes" />
        <meta
          name="apple-mobile-web-app-status-bar-style"
          content="black-translucent"
        />
        <meta name="apple-mobile-web-app-title" content="App Template" />
      </head>
      <ClientApplication>{children}</ClientApplication>
    </html>
  );
};

export default Layout;
