# Setup Guide

This guide covers local setup and basic run commands for NexRecruit. <!-- DEMO REBRAND -->

## Requirements

- Node.js 18 or newer
- npm 9 or newer
- Android Studio emulator and/or Xcode simulator (optional)

## Install Dependencies

```bash
npm install
```

## Configure Environment

Copy the example env file:

```bash
cp .env.example .env.local
```

PowerShell alternative:

```powershell
Copy-Item .env.example .env.local
```

Set your API base URL in `.env.local`:

```env
EXPO_PUBLIC_API_BASE_URL=https://api.your-domain.com
```

## Start Development Server

```bash
npm run start
```

## Run by Platform

```bash
npm run android
npm run ios
npm run web
```

## Lint

```bash
npm run lint
```

## Push Notifications Testing

- iOS: can be tested in a supported device/build flow.
- Android: Expo Go does not support remote push token registration.
- For Android push registration, use a development build instead of Expo Go.

## Troubleshooting

- If Metro cache causes stale behavior:

```bash
npx expo start -c
```

- If package changes seem ignored, reinstall:

```bash
Remove-Item -Recurse -Force node_modules
Remove-Item -Force package-lock.json
npm install
```
