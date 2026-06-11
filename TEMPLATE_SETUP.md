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
