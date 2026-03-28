# NexRecruit — Mobile App <!-- DEMO REBRAND -->
Build Android: https://expo.dev/accounts/marwan-zouhair/projects/nexrecruit/builds/d9d7cdb8-bc6b-45dc-a49a-4599a6736e59

A React Native / Expo mobile client for NexRecruit's AI-driven STEM recruiting platform. Candidates can browse jobs, receive push notifications, upload a CV, and manage their profile — all from iOS or Android. <!-- DEMO REBRAND -->

---

## A note on how this was built

This is a **practice React Native / Expo project** built by a developer whose primary background is .NET.

- I used **GitHub Copilot** to accelerate the build. The architectural choices, the `DEMO_MODE` design, and the service layer structure are intentional decisions, not generated boilerplate.
- This is a self-directed learning project, not a claim of existing mobile expertise—built to explore React Native patterns and ecosystem best practices.

---

## Demo mode

`DEMO_MODE = true` is set in `constants/demo.ts`. When enabled:

- `services/auth.ts` returns a mock JWT instead of hitting the real API
- `services/jobs.ts` returns mock STEM job listings from `constants/mockData.ts`
- The app is fully usable offline, with no backend required

To connect to a real backend, set `DEMO_MODE = false` in `constants/demo.ts` and configure `EXPO_PUBLIC_API_BASE_URL` in your environment file.

---

## Tech stack

| Layer               | Choice                                        | Why                                                                                                    |
| ------------------- | --------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| Framework           | Expo SDK 54 + React Native 0.81               | Managed workflow, fastest path to iOS + Android from one codebase                                      |
| Navigation          | Expo Router (file-based)                      | Convention over configuration; mirrors Next.js patterns I already know                                 |
| Styling             | NativeWind + Tailwind CSS                     | Utility-first styling consistent with web conventions                                                  |
| HTTP                | Axios                                         | Interceptor pattern for JWT auto-attach and 401 auto-clear; familiar from .NET `HttpClient` middleware |
| State / Auth        | React Context + `useAuth` hook                | Lightweight; no need for a full state manager at this scale                                            |
| Notifications       | `expo-notifications`                          | Official Expo API; handles Android channel creation and Expo Go guards                                 |
| CV Upload           | `expo-document-picker`                        | Native file picker with no extra native config required                                                |
| Build               | EAS Build (`eas.json`)                        | Expo's recommended CI/CD path for managed workflow apps                                                |
| Architecture extras | `newArchEnabled: true`, `reactCompiler: true` | Opted into React Native new architecture and React Compiler for forward compatibility                  |

---

## Project structure

```text
app/
  (auth)/          # login & register screens
  (tabs)/          # jobs, notifications, profile tabs
  job/[id].tsx     # job detail screen
  _layout.tsx      # root layout: AuthProvider, auth guard, Expo Router Stack
components/
  AIInsightBadge.tsx
  Button.tsx
  Input.tsx
  JobCard.tsx
  MatchRing.tsx
  ScreenContainer.tsx
constants/
  demo.ts          # DEMO_MODE flag and labels
  mockData.ts      # placeholder jobs used only in DEMO_MODE
  theme.ts         # design tokens
hooks/
  useAuth.ts       # auth context hook
services/
  api.ts           # axios instance with JWT Bearer interceptor and 401 auto-clear
  auth.ts          # login, register, logout — with DEMO_MODE fallback
  jobs.ts          # getJobs, getJobById — with DEMO_MODE fallback
  notifications.ts # registerForPushNotifications(), Android channel, device guards
```

---

## Getting started

### Prerequisites

- Node.js 18+
- npm 9+
- Expo CLI via `npx`

### Install

```bash
npm install
```

### Configure environment

```bash
cp .env.example .env.local
```

PowerShell:

```powershell
Copy-Item .env.example .env.local
```

Edit `.env.local`:

```env
EXPO_PUBLIC_API_BASE_URL=https://api.your-domain.com
```

> If `DEMO_MODE = true` in `constants/demo.ts`, this value is not used — the app runs entirely on mock data.

### Run in demo mode (no backend needed)

Make sure `constants/demo.ts` has `DEMO_MODE = true`, then:

```bash
npm run start
```

### Run against a real backend

1. Set `DEMO_MODE = false` in `constants/demo.ts`
2. Set `EXPO_PUBLIC_API_BASE_URL` in `.env.local`
3. `npm run start`

### Platform targets

```bash
npm run android
npm run ios
npm run web
```

---

## Available scripts

| Script            | Description             |
| ----------------- | ----------------------- |
| `npm run start`   | Start Expo dev server   |
| `npm run android` | Start targeting Android |
| `npm run ios`     | Start targeting iOS     |
| `npm run web`     | Start targeting web     |
| `npm run lint`    | Run ESLint via Expo     |

---

## What's next

- [ ] Obtain real FCM server key and wire up backend push notification delivery
- [ ] Configure EAS Build CI/CD pipeline (`.github/workflows/`)
- [ ] App Store and Google Play submission (metadata, screenshots, review process)
- [ ] Connect `services/auth.ts` and `services/jobs.ts` to the real NexRecruit API with `DEMO_MODE = false` <!-- DEMO REBRAND -->
- [ ] Add Firebase App Distribution for beta testing

---

## Background

I'm a .NET fullstack developer — Blazor for web frontend and MAUI Blazor for mobile. I built this project to practice React Native and explore modern mobile app architecture. I used GitHub Copilot throughout. The architecture decisions, the domain model, the `DEMO_MODE` design, and the integration choices are mine. The AI helped me move faster in an ecosystem I'm learning. <!-- DEMO REBRAND -->

---

## Documentation

- Setup guide: `docs/SETUP.md`
- Architecture notes: `docs/ARCHITECTURE.md`

---

## License

No license has been specified yet.
