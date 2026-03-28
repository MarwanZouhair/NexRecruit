# Architecture Notes

## Navigation

The app uses Expo Router with route groups:

- `app/(auth)` for unauthenticated flows
- `app/(tabs)` for authenticated tab-based screens
- `app/job/[id].tsx` for dynamic job details

`app/_layout.tsx` provides a root stack and guards routes using auth state.

## Auth Flow

Auth state is managed in `hooks/useAuth.ts` using React Context:

- Persists token in AsyncStorage (`nexrecruit.token`) <!-- DEMO REBRAND -->
- Persists user profile in AsyncStorage (`nexrecruit.user`) <!-- DEMO REBRAND -->
- Exposes `login`, `register`, and `logout` actions

Route protection behavior:

- Unauthenticated users are redirected to login/register
- Authenticated users are redirected away from auth screens to tabs

## Data Layer

Service modules in `services/` isolate network logic:

- `api.ts`: Axios instance, auth header injection, basic 401 handling
- `auth.ts`: auth endpoints with fallback mock responses
- `jobs.ts`: jobs endpoints with fallback mock responses
- `notifications.ts`: push permission and token registration

Mock fallback data is defined in `constants/mockData.ts`.

## UI Layer

- Reusable UI in `components/` (`Button`, `Input`, `JobCard`)
- Utility-first styling via NativeWind and Tailwind config
- Theme colors are defined in `tailwind.config.js`

## Current Constraints

- Backend integration is scaffold-friendly and may return mocked data on API failures.
- Push notification registration on Android requires a development build (not Expo Go).
