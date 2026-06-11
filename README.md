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
